'use strict';

const dice = [4, 6, 8, 10, 12, 20, 100];
const maximumDice = 100;
const abilities = ['Strength', 'Dexterity', 'Constitution', 'Intelligence', 'Wisdom', 'Charisma'];

function rollDie(sides, random) {
  return 1 + Math.floor(random() * sides);
}

function rollTwice(sides, mode, random = Math.random) {
  const values = [rollDie(sides, random), rollDie(sides, random)];
  const kept = mode === 'advantage' ? Math.max(...values) : Math.min(...values);
  const tied = values[0] === values[1];
  return { values, kept, tied };
}

function rollComponents(components, random = Math.random) {
  const groups = new Map();

  for (const { label, sides, count, modifier } of components) {
    const key = label.toLowerCase();
    const group = groups.get(key) ?? { label, total: 0, details: [] };
    const values = Array.from({ length: count }, () => rollDie(sides, random));
    group.total += values.reduce((sum, value) => sum + value, modifier);

    if (count) {
      const signedModifier = modifier < 0 ? ` − ${Math.abs(modifier)}` : ` + ${modifier}`;
      group.details.push(`${count}d${sides} [${values.join(', ')}]${modifier ? signedModifier : ''}`);
    } else {
      group.details.push(`Fixed ${modifier}`);
    }
    groups.set(key, group);
  }

  const rows = [...groups.values()];
  return { rows, total: rows.reduce((sum, row) => sum + row.total, 0) };
}

function savedRollType(preset) {
  return preset?.type ?? (Number.isInteger(preset?.attackBonus) ? 'attack' : 'neutral');
}

function savedRollPart({ label, count, sides, modifier }) {
  if ([label.trim(), count, sides, modifier].every((value) => value === '')) return null;
  const diceCount = count === '' ? 1 : Number(count);
  const die = sides === '' ? 20 : Number(sides);
  return {
    label: label.trim() || (diceCount ? `d${die}` : 'Fixed value'),
    sides: die, count: diceCount, modifier: Number(modifier),
  };
}

function createCharacter(stored, defaultPresets = []) {
  const noteCategories = stored?.noteCategories?.length ? stored.noteCategories : [
    { name: 'Character notes', text: typeof stored?.notes === 'string' ? stored.notes : '' },
    { name: 'Loot', text: '' },
    { name: 'Experience', text: '' },
  ];
  const activeCategory = Number.isInteger(stored?.activeCategory) && noteCategories[stored.activeCategory]
    ? stored.activeCategory
    : 0;
  return {
    name: stored?.name ?? '',
    details: stored?.details ?? '',
    species: stored?.species ?? '',
    armorClass: stored?.armorClass ?? null,
    initiative: stored?.initiative ?? null,
    scores: stored?.scores ?? {},
    skills: stored?.skills ?? [],
    presets: stored?.presets ?? defaultPresets,
    attachments: Array.isArray(stored?.attachments) ? stored.attachments : [],
    noteCategories,
    activeCategory,
  };
}

function loadCharacters(stored, exampleRolls) {
  if (!stored?.characters?.length) {
    return { characters: [createCharacter(stored, exampleRolls)], selectedCharacter: 0 };
  }
  const characters = stored.characters.map((character) => createCharacter(character));
  const selectedCharacter = Number.isInteger(stored.selectedCharacter) && characters[stored.selectedCharacter]
    ? stored.selectedCharacter
    : 0;
  return { characters, selectedCharacter };
}

function parseCharacterImport(rawText) {
  const text = String(rawText ?? '').replace(/\r\n?/g, '\n');
  const lines = text.split('\n').map((line) => line.trim()).filter(Boolean);
  const result = { fields: {}, scores: {}, skills: [], presets: [], rawText: text.trim() };
  const abilityAliases = {
    str: 'Strength', strength: 'Strength',
    dex: 'Dexterity', dexterity: 'Dexterity',
    con: 'Constitution', constitution: 'Constitution',
    int: 'Intelligence', intelligence: 'Intelligence',
    wis: 'Wisdom', wisdom: 'Wisdom',
    cha: 'Charisma', charisma: 'Charisma',
  };
  let section = '';

  function parseDiceParts(expr) {
    const parts = [];
    const repeatMatch = expr.match(/^(\d+)\s*[x×]\s+(.+)$/i);
    const repeatCount = repeatMatch ? Math.min(10, Math.max(1, Number(repeatMatch[1]))) : 1;
    const body = repeatMatch ? repeatMatch[2] : expr;
    const diceRegex = /(\d+)\s*d\s*(100|20|12|10|8|6|4)(?:\s*([+-])\s*(\d+))?(?:\s+([a-zA-Z][a-zA-Z0-9'’() -]{0,28}?))?(?=(?:\s*[+,;&]\s*\d+\s*d\s*(?:100|20|12|10|8|6|4)|\s*[+,;&]|$))/gi;
    let match;
    while ((match = diceRegex.exec(body)) !== null) {
      const count = Math.min(maximumDice, Number(match[1]));
      const sides = Number(match[2]);
      const modifier = match[4] ? Number(match[4]) * (match[3] === '-' ? -1 : 1) : 0;
      const rawLabel = (match[5] ?? '').replace(/\b(damage|dmg)\b/gi, '').trim();
      const baseLabel = rawLabel ? rawLabel.charAt(0).toUpperCase() + rawLabel.slice(1) : `d${sides}`;
      for (let i = 0; i < repeatCount; i += 1) {
        const label = repeatCount > 1 ? `Beam ${i + 1} (${baseLabel})` : baseLabel;
        parts.push({ label, sides, count, modifier });
      }
    }
    return parts;
  }

  for (const line of lines) {
    if (/^(skills|proficiencies)\s*:?$/i.test(line)) { section = 'skills'; continue; }
    if (/^(actions|attacks|spells|weapons|abilities)\s*:?$/i.test(line)) { section = 'actions'; continue; }
    if (/^(notes|biography|background|equipment|gear|loot)\s*:?$/i.test(line)) { section = 'notes'; continue; }

    const fieldMatch = line.match(/^(character\s+name|name|class(?:\s*&\s*level)?|race|species|ancestry|armor\s*class|ac|initiative|init)\s*[:=-]\s*(.+)$/i);
    if (fieldMatch && !/\d+\s*d\s*(?:100|20|12|10|8|6|4)/i.test(fieldMatch[2])) {
      const key = fieldMatch[1].toLowerCase().replace(/\s+/g, ' ');
      const val = fieldMatch[2].trim();
      if ((key === 'name' || key === 'character name') && !result.fields.name) result.fields.name = val.slice(0, 80);
      else if (key.startsWith('class') && !result.fields.details) result.fields.details = val.slice(0, 160);
      else if (['race', 'species', 'ancestry'].includes(key) && !result.fields.species) result.fields.species = val.slice(0, 80);
      else if ((key === 'ac' || key === 'armor class') && /^-?\d+/.test(val)) result.fields.armorClass = Number(val.match(/^-?\d+/)[0]);
      else if ((key === 'init' || key === 'initiative') && /^[+-]?\d+/.test(val)) result.fields.initiative = Number(val.match(/^[+-]?\d+/)[0]);
      continue;
    }

    const scoreMatches = [...line.matchAll(/\b(strength|dexterity|constitution|intelligence|wisdom|charisma|str|dex|con|int|wis|cha)\b\s*[:=]?\s*(\d{1,2})\b/gi)];
    if (scoreMatches.length && !/\d+\s*d\s*(?:100|20|12|10|8|6|4)/i.test(line)) {
      for (const m of scoreMatches) {
        const ability = abilityAliases[m[1].toLowerCase()];
        const num = Number(m[2]);
        if (ability && num >= 0 && num <= 99) result.scores[ability] = num;
      }
      continue;
    }

    const actionMatch = line.match(/^(?:[-*•]\s*)?([^:]{2,70}):\s*(.+)$/);
    if (actionMatch) {
      const actionName = actionMatch[1].trim();
      const rhs = actionMatch[2].trim();
      const [rollChunk, ...descChunks] = rhs.split(/\s*(?:\||—)\s*/);
      const description = descChunks.join(' — ').trim();
      const attackMatch = rollChunk.match(/(?:(?:attack|atk|hit)\s*[:=]?\s*([+-]?\d+)|([+-]\d+)\s*to\s*hit)/i);
      const cleanedExpr = rollChunk.replace(/(?:(?:attack|atk|hit)\s*[:=]?\s*[+-]?\d+|[+-]\d+\s*to\s*hit)\s*,?\s*/gi, '').trim();
      const parts = parseDiceParts(cleanedExpr);
      const dcMatch = !parts.length && cleanedExpr.match(/\bDC\s*(\d+)\b/i);
      if (dcMatch) parts.push({ label: 'DC', sides: 20, count: 0, modifier: Number(dcMatch[1]) });
      if (parts.length || attackMatch) {
        const isSave = /\bsave\b|\bsaving throw\b/i.test(actionName);
        const type = attackMatch ? 'attack' : isSave ? 'save' : /\b(sword|axe|bow|dagger|mace|hammer|blast|bolt|fireball|strike|slash|pierc|bludgeon|lightning|poison|fire|cold|acid|force|radiant|necrotic)\b/i.test(line) ? 'attack' : 'neutral';
        const preset = { name: actionName.slice(0, 80), type, description, parts };
        if (attackMatch) preset.attackBonus = Number(attackMatch[1] ?? attackMatch[2]);
        result.presets.push(preset);
        continue;
      }
    }

    if (section === 'skills' || /^skill\s*[:=-]/i.test(line)) {
      const cleaned = line.replace(/^skill\s*[:=-]\s*/i, '').replace(/^[-*•]\s*/, '');
      const skillMatch = cleaned.match(/^([A-Za-z][A-Za-z '’()-]{1,45}?)\s*[:=]?\s*([+-]\d+)\b/);
      if (skillMatch) {
        result.skills.push({ name: skillMatch[1].trim().slice(0, 60), modifier: Number(skillMatch[2]) });
      }
    }
  }
  return result;
}

const backupKeys = ['adventurers-dice-v1', 'adventurers-dice-arena-v1', 'adventurers-dice-theme'];

function parseBackupPayload(rawText) {
  let parsed;
  try {
    parsed = JSON.parse(String(rawText ?? ''));
  } catch {
    return null;
  }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null;
  const source = parsed.storage && typeof parsed.storage === 'object' && !Array.isArray(parsed.storage)
    ? parsed.storage
    : parsed;
  const entries = {};
  for (const key of backupKeys) {
    if (!Object.hasOwn(source, key)) continue;
    const value = source[key];
    if (value === null || value === undefined) continue;
    if (key === 'adventurers-dice-theme') {
      if (typeof value !== 'string' || !value.trim()) return null;
      entries[key] = value.trim();
    } else if (typeof value === 'string') {
      try { JSON.parse(value); } catch { return null; }
      entries[key] = value;
    } else if (typeof value === 'object') {
      entries[key] = JSON.stringify(value);
    } else {
      return null;
    }
  }
  return Object.keys(entries).length ? entries : null;
}

if (typeof module !== 'undefined') module.exports = { rollTwice, rollComponents, loadCharacters, savedRollPart, savedRollType, parseCharacterImport, parseBackupPayload };
if (typeof document !== 'undefined') initialize();

function initialize() {
  const storageKey = 'adventurers-dice-v1';
  const exampleRolls = [
    {
      name: 'Battleaxe', type: 'attack', description: 'Example with slashing and lightning damage',
      parts: [
        { label: 'Slashing', sides: 8, count: 1, modifier: 5 },
        { label: 'Lightning', sides: 4, count: 1, modifier: 0 },
      ],
    },
    {
      name: 'Fireball', type: 'attack', description: 'Example fire damage roll',
      parts: [{ label: 'Fire', sides: 6, count: 8, modifier: 0 }],
    },
    {
      name: 'Wisdom check', description: 'Example with a +2 modifier',
      parts: [{ label: 'Wisdom', sides: 20, count: 1, modifier: 2 }],
    },
    {
      name: 'Spell save DC', description: 'Example fixed value',
      parts: [{ label: 'DC', sides: 20, count: 0, modifier: 14 }],
    },
  ];
  const byId = (id) => document.getElementById(id);
  const pool = new Map();
  const presetForm = byId('preset-form');
  const presetParts = byId('preset-parts');
  const presetName = byId('preset-name');
  const presetDescription = byId('preset-description');
  const presetType = byId('preset-type');
  const attackBonus = byId('preset-attack-bonus');
  const menuShell = byId('menu-shell');
  const menuToggle = byId('menu-toggle');
  const mainNavigation = byId('main-navigation');
  let arenaLoaded = false;
  let editing = null;

  let stored;
  try {
    stored = JSON.parse(localStorage.getItem(storageKey));
  } catch {
    byId('storage-error').hidden = false;
  }
  const state = loadCharacters(stored, exampleRolls);
  const activeCharacter = () => state.characters[state.selectedCharacter];
  const undoStack = [];
  const undoButton = byId('undo-character');
  const memoryFiles = new Map();
  let fileObjectUrls = [];

  function updateUndoControl() {
    if (!undoButton) return;
    const latest = undoStack.at(-1);
    undoButton.hidden = !latest;
    if (latest) undoButton.textContent = `Undo: ${latest.label}`;
  }

  function pushUndo(label) {
    undoStack.push({ label, snapshot: JSON.stringify(state) });
    if (undoStack.length > 20) undoStack.shift();
    updateUndoControl();
  }

  function undoLastChange() {
    const entry = undoStack.pop();
    if (!entry) return;
    const restored = loadCharacters(JSON.parse(entry.snapshot), exampleRolls);
    state.characters = restored.characters;
    state.selectedCharacter = restored.selectedCharacter;
    save();
    closeEditor(null);
    setCategoryForm(false, false);
    drawCharacter();
    updateUndoControl();
    byId('character-update').textContent = `Undid ${entry.label}.`;
    byId('saved-update').textContent = `Undid ${entry.label}.`;
  }

  undoButton?.addEventListener('click', undoLastChange);

  function openFileDb() {
    return new Promise((resolve, reject) => {
      if (typeof indexedDB === 'undefined') { reject(new Error('No IndexedDB')); return; }
      const request = indexedDB.open('adventurers-dice-files-v1', 1);
      request.onupgradeneeded = () => {
        if (!request.result.objectStoreNames.contains('files')) request.result.createObjectStore('files');
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  async function saveStoredFile(id, blob) {
    memoryFiles.set(id, blob);
    try {
      const db = await openFileDb();
      await new Promise((resolve, reject) => {
        const tx = db.transaction('files', 'readwrite');
        tx.objectStore('files').put(blob, id);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
      return true;
    } catch {
      return false;
    }
  }

  async function getStoredFile(id) {
    if (memoryFiles.has(id)) return memoryFiles.get(id);
    try {
      const db = await openFileDb();
      const blob = await new Promise((resolve, reject) => {
        const tx = db.transaction('files', 'readonly');
        const req = tx.objectStore('files').get(id);
        req.onsuccess = () => resolve(req.result ?? null);
        req.onerror = () => reject(req.error);
      });
      if (blob) memoryFiles.set(id, blob);
      return blob;
    } catch {
      return null;
    }
  }

  async function inflateBytes(bytes, format) {
    if (typeof DecompressionStream === 'undefined') throw new Error('DecompressionStream unavailable');
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream(format));
    return new Uint8Array(await new Response(stream).arrayBuffer());
  }

  async function extractDocxText(buffer) {
    const bytes = new Uint8Array(buffer);
    const view = new DataView(buffer);
    const decoder = new TextDecoder('utf-8');
    let offset = 0;
    while (offset + 30 <= bytes.length) {
      if (view.getUint32(offset, true) !== 0x04034b50) break;
      const compression = view.getUint16(offset + 8, true);
      let compressedSize = view.getUint32(offset + 18, true);
      const nameLen = view.getUint16(offset + 26, true);
      const extraLen = view.getUint16(offset + 28, true);
      const name = decoder.decode(bytes.subarray(offset + 30, offset + 30 + nameLen));
      const dataStart = offset + 30 + nameLen + extraLen;
      if (compressedSize === 0) {
        let nextHeader = bytes.length;
        for (let i = dataStart; i + 4 <= bytes.length; i += 1) {
          if (view.getUint32(i, true) === 0x04034b50 || view.getUint32(i, true) === 0x02014b50) { nextHeader = i; break; }
        }
        compressedSize = nextHeader - dataStart;
      }
      const dataEnd = dataStart + compressedSize;
      if (name === 'word/document.xml') {
        const payload = bytes.subarray(dataStart, dataEnd);
        const xmlBytes = compression === 8 ? await inflateBytes(payload, 'deflate-raw') : payload;
        const xml = decoder.decode(xmlBytes);
        return xml
          .replace(/<w:tab[^>]*\/>/g, ' ')
          .replace(/<w:br[^>]*\/>/g, '\n')
          .replace(/<\/w:p>/g, '\n')
          .replace(/<[^>]+>/g, '')
          .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
          .replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)));
      }
      offset = dataEnd;
    }
    return '';
  }

  function decodePdfLiteral(raw) {
    return raw
      .replace(/\\n/g, '\n').replace(/\\r/g, '\n').replace(/\\t/g, ' ')
      .replace(/\\\(/g, '(').replace(/\\\)/g, ')').replace(/\\\\/g, '\\')
      .replace(/\\([0-7]{1,3})/g, (_, oct) => String.fromCharCode(Number.parseInt(oct, 8)));
  }

  function extractPdfOperators(content) {
    const out = [];
    const blockRegex = /\((?:\\.|[^\\()])*\)\s*Tj|\[(.*?)\]\s*TJ/gs;
    let match;
    while ((match = blockRegex.exec(content)) !== null) {
      if (match[1] !== undefined) {
        const pieces = [...match[1].matchAll(/\((?:\\.|[^\\()])*\)/g)].map((m) => decodePdfLiteral(m[0].slice(1, -1)));
        if (pieces.length) out.push(pieces.join(''));
      } else {
        const lit = match[0].match(/\((?:\\.|[^\\()])*\)/);
        if (lit) out.push(decodePdfLiteral(lit[0].slice(1, -1)));
      }
    }
    return out.join('\n');
  }

  async function extractPdfText(buffer) {
    const bytes = new Uint8Array(buffer);
    let latin = '';
    for (let i = 0; i < bytes.length; i += 1) latin += String.fromCharCode(bytes[i]);
    const chunks = [];
    const streamRegex = /stream\r?\n([\s\S]*?)\r?\nendstream/g;
    let match;
    while ((match = streamRegex.exec(latin)) !== null) {
      const startIndex = match.index + match[0].indexOf(match[1]);
      const streamBytes = bytes.subarray(startIndex, startIndex + match[1].length);
      const headerSlice = latin.slice(Math.max(0, match.index - 220), match.index);
      let decoded = match[1];
      if (/FlateDecode/i.test(headerSlice)) {
        try {
          const inflated = await inflateBytes(streamBytes, 'deflate');
          decoded = new TextDecoder('latin1').decode(inflated);
        } catch {
          continue;
        }
      }
      const text = extractPdfOperators(decoded);
      if (text.trim()) chunks.push(text);
    }
    return chunks.join('\n');
  }

  function extractRtfText(raw) {
    return raw
      .replace(/\\par[d]?/g, '\n')
      .replace(/\\'[0-9a-f]{2}/gi, (hex) => String.fromCharCode(Number.parseInt(hex.slice(2), 16)))
      .replace(/\\[a-z]+-?\d* ?/gi, '')
      .replace(/[{}]/g, '')
      .trim();
  }

  async function extractTextFromFile(file) {
    const name = file.name.toLowerCase();
    if (file.type.startsWith('image/') || /\.(png|jpe?g|webp|gif|bmp)$/i.test(name)) return '';
    if (name.endsWith('.docx')) return extractDocxText(await file.arrayBuffer());
    if (name.endsWith('.pdf') || file.type === 'application/pdf') return extractPdfText(await file.arrayBuffer());
    if (name.endsWith('.rtf')) return extractRtfText(await file.text());
    if (name.endsWith('.doc')) {
      const bytes = new Uint8Array(await file.arrayBuffer());
      const runs = [];
      let current = '';
      for (const byte of bytes) {
        if ((byte >= 32 && byte <= 126) || byte === 10 || byte === 13 || byte === 9) current += String.fromCharCode(byte);
        else {
          if (current.trim().length >= 4) runs.push(current.trim());
          current = '';
        }
      }
      if (current.trim().length >= 4) runs.push(current.trim());
      return runs.join('\n');
    }
    return file.text();
  }

  function save() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(state));
      byId('storage-error').hidden = true;
      return true;
    } catch {
      byId('storage-error').hidden = false;
      return false;
    }
  }

  function element(tag, content = '', className = '') {
    const node = document.createElement(tag);
    node.textContent = content;
    if (className) node.className = className;
    return node;
  }

  function button(content, className, action) {
    const control = element('button', content, className);
    control.type = 'button';
    control.addEventListener('click', action);
    return control;
  }

  function setMainMenu(open, restoreFocus = false) {
    mainNavigation.hidden = !open;
    menuToggle.setAttribute('aria-expanded', String(open));
    if (restoreFocus) menuToggle.focus();
  }

  menuToggle.addEventListener('click', () => setMainMenu(mainNavigation.hidden));
  document.addEventListener('click', (event) => {
    if (!mainNavigation.hidden && !menuShell.contains(event.target)) setMainMenu(false);
  });
  menuShell.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !mainNavigation.hidden) {
      event.preventDefault();
      setMainMenu(false, true);
    }
  });
  for (const link of mainNavigation.querySelectorAll('a')) {
    link.addEventListener('click', () => setMainMenu(false, link.hash === location.hash));
  }

  function showPage(moveFocus) {
    const requested = location.hash.slice(1);
    const viewingNotes = requested === 'character/notes' || requested === 'notes';
    const viewingBasics = requested === 'character' || requested === 'character/basics';
    const buildingRoll = requested === 'character/actions/new';
    const viewingActions = requested === 'character/actions' || buildingRoll;
    const onCharacter = viewingBasics || viewingActions || viewingNotes;
    const standalonePages = ['roller', 'specialty', 'themes', 'arena'];
    const page = onCharacter ? 'character' : standalonePages.includes(requested) ? requested : 'roller';
    for (const id of [...standalonePages, 'character']) byId(id).hidden = id !== page;
    if (page === 'arena' && !arenaLoaded) {
      const script = element('script');
      script.src = './arena.js?v=2026-pwa-2';
      script.addEventListener('error', () => {
        arenaLoaded = false;
        byId('arena-game').textContent = 'The arena could not load. Try opening it again.';
        script.remove();
      });
      arenaLoaded = true;
      document.head.append(script);
    }
    byId('notes').hidden = !viewingNotes;
    byId('character-basics').hidden = !viewingBasics;
    byId('character-actions').hidden = !viewingActions;
    byId('character-menu').toggleAttribute('data-current', onCharacter);
    const characterSection = viewingNotes ? 'character/notes' : viewingBasics ? 'character/basics' : viewingActions ? 'character/actions' : requested;
    for (const link of document.querySelectorAll('nav a')) {
      const currentHash = link.closest('.character-nav') ? `#${characterSection}` : `#${page}`;
      if (link.hash === currentHash) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }
    if (moveFocus) {
      setMainMenu(false);
      const heading = viewingNotes ? 'categories-heading' : viewingBasics ? 'basics-heading' : viewingActions ? 'saved-heading' : `${page}-heading`;
      byId(heading).focus();
    }
    if (buildingRoll && presetForm.hidden) openEditor(null);
  }

  function showResult(id, title, components) {
    const result = byId(id)?.querySelector('.result-content');
    if (!result) return;
    const { rows, total } = rollComponents(components);
    const summary = element('div', '', 'total');
    summary.append(element('div', title), element('strong', total));
    result.replaceChildren(summary);

    for (const { label, details, total: subtotal } of rows) {
      const row = element('div', '', 'result-row');
      const breakdown = element('div', label);
      breakdown.append(element('p', details.join(' · '), 'muted'));
      row.append(breakdown, element('strong', subtotal));
      result.append(row);
    }
  }

  function setCount(sides, count) {
    if (count < 0 || count > maximumDice) return;
    if (count) pool.set(sides, count);
    else pool.delete(sides);
    drawPool();
    byId('pool-update').textContent = `d${sides}: ${count} in the pool.`;
  }

  function drawPool() {
    const list = byId('pool');
    list.replaceChildren();
    for (const sides of dice) {
      const count = pool.get(sides);
      if (!count) continue;
      const row = element('div', '', 'pool-row');
      const controls = element('div', '', 'quantity');
      const remove = button('−', '', () => changeFromPool(sides, count - 1, 'remove'));
      const add = button('+', '', () => changeFromPool(sides, count + 1, 'add'));
      remove.id = `remove-${sides}`;
      add.id = `add-${sides}`;
      remove.setAttribute('aria-label', `Remove one d${sides}`);
      add.setAttribute('aria-label', `Add one d${sides}`);
      add.disabled = count >= maximumDice;
      controls.append(remove, element('output', count), add);
      row.append(element('strong', `d${sides}`), controls);
      list.append(row);
    }
    if (!pool.size) list.append(element('p', 'Choose a die above to get started.', 'muted'));
    byId('roll-pool').disabled = !pool.size;
    byId('clear-pool').disabled = !pool.size;
  }

  function changeFromPool(sides, count, action) {
    setCount(sides, count);
    const sameControl = byId(`${action}-${sides}`);
    const fallback = count ? byId(`remove-${sides}`) : byId(`pick-${sides}`);
    (sameControl && !sameControl.disabled ? sameControl : fallback).focus();
  }

  function drawPresets() {
    const list = byId('presets');
    list.replaceChildren();
    const { presets, initiative } = activeCharacter();
    if (Number.isInteger(initiative)) {
      const row = element('article', '', 'saved-row');
      const info = element('div');
      const modifier = initiative < 0 ? `−${Math.abs(initiative)}` : `+${initiative}`;
      info.append(element('h3', 'Initiative'), element('p', `1d20 ${modifier}`, 'muted'));
      const actions = element('div', '', 'actions initiative-actions');
      const roll = button('Roll', 'primary', () => showResult('character-result', 'Initiative', [
        { label: 'Initiative check', sides: 20, count: 1, modifier: initiative },
      ]));
      roll.setAttribute('aria-label', 'Roll initiative from Basics');
      const edit = element('a', 'Edit in Basics', 'quiet');
      edit.href = '#character/basics';
      actions.append(roll, edit);
      row.append(info, actions);
      list.append(row);
    }
    presets.forEach((preset, index) => {
      const type = savedRollType(preset);
      const hasAttack = type === 'attack' && Number.isInteger(preset.attackBonus);
      const damage = type === 'attack';
      const row = element('article', '', hasAttack ? 'saved-row has-attack' : 'saved-row');
      const info = element('div');
      info.append(element('h3', preset.name));
      const recipe = preset.parts.map(({ sides, count, modifier }) => {
        if (!count) return String(modifier);
        const adjustment = modifier ? (modifier < 0 ? `−${Math.abs(modifier)}` : `+${modifier}`) : '';
        return `${count}d${sides}${adjustment}`;
      });
      if (recipe.length) info.append(element('p', recipe.join(' · '), 'muted'));
      if (type === 'save') info.append(element('p', 'Saving throw', 'muted'));
      const actions = element('div', '', 'actions');
      const roll = button(damage ? 'Damage' : 'Roll', 'primary', () => {
        showResult('character-result', damage ? `${preset.name} damage` : preset.name, preset.parts);
      });
      const edit = button('Edit', 'quiet', () => openEditor(index));
      edit.id = `edit-preset-${index}`;
      roll.setAttribute('aria-label', `Roll ${preset.name}${damage ? ' damage' : ''}`);
      edit.setAttribute('aria-label', `Edit ${preset.name}`);
      if (hasAttack) {
        const attack = button('Attack', 'secondary', () => {
          showResult('character-result', `${preset.name} attack`, [
            { label: 'To hit', sides: 20, count: 1, modifier: preset.attackBonus },
          ]);
        });
        const modifier = preset.attackBonus;
        info.append(element('p', `Attack ${modifier < 0 ? '−' : '+'}${Math.abs(modifier)}`, 'muted'));
        attack.setAttribute('aria-label', `Attack with ${preset.name}`);
        actions.append(attack);
      }
      if (preset.parts.length) actions.append(roll);
      const remove = button('Delete', 'quiet delete-control', () => deletePreset(index));
      remove.setAttribute('aria-label', `Delete saved roll ${preset.name}`);
      actions.append(edit, remove);
      row.append(info, actions);
      if (preset.description?.trim()) {
        const description = element('details', '', 'action-description');
        const summary = element('summary', 'Description');
        summary.setAttribute('aria-label', `Description for ${preset.name}`);
        description.append(summary, element('p', preset.description, 'muted'));
        row.append(description);
      }
      list.append(row);
    });
    if (!presets.length && !Number.isInteger(initiative)) {
      list.append(element('p', 'Add a saved roll for a weapon, spell, skill check, or saving throw.', 'muted'));
    }
  }

  function addPart(part = { label: '', sides: '', count: '', modifier: '' }) {
    const fieldset = element('fieldset');
    const fields = element('div', '', 'part-fields');
    const label = element('input');
    label.name = 'label';
    label.maxLength = 60;
    label.placeholder = 'e.g. Slashing or Perception';
    label.value = part.label;
    const sides = element('select');
    sides.name = 'sides';
    sides.add(new Option('d20 (default)', ''));
    for (const die of dice) sides.add(new Option(`d${die}`, die));
    sides.value = part.sides;
    const count = numberField('count', part.count, 0, maximumDice, false);
    count.placeholder = '1';
    const modifier = numberField('modifier', part.modifier, -999, 999, false);
    modifier.placeholder = '0';
    const updateDie = () => { sides.disabled = count.value !== '' && Number(count.value) === 0; };
    count.addEventListener('input', updateDie);
    updateDie();
    for (const [caption, field] of [['Label', label], ['Number of dice', count], ['Die', sides], ['Modifier', modifier]]) {
      const fieldLabel = element('label', caption, field === label ? 'part-label' : '');
      fieldLabel.append(field);
      fields.append(fieldLabel);
    }
    const remove = button('Remove component', 'quiet', () => {
      fieldset.remove();
      updateParts();
      byId('add-part').focus();
    });
    fieldset.append(element('legend'), fields, remove);
    presetParts.append(fieldset);
    updateParts();
    return label;
  }

  function numberField(name, value, min, max, required = true) {
    const input = element('input');
    input.name = name;
    input.type = 'number';
    input.required = required;
    input.min = min;
    input.max = max;
    input.value = value;
    return input;
  }

  function updateParts() {
    const parts = [...presetParts.children];
    parts.forEach((part, index) => {
      part.querySelector('legend').textContent = `Component ${index + 1}`;
    });
  }

  function updatePresetType() {
    const isAttack = presetType.value === 'attack';
    byId('preset-attack-fields').hidden = !isAttack;
    attackBonus.disabled = !isAttack;
  }

  function deletePreset(index) {
    const { presets } = activeCharacter();
    const preset = presets[index];
    if (!preset || !window.confirm(`Delete the saved roll “${preset.name}”?`)) return;
    pushUndo(`delete ${preset.name}`);
    presets.splice(index, 1);
    save();
    drawPresets();
    resetCharacterResult();
    closeEditor(byId(`edit-preset-${Math.min(index, presets.length - 1)}`) ?? byId('new-preset'));
    byId('saved-update').textContent = `Deleted ${preset.name}.`;
  }

  function openEditor(index) {
    byId('delete-preset')?.remove();
    editing = index;
    const { presets } = activeCharacter();
    const preset = presets[index];
    byId('editor-heading').textContent = preset ? 'Edit saved roll' : 'New saved roll';
    presetForm.hidden = false;
    presetName.value = preset?.name ?? '';
    presetDescription.value = preset?.description ?? '';
    presetType.value = savedRollType(preset);
    attackBonus.value = preset?.attackBonus ?? '';
    updatePresetType();
    byId('editor-error').hidden = true;
    presetParts.replaceChildren();
    if (preset) preset.parts.forEach(addPart);
    else addPart({ label: '', sides: '', count: '', modifier: '' });
    if (preset) {
      const remove = button('Delete roll', 'quiet delete-control', () => deletePreset(index));
      remove.id = 'delete-preset';
      presetForm.querySelector('.actions').append(remove);
    }
    presetName.focus();
  }

  function closeEditor(focusTarget = byId('new-preset')) {
    byId('delete-preset')?.remove();
    presetForm.hidden = true;
    if (location.hash === '#character/actions/new') history.replaceState(history.state, '', '#character/actions');
    editing = null;
    focusTarget?.focus();
  }

  function svgNode(tag, attrs = {}) {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
    return el;
  }

  function dieGraphic(sides, face) {
    const die = element('span', '', `die-icon die-${sides}`);
    die.setAttribute('aria-hidden', 'true');
    const svg = svgNode('svg', { viewBox: '0 0 64 64', class: 'die-svg' });
    const poly = (points, fill, stroke = 'var(--die-edge)', width = 1.2) => svgNode('polygon', {
      points, fill, stroke, 'stroke-width': width, 'stroke-linejoin': 'round',
    });

    if (sides === 4) {
      svg.append(
        poly('32,4 37,47 4,56', 'var(--die-light)'),
        poly('32,4 60,56 37,47', 'var(--die-dark)'),
        poly('4,56 37,47 60,56', 'var(--die-deep)'),
        poly('32,9 35,45 10,52', 'var(--die-mid)', 'none', 0),
        svgNode('line', { x1: 32, y1: 4, x2: 37, y2: 47, stroke: '#ffffff80', 'stroke-width': 1.4 }),
      );
    } else if (sides === 6) {
      svg.append(
        poly('19,6 54,6 45,17 10,17', 'var(--die-light)'),
        poly('10,17 45,17 45,55 10,55', 'var(--die-mid)'),
        poly('45,17 54,6 54,44 45,55', 'var(--die-deep)'),
        poly('12,19 43,19 12,48', 'var(--die-light)', 'none', 0),
        svgNode('rect', { x: 10, y: 17, width: 35, height: 38, fill: 'none', stroke: 'var(--die-edge)', 'stroke-width': 1.2 }),
      );
      svg.children[3].setAttribute('opacity', '0.24');
    } else if (sides === 8) {
      svg.append(
        poly('32,3 6,36 16,40', 'var(--die-light)'),
        poly('32,3 58,36 48,40', 'var(--die-dark)'),
        poly('6,36 16,40 32,61', 'var(--die-dark)'),
        poly('48,40 58,36 32,61', 'var(--die-deep)'),
        poly('16,40 48,40 32,61', 'var(--die-deep)'),
        poly('32,3 48,40 16,40', 'var(--die-mid)'),
        poly('32,6 32,39 18,39', 'var(--die-light)', 'none', 0),
      );
      svg.children[6].setAttribute('opacity', '0.22');
    } else if (sides === 10) {
      svg.append(
        poly('32,3 16,35 4,38 9,22', 'var(--die-light)'),
        poly('32,3 55,22 60,38 48,35', 'var(--die-dark)'),
        poly('4,38 16,35 32,47 32,61', 'var(--die-dark)'),
        poly('60,38 32,61 32,47 48,35', 'var(--die-deep)'),
        poly('32,3 48,35 32,47 16,35', 'var(--die-mid)'),
        poly('32,5 32,45 18,35', 'var(--die-light)', 'none', 0),
      );
      svg.children[5].setAttribute('opacity', '0.22');
    } else if (sides === 12) {
      svg.append(
        poly('32,16 17,27 3,32 8,15 23,5', 'var(--die-light)'),
        poly('32,16 23,5 41,5 56,15 47,27', 'var(--die-light)'),
        poly('47,27 56,15 61,32 55,49 41,45', 'var(--die-dark)'),
        poly('41,45 55,49 41,59 23,59 9,49 23,45', 'var(--die-deep)'),
        poly('17,27 23,45 9,49 3,32', 'var(--die-dark)'),
        poly('32,16 47,27 41,45 23,45 17,27', 'var(--die-mid)'),
      );
    } else if (sides === 20) {
      for (const [points, fill] of [
        ['32,3 7,17 32,16', 'var(--die-light)'], ['32,3 57,17 32,16', 'var(--die-light)'],
        ['7,17 32,16 16,43', 'var(--die-light)'], ['57,17 32,16 48,43', 'var(--die-dark)'],
        ['7,17 7,47 16,43', 'var(--die-dark)'], ['57,17 57,47 48,43', 'var(--die-deep)'],
        ['7,47 16,43 32,61', 'var(--die-dark)'], ['16,43 48,43 32,61', 'var(--die-deep)'],
        ['48,43 57,47 32,61', 'var(--die-deep)'], ['32,16 48,43 16,43', 'var(--die-mid)'],
      ]) svg.append(poly(points, fill));
    } else {
      // Ball-like Zocchihedron 100-sided sphere with dimpled geodesic facets and specular gleam.
      svg.append(
        svgNode('circle', { cx: 32, cy: 32, r: 28, fill: 'var(--die-deep)', stroke: 'var(--die-edge)', 'stroke-width': 1.3 }),
        svgNode('circle', { cx: 30, cy: 30, r: 25, fill: 'var(--die-dark)' }),
        svgNode('circle', { cx: 28, cy: 27, r: 21, fill: 'var(--die-mid)' }),
        svgNode('ellipse', { cx: 23, cy: 19, rx: 12, ry: 8, fill: 'var(--die-light)', opacity: 0.65, transform: 'rotate(-24 23 19)' }),
        svgNode('ellipse', { cx: 32, cy: 32, rx: 27.5, ry: 11, fill: 'none', stroke: 'var(--die-edge)', 'stroke-width': 0.85, opacity: 0.55 }),
        svgNode('ellipse', { cx: 32, cy: 32, rx: 11, ry: 27.5, fill: 'none', stroke: 'var(--die-edge)', 'stroke-width': 0.85, opacity: 0.55 }),
        svgNode('ellipse', { cx: 32, cy: 32, rx: 22, ry: 22, fill: 'none', stroke: 'var(--die-edge)', 'stroke-width': 0.8, 'stroke-dasharray': '4 3', opacity: 0.6 }),
      );
      for (let i = 0; i < 12; i += 1) {
        const angle = (i * Math.PI) / 6;
        svg.append(svgNode('circle', {
          cx: (32 + Math.cos(angle) * 21.5).toFixed(1),
          cy: (32 + Math.sin(angle) * 21.5).toFixed(1),
          r: 2.3,
          fill: i >= 7 && i <= 10 ? 'var(--die-light)' : 'var(--die-deep)',
          stroke: 'var(--die-edge)',
          'stroke-width': 0.6,
          opacity: 0.65,
        }));
      }
      svg.append(
        svgNode('circle', { cx: 32, cy: 32, r: 13.5, fill: 'var(--die-mid)', stroke: '#ffffff75', 'stroke-width': 1.2 }),
        svgNode('ellipse', { cx: 21, cy: 14, rx: 5.5, ry: 2.6, fill: '#ffffff', opacity: 0.48, transform: 'rotate(-28 21 14)' }),
      );
    }
    die.append(svg, element('span', face, 'die-number'));
    return die;
  }

  function dieButton(sides, label, action) {
    const picker = button('', '', action);
    picker.setAttribute('aria-label', label);
    picker.append(dieGraphic(sides, String(sides)), element('span', `d${sides}`));
    return picker;
  }

  const modes = ['advantage', 'disadvantage'];
  let specialtyMode = 'advantage';
  for (const mode of modes) {
    byId(`${mode}-mode`).addEventListener('click', () => {
      specialtyMode = mode;
      for (const choice of modes) byId(`${choice}-mode`).setAttribute('aria-pressed', String(choice === mode));
    });
  }

  function showSpecialtyRoll(sides) {
    const { values, kept, tied } = rollTwice(sides, specialtyMode);
    const modeName = specialtyMode === 'advantage' ? 'Advantage' : 'Disadvantage';
    const summary = element('div', '', 'total');
    summary.append(element('div', `${modeName} · d${sides}`), element('strong', kept), element('div', tied ? 'Tie · same result on both dice' : 'Kept result'));
    const comparison = element('div', '', 'roll-comparison');
    values.forEach((value, index) => {
      const keptDie = value === kept;
      const card = element('div', '', keptDie ? 'compared-die kept-die' : 'compared-die');
      const outcome = tied ? 'Tied' : keptDie ? 'Kept' : 'Dropped';
      card.append(dieGraphic(sides, value), element('span', `Die ${index + 1}: ${value}`), element('strong', outcome));
      comparison.append(card);
    });
    byId('specialty-result').replaceChildren(summary, comparison);
  }

  for (const sides of dice) {
    const picker = dieButton(sides, `Add d${sides} to pool`, () => setCount(sides, (pool.get(sides) ?? 0) + 1));
    picker.id = `pick-${sides}`;
    byId('dice-picker').append(picker);
    byId('specialty-picker').append(dieButton(sides, `Roll d${sides} twice`, () => showSpecialtyRoll(sides)));
  }

  byId('clear-pool').addEventListener('click', () => {
    pool.clear();
    drawPool();
    byId('pool-update').textContent = 'Dice pool cleared.';
    byId(`pick-${dice[0]}`).focus();
  });
  byId('roll-pool').addEventListener('click', () => {
    const components = dice.filter((sides) => pool.has(sides)).map((sides) => ({
      label: `d${sides}`, sides, count: pool.get(sides), modifier: 0,
    }));
    showResult('quick-result', 'Total', components);
  });

  presetType.addEventListener('change', updatePresetType);
  byId('new-preset').addEventListener('click', () => openEditor(null));
  byId('cancel-preset').addEventListener('click', () => closeEditor(byId(`edit-preset-${editing}`) ?? byId('new-preset')));
  byId('add-part').addEventListener('click', () => addPart().focus());
  presetForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = presetName.value.trim();
    if (!name) {
      const error = byId('editor-error');
      error.textContent = 'Enter a name for this roll.';
      error.hidden = false;
      presetName.focus();
      return;
    }
    const type = presetType.value;
    const hasAttack = type === 'attack' && attackBonus.value !== '';
    const parts = [...presetParts.children].map((part) => {
      const fields = [...part.querySelectorAll('[name]')];
      return savedRollPart(Object.fromEntries(fields.map((field) => [field.name, field.value])));
    }).filter(Boolean);
    if (!parts.length && !hasAttack) {
      const error = byId('editor-error');
      error.textContent = 'Add a dice component or fixed value before saving.';
      error.hidden = false;
      return;
    }
    const { presets } = activeCharacter();
    const index = editing ?? presets.length;
    pushUndo(editing === null ? `add ${name}` : `edit ${presets[editing]?.name ?? name}`);
    const preset = { name, type, description: presetDescription.value.trim(), parts };
    if (hasAttack) preset.attackBonus = attackBonus.valueAsNumber;
    presets[index] = preset;
    save();
    drawPresets();
    closeEditor(byId(`edit-preset-${index}`));
    byId('saved-update').textContent = `Saved ${name}.`;
  });

  const categoryForm = byId('category-form');
  const categoryName = byId('category-name');
  const newCategory = byId('new-category');
  const noteInput = byId('character-notes');
  const notesStatus = byId('notes-status');

  function drawNotes() {
    const list = byId('note-categories');
    const character = activeCharacter();
    list.replaceChildren();
    character.noteCategories.forEach((category, index) => {
      const item = element('li');
      const categoryButton = button(category.name, 'category-button', () => {
        if (character.activeCategory === index) return;
        character.activeCategory = index;
        save();
        drawNotes();
        byId(`category-${index}`).focus();
      });
      categoryButton.id = `category-${index}`;
      if (character.activeCategory === index) categoryButton.setAttribute('aria-current', 'true');
      item.append(categoryButton);
      list.append(item);
    });
    const category = character.noteCategories[character.activeCategory];
    byId('active-category-heading').textContent = category.name;
    noteInput.value = category.text;
    notesStatus.textContent = 'Saves as you type.';
  }

  function setCategoryForm(open, moveFocus = true) {
    categoryForm.hidden = !open;
    newCategory.setAttribute('aria-expanded', String(open));
    categoryForm.reset();
    categoryName.setCustomValidity('');
    if (moveFocus) (open ? categoryName : newCategory).focus();
  }

  function saveNote(announce) {
    const character = activeCharacter();
    character.noteCategories[character.activeCategory].text = noteInput.value;
    if (!save()) notesStatus.textContent = 'Saved for this session.';
    else notesStatus.textContent = announce ? 'Note saved.' : 'Saves as you type.';
  }

  noteInput.addEventListener('input', () => saveNote(false));
  byId('note-form').addEventListener('submit', (event) => {
    event.preventDefault();
    saveNote(true);
  });
  newCategory.addEventListener('click', () => setCategoryForm(categoryForm.hidden));
  byId('cancel-category').addEventListener('click', () => setCategoryForm(false));
  categoryName.addEventListener('input', () => categoryName.setCustomValidity(''));
  categoryForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const character = activeCharacter();
    const name = categoryName.value.trim();
    const exists = character.noteCategories.some((category) => category.name.toLowerCase() === name.toLowerCase());
    if (!name || exists) {
      categoryName.setCustomValidity(name ? 'This category already exists.' : 'Enter a category name.');
      categoryName.reportValidity();
      return;
    }
    character.activeCategory = character.noteCategories.push({ name, text: '' }) - 1;
    save();
    drawNotes();
    setCategoryForm(false);
    noteInput.focus();
  });

  const newCharacterButton = byId('new-character');
  const newCharacterForm = byId('new-character-form');
  const newCharacterName = byId('new-character-name');
  const basicFields = [
    ['character-name', 'name'], ['character-details', 'details'], ['character-species', 'species'],
  ];
  const combatFields = [['character-armor-class', 'armorClass'], ['character-initiative', 'initiative']];

  for (const [id, key] of basicFields) {
    const input = byId(id);
    input.addEventListener('input', () => {
      activeCharacter()[key] = input.value;
      if (key === 'name') drawCharacters();
      save();
    });
  }

  function saveNumericField(input, assign) {
    input.addEventListener('input', () => {
      if (!input.validity.valid) return;
      assign(input.value === '' ? null : input.valueAsNumber);
      save();
    });
  }

  for (const [id, key] of combatFields) {
    saveNumericField(byId(id), (value) => {
      activeCharacter()[key] = value;
      if (key === 'initiative') drawPresets();
    });
  }

  const scoreFields = new Map();
  for (const name of abilities) {
    const input = numberField(name.toLowerCase(), '', 0, 99, false);
    const label = element('label', name);
    label.append(input);
    byId('ability-scores').append(label);
    scoreFields.set(name, input);
    saveNumericField(input, (value) => { activeCharacter().scores[name] = value; });
  }

  function drawSkills(focusIndex) {
    const { skills } = activeCharacter();
    const list = byId('skills-list');
    list.replaceChildren();
    skills.forEach((skill, index) => {
      const row = element('fieldset', '', 'skill-row');
      const title = element('legend', `Skill ${index + 1}`);
      const nameLabel = element('label', 'Skill name');
      const name = element('input');
      name.maxLength = 60;
      name.placeholder = 'e.g. Perception';
      name.value = skill.name;
      name.addEventListener('input', () => {
        skill.name = name.value;
        save();
      });
      nameLabel.append(name);
      const modifierLabel = element('label', 'Modifier');
      const modifier = numberField('modifier', skill.modifier ?? '', -999, 999, false);
      saveNumericField(modifier, (value) => { skill.modifier = value; });
      modifierLabel.append(modifier);
      const remove = button('Remove', 'quiet', () => {
        pushUndo(`remove skill ${skill.name || index + 1}`);
        skills.splice(index, 1);
        save();
        drawSkills();
        byId('add-skill').focus();
      });
      remove.setAttribute('aria-label', `Remove skill ${index + 1}`);
      row.append(title, nameLabel, modifierLabel, remove);
      list.append(row);
      if (index === focusIndex) name.focus();
    });
    if (!skills.length) list.append(element('p', 'Add the skills you want handy, such as Perception or Stealth.', 'muted'));
  }

  byId('add-skill').addEventListener('click', () => {
    const index = activeCharacter().skills.push({ name: '', modifier: null }) - 1;
    save();
    drawSkills(index);
  });

  function drawCharacters() {
    for (const listId of ['character-list', 'menu-characters']) {
      const list = byId(listId);
      const inMenu = listId === 'menu-characters';
      list.replaceChildren();
      state.characters.forEach((character, index) => {
        const item = element('li');
        const name = character.name.trim() || `Unnamed character ${index + 1}`;
        const control = button(name, 'character-button', () => {
          if (index !== state.selectedCharacter) selectCharacter(index);
          openCharacterBasics();
          byId(`select-character-${index}`).focus();
        });
        if (!inMenu) control.id = `select-character-${index}`;
        if (index === state.selectedCharacter) control.setAttribute('aria-current', 'true');
        item.append(control);
        list.append(item);
      });
    }
  }

  function applyCharacterImport(parsed, filename) {
    const character = activeCharacter();
    const added = [];
    if (parsed.fields.name && !character.name.trim()) { character.name = parsed.fields.name; added.push('name'); }
    if (parsed.fields.details && !character.details.trim()) { character.details = parsed.fields.details; added.push('class'); }
    if (parsed.fields.species && !character.species.trim()) { character.species = parsed.fields.species; added.push('species'); }
    if (Number.isInteger(parsed.fields.armorClass) && character.armorClass === null) { character.armorClass = parsed.fields.armorClass; added.push('AC'); }
    if (Number.isInteger(parsed.fields.initiative) && character.initiative === null) { character.initiative = parsed.fields.initiative; added.push('Initiative'); }
    let scoreCount = 0;
    for (const [ability, value] of Object.entries(parsed.scores)) {
      if (character.scores[ability] == null) { character.scores[ability] = value; scoreCount += 1; }
    }
    if (scoreCount) added.push(`${scoreCount} ability ${scoreCount === 1 ? 'score' : 'scores'}`);
    let skillCount = 0;
    for (const skill of parsed.skills) {
      if (!character.skills.some((s) => s.name.toLowerCase() === skill.name.toLowerCase())) {
        character.skills.push(skill);
        skillCount += 1;
      }
    }
    if (skillCount) added.push(`${skillCount} ${skillCount === 1 ? 'skill' : 'skills'}`);
    let presetCount = 0;
    for (const preset of parsed.presets) {
      const existingIndex = character.presets.findIndex((p) => p.name.toLowerCase() === preset.name.toLowerCase());
      if (existingIndex >= 0) character.presets[existingIndex] = preset;
      else character.presets.push(preset);
      presetCount += 1;
    }
    if (presetCount) added.push(`${presetCount} saved ${presetCount === 1 ? 'roll' : 'rolls'}`);
    if (parsed.rawText) {
      const catName = `Imported: ${filename}`.slice(0, 60);
      const existingCat = character.noteCategories.find((c) => c.name.toLowerCase() === catName.toLowerCase());
      if (existingCat) existingCat.text = parsed.rawText;
      else character.noteCategories.push({ name: catName, text: parsed.rawText });
      added.push('notes');
    }
    return added;
  }

  function formatFileSize(bytes) {
    if (!Number.isFinite(bytes)) return '';
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  async function drawCharacterFiles() {
    const list = byId('character-files-list');
    if (!list) return;
    for (const url of fileObjectUrls) URL.revokeObjectURL(url);
    fileObjectUrls = [];
    list.replaceChildren();
    const character = activeCharacter();
    const attachments = character.attachments ??= [];
    if (!attachments.length) {
      list.append(element('p', 'No files attached yet. Upload a character sheet (.txt, .doc, .docx, .pdf) or portrait image.', 'muted'));
      return;
    }
    for (const [index, fileMeta] of attachments.entries()) {
      const card = element('article', '', 'character-file-card');
      const isImage = fileMeta.type?.startsWith('image/') || /\.(png|jpe?g|webp|gif|bmp)$/i.test(fileMeta.name);
      card.append(element('h3', fileMeta.name), element('p', `${fileMeta.type || 'File'} · ${formatFileSize(fileMeta.size)}`, 'muted'));
      const blob = await getStoredFile(fileMeta.id);
      if (blob && isImage) {
        const url = URL.createObjectURL(blob);
        fileObjectUrls.push(url);
        const img = document.createElement('img');
        img.src = url;
        img.alt = fileMeta.name;
        img.className = 'character-file-thumb';
        card.append(img);
      } else if (!blob) {
        card.append(element('p', 'File preview unavailable (stored in another browser or cleared storage).', 'muted'));
      }
      const actions = element('div', '', 'actions');
      if (blob) {
        actions.append(button('Open / download', 'secondary', () => {
          const url = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = url;
          link.download = fileMeta.name;
          link.target = '_blank';
          link.click();
          setTimeout(() => URL.revokeObjectURL(url), 10000);
        }));
      }
      actions.append(button('Remove', 'quiet delete-control', () => {
        pushUndo(`remove file ${fileMeta.name}`);
        character.attachments.splice(index, 1);
        save();
        drawCharacterFiles();
        byId('import-status').textContent = `Removed ${fileMeta.name}.`;
      }));
      card.append(actions);
      list.append(card);
    }
  }

  byId('character-file-input')?.addEventListener('change', async (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    const status = byId('import-status');
    status.textContent = `Reading ${file.name}…`;
    const fileId = `file-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const persisted = await saveStoredFile(fileId, file);
    let extracted = '';
    try {
      extracted = await extractTextFromFile(file);
    } catch {
      extracted = '';
    }
    pushUndo(`import ${file.name}`);
    const character = activeCharacter();
    (character.attachments ??= []).push({
      id: fileId, name: file.name, type: file.type || '', size: file.size, addedAt: new Date().toISOString(),
    });
    const isImage = file.type.startsWith('image/') || /\.(png|jpe?g|webp|gif|bmp)$/i.test(file.name);
    if (isImage) {
      save();
      drawCharacter();
      status.textContent = `Saved image “${file.name}”${persisted ? ' in this browser' : ' for this session'}.`;
      return;
    }
    const parsed = parseCharacterImport(extracted);
    const added = applyCharacterImport(parsed, file.name);
    save();
    drawCharacter();
    status.textContent = added.length
      ? `Saved “${file.name}” and imported ${added.join(', ')}. Use Undo if you want to revert.`
      : `Saved “${file.name}”${persisted ? ' in this browser' : ' for this session'} (no selectable text found to auto-fill).`;
  });

  function drawCharacter() {
    const character = activeCharacter();
    for (const [id, key] of [...basicFields, ...combatFields]) byId(id).value = character[key] ?? '';
    for (const [name, input] of scoreFields) input.value = character.scores[name] ?? '';
    drawCharacters();
    drawPresets();
    drawNotes();
    drawSkills();
    drawCharacterFiles();
    updateUndoControl();
  }

  function resetCharacterResult() {
    byId('character-result').querySelector('.result-content').replaceChildren(
      element('p', 'Choose a saved roll to see its result.', 'empty-result'),
    );
  }

  function selectCharacter(index) {
    state.selectedCharacter = index;
    save();
    closeEditor(null);
    setCategoryForm(false, false);
    resetCharacterResult();
    drawCharacter();
  }

  byId('delete-character').addEventListener('click', () => {
    const index = state.selectedCharacter;
    const name = activeCharacter().name.trim() || `Unnamed character ${index + 1}`;
    if (!window.confirm(`Delete “${name}” and all of their saved rolls and notes?`)) return;
    pushUndo(`delete ${name}`);
    state.characters.splice(index, 1);
    if (!state.characters.length) state.characters.push(createCharacter());
    if (!newCharacterForm.hidden) setNewCharacterForm(false);
    selectCharacter(Math.min(index, state.characters.length - 1));
    byId('character-update').textContent = `Deleted ${name}.`;
    byId(`select-character-${state.selectedCharacter}`).focus();
  });

  function setNewCharacterForm(open) {
    newCharacterForm.hidden = !open;
    newCharacterButton.setAttribute('aria-expanded', String(open));
    newCharacterForm.reset();
    newCharacterName.setCustomValidity('');
    (open ? newCharacterName : newCharacterButton).focus();
  }

  function openCharacterBasics() {
    setMainMenu(false);
    if (byId('character').hidden || byId('character-basics').hidden) {
      history.pushState(null, '', '#character/basics');
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    }
  }

  byId('menu-new-character').addEventListener('click', () => {
    openCharacterBasics();
    setNewCharacterForm(true);
  });
  newCharacterButton.addEventListener('click', () => {
    if (newCharacterForm.hidden) openCharacterBasics();
    setNewCharacterForm(newCharacterForm.hidden);
  });
  byId('cancel-character').addEventListener('click', () => setNewCharacterForm(false));
  newCharacterName.addEventListener('input', () => newCharacterName.setCustomValidity(''));
  newCharacterForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = newCharacterName.value.trim();
    if (!name) {
      newCharacterName.setCustomValidity('Enter a character name.');
      newCharacterName.reportValidity();
      return;
    }
    pushUndo(`create ${name}`);
    const index = state.characters.push(createCharacter({ name })) - 1;
    setNewCharacterForm(false);
    selectCharacter(index);
    openCharacterBasics();
    byId('character-details').focus();
  });

  const backupStatus = byId('backup-status');

  byId('export-backup')?.addEventListener('click', () => {
    const storage = {};
    try {
      for (const key of backupKeys) {
        const raw = localStorage.getItem(key);
        if (raw === null) continue;
        if (key === 'adventurers-dice-theme') storage[key] = raw;
        else {
          try { storage[key] = JSON.parse(raw); } catch { storage[key] = raw; }
        }
      }
    } catch {
      if (backupStatus) backupStatus.textContent = 'Could not read browser storage to export a backup.';
      return;
    }
    const payload = {
      app: 'Are You Bored Dice Roller',
      version: 1,
      exportedAt: new Date().toISOString(),
      storage,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `are-you-bored-backup-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
    if (backupStatus) backupStatus.textContent = 'Backup exported as JSON.';
  });

  byId('import-backup-input')?.addEventListener('change', async (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    let rawText;
    try {
      rawText = await file.text();
    } catch {
      if (backupStatus) backupStatus.textContent = 'Could not read that backup file.';
      return;
    }
    const entries = parseBackupPayload(rawText);
    if (!entries) {
      if (backupStatus) backupStatus.textContent = 'Invalid backup file. Choose a JSON backup exported from Are You Bored Dice Roller.';
      return;
    }
    const labels = [];
    if (entries['adventurers-dice-v1']) labels.push('characters, rolls, and notes');
    if (entries['adventurers-dice-arena-v1']) labels.push('Are You Bored? arena progress');
    if (entries['adventurers-dice-theme']) labels.push('theme');
    if (!window.confirm(`Overwrite your current ${labels.join(', ')} with “${file.name}”?`)) {
      if (backupStatus) backupStatus.textContent = 'Backup import canceled.';
      return;
    }
    try {
      for (const [key, value] of Object.entries(entries)) localStorage.setItem(key, value);
    } catch {
      byId('storage-error').hidden = false;
      if (backupStatus) backupStatus.textContent = 'Could not write backup to browser storage.';
      return;
    }
    location.reload();
  });

  window.addEventListener('hashchange', () => showPage(true));
  showPage(false);
  drawPool();
  drawCharacter();
}
