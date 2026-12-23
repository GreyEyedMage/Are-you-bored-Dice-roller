'use strict';

// Keep aligned with ?v= cache-busting tags in index.html and app.js.
const arenaAssetVersion = '2026-pwa-2';

const arenaStats = [
  { key: 'power', name: 'Power', detail: 'Stronger strikes. Stagger can trigger every three rounds, or every five against undead bosses.', perks: ['Strong Strikes have a 40% chance to halve the next enemy Quick Strike.', 'The stagger chance rises to 70%.', 'Strong Strikes always stagger when stagger is ready.', 'Stagger cancels the next enemy Quick Strike.'] },
  { key: 'speed', name: 'Speed', detail: 'Act first against more enemies. Every 3 Speed adds +1 to your attack rolls.', perks: ['A landed Strike has a 20% chance to trigger a lighter follow-up.', 'The follow-up chance rises to 40%.', 'The follow-up chance rises to 55%.', 'The follow-up chance rises to 70%.'] },
  { key: 'defense', name: 'Defense', detail: 'Take less damage.', perks: ['Guard has a 15% chance to block all damage.', 'The Perfect Block chance rises to 30%.', 'The Perfect Block chance rises to 40%.', 'The Perfect Block chance rises to 50%.'] },
  { key: 'vitality', name: 'Vitality', detail: 'More maximum health.', perks: ['Survive a knockout blow with 1 HP once per fight.', 'Second Wind leaves you with 15% of your maximum HP.', 'Second Wind leaves you with 25% of your maximum HP.', 'Second Wind leaves you with 40% of your maximum HP.'] },
  { key: 'technique', name: 'Technique', detail: 'Stronger Special Attack.', perks: ['Special Attack has a 30% chance to swing twice.', 'Special Attack rolls for one to three swings. Triple swings happen 15% of the time.', 'Triple swings happen 25% of the time.', 'Triple swings happen 40% of the time.'] },
  { key: 'recovery', name: 'Recovery', detail: 'Shorter Special Attack cooldown.' },
  { key: 'luck', name: 'Luck', detail: 'Better odds of higher-tier rewards up to level 25.', perks: ['Turns a setback roll into a positive reward.', 'Your third reward has at least a 40% chance to be Uncommon or better.', 'Your third reward is guaranteed to be Uncommon or better.', 'Your third reward favors available gear upgrades while preserving high-rarity drops.'] },
];
const perkThresholds = [5, 10, 15, 20, 25, 30, 35, 40];
const maxLuck = 25;
const latePerks = {
  power: ['Strong Strikes deal 2 extra damage.', 'Strong Strikes deal 4 extra damage.', 'Strong Strikes deal 6 extra damage.', 'Strong Strikes deal 8 extra damage.'],
  speed: ['Strike follow-up chance rises to 75%.', 'Strike follow-up chance rises to 80%.', 'Strike follow-up chance rises to 85%.', 'Strike follow-up chance rises to 90%.'],
  defense: ['Perfect Block chance rises to 54%.', 'Perfect Block chance rises to 58%.', 'Perfect Block chance rises to 62%.', 'Perfect Block chance rises to 66%.'],
  vitality: ['Second Wind restores 45% of maximum HP.', 'Second Wind restores 50% of maximum HP.', 'Second Wind restores 55% of maximum HP.', 'Second Wind restores 60% of maximum HP.'],
  technique: ['Triple Special Attack swings happen 44% of the time.', 'Triple swings happen 48% of the time.', 'Triple swings happen 52% of the time.', 'Triple swings happen 56% of the time.'],
  luck: ['Luck maxes out. Extra Luck from rewards becomes spendable stat points.'],
};
for (const { key, perks } of arenaStats) if (perks) perks.push(...latePerks[key]);
const clearBonuses = [
  { id: 'treasure', name: 'Treasure Hunter', detail: 'Specialty gear drops twice as often.' },
  { id: 'training', name: 'Head Start', detail: 'Begin with eight stat points instead of four.' },
  { id: 'equipment', name: 'Armed from Day One', detail: 'Begin with a Rusty Axe.' },
];
const starterProcChance = .07;
const tetanusDamage = 7;
const bossRewards = [
  { wins: 5, choices: [
    { id: 'rusty-axe', name: 'Rusty Axe', detail: `Landed hits have a 7% chance to inflict Tetanus. It deals ${tetanusDamage} poison damage each round for the rest of the fight.` },
    { id: 'battered-shield', name: 'Battered Shield', detail: 'While guarding, you have a 7% chance to deflect a hit and reflect its damage back at the challenger.' },
  ] },
  { wins: 10, choices: [
    { id: 'commanders-drill', name: 'Commander’s Drill', detail: 'Guard charges your next two landed attacks. Each deals up to 8 extra counterattack damage.' },
    { id: 'shamans-charm', name: 'Shaman’s Charm', detail: 'Each potion wards you against the next damaging hit.' },
  ] },
  { wins: 15, choices: [
    { id: 'tiger-talisman', name: 'Tiger Talisman', detail: 'Each Strike or Special Attack has a 10% chance to summon a spirit tiger for a second attack.' },
    { id: 'ironclaw-tunic', name: 'Iron Claw Tunic', detail: 'Whenever you take damage from a hit, the thorned hide deals up to 3 damage back.' },
  ] },
];

const livingChallengers = [
  { name: 'Slym', quip: 'No spine. Plenty of nerve.', shape: 'slime', color: 19, heavyEvery: 5, pattern: ['strike', 'strike', 'strike', 'open'] },
  { name: 'Sweet Pink Dire Rat', quip: 'Brought you cheese. Still expects a fair fight.', shape: 'rat', color: 18, detail: 'pink', heavyEvery: 6, pattern: ['strike', 'strike', 'open', 'strike', 'strike'] },
  { name: 'Angry Stick', quip: 'It would like a word about the lunges.', shape: 'stick', color: 28, heavyEvery: 7, pattern: ['strike', 'guard', 'strike', 'strike', 'open'] },
  { name: 'Goblin with a Broken Leg', quip: 'The medic said to stay off it. So he brought his battle wheelchair.', shape: 'fighter', color: 19, detail: 'splint', heavyEvery: 8, pattern: ['strike', 'guard', 'strike', 'guard', 'open'] },
  { name: 'Goblin Fighter', quip: 'Three potions and a remarkably thick skull.', shape: 'fighter', color: 22, detail: 'champion', heavyName: 'Shield Slam', heavyEvery: 5, pattern: ['strike', 'strike', 'strike', 'guard', 'strike', 'open'] },
  { name: 'One-Armed Goblin', quip: 'Two good legs and one very busy arm.', shape: 'fighter', color: 21, detail: 'one-arm', heavyEvery: 7, pattern: ['guard', 'strike', 'strike', 'strike', 'open'] },
  { name: 'Fully Healthy Goblin', quip: 'Cleared for combat. Finally, the paperwork paid off.', shape: 'fighter', color: 22, heavyEvery: 5, pattern: ['strike', 'strike', 'guard', 'open', 'strike'] },
  { name: 'Sentient Rock', quip: 'It took your last comment for granite.', shape: 'rock', color: 7, heavyEvery: 10, pattern: ['guard', 'strike', 'guard', 'strike', 'open'] },
  { name: 'Goblin Commander', quip: 'Commands one goblin. It’s himself.', shape: 'fighter', color: 24, detail: 'helmet', heavyEvery: 6, pattern: ['guard', 'strike', 'guard', 'open', 'strike'] },
  { name: 'Goblin Shaman', quip: 'Has a staff meeting scheduled for your forehead.', shape: 'fighter', color: 17, detail: 'staff', heavyName: 'Skylight Hex', heavyEvery: 7, pattern: ['strike', 'guard', 'strike', 'strike', 'open'] },
  { name: 'Goblin in Wool Socks', quip: 'He shuffled across the rug just for you.', shape: 'fighter', color: 24, detail: 'socks', heavyName: 'Static Shock', heavyExtra: 4, heavyEvery: 8, pattern: ['strike', 'guard', 'strike', 'open', 'strike'] },
  { name: 'Spicy Frog', quip: 'Ask for mild. It will take that personally.', shape: 'frog', color: 19, strikeName: 'Chili Splash', heavyName: 'Extra-Hot Chili Splash', heavyExtra: 3, heavyEvery: 5, pattern: ['strike', 'strike', 'strike', 'guard', 'open'] },
  { name: 'Giant White Spider', quip: 'Eight legs. Still steps on your toes.', shape: 'spider', color: 44, heavyName: 'Silk Lash', heavyEvery: 8, pattern: ['strike', 'strike', 'open', 'guard', 'strike'] },
  { name: 'Horrible Singing Coworker', quip: 'He has discovered a second verse.', shape: 'fighter', color: 13, detail: 'singer', heavyName: 'Unrequested Encore', heavyEvery: 6, pattern: ['guard', 'strike', 'strike', 'strike', 'open'] },
  { name: 'Three-Headed Tiger', quip: 'Three opinions about dinner. All of them are you.', shape: 'tiger', color: 27, heavyName: 'Triple Pounce', heavyEvery: 5, pattern: ['strike', 'open', 'strike', 'strike', 'strike'] },
  { name: 'Iron-Clawed Bear', quip: 'Nobody volunteered to trim them.', shape: 'bear', color: 12, heavyEvery: 7, pattern: ['guard', 'strike', 'open', 'strike', 'strike'] },
  { name: 'Hobgoblin Grunt', quip: 'He was told this was a desk job.', shape: 'fighter', color: 30, detail: 'crest', heavyEvery: 6, pattern: ['guard', 'strike', 'strike', 'guard', 'strike'] },
  { name: 'Ogre Gatekeeper', quip: 'His key is a very large rock.', shape: 'ogre', color: 28, heavyEvery: 9, pattern: ['strike', 'strike', 'guard', 'strike', 'strike', 'open'] },
  { name: 'Royal Hobgoblin Guard', quip: 'The interview process was mostly standing still.', shape: 'fighter', color: 29, detail: 'shield', heavyEvery: 7, pattern: ['guard', 'strike', 'guard', 'open', 'strike'] },
  { name: 'Enraged GM', quip: 'Roll initiative. At the table.', shape: 'dm', color: 35, heavyName: 'Rocks Fall', heavyEvery: 7, pattern: ['guard', 'strike', 'strike', 'open', 'strike'] },
];
const normalFightCount = livingChallengers.length;
const undeadSpecialNames = {
  champion: 'Bone Rattle', staff: 'Grave Ray', tiger: 'Wraith Pounce', dm: 'Fallen Stars',
};
const challengers = livingChallengers.concat(livingChallengers.map((foe) => ({
  ...foe, undead: true, name: `Undead ${foe.name}`, quip: 'Back for another round.',
  heavyName: undeadSpecialNames[foe.detail] ?? undeadSpecialNames[foe.shape] ?? foe.heavyName,
})));
const finalStage = challengers.length - 1;
const requiredLegendaryAllies = 3;
const undeadRecruitment = { 25: 1, 30: 2, 35: 3, 39: 3 };
const oldChallengerOrder = [0, 1, 3, 4, 5, 7, 8, 13, 14, 15, 16, 17, 18];
const newBossStage = 4;
const bossInterval = 5;
const bossDamage = [
  { light: 4, heavy: 30 },
  { light: 8, heavy: 41 },
  { light: 13, heavy: 43 },
  { light: 36, heavy: 75 },
];
const potionStrengths = [.25, .35, .50, .75];
const bossPotionStrength = .15;
const maxExtraPotions = 2;

// Equipment from version 1 becomes permanent stat adjustments when the save is upgraded.
const legacyGearStats = {
  broom: { power: 1 }, axe: { technique: 2 }, club: { power: 2 }, knife: { speed: 2 },
  coat: { defense: 2 }, vest: { vitality: 1, defense: 1 }, boots: { speed: 2 }, button: { luck: 2 },
  stone: { technique: 1, power: 1 }, copper: { vitality: 1 }, sword: { power: 3, speed: 1 },
  maul: { technique: 4 }, mail: { defense: 4, vitality: 1 }, mantle: { speed: 3, vitality: 2 },
  bead: { recovery: 1, defense: 1 }, clover: { luck: 4 }, mithril: { power: 5, technique: 3 },
  silk: { vitality: 3, defense: 4, speed: 2 }, echo: { recovery: 2, technique: 2 },
  cinder: { technique: 7, speed: -2 }, 'heavy-mail': { defense: 7, speed: -3 }, coin: { luck: 7, vitality: -2 },
};
const legacyCardNames = {
  broom: 'Broom Handle', axe: 'Camp Hatchet', club: 'Knotted Club', knife: 'Borrowed Knife',
  coat: 'Padded Coat', vest: 'Secondhand Vest', boots: 'Quiet Boots', button: 'Lucky Button',
  stone: 'Pocket Whetstone', copper: 'Bent Copper Ring', sword: 'Iron Sidearm', maul: 'Oathbreaker Maul',
  mail: 'Riveted Mail', mantle: 'Runner’s Mantle', bead: 'Second Wind Bead', clover: 'Suspicious Clover',
  mithril: 'Starsteel Sword', silk: 'Wyrmsilk Jacket', echo: 'Echo of the Forge', cinder: 'Cinder Axe',
  'heavy-mail': 'Anvilweave', coin: 'Double-Edged Penny',
};

const rewardCards = [
  { id: 'drink', name: 'Questionable Energy Drink', kind: 'bonus', effects: { speed: 1 }, note: 'Ingredients: lightning, sugar, and a tiny disclaimer.' },
  { id: 'stick-squeeze', name: 'Stick Lunges', kind: 'bonus', effects: { power: 1 }, note: 'One hundred lunges. The stick has filed a complaint.' },
  { id: 'breath', name: 'Caught Your Breath', kind: 'bonus', effects: { vitality: 1 }, note: 'Turns out breathing helps.' },
  { id: 'braced', name: 'Basic Dodge', kind: 'bonus', effects: { defense: 1 }, note: 'Turns out you can duck before getting hit.' },
  { id: 'aimed', name: 'Found the Sweet Spot', kind: 'bonus', effects: { technique: 1 }, note: 'It was the end you weren’t holding.' },
  { id: 'quiet', name: 'Quiet Boots', kind: 'bonus', effects: { speed: 1 }, note: 'They’ll never hear you coming.' },
  { id: 'coin', name: 'Lucky Penny', kind: 'bonus', effects: { luck: 1 }, note: 'Worth more in superstition than in change.' },
  { id: 'broth', name: 'Suspicious Broth', kind: 'bonus', effects: { vitality: 1 }, note: 'It stayed down. You’ll take it.' },
  { id: 'near-miss', name: 'Near Miss', kind: 'bonus', effects: { defense: 1 }, note: 'You’ll be seeing that one in your dreams.' },
  { id: 'snap', name: 'A Snappier Swing', kind: 'bonus', effects: { technique: 1 }, note: 'Practice makes slightly less embarrassing.' },
  { id: 'momentum', name: 'Arena Momentum', kind: 'rare', effects: { power: 2, speed: 1 }, note: 'Even the floor seems to be cheering.' },
  { id: 'forge', name: 'Forge-Fed', kind: 'rare', effects: { vitality: 2, defense: 1 }, note: 'The stew was thick enough to reinforce a wall.' },
  { id: 'echo', name: 'Echo of the Swing', kind: 'rare', effects: { recovery: 1, technique: 1 }, note: 'Your arm remembered before you did.' },
  { id: 'four-leaf', name: 'The Fifth Leaf', kind: 'rare', effects: { luck: 3 }, note: 'Suspiciously lucky. You’re keeping it anyway.' },
  { id: 'knee', name: 'Banged Your Knee', kind: 'setback', effects: { speed: -1 }, note: 'You found the one corner in a round arena.' },
  { id: 'finger', name: 'Broken Finger', kind: 'setback', effects: { power: -1 }, note: 'You can still count your wins on the other hand.' },
  { id: 'eye', name: 'Goblin Eye Poke', kind: 'setback', effects: { technique: -1 }, note: 'The referee says he didn’t see it either.' },
  { id: 'wind', name: 'Winded', kind: 'setback', effects: { vitality: -1 }, note: 'The crowd took your breath away. So did the elbow.' },
  { id: 'vial', name: 'Spare Vial', kind: 'rare', effects: {}, potionUpgrade: 'potionBonus', note: 'The label says “break in case of ouch.”' },
  { id: 'brew', name: 'Stronger Stuff', kind: 'rare', effects: {}, potionUpgrade: 'potionTier', note: 'The instructions just say to sit down first.' },
  { id: 'hatchet', name: 'Camp Hatchet', kind: 'specialty', effects: { power: 1 }, appearance: 'weapon', rank: 1, note: 'Some assembly required. Mostly by the tree.' },
  { id: 'steel-axe', name: 'Tempered Axe', kind: 'specialty', effects: { power: 2, technique: 1 }, appearance: 'weapon', rank: 2, note: 'Better tempered than the stick.' },
  { id: 'mithril', name: 'Starsteel Axe', kind: 'specialty', effects: { power: 3, technique: 2 }, appearance: 'weapon', rank: 3, note: 'They had this the whole time? Well. It’s yours now.' },
  { id: 'padded-coat', name: 'Padded Coat', kind: 'specialty', effects: { defense: 1 }, appearance: 'armor', rank: 1, note: 'Somewhere underneath all that padding is a dwarf.' },
  { id: 'iron', name: 'Iron Arena Coat', kind: 'specialty', effects: { defense: 3, vitality: 2 }, appearance: 'armor', rank: 2, note: 'The first thing you’ve worn with its own warranty.' },
  { id: 'crownplate', name: 'Crownplate', kind: 'specialty', effects: { defense: 4, vitality: 3 }, appearance: 'armor', rank: 3, note: 'Dry clean only. Good luck explaining the dents.' },
];
for (const card of rewardCards) {
  if (card.kind === 'rare') card.kind = 'uncommon';
  if (card.kind === 'bonus') card.kind = 'common';
}
const higherRewards = {
  rare: [
    ['anvil-supper', 'Anvil Supper', { vitality: 3, power: 1 }],
    ['runners-lace', 'Runner’s Lace', { speed: 3, defense: 1 }],
    ['shield-school', 'Shield School', { defense: 3, technique: 1 }],
    ['weighted-stick', 'Weighted Stick', { power: 3, speed: 1 }],
    ['sparring-notes', 'Sparring Notes', { technique: 3, vitality: 1 }],
    ['loaded-dice', 'Suspicious Dice', { luck: 3, speed: 1 }],
    ['bellows-breath', 'Bellows Breath', { vitality: 2, defense: 2 }],
    ['backstep', 'Backstep Lesson', { speed: 2, technique: 2 }],
    ['dwarven-chalk', 'Dwarven Chalk', { power: 2, luck: 2 }],
    ['quiet-minute', 'A Quiet Minute', { recovery: 1, vitality: 2 }],
  ],
  epic: [
    ['thunderweight', 'Thunderweight', { power: 5, technique: 2 }],
    ['windstep', 'Windstep Ribbon', { speed: 5, luck: 2 }],
    ['iron-root', 'Iron Root', { defense: 5, vitality: 2 }],
    ['ember-stew', 'Ember Stew', { vitality: 5, power: 2 }],
    ['duelist-map', 'Duelist’s Map', { technique: 5, speed: 2 }],
    ['fated-coin', 'Fated Coin', { luck: 5, defense: 2 }],
    ['unbroken-rhythm', 'Unbroken Rhythm', { recovery: 1, technique: 4 }],
    ['juggernaut', 'Juggernaut Lesson', { defense: 4, power: 3 }],
    ['livewire', 'Livewire Lesson', { speed: 4, technique: 3 }],
    ['heartwood', 'Heartwood', { vitality: 4, luck: 3 }],
  ],
};
for (const [kind, cards] of Object.entries(higherRewards)) {
  for (const [id, name, effects] of cards) rewardCards.push({ id, name, kind, effects });
}
const legendaryCards = [
  { id: 'pet-dragon', name: 'Pet Dragon', effects: { technique: 3 }, note: 'Fires after Special Attack. Land four hits, counting the Spirit Tiger, for a giant fireball.' },
  { id: 'spirit-totem', name: 'Spirit Totem', effects: { power: 3 }, note: 'Regular Strikes have a 25% chance to fire an eye beam.' },
  { id: 'lantern-pixie', name: 'Lantern Pixie', effects: { vitality: 3 }, note: 'Three big heals per fight restore up to 50% HP and clear Sleep and Nullify. While hurt, you also have an 18% chance per turn to recover 10% HP.' },
  { id: 'spirit-turtle', name: 'Spirit Turtle', effects: { defense: 4 }, note: 'Crossing 75%, 50%, 25%, or 5% HP protects you from damage and spells for the next two rounds. Each threshold works once per fight.' },
  { id: 'three-tail-fox', name: 'Three-Tailed Spirit Fox', effects: { speed: 4 }, note: 'Strike has a 20% chance to boost Speed and follow-ups for three rounds. A landed Strike also has a 7% chance to reset the challenger’s charge bars.' },
].map((card) => ({ ...card, kind: 'legendary' }));
rewardCards.push(...legendaryCards);
const angelCard = {
  id: 'angels-blessing', name: 'Angel’s Blessing', kind: 'blessing', effects: {},
  note: 'An angel descends and gives you all five Legendary companions.',
};
rewardCards.push(angelCard);

const intents = {
  strike: { name: 'Quick Strike', text: 'The challenger is lining up a light hit.' },
  guard: { name: 'Guard', text: 'The challenger braces. Special Attack bypasses most of their guard.' },
  heavy: { name: 'Heavy Strike incoming', text: 'The challenger is about to unleash a heavy blow.' },
  open: { name: 'Opening', text: 'Recovering and open to attack.' },
  potion: { name: 'Potion', text: 'The boss will spend this turn healing.' },
  sleep: { name: 'Sleep incoming', text: 'The GM will put you to sleep for the next two rounds.' },
  nullify: { name: 'Nullify incoming', text: 'The GM will silence one stat perk for the next three rounds.' },
};

const actions = { strike: 'Strike', guard: 'Guard', heavy: 'Special Attack', potion: 'Drink Potion',
  'pixie-heal': 'Pixie Heal', wait: 'Wait out Sleep' };
const minimumRounds = 25;
const enragedDmCadence = { heavyEvery: 5, pattern: ['strike', 'guard', 'strike', 'open'] };
const dmSpells = [
  { id: 'sleep', name: 'Sleep', every: 8, last: 'lastSleepRound', color: 32 },
  { id: 'nullify', name: 'Nullify', every: 11, last: 'lastNullifyRound', color: 18 },
];
const turtleThresholds = [.75, .50, .25, .05];
const pixieHealsPerFight = 3;

const weaponPurchaseTrainingLevel = 3;
const journeyWeapons = {
  grass: { name: 'Blade of Grass', hit: [20, 30, 46, 64, 72, 84, 100], drills: [100, 150, 200, 400, 600, 800], color: 22 },
  dandelion: { name: 'Dandelion', hit: [32, 40, 55, 69, 78, 90, 100], drills: [125, 180, 240, 440, 640, 840], color: 23 },
  thorn: { name: 'Rose Thorn', hit: [38, 48, 62, 76, 85, 95, 100], drills: [155, 225, 300, 500, 700, 900], color: 21 },
  twig: { name: 'Twig', hit: [43, 53, 66, 79, 89, 99, 110], drills: [150, 205, 265, 520, 720, 920], color: 28, damage: 2 },
  rotted: { name: 'Rotted Stick', hit: [47, 58, 71, 83, 92, 103, 115], drills: [160, 215, 280, 540, 740, 940], color: 12, damage: 2 },
  hard: { name: 'Hard Stick', hit: [51, 62, 75, 87, 97, 108, 120], drills: [170, 230, 300, 560, 760, 960], color: 14, damage: 3 },
  club: { name: 'Club', hit: [55, 66, 79, 91, 101, 112, 124], drills: [180, 250, 320, 590, 790, 990], color: 13, damage: 4 },
  wooden: { name: 'Wooden Sword', hit: [59, 70, 83, 95, 105, 116, 128], drills: [205, 270, 345, 625, 825, 1025], color: 14, damage: 5 },
  iron: { name: 'Iron Longsword', hit: [63, 74, 87, 99, 109, 120, 132], drills: [215, 285, 355, 630, 830, 1030], color: 8, damage: 6 },
  hammer: { name: 'Warhammer', hit: [67, 78, 91, 103, 113, 124, 136], drills: [230, 310, 390, 650, 870, 1070], color: 7, damage: 7 },
  silverFork: { name: 'Silver Dinner Fork', drills: [380, 500, 640, 850, 1050, 1250], color: 8, damage: 9 },
  blessedMace: { name: 'Bellringer Mace', drills: [450, 550, 720, 940, 1140, 1340], color: 23, damage: 11 },
  moonJavelin: { name: 'Moonsteel Javelin', drills: [510, 650, 800, 1020, 1220, 1420], color: 9, damage: 13 },
  sunriseSword: { name: 'Sunrise Greatsword', drills: [580, 730, 920, 1140, 1340, 1540], color: 28, damage: 15 },
};
const harvestSwingMs = 650;
const harvestUpgradeMinutes = [4.5, 4, 4, 3.5, 3.5];
function harvestUpgradePrice(capacity, swings) {
  return Math.ceil(harvestUpgradeMinutes[capacity - 1] * 60_000 / (harvestSwingMs * swings) * capacity / 10) * 10;
}
const carrotCapacityWins = [0, 5, 5, 15];
const maxAlmanacRank = 11;
const legendaryHarvestBonus = 10;
const journeyOffers = {
  grip: { name: 'Two-Carrot Grip', cost: harvestUpgradePrice(1, 1), detail: 'Harvest two carrots per cycle for this run.' },
  carrotEdge: { name: 'Harvest Technique', cost: harvestUpgradePrice(1, 4), detail: 'Use one fewer swing per carrot batch at your current capacity.' },
  potatoGrip: { name: 'Potato Fork', cost: 1060, afterWins: 5, detail: 'Harvest two potatoes per cycle. Unlocks after the Goblin Fighter in this run.' },
  wrap: { name: 'Training Wrap', cost: 1, wrapCount: 1, purchaseUnit: 'Single wraps', detail: 'Adds 1 wrap.' },
  wrapBundle: { name: 'Training Wrap Bundle', cost: 20, wrapCount: 25, purchaseUnit: 'Bundles', detail: 'Adds 25 wraps.' },
  wrapBox: { name: 'Training Wrap Box', cost: 70, wrapCount: 100, purchaseUnit: 'Boxes', detail: 'Adds 100 wraps.' },
  flask: { name: 'Spare Potion Flask', cost: 80, nextFight: true, detail: 'Carry one extra healing potion into your next boss attempt. The dwarf drinks it only when healing is needed.' },
  tonic: { name: 'Arena Tonic', cost: 175, nextFight: true, stats: { power: 2, defense: 2 }, detail: '+2 Power and +2 Defense for your next arena attempt.' },
  edgeOil: { name: 'Surehand Oil', cost: 140, nextFight: true,
    detail: 'For your next attempt, add +8% to early hit chance (30% becomes 38%) or +3 on opposed attack rolls.' },
  padding: { name: 'Quilted Padding', cost: 210, nextFight: true, stats: { defense: 3, vitality: 2 },
    detail: '+3 Defense and +2 Vitality for your next arena attempt.' },
  trailMix: { name: 'Quickstep Trail Mix', cost: 160, nextFight: true, stats: { speed: 3, technique: 2 },
    detail: '+3 Speed and +2 Technique for your next arena attempt.' },
  herb: { name: 'Healer’s Herb', cost: 120, nextFight: true,
    detail: 'Potions heal an extra 10% of your maximum HP on your next arena attempt.' },
  buckler: { name: 'Borrowed Buckler', cost: 190, nextFight: true, stats: { defense: 4 },
    detail: '+4 Defense for your next arena attempt.' },
  pepper: { name: 'Dragon Pepper', cost: 175, nextFight: true, stats: { power: 3, technique: 2 },
    detail: '+3 Power and +2 Technique for your next arena attempt.' },
  wardSalt: { name: 'Grave Salt', cost: 330, nextFight: true, afterWins: 20, stats: { power: 4, vitality: 4 },
    detail: '+4 Power and +4 Vitality for your next undead arena attempt.' },
  almanac: { name: 'Grower’s Almanac', cost: 1200, detail: 'Harvest 20% faster on future runs.' },
  dandelion: { name: 'Dandelion', cost: 90, previous: 'grass', detail: 'The first weapon upgrade after the Blade of Grass.' },
  thorn: { name: 'Rose Thorn', cost: 165, previous: 'dandelion', detail: 'A pointed weapon that deals more damage against the early goblins.' },
  twig: { name: 'Twig', cost: 260, previous: 'thorn', detail: 'A stronger point for clean strikes.' },
  rotted: { name: 'Rotted Stick', cost: 400, previous: 'twig', detail: 'A sturdier handle with a better reach.' },
  hard: { name: 'Hard Stick', cost: 800, requiresCarrotMastery: true, previous: 'rotted', detail: 'The strongest weapon you can buy before the first superboss.' },
  club: { name: 'Club', cost: 1150, previous: 'hard', afterWins: 5, detail: 'A heavier weapon unlocked after the Goblin Fighter.' },
  wooden: { name: 'Wooden Sword', cost: 1700, previous: 'club', afterWins: 5, detail: 'The next upgrade after the Club.' },
  iron: { name: 'Iron Longsword', cost: 2300, previous: 'wooden', afterWins: 10, detail: 'Unlocked after the Goblin Shaman.' },
  hammer: { name: 'Warhammer', cost: 3150, previous: 'iron', afterWins: 15, detail: 'Unlocked after the Three-Headed Tiger.' },
  silverFork: { name: 'Silver Dinner Fork', cost: 14000, previous: 'hammer', afterWins: 20, afterClears: 3, detail: 'It turns out the undead are allergic to good table manners.' },
  blessedMace: { name: 'Bellringer Mace', cost: 21500, previous: 'silverFork', afterWins: 25, detail: 'A consecrated mace tuned to ring out against the undead.' },
  moonJavelin: { name: 'Moonsteel Javelin', cost: 30000, previous: 'blessedMace', afterWins: 30, detail: 'Its silver point stays cold even in the heat of a fight.' },
  sunriseSword: { name: 'Sunrise Greatsword', cost: 41000, previous: 'moonJavelin', afterWins: 35, detail: 'Forged for the last stretch of the undead arena.' },
  cloverDrop: { name: 'Clover Drop', cost: 750, candy: true, detail: 'Permanent candy. Carrot cycles take 2% less time after restarting.' },
  sparringSugar: { name: 'Sparring Sugar', cost: 800, candy: true, detail: 'Permanent candy. Blade of Grass drills take 2% less time after restarting.' },
  ironBrittle: { name: 'Iron Brittle', cost: 1100, candy: true, detail: 'Permanent candy. Start future runs with +2 Power.' },
  quickChew: { name: 'Quick Chew', cost: 1100, candy: true, detail: 'Permanent candy. Start future runs with +2 Speed.' },
};
const journeyRewards = {
  slym: { name: 'Slym’s Practice Medal', detail: 'Permanently unlocks Train to Max. On future runs, every practice swing with any weapon counts as 1.1 swings.' },
  rat: { name: 'Rat’s Harvest Ribbon', detail: 'Harvest 10% faster in future runs.' },
  stick: { name: 'Angry Stick’s Sparring Ribbon', detail: 'Practice 8% faster in future runs.' },
  wheelchair: { name: 'Wheelwright’s Pouch', detail: 'Start future runs with 15 coins. Earn the second carrot in the Shop as usual.' },
  fighter: { name: 'Goblin Fighter’s Training Pennant', detail: 'Practice 20% faster in future runs.' },
  snap: { name: 'Carrot Snap', detail: 'Harvest 1% faster in future runs.', rarity: 'Common', source: 'harvest', carrotSpeed: .01, potatoSpeed: .01 },
  chew: { name: 'Chalk Chew', detail: 'Practice 1% faster in future runs.', rarity: 'Common', source: 'training', trainingSpeed: .01 },
  mint: { name: 'Lucky Mint', detail: 'Earn 1 extra coin per harvest cycle in future runs.', rarity: 'Rare', source: 'arena', harvestCoins: 1 },
  toffee: { name: 'Double-Scoop Toffee', detail: `Earn ${legendaryHarvestBonus} extra coins per harvest cycle in future runs.`, rarity: 'Legendary', source: 'any' },
  cloverDrop: { name: 'Clover Drop', detail: 'Carrot cycles take 2% less time.', rarity: 'Common', source: 'harvest', carrotSpeed: .02 },
  pearTaffy: { name: 'Pear Taffy', detail: 'Potato cycles take 2% less time.', rarity: 'Common', source: 'harvest', potatoSpeed: .02 },
  sparringSugar: { name: 'Sparring Sugar', detail: 'Drills with the Blade of Grass take 2% less time.', rarity: 'Common', source: 'training', trainingSpeed: .02, weapon: 'grass' },
  dandelionDrop: { name: 'Dandelion Drop', detail: 'Drills with the Dandelion take 3% less time.', rarity: 'Uncommon', source: 'training', trainingSpeed: .03, weapon: 'dandelion' },
  pocketPraline: { name: 'Pocket Praline', detail: 'Start future runs with 6 extra coins.', rarity: 'Uncommon', source: 'arena', startCoins: 6 },
  rootCrunch: { name: 'Root Crunch', detail: 'Potatoes earn 1 extra coin per cycle.', rarity: 'Rare', source: 'harvest', potatoCoins: 1 },
  quickstick: { name: 'Quickstick Licorice', detail: 'Practice swings take 5% less time.', rarity: 'Rare', source: 'training', trainingSpeed: .05 },
  copperCaramel: { name: 'Copper Caramel', detail: 'Start future runs with 18 extra coins.', rarity: 'Epic', source: 'arena', startCoins: 18 },
  roseRock: { name: 'Rose Rock Candy', detail: 'Rose Thorn drills take 15% less time.', rarity: 'Epic', source: 'training', trainingSpeed: .15, weapon: 'thorn' },
  ironBrittle: { name: 'Iron Brittle', detail: 'Start future runs with +2 Power.', rarity: 'Rare', source: 'arena', stats: { power: 2 } },
  quickChew: { name: 'Quick Chew', detail: 'Start future runs with +2 Speed.', rarity: 'Rare', source: 'arena', stats: { speed: 2 } },
  amberHeart: { name: 'Amber Heart', detail: 'Start future runs with +2 Vitality.', rarity: 'Epic', source: 'any', stats: { vitality: 2 } },
  almanac: { name: journeyOffers.almanac.name, detail: journeyOffers.almanac.detail },
};

const candyCollections = [
  ['Common', 'harvest', 'carrotSpeed', [
    'Carrot Button', 'Lemon Pip', 'Barley Twist', 'Honey Bead', 'Orange Thread', 'Garden Gum',
    'Apple Chip', 'Anise Dot', 'Cider Pearl', 'Apricot Chew', 'Pear Drop', 'Ginger Pin', 'Peach Flake', 'Mallow Seed',
  ]],
  ['Common', 'training', 'trainingSpeed', [
    'Chalk Chew', 'Stretch Taffy', 'Oat Crumble', 'Pepper Wafer', 'Maple Sliver', 'Honey Cracker',
    'Tiny Toffee', 'Sugar Nail', 'Peanut Flake', 'Mint Husk', 'Poppy Wafer', 'Sour String', 'Cocoa Pebble', 'Snap Biscuit',
  ]],
  ['Uncommon', 'harvest', 'startCoins', [
    'Lemon Locket', 'Market Mint', 'Butterscotch Button', 'Cinnamon Coin', 'Pocket Nougat', 'Apricot Amber',
    'Candied Acorn', 'Penny Fudge', 'Saffron Twist', 'Pear Truffle', 'Treacle Tile', 'Toasted Fig', 'Honeycomb Chip', 'Maple Token',
  ]],
  ['Rare', 'arena', 'stats', [
    'Shield Fudge', 'Iron Gumdrop', 'Sprinter’s Stick', 'Heart Marzipan', 'Fencer’s Wafer', 'Lucky Lemon',
    'Bronze Brittle', 'Peppermint Buckler', 'Runner’s Nougat', 'Ember Anise', 'Duelist’s Drop', 'Clover Chocolate',
    'Rook Toffee', 'Fortune Taffy',
  ]],
  ['Epic', 'any', 'stats', [
    'Dragon’s Delight', 'Storm Macaron', 'Moonmallow', 'Glowberry Cluster', 'Star Anise Star', 'Fortune Fig',
    'Meteor Fudge', 'Mirror Mint', 'Sunset Sherbet', 'Phoenix Praline', 'Windfall Wafer', 'Comet Crème',
    'Silverleaf Nougat', 'Aurora Taffy',
  ]],
  ['Legendary', 'any', 'legendary', [
    'Bottomless Bonbon', 'Sunforge Caramel', 'Clockwork Crunch', 'Lucky Crown', 'Mountain Mallow', 'Thunder Ginger',
    'Shield of Sugar', 'Heart of Honey', 'Flicker Fizz', 'Meteor Mint', 'Garden Giant', 'Rabbit’s Rum Ball',
    'Titan Truffle', 'Windwalker Wafer',
  ]],
];
const candyStats = ['power', 'defense', 'speed', 'vitality', 'technique', 'luck'];
const legendaryCandyEffects = [
  { startCoins: 350 }, { carrotSpeed: .25, potatoSpeed: .25 }, { trainingSpeed: .25 }, { stats: { luck: 8 } },
  { stats: { vitality: 8 } }, { stats: { power: 7 } }, { stats: { defense: 7 } }, { potions: 1 },
  { stats: { speed: 7 } }, { stats: { technique: 7 } }, { harvestCoins: 6 }, { potatoCoins: 12 },
  { stats: { power: 4, defense: 4 } }, { stats: { speed: 4, technique: 4 } },
];
for (const [rarity, source, field, names] of candyCollections) {
  names.forEach((name, index) => {
    const stat = candyStats[index % candyStats.length];
    const effect = {
      carrotSpeed: { carrotSpeed: .005 + index % 3 * .005, potatoSpeed: .005 + index % 3 * .005 },
      trainingSpeed: { trainingSpeed: .005 + index % 3 * .005 },
      startCoins: { startCoins: 4 + index % 5 },
      stats: { stats: { [stat]: rarity === 'Epic' ? 2 : 1 } },
      legendary: legendaryCandyEffects[index],
    }[field];
    const details = [];
    if (effect.carrotSpeed) details.push(`Harvest swings take ${Math.round(effect.carrotSpeed * 1000) / 10}% less time`);
    if (effect.trainingSpeed) details.push(`Drills take ${Math.round(effect.trainingSpeed * 1000) / 10}% less time`);
    if (effect.startCoins) details.push(`Start with ${effect.startCoins} extra gold`);
    if (effect.potions) details.push('Carry one extra potion into every fight');
    if (effect.harvestCoins) details.push(`Harvests earn ${effect.harvestCoins} additional gold per batch`);
    if (effect.potatoCoins) details.push(`Potato harvests earn ${effect.potatoCoins} additional gold per batch`);
    if (effect.stats) details.push('Start with ' + Object.entries(effect.stats)
      .map(([key, value]) => `+${value} ${arenaStats.find((stat) => stat.key === key).name}`).join(' and '));
    const id = name.toLowerCase().replace(/[^a-z]+/g, '-');
    journeyRewards[id] = { name, rarity, source, detail: details.join('. ') + '.', ...effect };
  });
}
if (journeyRewards['chalk-chew']) journeyRewards['chalk-chew'].name = 'Chalk Drop';

function candyLimit(reward) {
  return { Common: 3, Uncommon: 3, Rare: 2, Epic: 2, Legendary: 1 }[reward.rarity] ?? 1;
}

function rewardCount(journey, id) {
  return journey.rewardCounts?.[id] ?? Number(journey.earned.includes(id));
}

function activeJourneyRewards(journey) {
  return journey.active.flatMap((id) => Array(journey.activeRewardCounts?.[id] ?? 1).fill(journeyRewards[id]));
}
const journeyFights = [
  { fee: 24, payout: 12, reward: 'slym', recommended: 'grass', level: 3 },
  { fee: 32, payout: 20, reward: 'rat', recommended: 'dandelion', level: 2,
    hit: { grass: [10, 18, 32, 50, 59, 67, 75], dandelion: [38, 50, 63, 75, 83, 92, 100] }, damage: { dandelion: 1 } },
  { fee: 40, payout: 32, reward: 'stick', recommended: 'dandelion', level: 2,
    hit: { grass: [8, 14, 27, 44, 53, 61, 70], dandelion: [29, 42, 56, 70], thorn: [37, 50, 64, 77] },
    damage: { dandelion: 1, thorn: 1 } },
  { fee: 48, payout: 48, reward: 'wheelchair', recommended: 'thorn', level: 2,
    hit: { grass: [6, 12, 22, 39, 48, 57, 66], dandelion: [25, 37, 51, 65], thorn: [34, 47, 61, 75] },
    damage: { thorn: 2 } },
  { fee: 60, payout: 120, reward: 'fighter', recommended: 'thorn', level: 3,
    hit: { grass: [5, 9, 18, 34, 44, 54, 63], dandelion: [21, 32, 46, 60], thorn: [28, 41, 56, 71] },
    damage: { thorn: 2 } },
  ...[
    ['thorn', 3, 100], ['twig', 3, 135], ['rotted', 3, 180], ['hard', 2, 225], ['hard', 3, 440],
    ['club', 3, 180], ['wooden', 2, 205], ['wooden', 3, 230], ['iron', 2, 255], ['iron', 3, 600],
    ['iron', 3, 300], ['hammer', 2, 330], ['hammer', 3, 360], ['hammer', 3, 390], ['hammer', 4, 900],
  ].map(([recommended, level, payout]) => ({ recommended, level, payout, fee: 0 })),
  ...[
    ['silverFork', 2, 1000], ['silverFork', 2, 1100], ['silverFork', 3, 1200], ['silverFork', 3, 1300], ['silverFork', 4, 2600],
    ['blessedMace', 2, 1400], ['blessedMace', 2, 1500], ['blessedMace', 3, 1600], ['blessedMace', 3, 1700], ['blessedMace', 4, 3500],
    ['moonJavelin', 2, 1800], ['moonJavelin', 2, 1900], ['moonJavelin', 3, 2000], ['moonJavelin', 3, 2100], ['moonJavelin', 4, 4400],
    ['sunriseSword', 2, 2200], ['sunriseSword', 2, 2300], ['sunriseSword', 3, 2400], ['sunriseSword', 3, 2500], ['sunriseSword', 4, 6000],
  ].map(([recommended, level, payout]) => ({ recommended, level, payout, fee: 0 })),
];

const arenaKeepsakeNames = [
  'Commander’s Field Notes', 'Shaman’s Copper Bell', 'Tiger’s Spare Stripes', 'Iron-Claw Whetting Stone', 'Bracket Ribbon',
  'Sparring Slate', 'Maker’s Mark', 'Gilded Practice Token', 'Arena Stitch Kit', 'Champion’s Trail Badge',
  'Tavern Booth Plaque', 'Dwarf-Size Gauntlets', 'Coliseum Ribbon', 'Gatehouse Key', 'GM’s Bent D20',
  'Grave-Slym Jar', 'Phantom Rat Tail', 'Spectral Splinter', 'Midnight Wheel Spoke', 'Buried Brass Buckle',
  'Rattling Boots', 'Ghost’s Gumshield', 'Seance Notebook', 'Graveyard Grindstone', 'Crypt Ribbon',
  'Lantern Escort Badge', 'Silver Practice Tag', 'Moonlit Glove', 'Marrow Buckler Pin', 'Haunted Tiger Stripe',
  'Coffin Hinge', 'Twilight Training Seal', 'Pale Arena Laurel', 'Bone Ring',
];
for (const [index, name] of arenaKeepsakeNames.entries()) {
  const stage = index + 5;
  const id = `arena-keepsake-${stage + 1}`;
  const effects = [
    { detail: 'Start future runs with 20 extra gold.', startCoins: 20 },
    { detail: 'Practice swings take 1% less time on future runs.', trainingSpeed: .01 },
    { detail: 'Start future runs with +1 Defense.', stats: { defense: 1 } },
    { detail: 'Start future runs with +1 Vitality.', stats: { vitality: 1 } },
    { detail: 'Harvest swings take 1% less time on future runs.', carrotSpeed: .01, potatoSpeed: .01 },
  ][index % 5];
  journeyRewards[id] = { name, ...effects };
  journeyFights[stage].reward = id;
}
const percentRollFightCount = 5;
const maxLegacyMarks = 25;

const prestigeShelves = [
  { name: 'Starting boxes', clears: 0, boxes: [
    ['seed', 'Seed Pouch', 2, 'Earn 1 extra gold per 10 gold harvested. Stacks with other harvest bonuses.', { harvestGold: [10, 1] }],
    ['swing', 'Warm-Up Kit', 2, 'Practice swings take 8% less time.', { training: .08 }],
    ['shears', 'Sharpened Shears', 3, 'Your starting carrot batch takes one fewer swing. With Garden Charter, start at two carrots in three swings.', { startingCuts: 1 }],
    ['stew', 'First Breakfast', 3, 'Start with two extra stat points.', { points: 2 }],
    ['basket', 'Spring Basket', 4, 'Harvest swings take 8% less time.', { harvest: .08 }],
    ['ribbon', 'Grass Ribbon', 4, 'Each practice swing with the Blade of Grass, Dandelion, or Rose Thorn earns 20% more training progress.', { starterPractice: 4 }],
    ['ticket', 'Ticket Book', 5, 'Pay half price for living arena entries.', { entryDiscount: .5 }],
    ['mint', 'Mint Condition', 5, 'Start with +5 Luck.', { stats: { luck: 5 } }],
    ['flask', 'Refill Station', 5, 'Carry one extra potion into every fight.', { potions: 1 }],
    ['tutor', 'Tutor’s Notes', 6, 'Practice swings take 12% less time.', { training: .12 }],
    ['tools', 'Rodmaker’s Kit', 6, 'Start with at least the Willow Rod and gain 15% more Pond Luck from fishing, even with better rods.', { rodFloor: 1, pondLuck: .15 }],
    ['purse', 'Travel Purse', 6, 'Earn 2 extra gold per 10 gold harvested. Stacks with Seed Pouch.', { harvestGold: [10, 2] }],
    ['boots', 'Arena Boots', 7, 'Start with +4 Speed and +2 Defense.', { stats: { speed: 4, defense: 2 } }],
    ['primer', 'Sparring Primer', 8, 'Start with the Dandelion equipped and Blade of Grass already at Level 3. Weapons you buy start 40% of the way to their next level.', { practice: .4 }],
    ['satchel', 'Quartermaster’s Satchel', 9, 'Pay 15% less gold for new weapons.', { discount: .15 }],
    ['paperwork', 'Garden Charter', 10, 'Start harvesting two carrots per batch. Combine with Sharpened Shears to finish each batch in three swings.', { startingCarrots: 1 }],
    ['strongbox', 'Traveler’s Strongbox', 12, 'Carry all unspent gold into each new run, starting with your first restart after buying this box.', {}],
  ] },
  { name: 'After the first GM victory', clears: 1, boxes: [
    ['draft', 'Garden Forecast', 5, 'Harvest swings take 12% less time.', { harvest: .12 }],
    ['manual', 'Manual of Repetition', 6, 'Practice swings take 13% less time.', { training: .13 }],
    ['dandelion', 'Rose Thorn Deed', 12, 'Start with the Rose Thorn equipped and both earlier weapons already at Level 3. Beat Slym to collect the emeralds from the milestones you skipped.', {}],
    ['bounty', 'Bounty Ledger', 8, 'Earn 20% more gold from living arena wins.', { payout: .20 }],
    ['medallion', 'Pit Champion’s Medallion', 9, 'Start with +4 Power and +4 Vitality.', { stats: { power: 4, vitality: 4 } }],
  ] },
  { name: 'After the second GM victory', clears: 2, boxes: [
    ['voucher', 'Master’s Voucher', 9, 'Start with 320 gold and earn 6 extra gold per 20 gold harvested. Stacks with Seed Pouch and Travel Purse.', { startingGold: 320, harvestGold: [20, 6] }],
    ['wind', 'Second Windmill', 7, 'Harvest swings take 15% less time.', { harvest: .15 }],
    ['apron', 'Practice Apron', 8, 'Start one level higher when buying a weapon, with 40% progress if you own the Sparring Primer.', { boughtLevel: 1 }],
    ['canteen', 'Champion’s Canteen', 9, 'Start with +5 Vitality. Carry one extra potion into every fight.', { stats: { vitality: 5 }, potions: 1 }],
    ['aim', 'Deadeye Handbook', 12, 'Add +8% to early hit chance (30% becomes 38%) and +2 on opposed attack rolls.', { aim: 2 }],
  ] },
  { name: 'Undead boxes', clears: 3, boxes: [
    ['harvestCharter', 'Harvest Charter', 15, 'Start with one extra carrot per batch and two fewer swings per batch. Stacks with Garden Charter and Sharpened Shears.', { startingCarrots: 1, startingCuts: 2 }],
    ['masterToolkit', 'Master’s Toolkit', 16, 'Newly bought weapons start at Level 2, or Level 3 with the Practice Apron.', { boughtLevel: 2 }],
    ['arenaSponsor', 'Arena Sponsor', 17, 'Earn 80 extra gold for every arena win and pay half price for living entries. With Ticket Book, those entries become free.', { entryDiscount: .5, payoutFlat: 80 }],
    ['undeadManual', 'Undead Hunter’s Manual', 18, 'Practice swings take 25% less time. Gain +5 on attack rolls against the undead.', { training: .25, undeadAim: 5 }],
    ['trophyCase', 'Superboss Trophy Case', 20, 'Start with +1 Power, Defense, and Vitality for each distinct superboss you have defeated, up to eight.', { trophies: true }],
  ] },
];
const prestigeBoxes = Object.fromEntries(prestigeShelves.flatMap(({ clears, boxes }) => boxes.map(
  ([id, name, cost, detail, effects]) => [id, { id, name, cost, detail, effects, clears }],
)));
const shopAisles = [
  { id: 'harvest', label: 'Harvest aisle',
    prestige: ['seed', 'shears', 'basket', 'purse', 'paperwork', 'draft', 'strongbox', 'voucher', 'wind', 'harvestCharter'] },
  { id: 'training', label: 'Training aisle',
    prestige: ['swing', 'ribbon', 'tutor', 'primer', 'satchel', 'manual', 'dandelion', 'apron', 'masterToolkit', 'undeadManual'] },
  { id: 'arena', label: 'Arena aisle',
    prestige: ['stew', 'ticket', 'mint', 'flask', 'boots', 'bounty', 'medallion', 'canteen', 'aim', 'arenaSponsor', 'trophyCase'] },
  { id: 'fishing', label: 'Fishing aisle', prestige: ['tools'] },
];

function prestigeEffects(journey) {
  return (journey?.prestigeActive ?? []).map((id) => prestigeBoxes[id].effects);
}

function prestigeTotal(journey, key) {
  return prestigeEffects(journey).reduce((sum, effects) => sum + (effects[key] ?? 0), 0);
}

function prestigeBest(journey, key) {
  return Math.max(0, ...prestigeEffects(journey).map((effects) => effects[key] ?? 0));
}

function awardEmeralds(journey, milestone, amount = 1) {
  const claimed = journey.emeraldMilestones ??= {};
  if (claimed[milestone]) return 0;
  claimed[milestone] = true;
  journey.emeralds = (journey.emeralds ?? 0) + amount;
  return amount;
}

function awardVictoryEmeralds(journey, fight) {
  if (fight % bossInterval === 0 && !journey.superbossTrophies.includes(fight)) journey.superbossTrophies.push(fight);
  return awardEmeralds(journey, `victory-${fight}`, fight % bossInterval === 0 ? 5 : 1);
}

function awardWeaponEmeralds(journey, id, level) {
  const skipped = journey.pendingShortcutEmeralds?.weapons?.[id];
  if (id !== 'grass' && skipped === undefined) awardEmeralds(journey, `weapon-${id}`);
  for (let rank = Math.max(3, (skipped ?? 0) + 1); rank <= level; rank += 1) {
    awardEmeralds(journey, `training-${id}-${rank}`);
  }
}

function journeyHarvestRank(journey) {
  return (journeyCarrotCount(journey) - 1) * 4 + (4 - (journey.carrotHits ?? 4));
}

function reconcilePrestigeProgress(run) {
  const { journey } = run;
  for (let rank = (journey.pendingShortcutEmeralds?.harvest ?? 0) + 1; rank <= journeyHarvestRank(journey); rank += 1) {
    awardEmeralds(journey, `harvest-${rank}`);
  }
  for (const [id, weapon] of Object.entries(journey.weapons)) awardWeaponEmeralds(journey, id, weapon.level);
  for (let fight = 1; fight <= run.fightsWon; fight += 1) awardVictoryEmeralds(journey, fight);
}

function buyPrestigeBox(run, id) {
  const { journey } = run;
  const box = prestigeBoxes[id];
  if (!journey || !Object.hasOwn(prestigeBoxes, id) || run.clears < box.clears
    || ['setup', 'fight'].includes(run.phase) || journey.prestigeOwned.includes(id)
    || journey.emeralds < box.cost) return false;
  journey.emeralds -= box.cost;
  journey.prestigeOwned.push(id);
  return true;
}
const harvestCyclesPerBatch = 4;
const pondFish = [
  { id: 'minnow', name: 'Puddle Minnow', rarity: 'Common', fishPerPoint: 100 },
  { id: 'perch', name: 'Copper Perch', rarity: 'Uncommon', fishPerPoint: 75 },
  { id: 'bluegill', name: 'Moonfin Bluegill', rarity: 'Rare', fishPerPoint: 50 },
  { id: 'koi', name: 'Ember Koi', rarity: 'Epic', fishPerPoint: 25 },
  { id: 'wishfin', name: 'Wishfin', rarity: 'Legendary', fishPerPoint: 10 },
];
const pondRods = [
  { name: 'Starter Rod', cost: 0, window: 1500, odds: [58, 26, 11, 4, 1] },
  { name: 'Willow Rod', cost: 120, window: 2000, odds: [57, 26.3, 11.2, 4.4, 1.1] },
  { name: 'Copper-Eye Rod', cost: 320, window: 2500, odds: [56, 26.5, 11.5, 4.8, 1.2] },
  { name: 'Reedweaver Rod', cost: 750, window: 3000, odds: [55, 26.7, 11.7, 5.2, 1.4] },
  { name: 'Moonfin Rod', cost: 1500, window: 3500, odds: [54, 26.9, 12, 5.5, 1.6] },
  { name: 'Deepwater Rod', cost: 3000, window: 4000, odds: [53, 27, 12.3, 5.9, 1.8] },
  { name: 'Emberglass Rod', cost: 6500, window: 5000, odds: [52, 27.2, 12.6, 6.2, 2] },
  { name: 'Everhook', cost: 14000, window: Infinity, odds: [50, 27.5, 13, 7, 2.5] },
];
const ultimatePondRod = pondRods.length - 1;
const pondCastMs = 320;
const pondLatestBiteMs = 8000;
const pondBubbleMs = 1500;
const pondAutoRecastMs = 1300;
const pondLuckProtectionCost = 3000;

function buyPondRod(run, rank) {
  const journey = run.journey;
  const rod = pondRods[rank];
  if (!journey || !rod || !(canUseJourney(run) || run.phase === 'champion') || rank !== (journey.pondRodRank ?? 0) + 1
    || journey.coins < rod.cost) return false;
  journey.coins -= rod.cost;
  journey.pondRodRank = rank;
  return true;
}

function pondRodDetail(rod) {
  return Number.isFinite(rod.window) ? `${rod.window / 1000} seconds to reel in.`
    : 'Holds a bite until you reel in. Unlocks Auto-catch.';
}

function pondLuckProtectionUnlocked(run) {
  return run.fightsWon >= bossInterval || run.journey?.earned.includes('fighter');
}

function protectPondLuck(run) {
  const journey = run.journey;
  if (!journey || !canUseJourney(run) || journey.pondLuckProtected
    || !pondLuckProtectionUnlocked(run) || journey.coins < pondLuckProtectionCost) return false;
  journey.coins -= pondLuckProtectionCost;
  journey.pondLuckProtected = true;
  return true;
}

function fishLuckPoints(journey) {
  return pondFish.reduce((points, fish) => points + (journey.fishCaught?.[fish.id] ?? 0) * pondLuckPerFish(journey, fish), 0);
}

function pondLuckPerFish(journey, fish) {
  return (1 + prestigeTotal(journey, 'pondLuck')) / fish.fishPerPoint;
}

function castPondLine(now, random = Math.random, rodRank = 0) {
  const longestWait = pondLatestBiteMs - pondCastMs - pondBubbleMs;
  const bubblesAt = now + pondCastMs + Math.floor(random() * (longestWait + 1));
  return { castAt: now, bubblesAt, biteAt: bubblesAt + pondBubbleMs, rodRank };
}

function pondLineState(line, now) {
  if (!line) return 'idle';
  if (now < line.bubblesAt) return 'waiting';
  if (now < line.biteAt) return 'bubbles';
  return now < line.biteAt + (pondRods[line.rodRank]?.window ?? pondRods[0].window) ? 'bite' : 'missed';
}

function reelPondLine(journey, line, now, random = Math.random) {
  if (pondLineState(line, now) !== 'bite') return undefined;
  const roll = Math.floor(random() * 10_000);
  const rod = pondRods[line.rodRank] ?? pondRods[0];
  let cumulativeWeight = 0;
  const fish = pondFish.find((_, index) => {
    cumulativeWeight += Math.round(rod.odds[index] * 100);
    return roll < cumulativeWeight;
  }) ?? pondFish.at(-1);
  const caught = journey.fishCaught ??= {};
  caught[fish.id] = (caught[fish.id] ?? 0) + 1;
  if (fish.id === 'wishfin') awardEmeralds(journey, 'wishfin');
  return fish;
}
const harvestCrops = {
  carrot: { name: 'Carrot', plural: 'Carrots', swings: 4, coins: 1, grip: 'grip' },
  potato: { name: 'Potato', plural: 'Potatoes', swings: 7, coins: 4, grip: 'potatoGrip', afterWins: 5 },
};

function retirementMarks(run) {
  if (!run?.journey || run.phase === 'setup') return 0;
  if (run.journey.emeraldMilestones) return run.journey.legacyBankPending ?? 0;
  return Math.max(0, Math.min(run.fightsWon, normalFightCount, maxLegacyMarks - (run.journey.legacyMarks ?? 0)));
}

function legacyBonuses(marks = 0) {
  return { coins: marks * 6, timeMultiplier: 1 - marks * .02, statPoints: Math.floor(marks / 5) };
}

function legacyBonusText(marks) {
  const { coins, statPoints } = legacyBonuses(marks);
  const stats = statPoints ? ` and ${statPoints} extra starting stat point${statPoints === 1 ? '' : 's'}` : '';
  return `Future runs · ${marks * 2}% less time per harvest and practice swing, ${coins} starting coins${stats} from Legacy Marks.`;
}

function retirementGold(journey) {
  return journey?.prestigeOwned?.includes('strongbox') ? journey.coins ?? 0 : 0;
}

function startingJourneyWeapon(journey) {
  if (journey?.prestigeOwned?.includes('dandelion')) return 'thorn';
  if (journey?.prestigeOwned?.includes('primer')) return 'dandelion';
  return 'grass';
}

function newArenaJourney(previous, ready, legacyMarks = 0) {
  const earned = [...(previous?.earned ?? [])];
  const enabled = [...(previous?.enabled ?? earned)];
  const active = ready ? [...enabled] : [];
  const prestigeOwned = [...(previous?.prestigeOwned ?? [])];
  const journey = {
    earned, enabled, active, legacyMarks, sources: { ...previous?.sources }, rewardNotices: [...(previous?.rewardNotices ?? [])],
    rewardCounts: { ...previous?.rewardCounts }, activeRewardCounts: ready ? { ...previous?.rewardCounts } : {},
    emeralds: previous?.emeralds ?? 0, emeraldMilestones: {}, prestigeOwned, prestigeActive: ready ? [...prestigeOwned] : [],
    superbossTrophies: [...(previous?.superbossTrophies ?? [])],
    pondLuckProtected: Boolean(previous?.pondLuckProtected),
    pondRodRank: previous?.pondRodRank ?? 0,
    pondAutoCatch: Boolean(previous?.pondAutoCatch),
    fishCaught: previous?.pondLuckProtected ? { ...previous.fishCaught } : {},
    almanacRank: previous?.almanacRank ?? Number(earned.includes('almanac')),
    activeAlmanacRank: ready && active.includes('almanac') ? previous?.almanacRank ?? 1 : 0,
    weapon: 'grass',
    weapons: { grass: { level: 0, practice: 0 } },
    activity: null, paused: true, swings: 0, carrots: 0, wraps: 0, wrapPurchases: {}, grip: false, paidEntries: {},
  };
  const startingGold = (ready ? legacyBonuses(legacyMarks).coins : 0) + (active.includes('wheelchair') ? 15 : 0)
    + prestigeTotal(journey, 'startingGold')
    + activeJourneyRewards(journey).reduce((sum, reward) => sum + (reward.startCoins ?? 0), 0);
  journey.coins = retirementGold(previous) + startingGold;
  journey.pondRodRank = Math.max(journey.pondRodRank, prestigeBest(journey, 'rodFloor'));
  const startingCarrots = prestigeTotal(journey, 'startingCarrots');
  const startingCuts = prestigeTotal(journey, 'startingCuts');
  if (startingCarrots || startingCuts) {
    journey.carrotCapacity = 1 + startingCarrots;
    journey.carrotHits = 4 - startingCuts;
  }
  const startingWeapon = ready ? startingJourneyWeapon(journey) : 'grass';
  const skippedWeapons = {};
  if (startingWeapon !== 'grass') {
    const starterWeapons = ['grass', 'dandelion', 'thorn'];
    for (const id of starterWeapons.slice(0, starterWeapons.indexOf(startingWeapon) + 1)) {
      const level = id === startingWeapon ? 0 : weaponPurchaseTrainingLevel;
      journey.weapons[id] = { level, practice: 0 };
      skippedWeapons[id] = level;
    }
    journey.weapon = startingWeapon;
  }
  if (startingCarrots || startingCuts || startingWeapon !== 'grass') {
    journey.pendingShortcutEmeralds = {
      harvest: journeyHarvestRank(journey),
      weapons: skippedWeapons,
    };
  }
  return journey;
}

function addJourneyToSavedRun(run) {
  if (!run || run.journey) return run;
  const journey = newArenaJourney(undefined, false);
  run.journey = journey;
  reconcileJourneyMilestones(run);
  if (run.phase === 'fight') {
    run.legacyArenaFight = true;
    run.combatPaused = true;
  }
  journey.view = ['ready', 'fight'].includes(run.phase) ? 'harvest' : 'arena';
  return run;
}

function reconcileJourneyMilestones(run) {
  const journey = run.journey;
  if (journey.wrapPurchases === undefined) {
    journey.wrapPurchases = {};
    journey.wrapPurchaseHistoryIncomplete = true;
  }
  const wins = run.fightsWon ?? run.stage + Number(['loot', 'champion'].includes(run.phase));
  for (const [stage, fight] of journeyFights.entries()) {
    if (fight.reward && (wins > stage || (stage < normalFightCount && run.clears > 0) || run.godModeUnlocked)) {
      bankJourneyReward(journey, fight.reward, `First victory over ${challengers[stage].name}`, false);
    }
    if (wins > stage || (run.stage === stage && ['fight', 'defeat'].includes(run.phase))) {
      journey.paidEntries[stage] = true;
    }
  }
  journey.emeralds ??= 0;
  journey.prestigeOwned ??= [];
  journey.prestigeActive ??= [];
  journey.superbossTrophies ??= [];
  if (!journey.emeraldMilestones) {
    journey.legacyBankPending = retirementMarks(run);
    const earlierClears = Math.max(0, run.clears - Number(wins >= normalFightCount));
    if (earlierClears) {
      journey.emeralds += earlierClears * (normalFightCount + 4 * (normalFightCount / bossInterval));
      for (let fight = bossInterval; fight <= normalFightCount; fight += bossInterval) {
        if (!journey.superbossTrophies.includes(fight)) journey.superbossTrophies.push(fight);
      }
    }
    if (journey.fishCaught?.wishfin) awardEmeralds(journey, 'wishfin');
  }
  reconcilePrestigeProgress(run);
}
function canUseJourney(run) {
  return ['ready', 'loot', 'champion'].includes(run.phase) || (run.phase === 'defeat' && run.journey?.recovered)
    || (run.phase === 'fight' && run.legacyArenaFight && run.combatPaused);
}

function bankJourneyReward(journey, id, source, announce = true, allowRepeat = false) {
  const count = rewardCount(journey, id);
  if (count >= (allowRepeat ? candyLimit(journeyRewards[id]) : 1)) return;
  (journey.rewardCounts ??= {})[id] = count + 1;
  if (!count) {
    journey.earned.push(id);
    journey.enabled.push(id);
    (journey.sources ??= {})[id] = source;
  }
  if (announce) (journey.rewardNotices ??= []).push(id);
}

const journeyCandySources = { harvest: 'Harvesting', training: 'Training Yard', arena: 'Arena victory' };

function journeyRewardSource(journey, id) {
  if (journey.sources?.[id]) return journey.sources[id];
  const stage = journeyFights.findIndex((fight) => fight.reward === id);
  if (stage >= 0) return `First victory over ${challengers[stage].name}`;
  if (id === 'almanac') return 'Purchased in the Shop';
  return journeyCandySources[journeyRewards[id].source] ?? 'Lucky Candy discovery';
}

function journeyCandyPool(run, source) {
  const luck = Math.max(0, Math.min(maxLuck, effectiveStats(run).luck));
  const chance = source === 'harvest' ? .006 + luck * .0005 : .06 + luck * .002;
  const weights = {
    Common: Math.max(0, 60 - luck * .48),
    Uncommon: Math.max(0, 25 + luck * .12),
    Rare: Math.max(0, 10 + luck * .20),
    Epic: Math.max(0, 4.5 + luck * .12),
    Legendary: Math.max(0, .5 + luck * .04),
  };
  const candidates = Object.entries(journeyRewards).filter(([id, reward]) =>
    (reward.source === source || reward.source === 'any') && rewardCount(run.journey, id) < candyLimit(reward));
  const tierSizes = {};
  for (const [, reward] of candidates) tierSizes[reward.rarity] = (tierSizes[reward.rarity] ?? 0) + 1;
  const availableWeight = Object.keys(tierSizes).reduce((sum, rarity) => sum + weights[rarity], 0);
  if (!availableWeight) return [];
  const baseChance = chance * availableWeight / 100;
  const boostedChance = Math.min(1, baseChance + fishLuckPoints(run.journey) / 100);
  return candidates.map(([id, reward]) => ({
    id, chance: boostedChance * weights[reward.rarity] / (availableWeight * tierSizes[reward.rarity]),
  }));
}

function tryJourneyCandy(run, source, random) {
  let roll = random();
  for (const candidate of journeyCandyPool(run, source)) {
    if (roll < candidate.chance) {
      bankJourneyReward(run.journey, candidate.id, journeyCandySources[source], true, true);
      return candidate.id;
    }
    roll -= candidate.chance;
  }
}

function journeyCarrotCount(journey) {
  return journey.carrotCapacity ?? (journey.grip ? 2 : 1);
}

function journeyCrop(journey) {
  return harvestCrops[journey.crop ?? 'carrot'];
}

function journeyCropCount(journey) {
  return journey.crop === 'potato' ? (journey.potatoGrip ? 2 : 1) : journeyCarrotCount(journey);
}

function journeyHarvestGoal(journey) {
  return journey.crop === 'potato' ? harvestCrops.potato.swings : journey.carrotHits ?? 4;
}

function journeyHarvestPay(journey) {
  const extra = journey.crop === 'potato'
    ? activeJourneyRewards(journey).reduce((sum, reward) => sum + (reward.potatoCoins ?? 0), 0) : 0;
  return journeyCropCount(journey) * journeyCrop(journey).coins
    + (journey.active.includes('toffee') ? legendaryHarvestBonus : 0) + extra
    + activeJourneyRewards(journey).reduce((sum, reward) => sum + (reward.harvestCoins ?? 0), 0);
}

function prestigeHarvestPay(journey, baseGold) {
  const previous = journey.harvestBaseGold ?? 0;
  const next = previous + baseGold;
  journey.harvestBaseGold = next;
  return prestigeEffects(journey).reduce((bonus, effects) => {
    if (!effects.harvestGold) return bonus;
    const [threshold, extra] = effects.harvestGold;
    return bonus + (Math.floor(next / threshold) - Math.floor(previous / threshold)) * extra;
  }, 0);
}

function journeyCandyTimeMultiplier(journey, activity) {
  const field = activity === 'training' ? 'trainingSpeed' : `${journey.crop ?? 'carrot'}Speed`;
  return activeJourneyRewards(journey).reduce((rate, reward) => {
    if (reward.weapon && reward.weapon !== journey.weapon) return rate;
    return rate * (1 - (reward[field] ?? 0));
  }, 1);
}

function selectJourneyCrop(run, crop) {
  const journey = run.journey;
  if (!Object.hasOwn(harvestCrops, crop) || (journey.crop ?? 'carrot') === crop) return false;
  if (run.fightsWon < (harvestCrops[crop].afterWins ?? 0)) return false;
  const swingsByCrop = journey.swingsByCrop ??= {};
  swingsByCrop[journey.crop ?? 'carrot'] = journey.swings;
  journey.crop = crop;
  journey.swings = swingsByCrop[crop] ?? 0;
  return true;
}

function journeyTrainingGoal(journey) {
  return journeyWeapons[journey.weapon].drills[journey.weapons[journey.weapon].level];
}

function startJourneyActivity(run, activity, continuous = false, targetLevel) {
  const journey = run.journey;
  if (!journey || !canUseJourney(run) || !['harvest', 'training'].includes(activity)) return false;
  if (activity === 'training' && !journeyTrainingGoal(journey)) return false;
  journey.trainToMax = activity === 'training' && continuous && journey.earned.includes('slym');
  journey.trainingTarget = journey.trainToMax ? targetLevel : undefined;
  journey.activity = activity;
  journey.paused = false;
  return true;
}

function takeJourneyStep(run, random = Math.random) {
  const journey = run.journey;
  if (!journey?.activity || journey.paused) return undefined;
  if (journey.activity === 'harvest') {
    journey.swings += 1;
    if (journey.swings < journeyHarvestGoal(journey)) return 'swing';
    journey.swings = 0;
    journey.carrots += 1;
    const baseGold = journeyHarvestPay(journey);
    journey.coins += baseGold + prestigeHarvestPay(journey, baseGold);
    if (journey.carrots % harvestCyclesPerBatch === 0) tryJourneyCandy(run, 'harvest', random);
    return 'crop';
  }
  const weapon = journey.weapons[journey.weapon];
  const wrapped = journey.wraps > 0;
  if (wrapped) journey.wraps -= 1;
  const ribbon = ['grass', 'dandelion', 'thorn'].includes(journey.weapon) ? prestigeTotal(journey, 'starterPractice') : 0;
  const progress = weapon.practice * 20 + (weapon.practiceFraction ?? (weapon.practiceTenths ?? 0) * 2)
    + 20 + (wrapped ? 5 : 0) + (journey.active.includes('slym') ? 2 : 0) + ribbon;
  const threshold = journeyTrainingGoal(journey) * 20;
  if (progress >= threshold) {
    weapon.level += 1;
    awardWeaponEmeralds(journey, journey.weapon, weapon.level);
    const remaining = journeyTrainingGoal(journey) ? progress - threshold : 0;
    weapon.practice = Math.floor(remaining / 20);
    weapon.practiceFraction = remaining % 20;
    if (!journey.trainToMax || weapon.level >= (journey.trainingTarget ?? Infinity) || !journeyTrainingGoal(journey)) {
      journey.activity = null;
      journey.paused = true;
    }
    tryJourneyCandy(run, 'training', random);
  } else {
    weapon.practice = Math.floor(progress / 20);
    weapon.practiceFraction = progress % 20;
  }
  delete weapon.practiceTenths;
  return 'swing';
}

function takeJourneySteps(run, count, random = Math.random) {
  let settled = 0;
  while (settled < count && takeJourneyStep(run, random)) settled += 1;
  return settled;
}

function currentJourneyOffer(run, id) {
  const offer = journeyOffers[id];
  const journey = run.journey;
  const capacity = journeyCarrotCount(journey);
  if (id === 'grip' && capacity < 5) {
    const names = { 2: 'Two-Carrot Grip', 3: 'Three-Carrot Basket', 4: 'Four-Carrot Basket', 5: 'Harvest Pitchfork' };
    const afterWins = carrotCapacityWins[capacity - 1];
    return { name: names[capacity + 1], cost: harvestUpgradePrice(capacity, 1), afterWins, requiresOneSwing: true,
      detail: `Harvest ${capacity + 1} carrots per batch. First reduce the current batch to one swing.${afterWins ? ` Unlocks after fight ${afterWins}.` : ''} The larger batch starts at four swings.` };
  }
  if (id === 'grip') return { ...offer, name: 'Harvest Pitchfork', detail: 'Maximum capacity: five carrots per batch.' };
  if (id === 'carrotEdge') {
    const hits = journey.carrotHits ?? 4;
    return { ...offer, cost: hits === 1 ? 0 : harvestUpgradePrice(capacity, hits),
      detail: hits === 1 ? 'Current carrot batch already takes one swing.' : `Reduce the current carrot batch from ${hits} to ${hits - 1} swings.` };
  }
  if (id === 'almanac') {
    const rank = journey.almanacRank ?? Number(journey.earned.includes('almanac'));
    const boost = Math.min(50, 20 + rank * 3);
    return { ...offer, cost: Math.ceil(offer.cost * 1.40 ** rank / 10) * 10,
      detail: rank >= maxAlmanacRank ? 'Fully upgraded. Harvest swings take 50% less time on future runs.'
        : `Rank ${rank + 1} makes harvest swings take ${boost}% less time on future runs.` };
  }
  if (offer.previous) return { ...offer, cost: Math.ceil(offer.cost * (1 - prestigeBest(journey, 'discount'))) };
  return offer;
}

function buyJourneyOffer(run, id) {
  const journey = run.journey;
  if (!journey || !Object.hasOwn(journeyOffers, id)) return false;
  const offer = currentJourneyOffer(run, id);
  if (journey.coins < offer.cost || journeyOfferOwned(journey, id)) return false;
  if (!journeyOfferUnlocked(run, offer)) return false;
  journey.coins -= offer.cost;
  if (id === 'grip') {
    journey.carrotCapacity = journeyCarrotCount(journey) + 1;
    journey.carrotHits = 4;
    if (journey.crop === 'potato') (journey.swingsByCrop ??= {}).carrot = 0;
    else journey.swings = 0;
  }
  if (id === 'carrotEdge') {
    journey.carrotHits = (journey.carrotHits ?? 4) - 1;
    if (journey.crop === 'potato') {
      if (journey.swingsByCrop?.carrot !== undefined) {
        journey.swingsByCrop.carrot = Math.min(journey.swingsByCrop.carrot, journey.carrotHits - 1);
      }
    } else {
      journey.swings = Math.min(journey.swings, journey.carrotHits - 1);
    }
  }
  if (id === 'grip' || id === 'carrotEdge') awardEmeralds(journey, `harvest-${journeyHarvestRank(journey)}`);
  if (id === 'potatoGrip') journey.potatoGrip = true;
  if (offer.wrapCount) {
    journey.wraps += offer.wrapCount;
    journey.wrapPurchases[id] = (journey.wrapPurchases[id] ?? 0) + 1;
  }
  if (offer.nextFight) (journey.nextFightItems ??= {})[id] = true;
  if (offer.candy) bankJourneyReward(journey, id, 'Purchased in the Shop');
  if (id === 'almanac') {
    journey.almanacRank = (journey.almanacRank ?? Number(journey.earned.includes(id))) + 1;
    if (!journey.earned.includes(id)) bankJourneyReward(journey, id, 'Purchased in the Shop');
    else (journey.rewardNotices ??= []).push(id);
  }
  if (offer.previous) {
    const level = prestigeTotal(journey, 'boughtLevel');
    const practice = Math.floor(journeyWeapons[id].drills[level] * prestigeBest(journey, 'practice'));
    journey.weapons[id] = { level, practice };
    awardWeaponEmeralds(journey, id, level);
  }
  return true;
}

function masteredTwoCarrots(journey) {
  const capacity = journeyCarrotCount(journey);
  return capacity > 2 || (capacity === 2 && journey.carrotHits === 1);
}

function queuedFightItem(journey, id) {
  return Boolean(journey.nextFightItems?.[id]
    || (id === 'flask' && journey.nextFightFlask) || (id === 'tonic' && journey.nextFightTonic));
}

function activeFightItems(run) {
  if (run.phase !== 'fight' || !run.journey) return {};
  return { tonic: run.journey.fightTonic, ...run.journey.fightItems };
}

function arenaCombatStats(run) {
  const stats = effectiveStats(run);
  for (const [id, equipped] of Object.entries(activeFightItems(run))) {
    if (!equipped) continue;
    for (const [stat, boost] of Object.entries(journeyOffers[id].stats ?? {})) stats[stat] += boost;
  }
  return stats;
}

function needsWeaponTraining(journey, offer) {
  return Boolean(offer.previous && (journey.weapons[offer.previous]?.level ?? 0) < weaponPurchaseTrainingLevel);
}

function journeyOfferUnlocked(run, offer) {
  return !needsWeaponTraining(run.journey, offer) && run.fightsWon >= (offer.afterWins ?? 0)
    && run.clears >= (offer.afterClears ?? 0)
    && (!offer.requiresOneSwing || run.journey.carrotHits === 1)
    && (!offer.requiresCarrotMastery || masteredTwoCarrots(run.journey));
}

function journeyOfferOwned(journey, id) {
  if (id === 'grip') return journeyCarrotCount(journey) >= 5;
  if (id === 'carrotEdge') return journey.carrotHits === 1;
  if (id === 'potatoGrip') return Boolean(journey.potatoGrip);
  if (journeyOffers[id]?.nextFight) return queuedFightItem(journey, id);
  if (id === 'almanac') return (journey.almanacRank ?? 0) >= maxAlmanacRank;
  if (journeyOffers[id]?.candy) return journey.earned.includes(id);
  if (journeyOffers[id]?.previous) return Boolean(journey.weapons[id]);
  return false;
}

function journeyEntryStage(run) {
  return run.phase === 'loot' || run.phase === 'champion' ? run.stage + 1 : run.stage;
}

function journeyHitChance(stage, weapon, level, guardFocus = false) {
  const chances = journeyFights[stage].hit?.[weapon];
  const base = chances ? chances[level] ?? chances.at(-1) + 9 * (level - chances.length + 1)
    : (journeyWeapons[weapon].hit?.[level] ?? 100) - stage * 4;
  return Math.max(1, Math.min(100, base + (guardFocus ? 12 : 0)));
}

function journeyWeaponLevel(level) {
  return level ? `Level ${level}` : 'Untrained';
}

function journeyWeaponDamage(stage, weapon) {
  return journeyFights[stage]?.damage?.[weapon] ?? journeyWeapons[weapon].damage ?? 0;
}

function signedNumber(value) {
  return value < 0 ? String(value) : `+${value}`;
}

function weaponAttackModifier(weapon, level) {
  return level - 1 + Object.keys(journeyWeapons).indexOf(weapon);
}

function journeyAttackBonus(journey) {
  return weaponAttackModifier(journey.weapon, journey.weapons[journey.weapon].level);
}

function isReplaySuperboss(run, stage) {
  return Boolean(run.journey && run.clears === 1 && stage < normalFightCount && isBossFight(stage));
}

function journeyRecommendedLevel(run, stage) {
  return journeyFights[stage].level + (isReplaySuperboss(run, stage) ? 2 : 0);
}

function journeyPreparationGap(run, stage, weapon, level, rematch = isReplaySuperboss(run, stage)) {
  const entry = journeyFights[stage];
  if (!entry || (stage < percentRollFightCount && !rematch)) return 0;
  return Math.max(0, weaponAttackModifier(entry.recommended, entry.level + (rematch ? 2 : 0)) - weaponAttackModifier(weapon, level));
}

function journeyCleanDamage(stage, weapon, power) {
  const cap = baseEnemyMaxHp(stage) / minimumRounds;
  return Math.min(7 + Math.floor(power * .65), cap) + journeyWeaponDamage(stage, weapon);
}

function newArenaRun(previous, phase = 'ready', useJourney = Boolean(previous?.journey)) {
  const clears = previous?.clears ?? 0;
  const selectedBonuses = (previous?.selectedBonuses ?? []).filter((id) =>
    clearBonuses.slice(0, clears).some((bonus) => bonus.id === id));
  const godModeUnlocked = previous?.godModeUnlocked ?? false;
  const selectedCompanions = godModeUnlocked && (previous?.selectedCompanions ?? previous?.selectedGodMode ?? true);
  const selectedImmunity = godModeUnlocked && (previous?.selectedImmunity ?? previous?.selectedGodMode ?? false);
  const ready = phase === 'ready';
  const run = {
    version: 5, phase, stage: 0, points: ready ? (selectedBonuses.includes('training') ? 8 : 4) : 0,
    round: 0, lastFightRounds: 0, totalRounds: 0, fightsWon: 0,
    clears, selectedBonuses, activeBonuses: ready ? [...selectedBonuses] : [], godModeUnlocked, selectedCompanions, selectedImmunity,
    activeCompanions: ready && selectedCompanions, activeImmunity: ready && selectedImmunity,
    stats: { power: 1, speed: 1, defense: 1, vitality: 1, technique: 1, recovery: 0, luck: 0 },
    cardStats: {}, appearance: {}, cards: [], milestones: {}, milestoneNotices: [], bossPrizes: {},
    spendHistory: [], legendary: [], legendaryNotices: [], rematchPrizes: {}, rematchNotices: [],
    playerHp: 89, enemyHp: 0, enemyHpScaled: true, cooldown: 0, potions: 3, potionBonus: 0, potionTier: 0, enemyPotions: 0,
    lastEnemyHeavyRound: 0,
    guardFocus: false, lastMessage: '', lastRolls: [],
  };
  if (useJourney) {
    const legacyMarks = (previous?.journey?.legacyMarks ?? 0) + (phase === 'setup' ? retirementMarks(previous) : 0);
    run.journey = newArenaJourney(previous?.journey, ready, legacyMarks);
    if (ready) {
      run.points += legacyBonuses(legacyMarks).statPoints + prestigeTotal(run.journey, 'points');
      reconcilePrestigeProgress(run);
      convertExcessLuck(run);
      recordMilestones(run);
      run.milestoneNotices = [];
    }
  }
  if (run.activeCompanions) {
    for (const card of legendaryCards) equipLegendary(run, card, false);
    recordMilestones(run);
    run.milestoneNotices = [];
  }
  return run;
}

function equippedCard(id) { return rewardCards.find((card) => card.appearance && card.id === id); }

function effectiveStats(run) {
  const stats = { ...run.stats };
  for (const [key, value] of Object.entries(run.cardStats)) stats[key] += value;
  for (const id of Object.values(run.appearance)) {
    for (const [key, value] of Object.entries(equippedCard(id)?.effects ?? {})) stats[key] += value;
  }
  if (run.journey) {
    for (const bonus of [...activeJourneyRewards(run.journey), ...prestigeEffects(run.journey)]) {
      for (const [key, value] of Object.entries(bonus.stats ?? {})) stats[key] += value;
    }
    if (prestigeBest(run.journey, 'trophies')) {
      for (const key of ['power', 'defense', 'vitality']) stats[key] += run.journey.superbossTrophies.length;
    }
  }
  for (const [key, floor] of Object.entries(run.milestones ?? {})) stats[key] = Math.max(stats[key], floor);
  return stats;
}

function playerMaxHp(stats) { return 80 + 9 * Math.max(-3, stats.vitality); }
function baseEnemyMaxHp(stage) { return minimumRounds * (8 + Math.floor(stage / 4)); }
function enemyMaxHp(stage) {
  const undeadStage = stage - normalFightCount;
  const multiplier = undeadStage < 0 ? 1 : stage === finalStage ? 2 : 1.25 + undeadStage * .018;
  return Math.round(baseEnemyMaxHp(stage) * multiplier);
}
function runEnemyMaxHp(run) {
  return Math.ceil(enemyMaxHp(run.stage) * (run.replaySuperboss ? 1.28 : 1));
}

function journeyEntryFee(journey, stage) {
  const rate = 1 - Math.min(1, prestigeTotal(journey, 'entryDiscount'));
  return Math.ceil((journeyFights[stage]?.fee ?? 0) * rate);
}

function journeyVictoryGold(journey, stage) {
  const bonus = stage < normalFightCount ? prestigeTotal(journey, 'payout') : 0;
  return Math.floor(journeyFights[stage].payout * (1 + bonus)) + prestigeTotal(journey, 'payoutFlat');
}
function heavyCooldown(stats) { return Math.max(2, 4 - stats.recovery); }
function isBossFight(stage) { return (stage + 1) % bossInterval === 0; }
function canEnterUndead(run) { return run.stage === normalFightCount - 1 && run.clears >= 3; }
function hasDamageImmunity(run) { return run.activeImmunity; }
function finalWardActive(run) { return run.stage === finalStage && run.legendary.length < requiredLegendaryAllies; }
function quickStrikeName(foe) { return foe.strikeName ?? 'Quick Strike'; }

function recordMilestones(run) {
  const stats = effectiveStats(run);
  for (const { key, perks } of arenaStats) {
    if (!perks) continue;
    for (const level of perkThresholds.slice(0, perks.length)) {
      if (level > stats[key] || level <= (run.milestones[key] ?? 0)) continue;
      run.milestones[key] = level;
      run.milestoneNotices.push({ stat: key, level });
    }
  }
}

function perkTier(run, stat) {
  return perkThresholds.indexOf(run.milestones[stat]) + 1;
}

function bossChoices(run, reward) {
  if (reward.wins !== 5 || !run.activeBonuses.includes('equipment')) return reward.choices;
  return [
    { id: 'sharpening-stone', name: 'Sharpening Stone', detail: `Upgrade your Rusty Axe’s Tetanus damage from ${tetanusDamage} to ${tetanusDamage + 1} per round.` },
    reward.choices[1],
  ];
}

function pendingBossReward(run) {
  const reward = bossRewards.find(({ wins }) => run.fightsWon >= wins && !run.bossPrizes[wins]);
  return reward && { ...reward, choices: bossChoices(run, reward) };
}

function hasBossPrize(run, wins, id) {
  return run?.bossPrizes?.[wins] === id || run?.rematchPrizes?.[wins] === id;
}

function claimRematchPrizes(run) {
  for (const reward of bossRewards) {
    const { wins } = reward;
    if (run.fightsWon < normalFightCount + wins || run.rematchPrizes[wins]) continue;
    const chosen = run.bossPrizes[wins];
    if (!chosen) continue;
    const existing = chosen === 'rusty-axe' && run.activeBonuses.includes('equipment') ? 'sharpening-stone' : chosen;
    const unclaimed = bossChoices(run, reward).find(({ id }) => id !== existing);
    if (unclaimed) {
      run.rematchPrizes[wins] = unclaimed.id;
      run.rematchNotices.push(unclaimed.id);
    }
  }
}

function poisonDamage(run) { return tetanusDamage + (hasBossPrize(run, 5, 'sharpening-stone') ? 1 : 0); }

function chooseBossReward(run, id) {
  if (!['loot', 'ready', 'fight'].includes(run.phase)) return false;
  const reward = pendingBossReward(run);
  const prize = reward?.choices.find((choice) => choice.id === id);
  if (!prize) return false;
  run.bossPrizes[reward.wins] = id;
  claimRematchPrizes(run);
  return true;
}

function enemyCadence(run) {
  const foe = challengers[run.stage];
  return foe.shape === 'dm' && (run.enemyHp <= runEnemyMaxHp(run) / 2 || run.enemyPotions < 3)
    ? enragedDmCadence
    : foe;
}

function enemyWantsPotion(run) {
  return run.enemyPotions > 0 && run.enemyHp <= runEnemyMaxHp(run) * .40;
}

function enemyIntent(run) {
  if (enemyWantsPotion(run)) return 'potion';
  const spell = nextDmSpell(run);
  if (spell) return spell.id;
  if (enemyPowerCharge(run) === 1) return 'heavy';
  const { pattern } = enemyCadence(run);
  return pattern[(run.round - 1) % pattern.length];
}

function enemyPowerCharge(run) {
  const { heavyEvery } = enemyCadence(run);
  const elapsed = Math.max(0, run.round - run.lastEnemyHeavyRound);
  return Math.min(elapsed / heavyEvery, enemyWantsPotion(run) || nextDmSpell(run) ? .94 : 1);
}

function spellCharge(run, spell) {
  const rounds = run.stage === finalStage && spell.id === 'sleep' ? 10 : spell.every;
  return Math.min(1, Math.max(0, run.round - (run[spell.last] ?? 0)) / rounds);
}

function nextDmSpell(run) {
  if (challengers[run.stage].shape !== 'dm') return undefined;
  return dmSpells.find((spell) => spellCharge(run, spell) === 1);
}

function asleep(run) { return (run.sleepUntil ?? 0) > 0 && run.round <= run.sleepUntil; }
function nullified(run) { return Boolean(run.nullifiedStat) && run.round > run.lastNullifyRound && run.round <= run.nullifyUntil; }
function combatPerkTier(run, stat) {
  const suppressed = run.nullifiedStat === stat && nullified(run);
  return suppressed ? 0 : perkTier(run, stat);
}

function canPixieHeal(run, maxHp) {
  return run.legendary.includes('lantern-pixie') && run.pixieHeals > 0
    && (run.playerHp < maxHp || asleep(run) || nullified(run));
}

function drawRewardCards(run, random = Math.random) {
  const { stage, appearance, potionBonus, potionTier } = run;
  const luck = effectiveStats(run).luck;
  const luckTier = perkTier(run, 'luck');
  const gearMultiplier = run.activeBonuses.includes('treasure') ? 2 : 1;
  const alliesTarget = undeadRecruitment[stage + 1] ?? 0;
  const cards = [];
  for (let index = 0; index < 3; index += 1) {
    let roll = random();
    const setback = luckTier ? 0 : .055;
    const specialty = gearMultiplier * Math.min(.075, .015 + .002 * stage + .003 * Math.max(0, luck));
    const uncommon = luckTier >= 2 && index === 2 ? .40 - specialty
      : Math.min(.20, .065 + .003 * stage + .008 * Math.max(0, luck));
    const available = rewardCards.filter((card) => {
      if (cards.includes(card)) return false;
      if (card === angelCard) return run.clears >= 3 && stage < finalStage
        && run.legendary.length < legendaryCards.length && !cards.some((chosen) => chosen.kind === 'legendary');
      if (card.kind === 'legendary') return run.clears >= 3 && !run.legendary.includes(card.id) && !cards.includes(angelCard);
      if (card.kind === 'epic' && run.clears < 2) return false;
      if (card.kind === 'rare' && !run.clears) return false;
      if (card.appearance) {
        const rank = equippedCard(appearance[card.appearance])?.rank ?? 0;
        return card.rank > rank && !cards.some((chosen) => chosen.appearance === card.appearance);
      }
      if (card.potionUpgrade === 'potionBonus') return potionBonus < maxExtraPotions;
      if (card.potionUpgrade === 'potionTier') return potionTier < potionStrengths.length - 1;
      return true;
    });
    const orderedOdds = [
      ['blessing', .0008],
      ['legendary', Math.min(.032, .012 + Math.min(maxLuck, luck) * .0008 + stage * .0002)],
      ['epic', .065], ['rare', .12], ['specialty', specialty], ['uncommon', uncommon], ['setback', setback],
    ];
    let kind = 'common';
    for (const [rarity, odds] of orderedOdds) {
      if (!available.some((card) => card.kind === rarity)
        || (rarity === 'setback' && cards.some((card) => card.kind === 'setback'))) continue;
      if (roll < odds) { kind = rarity; break; }
      roll -= odds;
    }
    if (index === 2 && luckTier >= 3 && ['common', 'uncommon'].includes(kind)) {
      kind = luckTier >= 4 && available.some((card) => card.kind === 'specialty') ? 'specialty' : 'uncommon';
    }
    const recruitsNeeded = alliesTarget - run.legendary.length - cards.filter((card) => card.kind === 'legendary').length;
    if (kind !== 'blessing' && recruitsNeeded >= 3 - index && available.some((card) => card.kind === 'legendary')) kind = 'legendary';
    const shortlist = available.filter((card) => card.kind === kind);
    const pool = shortlist.length ? shortlist : available.filter((card) => card.kind === 'common');
    cards.push(pool[Math.floor(random() * pool.length)]);
  }
  return cards;
}

function addCardStats(run, effects) {
  for (const [key, value] of Object.entries(effects)) run.cardStats[key] = (run.cardStats[key] ?? 0) + value;
}

function convertExcessLuck(run) {
  const overflow = Math.max(0, effectiveStats(run).luck - maxLuck);
  if (!overflow) return 0;
  addCardStats(run, { luck: -overflow });
  run.points += overflow;
  return overflow;
}

function equipLegendary(run, card, announce = true) {
  if (run.legendary.includes(card.id)) return;
  run.legendary.push(card.id);
  if (announce) run.legendaryNotices.push(card.id);
  addCardStats(run, card.effects);
}

function recruitFinalAllies(run, random) {
  if (!finalWardActive(run) || run.clears < 3) return;
  const remaining = legendaryCards.filter((card) => !run.legendary.includes(card.id));
  while (run.legendary.length < requiredLegendaryAllies) {
    const [card] = remaining.splice(Math.floor(random() * remaining.length), 1);
    equipLegendary(run, card);
  }
}

function grantRewardCards(run, random) {
  if (run.cards.length) return;
  const cards = drawRewardCards(run, random);
  run.cards = cards.map((card) => card.id);
  for (const card of cards) {
    if (card === angelCard) {
      for (const companion of legendaryCards) equipLegendary(run, companion, false);
      run.legendaryNotices.push(angelCard.id);
    } else if (card.kind === 'legendary') {
      equipLegendary(run, card);
    } else if (card.appearance) run.appearance[card.appearance] = card.id;
    else {
      const stats = effectiveStats(run);
      const effects = Object.fromEntries(Object.entries(card.effects).map(([stat, change]) =>
        [stat, change < 0 && run.milestones[stat] ? Math.max(change, run.milestones[stat] - stats[stat]) : change]));
      if (Object.keys(effects).some((stat) => effects[stat] !== card.effects[stat])) {
        (run.adjustedCards ??= {})[card.id] = effects;
      }
      addCardStats(run, effects);
    }
    const overflow = convertExcessLuck(run);
    if (overflow) (run.luckConversions ??= {})[card.id] = overflow;
    if (card.potionUpgrade) run[card.potionUpgrade] += 1;
    recordMilestones(run);
  }
}

function restoreMilestones(run, random = Math.random) {
  run.milestones ??= {};
  run.milestoneNotices ??= [];
  run.bossPrizes ??= {};
  run.rematchPrizes ??= {};
  run.rematchNotices ??= [];
  run.legendary ??= [];
  run.legendaryNotices ??= [];
  run.pixieHeals ??= pixieHealsPerFight;
  if (!run.turtleThresholds) {
    run.turtleThresholds = [];
    if (run.fortressUntil >= run.round) run.fortressUntil = Math.min(run.fortressUntil, run.round + 1);
  }
  run.spendHistory ??= [];
  if (run.bossPrizes[5] === 'hooked-axe') run.bossPrizes[5] = 'rusty-axe';
  if (run.bossPrizes[15] === 'ironclaw-tonic') run.bossPrizes[15] = 'ironclaw-tunic';
  run.tetanus ??= run.tetanusTurns > 0;
  delete run.tetanusTurns;
  if (run.clears === undefined) {
    run.clears = run.fightsWon >= normalFightCount ? 1 : 0;
    if (run.clears) run.newClearBonus = clearBonuses[0].id;
  }
  run.selectedBonuses ??= [];
  run.activeBonuses ??= [];
  run.godModeUnlocked ??= run.fightsWon >= challengers.length;
  run.selectedCompanions ??= run.selectedGodMode ?? run.godModeUnlocked;
  run.selectedImmunity ??= run.selectedGodMode ?? false;
  run.activeCompanions ??= run.activeGodMode ?? false;
  run.activeImmunity ??= run.activeGodMode ?? false;
  if (run.journey && !run.journey.paidEntries) {
    run.journey.paidEntries = {};
    if (run.journey.slymPaid || run.stage > 0) run.journey.paidEntries[0] = true;
    if (run.stage >= 1) run.journey.paidEntries[1] = true;
    delete run.journey.slymPaid;
  }
  if (run.journey) reconcileJourneyMilestones(run);
  delete run.selectedGodMode;
  delete run.activeGodMode;
  convertExcessLuck(run);
  if (!run.enemyHpScaled && run.phase === 'fight' && run.stage >= normalFightCount) {
    run.enemyHp = Math.ceil(run.enemyHp / baseEnemyMaxHp(run.stage) * enemyMaxHp(run.stage));
  }
  run.enemyHpScaled = true;
  if (run.phase === 'fight' && challengers[run.stage].shape === 'dm') {
    for (const spell of dmSpells) run[spell.last] ??= Math.max(0, run.round - 1);
  }
  claimRematchPrizes(run);
  if (run.phase === 'fight' && finalWardActive(run) && run.clears >= 3) {
    const previousMax = playerMaxHp(effectiveStats(run));
    recruitFinalAllies(run, random);
    run.playerHp += playerMaxHp(effectiveStats(run)) - previousMax;
  }
  recordMilestones(run);
  return run;
}

function restoreArenaRun(stored, random = Math.random) {
  if (!stored?.stats || !Number.isInteger(stored.stage) || !challengers[stored.stage]) return undefined;
  stored = {
    ...stored,
    lastMessage: (stored.lastMessage ?? '').replace(/\bHeavy (?:Strike|Attack)(?= deals | glances | misses\.)/g, actions.heavy),
    lastRolls: (stored.lastRolls ?? []).map((line) => line.replace(/^Heavy (?:Strike|Attack) ·/, `${actions.heavy} ·`)),
  };
  if (stored.version === 5) return restoreMilestones(stored, random);
  const lastEnemyHeavyRound = stored.phase === 'fight' ? Math.max(0, stored.round - 1) : 0;
  if (stored.version === 4) {
    return restoreMilestones({ ...stored, version: 5, lastEnemyHeavyRound,
      lastMessage: stored.lastMessage.replaceAll('Goblin Union Champion', 'Goblin Fighter') });
  }
  if (![1, 2, 3].includes(stored.version)) return undefined;
  const { equipment, offers, lootChoice, lastMoves, ...progress } = stored;
  const previousStage = stored.version === 3 ? stored.stage : oldChallengerOrder[stored.stage];
  if (!Number.isInteger(previousStage) || previousStage > 18) return undefined;
  const stage = previousStage >= newBossStage ? previousStage + 1 : previousStage;
  const run = { ...newArenaRun(), ...progress, stage, version: 5, lastEnemyHeavyRound, clears: stored.clears,
    cardStats: { ...progress.cardStats }, appearance: { ...progress.appearance } };
  if (stored.version !== 3) run.fightsWon = stored.stage + (['loot', 'champion'].includes(run.phase) ? 1 : 0);
  if (run.phase === 'fight') {
    const oldMaxHp = stored.version === 3 ? baseEnemyMaxHp(previousStage) : minimumRounds * (10 + Math.floor(stored.stage / 2));
    run.enemyHp = Math.ceil(stored.enemyHp * enemyMaxHp(stage) / oldMaxHp);
    run.enemyPotions = isBossFight(stage) ? 3 : 0;
    if (stored.version !== 3) run.playerHp = stored.playerHp + 8;
  }
  if (stored.version === 3) return restoreMilestones(run);
  if (stored.version === 1) {
    for (const id of Object.values(equipment ?? {})) addCardStats(run, legacyGearStats[id] ?? {});
    if (equipment?.weapon === 'mithril') run.appearance.weapon = 'mithril';
    if (equipment?.armor === 'silk') run.appearance.armor = 'iron';
  }
  if (stored.version === 1 && run.phase === 'loot' && lootChoice === null) {
    const pending = Array.isArray(offers) ? [...new Set(offers)] : [];
    if (pending.length === 3 && pending.every((id) => Object.hasOwn(legacyCardNames, id))) {
      run.legacyCards = pending.map((id) => {
        const effects = legacyGearStats[id] ?? {};
        const specialty = id === 'mithril' || id === 'silk';
        addCardStats(run, effects);
        if (id === 'mithril') run.appearance.weapon = id;
        if (id === 'silk') run.appearance.armor = 'iron';
        return { name: legacyCardNames[id], effects, kind: specialty ? 'specialty'
          : Object.values(effects).some((value) => value < 0) ? 'trade-off' : 'bonus',
          appearance: id === 'mithril' ? 'weapon' : id === 'silk' ? 'armor' : undefined,
          note: id === 'boots' ? 'They’ll never hear you coming.' : '' };
      });
    }
  }
  for (const id of Object.values(run.appearance)) {
    const effects = equippedCard(id)?.effects ?? {};
    addCardStats(run, Object.fromEntries(Object.entries(effects).map(([stat, value]) => [stat, -value])));
  }
  if (stored.version === 1 && run.phase === 'loot' && lootChoice === null && !run.legacyCards) grantRewardCards(run, random);
  run.lastMessage = run.lastMessage.replaceAll('Heavy Attack', 'Heavy Strike');
  return restoreMilestones(run);
}

function startArenaFight(run, random = Math.random) {
  const retry = run.journey && run.phase === 'defeat' && run.journey.recovered;
  if (!retry && !['ready', 'loot'].includes(run.phase) && !(run.phase === 'champion' && canEnterUndead(run))) return false;
  if (pendingBossReward(run)) return false;
  if (!retry && run.phase !== 'ready' && (run.stage === finalStage || (run.stage === normalFightCount - 1 && !canEnterUndead(run)))) {
    run.phase = 'champion';
    return true;
  }
  const stage = journeyEntryStage(run);
  const entry = run.journey && journeyFights[stage];
  if (entry && !run.journey.paidEntries[stage]) {
    const fee = journeyEntryFee(run.journey, stage);
    if (run.journey.coins < fee) return false;
    run.journey.coins -= fee;
    run.journey.paidEntries[stage] = true;
  }
  if (!retry && run.phase !== 'ready') run.stage += 1;
  if (run.journey) {
    run.journey.paused = true;
    run.journey.practiceCombat = run.stage < percentRollFightCount;
    run.journey.fightItems = Object.fromEntries(Object.keys(journeyOffers)
      .filter((id) => journeyOffers[id].nextFight && queuedFightItem(run.journey, id)).map((id) => [id, true]));
    delete run.journey.nextFightItems;
    delete run.journey.nextFightTonic;
    delete run.journey.nextFightFlask;
    delete run.journey.fightTonic;
    delete run.journey.recovered;
    delete run.journey.lastArenaCandy;
    delete run.journey.lastFightPayout;
    delete run.journey.lastEmeraldPayout;
    delete run.journey.lastShortcutEmeraldPayout;
    delete run.journey.lostPondLuck;
  }
  run.phase = 'fight';
  delete run.combatPaused;
  delete run.legacyArenaFight;
  run.round = 1;
  run.milestoneNotices = [];
  recruitFinalAllies(run, random);
  recordMilestones(run);
  run.playerHp = playerMaxHp(arenaCombatStats(run));
  run.replaySuperboss = isReplaySuperboss(run, run.stage);
  run.useUndeadPreparation = run.stage >= normalFightCount;
  run.enemyHp = runEnemyMaxHp(run);
  run.enemyHpScaled = true;
  run.cooldown = 0;
  run.potions = 3 + run.potionBonus + Number(Boolean(activeFightItems(run).flask)) + prestigeTotal(run.journey, 'potions')
    + (run.journey ? activeJourneyRewards(run.journey).reduce((sum, reward) => sum + (reward.potions ?? 0), 0) : 0);
  run.enemyPotions = isBossFight(run.stage) ? 3 : 0;
  run.lastEnemyHeavyRound = 0;
  for (const spell of dmSpells) run[spell.last] = 0;
  run.sleepUntil = 0;
  run.nullifyUntil = 0;
  delete run.nullifiedStat;
  run.guardFocus = false;
  run.staggered = false;
  delete run.lastStaggerRound;
  run.secondWindUsed = false;
  run.tetanus = false;
  run.potionWard = false;
  run.drillCharges = 0;
  run.foxUntil = 0;
  run.fortressUntil = 0;
  run.pixieHeals = pixieHealsPerFight;
  run.turtleThresholds = [];
  run.spendHistory = [];
  run.cards = [];
  delete run.adjustedCards;
  delete run.luckConversions;
  delete run.legacyCards;
  run.lastRolls = [];
  run.lastMessage = challengers[run.stage].quip;
  return true;
}

function recoverJourneyAttempt(run) {
  const journey = run.journey;
  if (!journey || run.phase !== 'defeat' || journey.recovered) return false;
  journey.coins -= Math.floor(journey.coins / 2);
  journey.recovered = true;
  return true;
}

function spendArenaPoint(run, key) {
  if (run.phase !== 'ready' && run.phase !== 'loot' && !(run.phase === 'defeat' && run.journey?.recovered)) return false;
  if (!Object.hasOwn(run.stats, key)) return false;
  const cost = key === 'recovery' ? 2 : 1;
  if (run.points < cost || (key === 'recovery' && run.stats.recovery >= 2)
    || (key === 'luck' && effectiveStats(run).luck >= maxLuck)) return false;
  run.spendHistory.push({ key, cost, milestone: run.milestones[key] });
  run.points -= cost;
  run.stats[key] += 1;
  recordMilestones(run);
  return true;
}

function undoArenaPoint(run) {
  if ((!['ready', 'loot'].includes(run.phase) && !(run.phase === 'defeat' && run.journey?.recovered))
    || !run.spendHistory.length) return false;
  const { key, cost, milestone } = run.spendHistory.pop();
  run.stats[key] -= 1;
  run.points += cost;
  if (milestone) run.milestones[key] = milestone;
  else delete run.milestones[key];
  run.milestoneNotices = run.milestoneNotices.filter(({ stat, level }) => stat !== key || level <= (milestone ?? 0));
  return true;
}

function opposedRoll(attackBonus, defenseBonus, random) {
  const attack = 1 + Math.floor(random() * 20);
  const defense = 1 + Math.floor(random() * 20);
  const format = (face, bonus) => `${face} ${bonus < 0 ? '−' : '+'} ${Math.abs(bonus)} = ${face + bonus}`;
  return {
    margin: attack + attackBonus - defense - defenseBonus,
    details: `${format(attack, attackBonus)} vs ${format(defense, defenseBonus)}`,
  };
}

function attackDamage(base, margin, bigHitBonus) {
  if (margin < -7) return 0;
  if (margin < 0) return Math.max(1, Math.ceil(base * .55));
  return Math.max(1, base + (margin >= 9 ? bigHitBonus : 0));
}

function journeyAttackRoll(run, guardFocus, intent, heavy, preparationGap, random) {
  const { weapon, weapons } = run.journey;
  const stance = run.stage < 2 ? 0 : intent === 'guard' ? (heavy ? -4 : -12)
    : ['open', 'potion'].includes(intent) ? 6 : 0;
  const chance = Math.max(1, Math.min(100, journeyHitChance(run.stage, weapon, weapons[weapon].level, guardFocus) + stance
    + (activeFightItems(run).edgeOil ? 8 : 0) + 4 * prestigeTotal(run.journey, 'aim') - 5 * preparationGap));
  const face = Math.floor(random() * 100) + 1;
  const margin = face > chance ? -8 : face > chance - 7 ? -2 : Math.floor((chance - face) / 4);
  return { margin, details: `${face} / 100 · ${chance}% hit chance` };
}

function rangedEffect(foe, special, boss) {
  if (!special) return foe.shape === 'frog' ? 'chili' : undefined;
  if (!boss) return 'crescent';
  if (foe.undead) return { champion: 'bone-wave', staff: 'grave-ray' }[foe.detail]
    ?? { tiger: 'wraith-pounce', dm: 'fallen-stars' }[foe.shape];
  return { champion: 'shockwave', staff: 'heaven-ray' }[foe.detail]
    ?? { dm: 'meteor', tiger: 'tiger-claws' }[foe.shape];
}

function takeArenaTurn(run, action, random = Math.random, effects = []) {
  const sleeping = asleep(run);
  const pixieCast = action === 'pixie-heal';
  if (run.phase !== 'fight' || pendingBossReward(run)
    || (!pixieCast && (sleeping ? action !== 'wait' : !Object.hasOwn(actions, action)))
    || (action === 'heavy' && run.cooldown > 0)) return false;
  const stats = arenaCombatStats(run);
  const fightItems = activeFightItems(run);
  const maxHp = playerMaxHp(stats);
  if (action === 'potion' && (!run.potions || run.playerHp >= maxHp)) return false;
  if (pixieCast && !canPixieHeal(run, maxHp)) return false;
  const messages = [];
  const has = (id) => run.legendary.includes(id);
  if (action === 'strike' && !(run.foxUntil >= run.round) && has('three-tail-fox') && random() < .20) {
    run.foxUntil = run.round + 2;
    messages.push('The Spirit Fox grants +12 Speed for three rounds.');
    effects.push({ type: 'fox' });
  }
  const foxBoost = run.foxUntil >= run.round;
  if (foxBoost) stats.speed += 12;
  let intent = enemyIntent(run);
  const foe = challengers[run.stage];
  const boss = isBossFight(run.stage);
  const firstBoss = run.stage === bossInterval - 1;
  const finalBoss = run.stage === finalStage;
  const fast = stats.speed >= 1 + Math.floor(run.stage / 2);
  const guarding = action === 'guard';
  const heavy = action === 'heavy';
  const damagePerRound = baseEnemyMaxHp(run.stage) / minimumRounds;
  const preparationGap = run.journey && !run.legacyArenaFight && (!foe.undead || run.useUndeadPreparation)
    ? journeyPreparationGap(run, run.stage, run.journey.weapon, run.journey.weapons[run.journey.weapon].level, run.replaySuperboss ?? false) : 0;
  const paceFloor = Math.floor(runEnemyMaxHp(run) / minimumRounds * Math.max(0, minimumRounds - run.round));
  const poisoned = run.tetanus;
  const rustyAxe = hasBossPrize(run, 5, 'rusty-axe') || run.activeBonuses.includes('equipment');
  const powerTier = combatPerkTier(run, 'power');
  const survivalFloor = run.round < minimumRounds ? 1 : 0;
  const arenaPressure = Math.max(0, run.stage - 7);
  run.lastRolls = [];

  function bonusDamage(amount, floor = paceFloor) {
    if (finalWardActive(run)) {
      if (amount > 0 && !messages.includes('The Soul Ward repels your attacks.')) messages.push('The Soul Ward repels your attacks.');
      return 0;
    }
    const damage = Math.min(amount, Math.max(0, run.enemyHp - floor));
    run.enemyHp -= damage;
    return damage;
  }

  function tryTetanus(damage) {
    if (damage > 0 && run.enemyHp > 0 && !run.tetanus && rustyAxe && random() < starterProcChance) {
      run.tetanus = true;
      effects.push({ type: 'poison' });
      messages.push('Rusty Axe inflicts Tetanus for the rest of the fight.');
    }
  }

  function playerMove() {
    if (pixieCast) {
      const healed = Math.min(maxHp - run.playerHp, Math.ceil(maxHp * .50));
      const cleansed = sleeping || nullified(run);
      run.playerHp += healed;
      run.pixieHeals -= 1;
      run.sleepUntil = 0;
      run.nullifyUntil = 0;
      delete run.nullifiedStat;
      effects.push({ type: 'pixie', big: true });
      messages.push(`Lantern Pixie restores ${healed} HP${cleansed ? ' and clears the GM’s spell effects' : ''}.`);
    } else if (sleeping) {
      messages.push('You sleep through this turn.');
    } else if (guarding) {
      run.guardFocus = true;
      if (hasBossPrize(run, 10, 'commanders-drill')) run.drillCharges = 2;
      if (hasBossPrize(run, 5, 'battered-shield')) effects.push({ type: 'guard' });
      messages.push('You brace and line up your next attack.');
    } else if (action === 'potion') {
      const healed = Math.min(maxHp - run.playerHp, Math.ceil(maxHp * (potionStrengths[run.potionTier] + (fightItems.herb ? .10 : 0))));
      run.playerHp += healed;
      run.potions -= 1;
      messages.push(`Potion restores ${healed} HP.`);
      const ward = hasBossPrize(run, 10, 'shamans-charm');
      effects.push({ type: 'heal', ward });
      if (ward) {
        run.potionWard = true;
        messages.push('Shaman’s Charm wards you against the next hit.');
      }
    } else {
      const trainingBonus = run.journey && !run.legacyArenaFight ? journeyAttackBonus(run.journey) : 0;
      const attackBonus = 3 + Math.floor(stats.speed / 3) + (run.guardFocus ? 4 : 0) + trainingBonus;
      const baseDefense = (boss ? 2 + Math.floor(run.stage / 5) : Math.floor(run.stage / 7))
        + Math.floor(arenaPressure / 3) + Math.ceil(preparationGap * 1.5);
      const defenseBonus = baseDefense + (intent === 'guard' ? heavy ? (foe.undead ? 3 : 0) : boss ? 6 : 4
        : ['open', 'potion'].includes(intent) ? -4 : 0);
      const guardFocus = run.guardFocus;
      const journeyFight = run.journey && !run.legacyArenaFight
        && run.stage < percentRollFightCount && (run.journey.practiceCombat ?? run.stage < 2);
      const rollAttack = () => journeyFight
        ? journeyAttackRoll(run, guardFocus, intent, heavy, preparationGap, random)
        : opposedRoll(attackBonus + (fightItems.edgeOil ? 3 : 0) + prestigeTotal(run.journey, 'aim')
          + (foe.undead ? prestigeTotal(run.journey, 'undeadAim') : 0), defenseBonus, random);
      const roll = rollAttack();
      const base = 7 + Math.floor(stats.power * .65) + (heavy ? 3 + stats.technique : 0);
      const strong = !heavy && roll.margin >= 9;
      const powerBonus = strong ? Math.max(0, powerTier - 4) * 2 : 0;
      const strikeCap = damagePerRound - (foe.undead ? 3 : 0);
      const weaponDamage = run.journey && !run.legacyArenaFight && roll.margin >= 0
        ? journeyWeaponDamage(run.stage, run.journey.weapon) : 0;
      const damage = bonusDamage(Math.min(attackDamage(base, roll.margin, 3), strikeCap) + powerBonus + weaponDamage, survivalFloor);
      const effect = { type: 'swing', hit: damage > 0, heavy };
      effects.push(effect);
      let landed = Number(damage > 0);
      if (damage && run.drillCharges > 0) {
        run.drillCharges -= 1;
        const riposte = bonusDamage(8, survivalFloor);
        effect.riposte = riposte > 0;
        if (riposte) messages.push(`Commander’s Drill riposte deals ${riposte} damage.`);
      }
      run.guardFocus = false;
      run.lastRolls.push(`${actions[action]} · ${roll.details}`);
      messages.push(damage ? `${actions[action]} ${roll.margin < 0 ? 'glances for' : 'deals'} ${damage} damage.` : `${actions[action]} misses.`);
      if (!run.enemyHp) return;
      tryTetanus(damage);
      if (!heavy && damage > 0 && has('three-tail-fox') && random() < .07) {
        run.lastEnemyHeavyRound = run.round;
        if (foe.shape === 'dm') for (const spell of dmSpells) run[spell.last] = run.round;
        intent = enemyIntent(run);
        effects.push({ type: 'fox-reset' });
        messages.push('The Spirit Fox drains the challenger’s charge bars.');
      }
      if (strong && damage > 0 && !run.staggered && powerTier > 0
        && (!run.lastStaggerRound || run.round - run.lastStaggerRound >= (boss && foe.undead ? 5 : 3))
        && (powerTier >= 3 || random() < (powerTier === 2 ? .70 : .40))) {
        run.staggered = true;
        run.lastStaggerRound = run.round;
        messages.push(powerTier >= 4 ? `Staggered! The next ${quickStrikeName(foe)} is canceled.`
          : `Staggered! The next ${quickStrikeName(foe)} deals half damage.`);
      }
      if (hasBossPrize(run, 15, 'tiger-talisman') && random() < .10) {
        const tiger = opposedRoll(attackBonus, baseDefense, random);
        const claw = bonusDamage(attackDamage(10, tiger.margin, 2), survivalFloor);
        if (claw) landed += 1;
        effects.push({ type: 'tiger', hit: claw > 0 });
        run.lastRolls.push(`Spirit Tiger · ${tiger.details}`);
        messages.push(claw ? `Spirit Tiger pounces for ${claw} damage!`
          : tiger.margin < -7 ? 'Spirit Tiger pounces but misses.' : 'Spirit Tiger pounces. The challenger holds on.');
      }
      if (!run.enemyHp) return;
      if (!heavy && has('spirit-totem') && random() < .25) {
        const extra = bonusDamage(8 + Math.floor(stats.power / 3), survivalFloor);
        effects.push({ type: 'totem', hit: extra > 0 });
        if (extra) messages.push(`Spirit Totem fires an eye beam for ${extra} damage.`);
      }
      if (!run.enemyHp) return;
      const tier = combatPerkTier(run, heavy ? 'technique' : 'speed');
      const canFollowUp = heavy ? tier > 0 : damage > 0 && (tier > 0 || foxBoost);
      const chance = canFollowUp ? random() : 1;
      const followUpChance = Math.min(1, [0, .20, .40, .55, .70, .75, .80, .85, .90][tier] + (foxBoost ? .20 : 0));
      const extraSwings = heavy && chance < [0, .15, .25, .40, .44, .48, .52, .56][tier - 1] ? 2
        : chance < (heavy ? [.30, .55, .65, .80, .82, .84, .86, .88][tier - 1] : followUpChance) ? 1 : 0;
      for (let swing = 0; swing < extraSwings && run.enemyHp > paceFloor; swing += 1) {
        const followUp = rollAttack();
        const bonus = bonusDamage(Math.min(attackDamage(Math.ceil(base / 2), followUp.margin, 1), Math.ceil(damagePerRound / 2)));
        if (bonus) landed += 1;
        effects.push({ type: 'swing', hit: bonus > 0 });
        run.lastRolls.push(`Follow-up · ${followUp.details}`);
        messages.push(bonus ? `Follow-up deals ${bonus} damage.` : 'Follow-up misses.');
        tryTetanus(bonus);
      }
      if (heavy && run.enemyHp > 0 && has('pet-dragon')) {
        const big = landed >= 4;
        const fireball = (12 + Math.floor(stats.technique / 3)) * (big ? 3 : 1);
        const extra = bonusDamage(fireball, survivalFloor);
        effects.push({ type: 'dragon', hit: extra > 0, big });
        if (extra) messages.push(`Pet Dragon launches ${big ? 'a giant fireball' : 'a fireball'} for ${extra} damage.`);
      }
    }
  }
  function opponentMove() {
    const protectedByTurtle = run.fortressUntil >= run.round;
    if (intent === 'sleep') {
      run.lastSleepRound = run.round;
      if (protectedByTurtle) {
        messages.push('The Spirit Turtle’s fortress blocks Sleep.');
        effects.push({ type: 'fortress' });
        return;
      }
      run.sleepUntil = run.round + 2;
      effects.push({ type: 'sleep-spell' });
      messages.push('The GM casts Sleep. You’ll miss your next two turns.');
      return;
    }
    if (intent === 'nullify') {
      run.lastNullifyRound = run.round;
      if (protectedByTurtle) {
        messages.push('The Spirit Turtle’s fortress blocks Nullify.');
        effects.push({ type: 'fortress' });
        return;
      }
      const eligible = arenaStats.filter(({ key, perks }) => key !== 'luck' && perks && perkTier(run, key) > 0);
      const stat = eligible[Math.floor(random() * eligible.length)];
      effects.push({ type: 'nullify-spell' });
      if (stat) {
        run.nullifiedStat = stat.key;
        run.nullifyUntil = run.round + 3;
        messages.push(`The GM nullifies your ${stat.name} perks for three rounds.`);
      } else messages.push('The GM casts Nullify. You have no active battle perks to suppress.');
      return;
    }
    if (intent === 'potion') {
      const strength = finalBoss ? .23 : firstBoss ? .13 : bossPotionStrength;
      const healed = Math.min(runEnemyMaxHp(run) - run.enemyHp, Math.ceil(runEnemyMaxHp(run) * strength));
      run.enemyHp += healed;
      run.enemyPotions -= 1;
      effects.push({ type: 'heal', target: 'enemy' });
      messages.push(`${foe.name} drinks a potion and restores ${healed} HP.`);
      return;
    }
    if (intent !== 'heavy' && intent !== 'strike') return;
    const big = intent === 'heavy';
    if (big) run.lastEnemyHeavyRound = run.round;
    const staggered = !big && run.staggered;
    if (staggered) run.staggered = false;
    if (staggered && combatPerkTier(run, 'power') >= 4) {
      messages.push(`Stagger cancels the challenger’s ${quickStrikeName(foe)}.`);
      return;
    }
    const undeadPressure = foe.undead ? 5 + Math.floor((run.stage - normalFightCount) / 3) : 0;
    const attackBonus = (boss ? 5 + Math.floor(run.stage / 3) : 1 + Math.floor(run.stage / 6))
      + Math.floor(arenaPressure / 3) + undeadPressure + (big ? boss ? 4 : 2 : 0) + Number(run.replaySuperboss ?? false);
    const defenseBonus = 1 + Math.floor(stats.defense / 3) + (guarding ? 7 : 0);
    const roll = opposedRoll(attackBonus, defenseBonus, random);
    const level = Math.floor(run.stage / bossInterval);
    const base = (boss ? bossDamage[level % bossDamage.length][big ? 'heavy' : 'light']
      : big ? 10 + Math.floor(run.stage * .48) : 3 + Math.floor(run.stage * .31)) + (big ? foe.heavyExtra ?? 0 : 0);
    const scaled = finalBoss ? Math.ceil(base * (big ? 2.6 : 1.8) + (big ? 12 : 8))
      : foe.undead && boss ? Math.ceil(base * 1.35 + (big ? 6 : 4)) : base;
    const pressureDamage = Math.floor(arenaPressure * (boss ? big ? 1.1 : 1.3 : big ? .9 : .85))
      + undeadPressure * (finalBoss ? 20 : boss ? 5 : 3) + preparationGap * (boss ? 2 : 1);
    const fightIntensity = run.replaySuperboss ? 1.20 : boss && foe.undead && run.useUndeadPreparation ? 1.25 : 1;
    const raw = attackDamage(Math.ceil((scaled + pressureDamage) * fightIntensity), roll.margin,
      big ? boss ? 6 : 3 : boss ? 2 : 1);
    const attack = big ? foe.heavyName ?? 'Heavy Strike' : quickStrikeName(foe);
    const effect = { type: 'incoming', projectile: rangedEffect(foe, big, boss), heavy: big, hit: false, guarding };
    effects.push(effect);
    run.lastRolls.push(`Enemy ${attack} · ${roll.details}`);
    if (protectedByTurtle && raw > 0) {
      effect.blocked = true;
      messages.push(`The Spirit Turtle’s fortress absorbs ${attack}.`);
      return;
    }
    if (raw > 0 && guarding && hasBossPrize(run, 5, 'battered-shield') && random() < starterProcChance) {
      const reflected = bonusDamage(Math.floor(raw * (staggered ? .5 : 1)));
      effect.deflected = true;
      effect.reflected = reflected > 0;
      messages.push(reflected ? `Battered Shield reflects ${attack} for ${reflected} damage.` : `Battered Shield deflects ${attack}.`);
      return;
    }
    const defenseTier = guarding ? combatPerkTier(run, 'defense') : 0;
    const blocked = raw > 0 && defenseTier > 0 && random() < [.15, .30, .40, .50, .54, .58, .62, .66][defenseTier - 1];
    const defenseFactor = (guarding ? .25 : 1) * (staggered ? .5 : 1);
    const damage = blocked ? 0 : Math.floor(raw * defenseFactor);
    if (damage > 0 && (run.potionWard || hasDamageImmunity(run))) {
      effect.blocked = true;
      effect.ward = run.potionWard && !hasDamageImmunity(run);
      messages.push(hasDamageImmunity(run) ? `Damage immunity shrugs off ${attack}.` : `Shaman’s Charm absorbs ${attack}.`);
      if (effect.ward) run.potionWard = false;
      return;
    }
    const previousHp = run.playerHp;
    run.playerHp = Math.max(0, run.playerHp - damage);
    effect.hit = damage > 0;
    effect.blocked = blocked;
    messages.push(blocked ? `Perfect Block! You take no damage from ${attack}.`
      : damage ? `${attack} hits you for ${damage} damage.` : guarding ? 'Your guard holds.' : `${attack} misses you.`);
    const vitalityTier = combatPerkTier(run, 'vitality');
    if (run.playerHp === 0 && vitalityTier > 0 && !run.secondWindUsed) {
      run.secondWindUsed = true;
      run.playerHp = Math.max(1, Math.ceil(maxHp * [0, .15, .25, .40, .45, .50, .55, .60][vitalityTier - 1]));
      messages.push(`Second Wind! You’re still standing with ${run.playerHp} HP.`);
    }
    if (damage > 0 && run.playerHp > 0 && has('spirit-turtle')) {
      const crossed = turtleThresholds.filter((threshold) => previousHp > maxHp * threshold
        && run.playerHp <= maxHp * threshold && !run.turtleThresholds.includes(threshold));
      if (crossed.length) {
        run.turtleThresholds.push(...crossed);
        run.fortressUntil = run.round + 2;
        effects.push({ type: 'fortress' });
        messages.push(`The Spirit Turtle’s ${Math.round(crossed[0] * 100)}% fortress protects you for the next two rounds.`);
      }
    }
    if (damage > 0 && hasBossPrize(run, 15, 'ironclaw-tunic')) {
      const thorns = bonusDamage(3, survivalFloor);
      effect.thorns = thorns > 0;
      if (thorns) messages.push(`Iron Claw Tunic deals ${thorns} thorn damage.`);
    }
  }

  if (fast || guarding || sleeping || pixieCast || action === 'potion') {
    playerMove();
    if (run.enemyHp > 0) opponentMove();
  } else {
    opponentMove();
    if (run.playerHp > 0 && run.enemyHp > 0) playerMove();
  }
  if (poisoned && run.enemyHp > 0 && run.playerHp > 0) {
    const poison = bonusDamage(poisonDamage(run), survivalFloor);
    if (poison) effects.push({ type: 'poison' });
    if (poison) messages.push(`Tetanus deals ${poison} poison damage.`);
  }
  if (run.playerHp > 0 && run.playerHp < maxHp && has('lantern-pixie') && random() < .18) {
    const healed = Math.min(maxHp - run.playerHp, Math.ceil(maxHp * .10));
    run.playerHp += healed;
    effects.push({ type: 'pixie' });
    messages.push(`Lantern Pixie heals you for ${healed} HP.`);
  }
  run.lastMessage = messages.join(' ');
  run.totalRounds += 1;
  run.cooldown = heavy ? heavyCooldown(stats) : Math.max(0, run.cooldown - 1);
  if (run.enemyHp <= 0) {
    run.lastFightRounds = run.round;
    run.fightsWon += 1;
    run.phase = 'loot';
    if (run.journey) {
      const fight = journeyFights[run.stage];
      if (fight) {
        const payout = journeyVictoryGold(run.journey, run.stage);
        run.journey.coins += payout;
        run.journey.lastFightPayout = payout;
        if (fight.reward) bankJourneyReward(run.journey, fight.reward, `First victory over ${challengers[run.stage].name}`);
      }
      run.journey.lastEmeraldPayout = awardVictoryEmeralds(run.journey, run.stage + 1);
      if (run.journey.pendingShortcutEmeralds) {
        const before = run.journey.emeralds;
        delete run.journey.pendingShortcutEmeralds;
        reconcilePrestigeProgress(run);
        run.journey.lastShortcutEmeraldPayout = run.journey.emeralds - before;
      }
      run.journey.lastArenaCandy = tryJourneyCandy(run, 'arena', random);
    }
    claimRematchPrizes(run);
    if (run.stage === normalFightCount - 1) {
      run.clears += 1;
      run.newClearBonus = clearBonuses[run.clears - 1]?.id;
    }
    if (run.stage === finalStage && !run.godModeUnlocked) {
      run.godModeUnlocked = true;
      run.selectedCompanions = true;
      run.selectedImmunity = false;
    }
    if (run.stage < normalFightCount - 1 || canEnterUndead(run)
      || (foe.undead && run.stage < challengers.length - 1)) run.points += 2;
    grantRewardCards(run, random);
  } else if (run.playerHp <= 0) {
    run.phase = 'defeat';
    if (run.journey && !run.journey.pondLuckProtected && fishLuckPoints(run.journey) > 0) {
      run.journey.lostPondLuck = true;
      run.journey.fishCaught = {};
    }
  } else run.round += 1;
  return true;
}

function autoArenaAction(run) {
  const intent = enemyIntent(run);
  const maxHp = playerMaxHp(arenaCombatStats(run));
  const pixie = canPixieHeal(run, maxHp);
  if (asleep(run)) return pixie && (run.playerHp <= maxHp * .75 || intent === 'heavy') ? 'pixie-heal' : 'wait';
  const sheltered = run.fortressUntil >= run.round;
  if (pixie && (sheltered || intent !== 'heavy') && (run.playerHp <= maxHp * .50
    || (nullified(run) && run.playerHp <= maxHp * .65))) return 'pixie-heal';
  if (intent === 'heavy') return 'guard';
  if (run.potions > 0 && run.playerHp <= maxHp * .55) return 'potion';
  return run.cooldown === 0 ? 'heavy' : 'strike';
}

if (typeof module !== 'undefined') {
  module.exports = { challengers, rewardCards, newArenaRun, restoreArenaRun, startArenaFight, takeArenaTurn,
    autoArenaAction, spendArenaPoint, undoArenaPoint, chooseBossReward, pendingBossReward, enemyIntent, enemyPowerCharge, effectiveStats, drawRewardCards, enemyMaxHp,
    isBossFight, minimumRounds, startJourneyActivity, takeJourneyStep, takeJourneySteps, buyJourneyOffer, journeyCandyPool,
    journeyCarrotCount, journeyTrainingGoal, journeyHitChance, journeyCleanDamage, addJourneyToSavedRun, selectJourneyCrop,
    currentJourneyOffer, recoverJourneyAttempt, journeyHarvestGoal, harvestUpgradePrice, arenaCombatStats,
    castPondLine, pondLineState, reelPondLine, fishLuckPoints, protectPondLuck, pondRods, buyPondRod, retirementMarks, legacyBonuses,
    journeyFights, journeyWeapons, journeyStepDuration, prestigeBoxes, buyPrestigeBox, journeyRewards, runEnemyMaxHp, journeyEntryFee, journeyRecommendedLevel };
}

const arenaPalette = [
  '#100b1e', '#1a142a', '#261d38', '#33264b', '#44345c', '#594263',
  '#746184', '#a493ad', '#c1a9c2', '#ede1dc', '#fff3d6', '#362424',
  '#76534c', '#a5745c', '#d49a69', '#f2bd88', '#704377', '#a35999',
  '#d77aaa', '#78ad71', '#456752', '#739155', '#a1be68', '#bfd982',
  '#537e6d', '#b2525c', '#e27667', '#f49d65', '#ad704d', '#617eb1',
  '#7560ad', '#9c85c9', '#beabef', '#d5a854', '#f0cc76', '#b34562',
  '#e26a7e', '#faf0a2', '#123a2d', '#78d49b', '#b5f3c0',
  '#7694a7', '#aec5d2', '#d5e6f0', '#f3fbff',
  '#0c1c32', '#142f50', '#1b4065', '#527997', '#ff7425',
];
const undeadShades = arenaPalette.map((hex) => {
  const rgb = Number.parseInt(hex.slice(1), 16);
  return Math.min(4, Math.floor(((rgb >> 16) * .21 + ((rgb >> 8) & 255) * .72 + (rgb & 255) * .07) / 52));
});

function challengerHead(foe) {
  const shortHeads = { slime: 83, rat: 88, stick: 84, rock: 81, frog: 79, spider: 84, tiger: 72, bear: 74, ogre: 52, dm: 50 };
  const goblinHeads = { splint: 73, champion: 53, 'one-arm': 61, helmet: 51, staff: 60, socks: 68, crest: 59, shield: 51, singer: 60 };
  return { x: 235, y: shortHeads[foe.shape] ?? goblinHeads[foe.detail] ?? 65 };
}

function drawGoblin(foe, p, line) {
  function face(x, y, width) {
    p(0, x, y, width, 17);
    p(foe.color, x + 2, y + 2, width - 4, 13);
    p(foe.color, x - 3, y + 5, 5, 4);
    p(0, x + 3, y + 6, 4, 3);
    p(0, x + 10, y + 6, 4, 3);
    p(37, x + 3, y + 6, 2, 1);
    p(7, x + 5, y + 12, 7, 2);
  }
  function boots(x, separation, color = 12) {
    for (const left of [x, x + separation]) {
      p(0, left, 96, 11, 9);
      p(color, left + 1, 97, 8, 6);
    }
  }
  switch (foe.detail) {
    case 'splint':
      p(0, 31, 69, 7, 24); p(8, 32, 70, 3, 20); p(8, 34, 69, 6, 2);
      p(0, 12, 88, 26, 6); p(7, 13, 89, 23, 3);
      line(8, 14, 93, 6, 101, 2); p(0, 4, 99, 7, 6); p(7, 6, 100, 3, 4);
      p(22, 13, 77, 16, 11); p(20, 9, 84, 15, 7);
      p(9, 6, 90, 11, 7); p(13, 7, 90, 2, 8); p(0, 4, 96, 12, 4);
      face(13, 67, 18); p(9, 13, 69, 16, 2);
      p(0, 21, 87, 15, 20); p(0, 18, 91, 21, 12);
      p(7, 22, 89, 13, 16); p(7, 20, 92, 17, 10); p(2, 23, 91, 11, 12);
      line(8, 25, 92, 32, 102); line(8, 32, 92, 25, 102); p(33, 28, 96, 3, 3);
      break;
    case 'champion':
      p(0, 5, 60, 36, 40); p(35, 8, 64, 30, 31);
      p(33, 7, 64, 8, 7); p(33, 33, 62, 8, 8);
      p(34, 27, 77, 8, 8); boots(8, 22, 6);
      face(13, 47, 22); p(34, 12, 47, 24, 6);
      p(33, 13, 43, 5, 7); p(33, 30, 43, 5, 7);
      p(0, -7, 71, 21, 22); p(33, -5, 73, 17, 18); p(35, -3, 75, 13, 14);
      p(34, 2, 78, 4, 7);
      break;
    case 'one-arm':
      p(0, 10, 68, 25, 31); p(16, 12, 71, 21, 25);
      line(33, 14, 73, 27, 91, 3); p(16, 33, 67, 4, 8);
      p(21, 3, 66, 9, 19); p(0, -4, 53, 8, 24); p(13, -3, 54, 6, 21); p(28, -5, 48, 10, 10);
      face(13, 55, 19); p(16, 13, 55, 19, 4); boots(11, 15);
      break;
    case 'helmet':
      p(0, 9, 59, 28, 44); p(35, 11, 62, 24, 39);
      p(36, 28, 64, 8, 35); p(6, 12, 66, 12, 22); p(33, 12, 83, 22, 3);
      face(13, 46, 20); p(7, 11, 46, 24, 7); p(36, 26, 38, 6, 10);
      p(0, -6, 44, 3, 60); p(35, -3, 45, 13, 16); p(33, -3, 45, 12, 2);
      boots(9, 18, 6);
      break;
    case 'staff':
      p(0, 9, 69, 24, 20); p(0, 5, 85, 33, 19);
      p(30, 11, 69, 19, 19); p(16, 7, 86, 29, 16); p(31, 18, 72, 5, 27);
      p(33, 15, 79, 12, 4);
      face(13, 55, 18); p(16, 10, 54, 27, 6); p(30, 15, 49, 18, 6);
      p(16, 30, 57, 7, 14); p(13, -2, 56, 4, 47);
      p(31, -6, 51, 12, 10); p(32, -4, 49, 8, 9); p(10, -2, 51, 3, 3);
      break;
    case 'socks':
      p(0, 7, 73, 30, 23); p(29, 9, 75, 26, 19); p(32, 10, 76, 22, 5);
      face(13, 63, 19); p(18, 11, 62, 24, 4);
      for (const x of [7, 26]) {
        p(0, x, 91, 14, 14); p(9, x + 1, 92, 12, 11);
        p(18, x + 1, 93, 12, 2); p(31, x + 1, 98, 12, 2);
      }
      break;
    case 'crest':
      p(0, 3, 65, 34, 33); p(28, 6, 69, 28, 25);
      p(13, 5, 67, 10, 8); p(13, 28, 67, 9, 8); p(12, 9, 82, 25, 5);
      face(10, 55, 24); p(12, 10, 53, 24, 6); p(28, 22, 49, 11, 5); p(33, 20, 54, 3, 4);
      p(0, -4, 76, 4, 23); p(13, -8, 70, 9, 12); boots(6, 18, 11);
      break;
    case 'shield':
      p(0, 13, 55, 24, 45); p(29, 15, 58, 21, 38);
      p(7, 14, 62, 24, 8); p(8, 28, 68, 9, 20);
      face(17, 46, 17); p(8, 15, 45, 22, 6); p(7, 30, 49, 6, 12); p(34, 24, 40, 6, 8);
      p(0, -7, 61, 22, 39); p(8, -5, 63, 18, 35); p(29, -3, 65, 14, 31);
      p(34, 1, 72, 6, 13); p(34, -1, 76, 10, 4); boots(13, 14, 6);
      break;
    default:
      p(0, 12, 72, 19, 26); p(19, 14, 73, 15, 23); p(22, 14, 74, 13, 7);
      p(12, 13, 87, 18, 4); p(33, 18, 87, 5, 4);
      p(0, -2, 57, 5, 43); p(13, -1, 58, 2, 40);
      p(8, -3, 54, 6, 6); p(7, -1, 49, 3, 8);
      face(14, 59, 16); p(33, 14, 59, 16, 3); boots(11, 13);
  }
}

function drawJourneyBackdrop(p, setting) {
  const forest = setting === 'harvest';
  p(forest ? 38 : 41, 0, 0, 320, 128);
  p(forest ? 20 : 42, 0, 55, 320, 49);
  p(forest ? 24 : 43, 0, 45, 320, 13);
  for (const x of [14, 50, 144, 190, 280, 306]) {
    if (forest) {
      p(11, x, 18, 9, 79); p(12, x + 1, 31, 4, 57);
      p(20, x - 16, 9 + x % 15, 40, 22); p(21, x - 11, 8 + x % 15, 27, 10);
    } else {
      p(12, x, 47, 6, 52); p(13, x, 49, 4, 48);
    }
  }
  if (!forest) {
    p(12, 0, 57, 320, 3); p(13, 0, 69, 320, 4);
    for (const x of [163, 275]) {
      p(12, x + 7, 57, 4, 39); p(13, x, 41, 18, 18);
      p(34, x + 2, 43, 14, 14); p(25, x + 5, 46, 8, 8); p(37, x + 7, 48, 4, 4);
    }
  }
  p(forest ? 12 : 13, 0, 96, 320, 32);
  for (let x = 4; x < 318; x += 16) {
    p(forest ? 21 : 14, x, 98 + x % 6, 10, 2);
    p(forest ? 13 : 12, x + 2, 111 + x % 9, 6, 2);
  }
}

function drawPondShore(p) {
  drawJourneyBackdrop(p, 'harvest');
  p(46, 137, 57, 183, 71);
  p(47, 154, 61, 166, 5);
  p(46, 130, 77, 65, 51);
  p(45, 141, 102, 179, 26);
  for (let x = 152; x < 310; x += 23) {
    p(47, x, 73 + x % 38, 10, 1);
    p(47, x + 7, 80 + x % 42, 14, 2);
  }
  for (const x of [138, 150, 304]) {
    p(21, x, 97, 2, 19); p(22, x - 4, 106, 9, 2); p(28, x - 1, 94, 4, 6);
  }
}

const pondRodArt = [
  { pole: [12, 28], bobber: ['..WWW..', '.WWWWW.', 'WWWWWWW', 'OOOOOOO', '.OOOOO.', '..OOO..'] },
  { pole: [20, 39], bobber: ['.....WW', '....WWW', '..WWWWW', '.WWWWO.', 'OOOOO..', 'OOOO...'] },
  { pole: [28, 27], bobber: ['.WWWWW.', 'WWWWWWW', 'WWWWWWW', 'OOOOOOO', 'OOOOOOO', '.OOOOO.'] },
  { pole: [4, 18], bobber: ['...W...', '..WWW..', '.WWWWW.', 'OOOOOOO', '.OOOOO.', '..OOO..', '...O...'] },
  { pole: [30, 32], bobber: ['..WWWW.', '.WWW...', 'WWW....', 'OOO....', 'OOOO...', '.OOOOO.', '..OOOO.'] },
  { pole: [29, 43], bobber: ['....W....', '...WWW...', '..WWWWW..', '..WWWWW..', '.OOOOOOO.', 'OOOOOOOOO', 'OOOOOOOOO'] },
  { pole: [25, 36], bobber: ['....W....', '...WWW...', 'WWWWWWWWW', '.WWWWWWW.', '..OOOOO..', '.OOO.OOO.', '.OO...OO.'] },
  { pole: [42, 44], tip: [179, 26], bobber: [
    '.....W.....', '....WWW....', 'W...WWW...W', 'WW.WWWWW.WW', 'WWWWWWWWWWW',
    '.OOOOOOOOO.', '.OOOOOOOOO.', '..OOOOOOO..', '..OOOOOOO..', '...OOOOO...',
  ] },
];

function drawPondBobber(p, rows, x, y) {
  const left = x - rows[0].length;
  const top = y - rows.length;
  for (const outline of [true, false]) {
    rows.forEach((row, rowIndex) => {
      [...row].forEach((mark, column) => {
        if (mark === '.') return;
        const px = left + column * 2;
        const py = top + rowIndex * 2;
        if (outline) p(45, px - 1, py - 1, 4, 4);
        else p(mark === 'W' ? 37 : 49, px, py, 2, 2);
      });
    });
  }
}

function drawPondLine(p, line, frame, rodRank) {
  const art = pondRodArt[rodRank] ?? pondRodArt[0];
  const [tipX, tipY] = art.tip ?? [157, 45];
  const [shade, shine] = art.pole;
  if (art.tip) {
    line(48, 116, 85, tipX, tipY, 7);
    line(41, 117, 86, tipX, tipY, 5);
    for (const [x, y] of [[169, 24], [183, 34], [150, 41]]) {
      p(43, x - 2, y, 5, 1);
      p(44, x, y - 2, 1, 5);
    }
  }
  line(shade, 118, 87, tipX, tipY, 3);
  line(shine, 119, 87, tipX, tipY);
  if (!frame) {
    line(48, tipX, tipY, tipX + 3, tipY + 18);
    return;
  }
  const bite = frame.state === 'bite';
  const x = Math.round(tipX + (230 - tipX) * frame.cast + (bite ? 2 * frame.tug : 0));
  const y = Math.round(tipY + (86 - tipY) * frame.cast - 15 * Math.sin(Math.PI * frame.cast) + (bite ? 9 : 0));
  if (bite) line(43, tipX, tipY, x, y, 2);
  else {
    const slackX = Math.round((tipX + x) / 2);
    const slackY = Math.round((tipY + y) / 2 + 7 * frame.cast);
    line(48, tipX, tipY, slackX, slackY);
    line(48, slackX, slackY, x, y);
  }
  drawPondBobber(p, art.bobber, x, y);
  if (bite) {
    p(44, x - 17, y - 9, 8, 2); p(44, x + 10, y - 9, 8, 2);
    p(44, x - 12, y - 13, 3, 3); p(44, x + 10, y - 15, 3, 3);
  }
  if (frame.state === 'bubbles') {
    for (let i = 0; i < 4; i += 1) {
      const bx = Math.round(278 - 39 * frame.bubbles + i * 8);
      const by = 82 + ((i * 3) % 6);
      p(44, bx + 1, by, 4, 1); p(44, bx + 1, by + 5, 4, 1);
      p(44, bx, by + 1, 1, 4); p(44, bx + 5, by + 1, 1, 4);
    }
  }
}

function drawJourneyTargets(p, setting, journey, frame) {
  const impact = frame?.progress > .42 && frame?.progress < .80;
  if (setting === 'training') {
    p(12, 222, 62, 7, 43); p(12, 207, 102, 37, 4);
    p(13, 204, 70, 44, 5); p(14, 211, 64, 29, 25);
    p(28, 215, 56, 20, 14); p(13, 216, 49, 19, 9);
    p(12, 209, 56, 34, 3); p(12, 217, 76, 16, 8);
    if (impact) { p(37, 221, 73, 9, 2); p(37, 225, 69, 2, 9); }
    return;
  }
  const potato = journey.crop === 'potato';
  const count = journeyCropCount(journey);
  const targets = Array.from({ length: count }, (_, index) => 225 + (index - (count - 1) / 2) * (count < 3 ? 56 : 30));
  for (const x of targets) {
    if (frame?.crop && frame.progress > .55) {
      const spread = Math.round(13 * frame.progress);
      p(potato ? 14 : 27, x - spread, 98, 13, 5); p(potato ? 28 : 26, x + spread, 100, 9, 4);
      p(34, x + 4, 88, 5, 5); p(33, x - 5, 79, 4, 4);
      continue;
    }
    const shake = impact ? 2 : 0;
    if (potato) {
      p(12, x - 3 + shake, 75, 24, 23); p(28, x + shake, 72, 19, 26);
      p(14, x + 1 + shake, 74, 17, 18); p(15, x + 3 + shake, 76, 9, 4);
      p(12, x + 5 + shake, 84, 3, 3); p(12, x + 13 + shake, 79, 2, 3);
      if (impact) { p(37, x - 3, 76, 6, 2); p(37, x - 1, 74, 2, 6); }
      continue;
    }
    p(26, x + shake, 71, 21, 11); p(27, x + 3 + shake, 72, 15, 9);
    p(26, x + 3 + shake, 82, 14, 8); p(27, x + 7 + shake, 89, 8, 9);
    p(26, x + 9 + shake, 97, 5, 3); p(23, x + 9, 57, 4, 14);
    p(22, x + 3, 62, 6, 6); p(21, x + 13, 60, 7, 5);
    if (impact) { p(37, x - 3, 76, 6, 2); p(37, x - 1, 74, 2, 6); }
  }
}

function drawArenaScene(canvas, run, frame, setting) {
  const ctx = canvas.getContext('2d');
  const p = (color, x, y, width, height) => {
    ctx.fillStyle = arenaPalette[color];
    ctx.fillRect(x, y, width, height);
  };
  const pixelLine = (color, x, y, endX, endY, weight = 1) => {
    const steps = Math.max(Math.abs(endX - x), Math.abs(endY - y));
    for (let i = 0; i <= steps; i += 1) {
      const fraction = i / Math.max(1, steps);
      p(color, Math.round(x + (endX - x) * fraction), Math.round(y + (endY - y) * fraction), weight, weight);
    }
  };
  if (setting === 'fishing') drawPondShore(p);
  else if (setting) drawJourneyBackdrop(p, setting);
  else {
  p(0, 0, 0, 320, 128);
  p(1, 0, 39, 320, 69);
  for (const x of [8, 53, 103, 193, 243, 288]) {
    p(2, x, 23, 28, 74);
    p(0, x + 5, 42, 18, 55);
    p(0, x + 9, 35, 10, 8);
    p(3, x, 23, 28, 4);
    p(4, x + 3, 28, 3, 65);
    p(1, x + 22, 28, 4, 67);
  }
  for (const x of [126, 168]) {
    p(4, x, 23, 25, 7);
    p(35, x + 3, 29, 19, 37);
    p(25, x + 3, 29, 3, 37);
    p(16, x + 17, 29, 5, 35);
    p(34, x + 10, 39, 5, 11);
    p(33, x + 7, 43, 11, 3);
  }
  for (const x of [45, 270]) {
    p(3, x - 5, 44, 16, 21);
    p(12, x + 1, 48, 4, 15);
    p(27, x, 43, 6, 8);
    p(34, x + 2, 40, 3, 9);
    p(37, x + 2, 44, 2, 4);
  }
  p(3, 0, 94, 320, 5);
  p(4, 0, 99, 320, 29);
  p(5, 0, 100, 320, 3);
  for (let x = 9; x < 320; x += 17) {
    p(5, x, 107 + (x % 7), 9, 2);
    p(3, x + 2, 118 - (x % 4), 7, 2);
  }
  }

  const dwarfX = 86;
  const legendary = setting ? [] : run?.legendary ?? [];
  p(3, dwarfX - 7, 104, 60, 5);
  if (legendary.includes('pet-dragon')) drawSpiritDragon(p, pixelLine);
  if (legendary.includes('spirit-turtle')) drawSpiritTurtle(p, pixelLine);
  ctx.save();
  ctx.translate(dwarfX, 59);
  if (legendary.includes('spirit-turtle')) ctx.translate(0, -12);
  if (hasBossPrize(run, 15, 'ironclaw-tunic')) {
    p(0, -8, 23, 21, 21); p(12, -7, 24, 18, 18);
    p(13, -8, 29, 7, 13); p(28, -9, 34, 4, 9); p(8, -7, 27, 2, 3);
  }
  p(0, 6, 0, 19, 4); p(0, 2, 4, 28, 31); p(0, 3, 30, 26, 16);
  p(12, 4, 4, 24, 5); p(28, 7, 2, 15, 5); p(14, 4, 9, 24, 13);
  p(15, 14, 8, 10, 12); p(13, 4, 15, 6, 9); p(10, 21, 11, 4, 3); p(0, 23, 11, 2, 4);
  p(15, 23, 16, 7, 4); p(28, 9, 18, 16, 9); p(12, 10, 23, 12, 7); p(13, 17, 20, 7, 4);
  p(14, 7, 27, 18, 7); p(13, 8, 30, 13, 5); p(15, 25, 23, 10, 6);
  const armor = equippedCard(run?.appearance.armor);
  const thorned = hasBossPrize(run, 15, 'ironclaw-tunic');
  if (armor) {
    p(armor.rank === 3 ? 33 : armor.rank === 2 ? 29 : 12, 5, 26, 21, 10);
    p(8, 8, 27, 13, 2); p(6, 20, 31, 6, 3);
  }
  if (thorned) {
    p(13, 5, 25, 12, 4); p(8, 5, 23, 2, 4); p(8, 9, 22, 2, 4);
  }
  if (hasBossPrize(run, 10, 'commanders-drill')) {
    pixelLine(35, 9, 26, 19, 35, 3);
    pixelLine(36, 10, 26, 19, 34, 1);
  }
  const charm = hasBossPrize(run, 10, 'shamans-charm');
  const talisman = hasBossPrize(run, 15, 'tiger-talisman');
  if (charm || talisman) {
    p(33, 15, 27, 6, 1);
    if (charm) { p(20, 15, 28, 3, 4); p(22, 16, 29, 1, 2); }
    if (talisman) { p(31, 19, 28, 3, 4); p(32, 20, 29, 1, 2); }
  }
  if (talisman) {
    p(0, 4, -5, 24, 11); p(27, 5, -3, 22, 7);
    p(27, 5, -7, 6, 5); p(27, 21, -7, 5, 5);
    p(11, 9, -3, 2, 4); p(11, 16, -4, 2, 4); p(11, 22, -2, 2, 4);
    p(37, 24, 1, 6, 3); p(11, 26, 0, 4, 2);
  }
  p(16, 5, 34, 21, 5); p(17, 8, 34, 10, 3); p(13, 6, 39, 8, 4); p(13, 19, 38, 7, 5);
  p(0, 4, 43, 11, 3); p(0, 18, 43, 11, 3);
  const weapon = equippedCard(run?.appearance.weapon);
  const rusty = run && (hasBossPrize(run, 5, 'rusty-axe') || run.activeBonuses.includes('equipment'));
  const swing = frame?.type === 'swing' ? Math.sin(Math.PI * frame.progress) * (frame.heavy ? 1.05 : .85) : 0;
  const sin = Math.sin(swing);
  const cos = Math.cos(swing);
  const weaponPixel = swing ? (color, x, y, width, height) => {
    // Rotate around the grip and keep each mark aligned to the pixel grid.
    for (let dx = x - 37; dx < x - 37 + width; dx += 1) {
      for (let dy = y - 27; dy < y - 27 + height; dy += 1) {
        p(color, Math.round(37 + dx * cos - dy * sin), Math.round(27 + dx * sin + dy * cos), 1, 1);
      }
    }
  } : p;
  if (setting === 'fishing') {
    // The fishing rod is drawn with the line over the pond.
  } else if (run?.journey && (setting || (!weapon && !rusty))) {
    const id = setting === 'harvest' ? 'grass' : run.journey.weapon;
    weaponPixel(journeyWeapons[id].color, 37, 6, 2, 25);
    if (id === 'iron') {
      weaponPixel(44, 36, 4, 3, 19); weaponPixel(13, 33, 22, 9, 3);
    } else if (id === 'hammer') {
      weaponPixel(12, 37, 7, 3, 24); weaponPixel(0, 28, 4, 17, 11);
      weaponPixel(7, 29, 5, 15, 8); weaponPixel(8, 30, 6, 12, 3);
    } else weaponPixel(21, 36, 13, 2, 7);
    if (id === 'dandelion') {
      weaponPixel(34, 34, 5, 8, 6); weaponPixel(37, 36, 3, 4, 9);
    }
    if (id === 'thorn') {
      weaponPixel(26, 35, 13, 5, 3); weaponPixel(25, 39, 8, 3, 6);
      weaponPixel(36, 39, 5, 2, 4);
    }
  } else if (weapon || rusty) {
    weaponPixel(12, 36, 8, 4, 25);
    const rank = weapon?.rank ?? 1;
    const blade = !weapon && rusty ? 13 : rank === 1 ? 7 : rank === 2 ? 8 : 32;
    weaponPixel(0, 33, 4, 18, 14); weaponPixel(0, 46, 2, 7, 18);
    weaponPixel(blade, 36, 6, 15, 10); weaponPixel(rank === 3 ? 37 : 10, 48, 4, 3, 14);
    weaponPixel(rank === 3 ? 29 : 7, 38, 8, 10, 5);
    if (rank === 3) weaponPixel(31, 32, 7, 4, 8);
    if (rusty) { weaponPixel(12, 38, 7, 4, 2); weaponPixel(14, 44, 12, 4, 2); }
  } else {
    weaponPixel(12, 36, 8, 4, 25);
    weaponPixel(13, 37, 8, 4, 11); weaponPixel(28, 38, 5, 3, 6); weaponPixel(13, 40, 4, 3, 4);
  }
  p(15, 33, 25, 6, 6);
  if (hasBossPrize(run, 5, 'battered-shield')) {
    const holding = run.guardFocus || frame?.type === 'guard' || frame?.guarding;
    const lift = frame?.type === 'guard' ? Math.round(4 + 5 * Math.sin(Math.PI * frame.progress)) : holding ? 6 : 0;
    ctx.save();
    ctx.translate(holding ? -2 : 0, -lift);
    p(0, 0, 27, 15, 13); p(0, 3, 39, 9, 4);
    p(12, 1, 28, 13, 11); p(12, 4, 39, 7, 3);
    p(8, 5, 29, 5, 10); p(6, 6, 33, 3, 4); p(13, 2, 30, 2, 5);
    if (frame?.deflected && frame.progress >= .35) {
      p(34, 1, 28, 13, 2); p(37, 11, 28, 2, 10); p(33, 5, 32, 5, 5);
    }
    ctx.restore();
  }
  ctx.restore();
  if (setting) {
    if (setting === 'fishing') drawPondLine(p, pixelLine, frame, run.journey.pondRodRank);
    else drawJourneyTargets(p, setting, run.journey, frame);
    return;
  }
  if (run) drawArenaCompanions(run, frame, p, pixelLine);

  const foe = challengers[run?.stage ?? 0];
  const originalPixel = p;
  if (run?.phase === 'fight') {
    const charge = enemyPowerCharge(run);
    const full = charge === 1;
    const fill = Math.floor(charge * 44);
    p(0, 285, 55, 14, 52);
    p(full ? 36 : 6, 286, 56, 12, 50);
    p(1, 288, 59, 8, 44);
    p(full ? 26 : charge >= .75 ? 27 : 33, 289, 103 - fill, 6, fill);
    p(full ? 37 : 34, 289, 103 - fill, 2, fill);
    for (const y of [69, 80, 91]) p(0, 292, y, 4, 1);
    if (full) { p(37, 291, 47, 2, 5); p(37, 291, 53, 2, 1); }
    if (foe.shape === 'dm') {
      const upcoming = enemyIntent(run);
      dmSpells.forEach((spell, index) => {
        const x = 302 + index * 9;
        const amount = Math.floor(spellCharge(run, spell) * 44);
        p(0, x, 55, 8, 52); p(spell.color, x + 1, 57, 6, 48); p(1, x + 2, 59, 4, 44);
        p(spell.color, x + 2, 103 - amount, 4, amount);
        if (upcoming === spell.id) { p(44, x + 3, 48, 2, 4); p(44, x + 3, 53, 2, 1); }
      });
    }
  }
  if (run?.phase !== 'champion') {
    const goblin = foe.shape === 'fighter' && foe.detail !== 'singer';
    const tint = goblin ? [0, 16, 30, 31, 32] : [0, 38, 24, 39, 40];
    // Tint only the enemy sprite, including its equipment.
    const p = foe.undead ? (color, ...coords) => originalPixel(tint[undeadShades[color]], ...coords) : originalPixel;
    const pixelLine = (color, x, y, endX, endY, weight = 1) => {
      const steps = Math.max(1, Math.abs(endX - x), Math.abs(endY - y));
      for (let i = 0; i <= steps; i += 1) p(color, Math.round(x + (endX - x) * i / steps),
        Math.round(y + (endY - y) * i / steps), weight, weight);
    };
    ctx.save();
    ctx.translate(220, 0);
    p(3, -4, 105, 54, 5);
    const c = foe.color;
    const dark = 0;
    if (foe.shape === 'slime') {
      p(dark, 0, 88, 47, 17); p(dark, 7, 80, 37, 14); p(dark, 13, 75, 23, 7);
      p(20, 3, 90, 42, 13); p(c, 9, 83, 32, 17); p(c, 15, 77, 19, 10);
      p(23, 15, 80, 12, 4); p(22, 10, 87, 8, 3); p(20, 33, 88, 7, 11);
      p(0, 13, 91, 4, 5); p(0, 26, 91, 4, 5); p(10, 13, 91, 2, 2); p(10, 26, 91, 2, 2);
      p(0, 19, 98, 6, 2);
    } else if (foe.shape === 'rat') {
      p(dark, 3, 80, 39, 22); p(c, 6, 83, 32, 16); p(foe.detail === 'pink' ? 36 : 13, 10, 80, 22, 6);
      p(dark, 0, 83, 15, 13); p(c, 2, 86, 14, 7); p(foe.detail === 'pink' ? 36 : 15, 5, 80, 5, 7);
      p(37, 5, 87, 3, 3); p(0, 5, 87, 1, 3); p(10, 0, 93, 4, 2);
      p(17, 39, 90, 12, 3); p(17, 49, 84, 3, 8); p(dark, 10, 100, 6, 5); p(dark, 30, 100, 7, 5);
    } else if (foe.shape === 'spider') {
      for (const side of [-1, 1]) {
        for (let leg = 0; leg < 4; leg += 1) {
          const knee = 24 + side * (19 + (leg % 2) * 4);
          const y = 62 + leg * 8;
          pixelLine(41, 22, 78 + leg * 4, knee, y, 4);
          pixelLine(41, knee, y, knee + side * 5, y + 15, 4);
          pixelLine(43, 23, 78 + leg * 4, knee + 1, y + 1, 2);
          pixelLine(44, knee + 1, y + 1, knee + side * 5 + 1, y + 15, 2);
        }
      }
      p(41, 11, 64, 28, 31); p(43, 13, 65, 24, 28); p(c, 16, 66, 17, 16);
      p(42, 28, 69, 7, 15); p(0, 10, 82, 27, 16); p(43, 12, 83, 22, 13);
      for (const x of [14, 20, 26, 31]) p(0, x, 85 + x % 2 * 2, 3, 3);
      p(44, 14, 94, 3, 5); p(44, 29, 94, 3, 5);
    } else if (foe.shape === 'stick') {
      const legs = [
        [13, 84, 6, 72, 2, 83], [21, 81, 18, 69, 12, 73], [31, 77, 35, 65, 43, 71],
        [15, 87, 7, 94, 5, 104], [24, 84, 24, 94, 16, 104], [33, 80, 40, 91, 47, 103],
      ];
      for (const [x, y, midX, midY, footX, footY] of legs) {
        pixelLine(0, x, y, midX, midY, 3); pixelLine(0, midX, midY, footX, footY, 3);
        pixelLine(c, x, y, midX, midY, 2); pixelLine(13, midX, midY, footX, footY, 2);
      }
      pixelLine(0, 8, 85, 45, 69, 7); pixelLine(c, 9, 86, 45, 70, 5);
      pixelLine(14, 13, 85, 44, 72, 2);
      pixelLine(13, 6, 83, 1, 69, 2); pixelLine(13, 8, 83, 6, 67, 2);
      p(0, 4, 83, 9, 8); p(c, 5, 84, 7, 6); p(37, 5, 84, 3, 2); p(0, 5, 84, 1, 2);
    } else if (foe.shape === 'rock') {
      p(0, 5, 87, 41, 18); p(0, 10, 78, 32, 13); p(0, 16, 73, 19, 7);
      p(c, 7, 89, 36, 14); p(6, 13, 80, 25, 19); p(8, 18, 75, 16, 10);
      p(4, 32, 86, 9, 14); p(1, 14, 89, 4, 4); p(1, 23, 89, 4, 4);
      p(10, 15, 89, 2, 2); p(10, 24, 89, 2, 2); p(3, 17, 96, 9, 2);
    } else if (foe.shape === 'frog') {
      p(0, 4, 85, 39, 18); p(0, 9, 77, 29, 13); p(c, 6, 87, 35, 14); p(22, 11, 80, 25, 17);
      p(0, 11, 75, 8, 9); p(0, 24, 75, 8, 9); p(37, 13, 77, 4, 4); p(37, 26, 77, 4, 4);
      p(0, 11, 92, 18, 2); p(36, 10, 94, 10, 3); p(35, -1, 91, 8, 11); p(34, 0, 88, 5, 4);
    } else if (foe.shape === 'tiger') {
      p(0, 1, 83, 43, 16); p(c, 3, 85, 38, 11); p(33, 6, 86, 28, 4);
      for (const x of [5, 14, 30, 37]) { p(0, x, 95, 5, 10); p(28, x + 1, 96, 3, 7); }
      p(0, 42, 78, 11, 5); p(c, 41, 80, 10, 2);
      for (const [x, y] of [[0, 76], [12, 67], [24, 77]]) {
        p(0, x - 2, y - 2, 14, 16); p(c, x, y, 10, 12); p(0, x, y, 3, 4);
        p(0, x + 6, y, 3, 4); p(37, x + 1, y + 5, 3, 2); p(10, x, y + 9, 6, 3);
      }
    } else if (foe.shape === 'bear') {
      p(0, 3, 69, 44, 32); p(c, 6, 72, 39, 27); p(13, 8, 73, 30, 7);
      p(0, 0, 72, 22, 19); p(c, 2, 74, 16, 15); p(13, 1, 81, 11, 7);
      p(0, 1, 70, 6, 7); p(0, 13, 69, 6, 8); p(10, 5, 78, 3, 2); p(0, 1, 83, 3, 3);
      for (const x of [3, 16, 31]) { p(0, x, 95, 12, 10); p(c, x + 2, 96, 8, 7); }
      for (const x of [2, 6, 10, 15, 19, 23]) p(8, x, 101, 2, 3);
    } else if (foe.shape === 'fighter' && foe.detail !== 'singer') {
      drawGoblin(foe, p, pixelLine);
    } else {
      const big = ['ogre', 'dm'].includes(foe.shape);
      const top = big ? 45 : 55;
      const width = big ? 39 : 30;
      p(0, 3, top + 6, width, 48); p(0, 9, top, width - 10, 8); p(0, 0, top + 25, 8, 19);
      p(c, 11, top + 4, width - 15, 21); p(c, 5, top + 26, width - 4, 19);
      p(c, 6, top + 9, 6, 6); p(6, 10, top + 11, width - 15, 6); p(0, 10, top + 12, 5, 5); p(0, 21, top + 12, 5, 5);
      p(36, 11, top + 13, 2, 2); p(36, 22, top + 13, 2, 2);
      p(7, 15, top + 18, 10, 5); p(0, 16, top + 20, 7, 2);
      p(3, 7, top + 31, width - 7, 5); p(5, 12, top + 31, width - 14, 3);
      p(0, 7, 100, 12, 5); p(0, width - 10, 100, 12, 5);
      p(7, -1, top + 25, 5, 21); p(8, -1, top + 20, 3, 11); p(33, -3, top + 38, 9, 3);
      if (foe.detail === 'singer') {
        p(6, 6, top + 26, 26, 18); p(35, 16, top + 26, 5, 12); p(0, 12, top + 19, 6, 6);
        p(7, -3, top + 22, 5, 9); p(0, -2, top + 29, 3, 9); p(17, -9, top + 3, 2, 9); p(17, -12, top + 9, 5, 4);
      }
      if (foe.shape === 'ogre') { p(6, -6, top + 29, 16, 14); p(7, -3, top + 29, 9, 5); }
      if (foe.shape === 'dm') {
        p(11, 7, top - 3, 29, 6); p(12, 9, top - 4, 20, 5);
        p(14, 11, top + 3, 24, 21); p(15, 14, top + 4, 19, 17);
        p(11, 11, top + 9, 9, 8); p(11, 23, top + 9, 9, 8); p(11, 18, top + 11, 7, 2);
        p(36, 13, top + 11, 5, 3); p(36, 25, top + 11, 5, 3); p(11, 18, top + 19, 8, 3);
        p(16, 4, top + 26, 41, 20); p(35, 10, top + 26, 28, 15);
        p(0, -3, 82, 53, 22); p(5, 0, 83, 47, 19); p(3, 9, 85, 30, 16);
        p(34, 22, 86, 6, 2); p(33, 19, 88, 12, 8); p(34, 22, 96, 6, 2);
        p(37, 23, 89, 3, 4); p(37, 26, 94, 2, 2); p(8, 4, 80, 12, 3);
      }
    }
    ctx.restore();
  }
  if (foe.undead && run?.phase !== 'champion') {
    const head = challengerHead(foe);
    for (let i = 0; i < 3; i += 1) {
      const rise = ((frame?.progress ?? .15) + i * .23) % 1;
      arenaBubble(p, head.x - 9 + i * 9, head.y - 5 - Math.round(22 * rise), 2 + i % 2, 31);
    }
  }
  if (run?.phase === 'fight' && run.tetanus && frame?.type !== 'poison') {
    const head = challengerHead(foe);
    arenaBubble(p, head.x + 12, head.y - 17, 2, 20);
    arenaBubble(p, head.x + 18, head.y - 10, 3, 19);
  }
  if (charm && !frame?.ward) drawWardHalo(p, 103, 47, run.potionWard ? 34 : 33);
  if (hasBossPrize(run, 10, 'commanders-drill')) {
    const x = charm ? 119 : 102;
    const color = run.drillCharges > 0 ? 32 : 29;
    p(color, x, 43, 2, 7); p(color, x - 2, 45, 6, 3); p(10, x, 46, 2, 1);
  }
  if (run?.phase === 'fight' && asleep(run)) drawSleepMark(p, pixelLine, 118, 51, 5);
  if (frame) drawArenaEffect(frame, foe, p, pixelLine, legendary.includes('spirit-turtle'));
}

function drawSpiritDragon(p, line) {
  // Folded wing and tail sit behind the neck, and the feet share the dwarf's floor.
  line(41, 51, 69, 16, 38, 5); line(41, 16, 38, 24, 71, 5);
  line(41, 24, 71, 49, 84, 5); line(42, 50, 74, 22, 48, 3);
  line(42, 22, 48, 31, 73, 5); line(43, 28, 60, 48, 78, 2);
  p(42, 23, 53, 7, 9); p(42, 27, 62, 9, 10); p(42, 34, 69, 11, 9);
  line(41, 47, 88, 20, 99, 8); line(41, 20, 99, 11, 90, 5);
  line(43, 43, 92, 21, 101, 2); p(43, 8, 88, 5, 4);
  p(41, 40, 68, 36, 28); p(42, 45, 68, 28, 24); p(43, 55, 70, 17, 16);
  p(43, 47, 87, 10, 14); p(43, 64, 85, 11, 16);
  p(44, 48, 99, 13, 4); p(44, 67, 99, 13, 4);
  line(41, 64, 73, 54, 54, 17); line(42, 68, 66, 56, 49, 12);
  line(43, 72, 68, 63, 43, 6); line(44, 72, 68, 67, 53, 2);
  p(41, 48, 35, 32, 18); p(43, 51, 37, 27, 14);
  line(43, 52, 41, 47, 26, 4); line(44, 62, 40, 59, 24, 4);
  p(42, 49, 43, 9, 14); p(44, 59, 37, 15, 4);
  p(43, 71, 41, 16, 10); p(44, 77, 42, 9, 3);
  p(40, 72, 42, 4, 2); p(0, 84, 44, 2, 1);
  p(41, 74, 48, 13, 2); p(44, 78, 49, 2, 3);
  for (const [x, y] of [[52, 58], [57, 65], [60, 72]]) p(44, x, y, 4, 2);
}

function drawSpiritTurtle(p, line) {
  p(41, 65, 92, 54, 13); p(42, 70, 84, 45, 19); p(43, 77, 84, 29, 6);
  p(43, 71, 91, 46, 7); p(44, 77, 85, 29, 2); p(42, 70, 100, 50, 4);
  for (const x of [76, 91, 107]) {
    line(41, x, 92, x + 5, 98, 1); line(41, x, 92, x + 5, 87, 1);
  }
  p(41, 70, 99, 13, 12); p(43, 73, 104, 11, 7);
  p(41, 106, 99, 13, 12); p(43, 109, 103, 11, 8);
  p(41, 116, 94, 16, 8); p(43, 125, 90, 14, 12);
  p(44, 128, 90, 8, 3); p(0, 134, 94, 2, 2); p(42, 132, 99, 7, 2);
  line(43, 69, 97, 62, 93, 2);
}

function drawArenaCompanions(run, frame, p, line) {
  const has = (id) => run.legendary.includes(id);
  if (has('spirit-totem')) {
    p(41, 143, 56, 19, 43); p(42, 146, 54, 13, 46); p(43, 148, 55, 8, 44);
    p(43, 140, 61, 25, 5); p(44, 147, 57, 11, 3);
    p(41, 146, 69, 4, 4); p(41, 155, 69, 4, 4);
    p(44, 148, 70, 2, 2); p(44, 156, 70, 2, 2); p(41, 151, 77, 4, 3);
    p(41, 141, 96, 23, 5); p(44, 145, 94, 15, 2);
  }
  if (has('lantern-pixie')) {
    p(42, 104, 28, 7, 8); p(42, 116, 27, 7, 9);
    p(43, 105, 30, 6, 5); p(43, 116, 29, 5, 6);
    p(44, 111, 26, 5, 5); p(44, 111, 32, 5, 8); p(43, 110, 40, 7, 2);
    line(44, 115, 35, 122, 39); p(34, 121, 37, 3, 5); p(37, 120, 39, 5, 1);
  }
  if (has('three-tail-fox')) {
    for (const [x, y] of [[134, 96], [140, 89], [147, 86]]) {
      line(41, 154, 106, x, y, 5); line(42, 155, 106, x + 1, y + 1, 3); p(44, x, y, 4, 3);
    }
    p(41, 148, 101, 25, 11); p(43, 151, 102, 21, 8);
    p(43, 165, 95, 12, 12); p(44, 166, 91, 3, 7); p(44, 174, 91, 3, 7);
    p(44, 173, 101, 9, 6); p(0, 174, 99, 2, 2); p(41, 180, 103, 2, 2);
    p(42, 153, 108, 4, 8); p(43, 169, 108, 4, 8);
  }
  if (run.phase !== 'fight') return;
  if (run.fortressUntil >= run.round || frame?.type === 'fortress') {
    const height = frame?.type === 'fortress' ? 5 + Math.round(27 * frame.progress) : 32;
    const y = 109 - height;
    for (const x of [64, 121]) {
      p(41, x, y, 12, height); p(42, x + 2, y + 3, 8, height - 3);
      p(44, x, y - 4, 4, 4); p(44, x + 8, y - 4, 4, 4);
      for (let row = y + 7; row < 108; row += 6) p(43, x + 3, row, 8, 1);
    }
    const wall = 109 - Math.floor(height * .42);
    for (const x of [76, 85, 94, 103, 112]) {
      p(41, x, wall, 8, 109 - wall); p(43, x, wall, 8, 2);
      p(42, x, wall + 5, 8, 3);
    }
  }
  if (run.foxUntil >= run.round || frame?.type === 'fox') {
    const offset = Math.floor((frame?.progress ?? .5) * 7);
    for (const [x, y] of [[81, 67], [110, 58], [120, 83], [98, 80]]) {
      p(37, x, y - offset, 3, 1); p(37, x + 1, y - offset - 1, 1, 3);
    }
  }
}

function arenaBubble(p, x, y, radius, color) {
  const inside = radius * 2 - 1;
  p(color, x - radius + 1, y - radius, inside, 1);
  p(color, x - radius + 1, y + radius, inside, 1);
  p(color, x - radius, y - radius + 1, 1, inside);
  p(color, x + radius, y - radius + 1, 1, inside);
}

function drawWardHalo(p, x, y, color = 34) {
  p(color, x - 5, y - 3, 11, 1);
  p(color, x - 8, y - 2, 3, 2);
  p(color, x + 6, y - 2, 3, 2);
  p(color, x - 5, y, 11, 1);
  p(37, x - 3, y - 3, 5, 1);
}

function drawSleepMark(p, line, x, y, width) {
  p(43, x, y, width, 1);
  line(43, x + width - 1, y, x, y + width - 1);
  p(43, x, y + width - 1, width, 1);
}

function drawArenaEffect(frame, foe, p, line, ridingTurtle) {
  const { type, progress, hit, projectile, blocked } = frame;
  const enemy = challengerHead(foe);
  const dwarf = { x: 104, y: ridingTurtle ? 56 : 68 };

  function spark({ x, y }, time, color, core, size = 1) {
    if (time < 0 || time >= 1) return;
    const distance = Math.round((3 + 11 * time) * size);
    const center = Math.round(5 * size);
    const point = Math.round(3 * size);
    if (time < .45) {
      p(color, x - center, y - point, center * 2 + 1, point * 2 + 1);
      p(core, x - point, y - center, point * 2 + 1, center * 2 + 1);
    }
    for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [1, -1], [1, 1]]) {
      p(color, x + distance * dx, y + distance * dy, point, point);
    }
  }

  if (type === 'swing') {
    if (hit) spark(enemy, (progress - .42) / .58, frame.heavy || frame.riposte ? 33 : 27, 37);
    if (frame.riposte && progress < .6) spark({ x: 127, y: 71 }, progress / .6, 33, 37);
    return;
  }
  if (type === 'poison') {
    for (let i = 0; i < 3; i += 1) {
      const rise = progress * 1.4 - i * .18;
      if (rise < 0 || rise >= 1) continue;
      const x = enemy.x + 5 + 7 * i + Math.round(3 * Math.sin(rise * Math.PI));
      const y = enemy.y - 6 - Math.round(22 * rise);
      arenaBubble(p, x, y, 2 + i % 2, rise < .7 ? 22 : 19);
    }
    return;
  }
  if (type === 'heal') {
    const target = frame.target === 'enemy' ? enemy : dwarf;
    for (let i = 0; i < 3; i += 1) {
      const rise = progress * 1.45 - i * .18;
      if (rise < 0 || rise >= 1) continue;
      const x = target.x + (i - 1) * (8 + Math.round(4 * rise));
      const y = target.y - 7 - Math.round(20 * rise);
      const color = rise < .75 ? 36 : 18;
      p(color, x - 3, y, 2, 2); p(color, x, y, 2, 2);
      p(color, x - 3, y + 2, 5, 2); p(color, x - 2, y + 4, 3, 1); p(color, x - 1, y + 5, 1, 1);
    }
    if (frame.ward) drawWardHalo(p, 103, 47);
    return;
  }
  if (type === 'equip') {
    spark({ x: 119, y: 82 }, progress, 33, 37);
    spark({ x: 89, y: 79 }, progress + .15, 34, 10);
    return;
  }
  if (type === 'sleep-spell' || type === 'nullify-spell') {
    const sleep = type === 'sleep-spell';
    const reach = Math.min(1, progress / .62);
    const color = sleep ? 32 : 18;
    const x = Math.round(enemy.x + (dwarf.x - enemy.x) * reach);
    const y = Math.round(enemy.y + (dwarf.y - enemy.y) * reach - Math.sin(Math.PI * reach) * 17);
    if (reach < 1) {
      line(color, x + 8, y + 2, x + 17, y + 4, 2);
      arenaBubble(p, x, y, 5, color);
      arenaBubble(p, x + 5, y - 6, 3, 44);
    } else if (sleep) {
      const rise = Math.floor((progress - .62) * 28);
      drawSleepMark(p, line, dwarf.x + 3, dwarf.y - 7 - rise, 6);
      drawSleepMark(p, line, dwarf.x + 11, dwarf.y - 13 - rise, 4);
    } else {
      const spread = Math.floor((progress - .62) * 20);
      line(18, dwarf.x - 9 - spread, dwarf.y - 13, dwarf.x - 2, dwarf.y + 3, 2);
      line(18, dwarf.x + 9 + spread, dwarf.y - 13, dwarf.x + 2, dwarf.y + 3, 2);
      spark(dwarf, (progress - .62) / .38, 18, 44, 1.15);
    }
    return;
  }
  if (['guard', 'fortress', 'fox', 'ambient'].includes(type)) {
    return;
  }
  if (type === 'pixie') {
    const beam = Math.min(1, progress * 2.2);
    line(39, 81, 52, Math.round(81 + 24 * beam), Math.round(52 + 17 * beam), frame.big ? 6 : 3);
    spark(dwarf, (progress - .35) / .65, 39, 40, frame.big ? 2 : 1.2);
    return;
  }
  if (type === 'fox-reset') {
    const reach = Math.min(1, progress * 1.35);
    const x = Math.round(48 + (enemy.x - 48) * reach);
    const y = Math.round(93 + (enemy.y - 93) * reach);
    if (progress < .84) {
      line(31, x - 11, y + 4, x + 3, y, 3);
      p(44, x, y - 2, 9, 4);
    }
    spark({ x: 290, y: 81 }, (progress - .65) / .35, 32, 44, 1.3);
    return;
  }
  if (type === 'totem') {
    const reach = Math.min(1, progress * 2);
    const x = Math.round(157 + (enemy.x - 157) * reach);
    const y = Math.round(70 + (enemy.y - 70) * reach);
    if (progress < .85) { line(30, 157, 69, x, y - 1, 6); line(32, 157, 71, x, y + 1, 2); }
    if (hit) spark(enemy, (progress - .45) / .55, 32, 10, 1.4);
    return;
  }
  if (type === 'dragon') {
    const reach = Math.min(1, progress / .72);
    const x = Math.round(89 + (enemy.x - 89) * reach);
    const y = Math.round(48 + (enemy.y - 48) * reach - 8 * Math.sin(Math.PI * reach));
    if (progress < .85) {
      const scale = frame.big ? 2 : 1;
      const size = Math.min(1, .40 + progress * 3);
      const mark = (color, left, top, width, height) => p(color,
        x + Math.round(left * scale * size), y + Math.round(top * scale * size),
        Math.ceil(width * scale * size), Math.ceil(height * scale * size));
      for (const [color, left, top, width, height] of [
        [35, -31, 3, 29, 6], [35, -24, -7, 23, 4], [36, -19, -4, 22, 8],
        [36, -9, -9, 24, 19], [26, -4, -12, 15, 24], [27, -4, -8, 17, 16],
        [34, 0, -6, 12, 13], [37, 4, -4, 8, 9], [44, 7, -2, 4, 5],
      ]) {
        mark(color, left, top, width, height);
      }
    }
    if (hit) spark(enemy, (progress - .62) / .38, 36, 37, frame.big ? 2.75 : 1.5);
    return;
  }
  if (type === 'tiger') {
    const travel = Math.min(progress / .8, 1);
    const x = Math.round(122 + (enemy.x - 163) * travel);
    const y = Math.round(82 - Math.sin(travel * Math.PI) * 12);
    if (progress < .88) {
      line(31, x + 8, y + 11, x, y + 4, 3);
      p(31, x + 8, y + 9, 27, 12); p(32, x + 11, y + 10, 22, 8);
      p(31, x + 9, y + 18, 4, 7); p(31, x + 28, y + 18, 5, 7);
      p(32, x + 32, y + 5, 12, 14); p(31, x + 33, y + 2, 4, 5); p(31, x + 41, y + 2, 3, 5);
      p(30, x + 15, y + 10, 3, 5); p(30, x + 23, y + 10, 3, 5);
      p(10, x + 40, y + 8, 2, 2); p(32, x + 43, y + 13, 4, 4);
    }
    if (hit) spark(enemy, (progress - .70) / .30, 32, 10);
    return;
  }

  const impact = projectile ? .68 : .35;
  if (projectile === 'crescent' && progress < impact) {
    const travel = progress / impact;
    const x = Math.round(enemy.x + (dwarf.x - enemy.x) * travel);
    const y = Math.round(enemy.y + (dwarf.y - enemy.y) * travel);
    [9, 5, 2, 0, 0, 2, 5, 9].forEach((offset, row) => {
      p(42, x + offset - 1, y - 12 + row * 3, 5, 3);
      p(44, x + offset, y - 12 + row * 3, 3, 3);
    });
    line(42, x + 7, y - 4, x + 19, y - 6, 1);
    line(43, x + 7, y + 5, x + 22, y + 5, 1);
  } else if (projectile === 'bone-wave' && progress < .86) {
    const travel = Math.min(progress / impact, 1);
    for (let i = 0; i < 4; i += 1) {
      const x = Math.round(enemy.x + (dwarf.x - enemy.x) * travel + i * 12);
      const y = 98 - ((Math.floor(progress * 18) + i * 3) % 9);
      p(30, x - 3, 97, 12, 4); p(43, x, y - 9, 3, 12);
      p(44, x - 2, y - 10, 7, 3); p(43, x - 2, y + 1, 7, 3);
    }
  } else if (projectile === 'grave-ray' && progress >= .15 && progress <= .84) {
    const reach = Math.min(1, (progress - .15) / .44);
    for (const dir of [-1, 1]) {
      const x = dwarf.x + dir * 28;
      const y = Math.round(25 + reach * 43);
      const end = Math.round(x - dir * reach * 28);
      line(30, x, 25, end, y, 8);
      line(32, x + 2, 25, end + 2, y, 3);
      line(44, x + 3, 25, end + 3, y, 1);
    }
    if (reach === 1) p(32, dwarf.x - 13, 85, 26, 3);
  } else if (projectile === 'wraith-pounce' && progress >= .12 && progress < .85) {
    const travel = Math.min((progress - .12) / .55, 1);
    for (let i = 0; i < 3; i += 1) {
      const x = Math.round(enemy.x + (dwarf.x - enemy.x) * travel + i * 8);
      const y = dwarf.y + (i - 1) * 15;
      p(30, x, y - 5, 16, 12); p(31, x + 1, y - 7, 4, 5); p(31, x + 10, y - 7, 4, 5);
      p(44, x + 3, y - 2, 3, 2); p(44, x + 9, y - 2, 3, 2); p(43, x + 3, y + 4, 8, 2);
    }
  } else if (projectile === 'fallen-stars' && progress < .90) {
    for (let i = 0; i < 3; i += 1) {
      const travel = Math.max(0, Math.min(1, (progress - i * .08) / impact));
      const x = Math.round(dwarf.x + (i - 1) * 39 * (1 - travel));
      const y = 13 + Math.round(59 * travel);
      line(30, x + (i - 1) * 12, y - 18, x, y, 5);
      p(32, x - 5, y - 2, 11, 5); p(43, x - 2, y - 6, 5, 13); p(44, x, y - 2, 2, 5);
    }
  } else if (projectile === 'heaven-ray' && progress >= .18 && progress <= .86) {
    p(31, dwarf.x - 8, 14, 17, 76); p(37, dwarf.x - 3, 14, 7, 76);
    p(32, dwarf.x - 16, 88, 33, 4); p(37, dwarf.x - 9, 89, 19, 2);
  } else if (projectile === 'meteor' && progress < .86) {
    const y = 12 + Math.round(60 * Math.min(progress / impact, 1));
    line(35, dwarf.x + 38, y - 30, dwarf.x, y, 8);
    p(36, dwarf.x - 10, y - 8, 21, 17); p(27, dwarf.x - 7, y - 6, 14, 13);
    p(37, dwarf.x + 1, y - 4, 7, 7);
  } else if (projectile === 'shockwave' && progress < .82) {
    const x = Math.round(enemy.x + (dwarf.x - enemy.x) * Math.min(progress / impact, 1));
    line(33, x + 10, 89, x, 99, 5); line(37, x, 99, x - 15, 99, 3);
    line(27, x - 3, 97, x - 22, 103, 3);
  } else if (projectile === 'tiger-claws' && progress >= .25 && progress < .85) {
    for (const x of [dwarf.x - 16, dwarf.x - 7, dwarf.x + 2]) {
      line(36, x + 11, dwarf.y - 19, x - 6, dwarf.y + 13, 4);
      line(37, x + 10, dwarf.y - 17, x - 7, dwarf.y + 11, 2);
    }
  }
  if (projectile && progress < impact) {
    const travel = progress / impact;
    const rock = projectile === 'rock';
    const x = rock ? dwarf.x : Math.round(enemy.x + (dwarf.x - enemy.x) * travel);
    const y = Math.round(rock ? 27 + (dwarf.y - 27) * travel
      : enemy.y + (dwarf.y - enemy.y) * travel - Math.sin(Math.PI * travel) * 9);
    if (rock) {
      p(0, x - 5, y - 4, 11, 8); p(7, x - 4, y - 3, 9, 6); p(8, x - 3, y - 3, 4, 2);
    } else {
      const colors = { chili: [36, 27], static: [33, 37], chorus: [17, 18] }[projectile];
      if (colors) {
        const [color, core] = colors;
        line(color, x + 13, y - 2, x + 5, y + 1, 2);
        p(color, x - 2, y - 3, 9, 7);
        p(core, x - 1, y - 1, 5, 3);
      }
    }
  } else if (!projectile && progress < impact) {
    line(7, enemy.x - 4, enemy.y + 10, enemy.x - 13, enemy.y + 18, 2);
  }
  if (frame.deflected) {
    spark({ x: 89, y: 84 }, (progress - impact) / (1 - impact), 34, 37);
    if (frame.reflected && progress > impact && progress < .94) {
      const travel = (progress - impact) / (.94 - impact);
      const x = Math.round(94 + (enemy.x - 94) * travel);
      const y = Math.round(84 + (enemy.y - 84) * travel - Math.sin(Math.PI * travel) * 10);
      line(33, x - 10, y + 2, x, y, 2);
      p(37, x, y - 1, 4, 3);
    }
    if (frame.reflected) spark(enemy, (progress - .86) / .14, 33, 37);
  } else if (hit || blocked) {
    spark(dwarf, (progress - impact) / (1 - impact), frame.ward ? 34 : blocked ? 32 : 36, blocked ? 10 : 37,
      frame.heavy ? 1.75 : 1.3);
    if (frame.ward && progress < impact) drawWardHalo(p, 103, 47);
  }
  if (frame.thorns) {
    spark({ x: 96, y: 86 }, (progress - impact) / (1 - impact), 13, 10);
    spark(enemy, (progress - .65) / .35, 13, 34);
  }
}

function journeyStepDuration(journey, activity) {
  const { active } = journey;
  const candyRate = Math.max(.35, journeyCandyTimeMultiplier(journey, activity)) * legacyBonuses(journey.legacyMarks).timeMultiplier;
  const boxRate = 1 - prestigeTotal(journey, activity === 'training' ? 'training' : 'harvest');
  if (activity === 'training') {
    return 620 * (active.includes('stick') ? .92 : 1)
      * (active.includes('fighter') ? .80 : 1) * candyRate * boxRate;
  }
  const rank = journey.activeAlmanacRank ?? Number(active.includes('almanac'));
  return harvestSwingMs * (rank ? 1 - (17 + 3 * rank) / 100 : 1)
    * (active.includes('rat') ? .90 : 1) * candyRate * boxRate;
}

function mountArena() {
  const root = document.getElementById('arena-game');
  if (!root) return;
  const key = 'adventurers-dice-arena-v1';
  let run;
  let storageError = false;
  let confirmRestart;
  let autoTimer;
  let animationFrame;
  let milestoneReturnId;
  let journeyView = 'arena';
  let browseRewards = false;
  let backgroundWorkAt;
  let shopMessage = '';
  let shopView = 'gold';
  let shopAisle = 'harvest';
  let prestigeAisle = 'all';
  let pondLine;
  let pondMessage = '';
  let pondFrame;
  let pondDisplay;
  let workDisplay;
  let tipsDialog;
  const rewardFilters = { rarity: '', source: '' };
  try {
    const stored = JSON.parse(localStorage.getItem(key));
    run = addJourneyToSavedRun(restoreArenaRun(stored));
    journeyView = run?.phase === 'fight' && !run.legacyArenaFight ? 'arena' : run?.journey?.view ?? 'arena';
    if (run?.journey?.activity && !run.journey.paused && (isPassiveJourneyView() || document.hidden)) backgroundWorkAt = performance.now();
    if (run && JSON.stringify(stored) !== JSON.stringify(run)) save();
  } catch {
    storageError = true;
  }

  function node(tag, text = '', className = '') {
    const el = document.createElement(tag);
    el.textContent = text;
    if (className) el.className = className;
    return el;
  }

  function control(text, action, options = {}) {
    const el = node('button', text, options.className ?? 'secondary');
    el.type = 'button';
    el.disabled = options.disabled ?? false;
    if (options.id) el.id = options.id;
    if (options.label) el.setAttribute('aria-label', options.label);
    el.addEventListener('click', action);
    return el;
  }

  function save() {
    try {
      localStorage.setItem(key, JSON.stringify(run));
      storageError = false;
    } catch {
      storageError = true;
    }
  }

  function combatNoticeCount() {
    return run.milestoneNotices.length + run.legendaryNotices.length + run.rematchNotices.length;
  }

  function advance(change, focusId) {
    const previousNotices = combatNoticeCount();
    const previousGear = JSON.stringify([run.appearance, run.bossPrizes, run.rematchPrizes, run.legendary]);
    const effects = [];
    if (!change(effects)) return;
    if (JSON.stringify([run.appearance, run.bossPrizes, run.rematchPrizes, run.legendary]) !== previousGear) effects.push({ type: 'equip' });
    const notices = combatNoticeCount();
    if (notices > previousNotices) milestoneReturnId = focusId;
    save();
    render(effects);
    syncAutoPlay();
    if (!focusId || root.querySelector('dialog[open]')) return;
    const target = document.getElementById(focusId);
    const fallback = root.querySelector('#arena-panel-heading');
    (target && !target.disabled ? target : fallback)?.focus({ preventScroll: true });
  }

  function stopAutoPlay() {
    if (autoTimer === undefined) return;
    window.clearTimeout(autoTimer);
    autoTimer = undefined;
  }

  function arenaIsVisible() {
    return location.hash === '#arena' && !document.hidden;
  }

  function queueAutoTurn() {
    autoTimer = window.setTimeout(() => {
      autoTimer = undefined;
      const focusId = root.contains(document.activeElement) ? document.activeElement.id : undefined;
      if (canWorkInBackground()) {
        settleBackgroundWork();
        if (arenaIsVisible()) {
          updatePermanentNotice();
          if (journeyView === 'fishing') updatePondWork();
        }
        syncAutoPlay();
        return;
      }
      if (canAutoPlay()) advance((effects) => takeArenaTurn(run, autoArenaAction(run), Math.random, effects), focusId);
      else if (canWork()) {
        const journey = run.journey;
        const level = journey.weapons[journey.weapon].level;
        const result = takeJourneyStep(run);
        if (result) {
          save();
          updateJourneyWork(level !== journey.weapons[journey.weapon].level);
          animateScene(workDisplay.canvas, [{ type: 'swing', crop: result === 'crop' }], journeyView);
        }
        syncAutoPlay();
      }
    }, canWorkInBackground() ? 3000 : canWork() ? journeyStepMs() : 450);
  }

  function canAutoPlay() {
    return run?.phase === 'fight' && journeyView === 'arena' && !run.combatPaused && !tipsDialog?.open && !combatNoticeCount()
      && !pendingBossReward(run) && !confirmRestart && arenaIsVisible();
  }

  function canWork() {
    const journey = run?.journey;
    return journey && canUseJourney(run) && !journey.paused
      && isJourneyWorkView() && journey.activity === journeyView
      && !confirmRestart && arenaIsVisible();
  }

  function isJourneyWorkView() {
    return journeyView === 'harvest' || journeyView === 'training';
  }

  function isPassiveJourneyView(view = journeyView) {
    return view === 'fishing' || view === 'collection';
  }

  function canWorkInBackground() {
    return backgroundWorkAt !== undefined && (location.hash !== '#arena' || isPassiveJourneyView() || document.hidden)
      && !confirmRestart && run?.phase !== 'fight' && run?.journey?.activity && !run.journey.paused;
  }

  function settleBackgroundWork(now = performance.now()) {
    if (backgroundWorkAt === undefined || !run?.journey?.activity || run.journey.paused) return;
    const stepMs = journeyStepMs(run.journey.activity);
    const due = Math.max(0, Math.floor((now - backgroundWorkAt) / stepMs));
    const settled = takeJourneySteps(run, due);
    if (settled) {
      backgroundWorkAt += settled * stepMs;
      save();
    }
  }

  function journeyStepMs(activity = journeyView) {
    return journeyStepDuration(run.journey, activity);
  }

  function syncAutoPlay() {
    if (!canAutoPlay() && !canWork() && !canWorkInBackground()) stopAutoPlay();
    else if (autoTimer === undefined) queueAutoTurn();
  }

  let pondRecastAt = 0;

  function clearPondLine(keepEverhook = false) {
    if (pondFrame !== undefined) window.cancelAnimationFrame(pondFrame);
    pondFrame = undefined;
    if (!keepEverhook || pondLine?.rodRank !== ultimatePondRod) pondLine = undefined;
    pondRecastAt = 0;
  }

  function updatePondWork() {
    const journey = run.journey;
    const working = !journey.paused && journey.activity;
    const summary = root.querySelector('.arena-journey-summary');
    if (summary) summary.textContent = journeySummary();
    if (!pondDisplay) return;
    if (pondDisplay.purchase) pondDisplay.purchase.disabled = !pondLuckProtectionUnlocked(run)
      || journey.coins < pondLuckProtectionCost;
    const text = working === 'harvest' ? 'Harvesting in the background.'
      : working === 'training' ? 'Practice is running in the background.'
        : journey.activity ? 'Background work is paused.'
          : 'No background work is running.';
    if (pondDisplay.work.textContent !== text) pondDisplay.work.textContent = text;
  }

  function pondAutoCatchEnabled() {
    return run.journey.pondRodRank === ultimatePondRod && run.journey.pondAutoCatch;
  }

  function reelInPondFish(now) {
    const before = run.journey.emeralds;
    const fish = reelPondLine(run.journey, pondLine, now);
    pondLine = undefined;
    if (!fish) {
      pondMessage = 'No catch. Reel in when the bobber dips.';
      return;
    }
    pondMessage = `Caught a ${fish.name}! ${fish.rarity} · Pond Luck +${pondLuckPerFish(run.journey, fish).toFixed(3)}%.`;
    if (run.journey.emeralds > before) pondMessage += ' First Wishfin this run · +1 emerald!';
    save();
    pondDisplay.updateCatchLog();
    updatePondWork();
  }

  function paintPond(now = performance.now()) {
    pondFrame = undefined;
    if (!pondDisplay) return;
    const automatic = pondAutoCatchEnabled();
    const canFish = arenaIsVisible() && journeyView === 'fishing' && run.phase !== 'fight' && !confirmRestart;
    let state = pondLineState(pondLine, now);
    if (automatic && canFish) {
      if (state === 'bite') {
        reelInPondFish(now);
        pondRecastAt = now + pondAutoRecastMs;
        state = 'idle';
      } else if (state === 'idle' && now >= pondRecastAt) {
        pondLine = castPondLine(now, Math.random, ultimatePondRod);
        pondMessage = '';
        state = pondLineState(pondLine, now);
      }
    }
    if (state === 'missed') {
      pondMessage = 'The fish got away. Cast again when you’re ready.';
      pondLine = undefined;
    }
    const texts = { idle: pondMessage || 'Cast, then watch the bobber.', waiting: 'Watch the water…',
      bubbles: 'Bubbles! Wait for the bobber to dip.',
      bite: pondLine?.rodRank === ultimatePondRod ? 'Bite! Reel in whenever you’re ready.' : 'Bite! Catch now.',
      missed: pondMessage };
    if (pondDisplay.status.textContent !== texts[state]) pondDisplay.status.textContent = texts[state];
    const buttonText = automatic ? 'Auto' : pondLine ? 'Catch' : 'Cast';
    if (pondDisplay.button.textContent !== buttonText) pondDisplay.button.textContent = buttonText;
    pondDisplay.button.disabled = Boolean(automatic);
    pondDisplay.button.classList.toggle('arena-fishing-bite', state === 'bite');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    drawArenaScene(pondDisplay.canvas, run, pondLine ? { state,
      cast: reduceMotion ? 1 : Math.min(1, (now - pondLine.castAt) / pondCastMs),
      bubbles: reduceMotion ? 1 : Math.max(0, (now - pondLine.bubblesAt) / pondBubbleMs),
      tug: reduceMotion ? 0 : Math.sin((now - pondLine.biteAt) / 95),
    } : undefined, 'fishing');
    if ((pondLine || automatic) && canFish) pondFrame = window.requestAnimationFrame(paintPond);
  }

  function renderJourneyFishing(panel, heading, canvas) {
    heading.textContent = 'Fishing Pond';
    const status = node('p', '', 'arena-fish-status');
    status.setAttribute('role', 'status');
    const work = node('p', '', 'muted');
    const total = node('p', '', 'arena-points');
    const catches = node('ul', '', 'arena-fish-log');

    function updateCatchLog() {
      const points = fishLuckPoints(run.journey);
      total.textContent = `Pond Luck · +${points.toFixed(3)}% toward finding Lucky Candy`;
      catches.replaceChildren(...pondFish.map((fish) => {
        const entry = node('li');
        const count = run.journey.fishCaught?.[fish.id] ?? 0;
        const luckText = prestigeTotal(run.journey, 'pondLuck')
          ? `+${pondLuckPerFish(run.journey, fish).toFixed(3)}% Pond Luck per catch`
          : `${fish.fishPerPoint} fish = +1% Pond Luck`;
        entry.append(node('strong', fish.name), node('span', fish.rarity, 'muted'),
          node('p', `Caught: ${count}`, 'arena-fish-count'),
          node('p', luckText, 'muted'));
        return entry;
      }));
    }

    const button = control('Cast', () => {
      const now = performance.now();
      if (!pondLine) {
        pondLine = castPondLine(now, Math.random, run.journey.pondRodRank ?? 0);
        pondMessage = '';
      } else reelInPondFish(now);
      if (pondFrame !== undefined) window.cancelAnimationFrame(pondFrame);
      paintPond(now);
    }, { className: 'primary arena-fish-action', id: 'arena-fish-action' });
    const log = node('details', '', 'arena-milestones');
    log.append(node('summary', 'Catch Log'), catches);
    const protection = node('section', '', 'arena-shop-section');
    protection.append(node('h3', 'Permanent Pond Luck'));
    let purchase;
    if (run.journey.pondLuckProtected) {
      protection.append(node('p', 'Protected. Your current and future catches carry through defeats and new runs.', 'arena-points'));
    } else {
      protection.append(node('p', 'Keep your current and future Pond Luck. Without protection, Pond Luck resets on defeat or when you start a new run.'));
      if (!pondLuckProtectionUnlocked(run)) {
        protection.append(node('p', 'Unlocks after you beat the Goblin Fighter, the fifth arena boss.', 'muted'));
      }
      purchase = control(`Protect Pond Luck · ${pondLuckProtectionCost.toLocaleString('en-US')} coins`, () => {
        advance(() => protectPondLuck(run), 'arena-panel-heading');
      }, { className: 'secondary' });
      protection.append(purchase);
    }
    const controls = node('div', '', 'arena-fish-controls');
    controls.append(button, status, total);
    const rank = run.journey.pondRodRank ?? 0;
    const rod = pondRods[rank];
    const gear = node('section', '', 'arena-fish-gear');
    gear.append(node('h3', rod.name), node('p', pondRodDetail(rod), 'muted'));
    if (rank === ultimatePondRod) {
      const auto = Boolean(pondAutoCatchEnabled());
      const toggle = control(`Auto-catch: ${auto ? 'On' : 'Off'}`, () => advance(() => {
        run.journey.pondAutoCatch = !run.journey.pondAutoCatch;
        pondRecastAt = 0;
        return true;
      }, 'arena-fishing-auto-catch'), { id: 'arena-fishing-auto-catch', label: 'Auto-catch' });
      toggle.setAttribute('aria-pressed', String(auto));
      gear.append(toggle, node('p', 'Automatically casts and reels in while you’re at the pond.', 'muted'));
    } else {
      gear.append(control('Visit Fishing aisle', () => {
        shopView = 'gold';
        shopAisle = 'fishing';
        shopMessage = '';
        changeJourneyView('shop');
      }));
    }
    const tip = node('p', 'Start harvesting or practice first, then switch straight to Fishing Pond. Your chosen activity keeps running while you fish.', 'arena-fishing-tip muted');
    const fishingTips = control('Fishing tips', () => showGameTips('fishing', 'arena-fishing-tips'),
      { className: 'quiet', id: 'arena-fishing-tips' });
    fishingTips.setAttribute('aria-haspopup', 'dialog');
    panel.append(controls, gear, work, tip, log, protection, fishingTips);
    pondDisplay = { status, work, button, canvas, purchase, updateCatchLog };
    updateCatchLog();
    updatePondWork();
  }

  function animateScene(canvas, effects, setting) {
    if (animationFrame !== undefined) window.cancelAnimationFrame(animationFrame);
    animationFrame = undefined;
    drawArenaScene(canvas, run, undefined, setting);
    if (!effects.length && run?.phase === 'fight' && challengers[run.stage].undead) effects = [{ type: 'ambient' }];
    if (!effects.length || !arenaIsVisible() || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lengths = effects.map(({ type, projectile, deflected, big }) =>
      projectile || deflected ? (isBossFight(run.stage) && projectile ? 335 : 250)
        : { swing: 150, tiger: 235, heal: 275, poison: 230, equip: 260,
          dragon: big ? 540 : 250, totem: 230, pixie: 250, fortress: 250, fox: 240, 'fox-reset': 280, ambient: 300,
          'sleep-spell': 330, 'nullify-spell': 330 }[type] ?? 105);
    const total = lengths.reduce((sum, length) => sum + length, 0);
    const duration = Math.min(420, total);
    const start = window.performance.now();
    function paint(now) {
      const elapsed = Math.max(0, now - start);
      if (elapsed >= duration || !arenaIsVisible()) {
        drawArenaScene(canvas, run, undefined, setting);
        animationFrame = undefined;
        return;
      }
      let position = elapsed * total / duration;
      let index = 0;
      while (position >= lengths[index]) {
        position -= lengths[index];
        index += 1;
      }
      drawArenaScene(canvas, run, { ...effects[index], progress: position / lengths[index] }, setting);
      animationFrame = window.requestAnimationFrame(paint);
    }
    animationFrame = window.requestAnimationFrame(paint);
  }

  function health(title, healthValue, total, isFoe = false) {
    const wrap = node('div', '', `arena-health${isFoe ? ' arena-foe-health' : ''}`);
    const heading = node('div', '', 'arena-health-label');
    heading.append(node('strong', title), node('span', `${healthValue} / ${total} HP`));
    const meter = node('progress');
    meter.max = total;
    meter.value = healthValue;
    meter.setAttribute('aria-label', `${title} health`);
    wrap.append(heading, meter);
    return wrap;
  }

  function statControls(panel) {
    const points = node('p', `${run.points} stat ${run.points === 1 ? 'point' : 'points'} available`, 'arena-points');
    const stats = node('div', '', 'arena-stats');
    const totals = effectiveStats(run);
    for (const { key: stat, name, detail, perks } of arenaStats) {
      const row = node('div', '', 'arena-stat');
      const description = node('div');
      const value = stat === 'recovery' ? `${heavyCooldown(totals)} rounds` : String(totals[stat]);
      description.append(node('strong', `${name} · ${value}`));
      const help = node('div', '', 'arena-stat-help');
      help.id = `arena-stat-${stat}-help`;
      help.append(node('strong', name), node('p', detail));
      if (perks) {
        const tier = perkTier(run, stat);
        if (tier < perks.length) help.append(node('p', `Next level up · Level ${perkThresholds[tier]}`, 'arena-perk-unlocked'),
          node('p', perks[tier]));
        else help.append(node('p', 'All perks unlocked.', 'arena-perk-unlocked'));
      }
      const cost = stat === 'recovery' ? 2 : 1;
      const recoveryMaxed = stat === 'recovery' && (run.stats.recovery >= 2 || heavyCooldown(totals) <= 2);
      const luckMaxed = stat === 'luck' && totals.luck >= maxLuck;
      const increase = control(recoveryMaxed ? 'Min reached' : luckMaxed ? 'Max reached' : `+${cost === 1 ? '1' : '1 · 2 pts'}`, () => {
        advance(() => spendArenaPoint(run, stat), `arena-stat-${stat}`);
      }, { id: `arena-stat-${stat}`, disabled: run.points < cost || recoveryMaxed || luckMaxed,
        label: luckMaxed ? 'Luck is maxed out' : `Increase ${name} for ${cost} ${cost === 1 ? 'point' : 'points'}` });
      const controls = node('div', '', 'arena-stat-controls');
      const info = control('?', () => {
        controls.classList.remove('arena-stat-help-dismissed');
        const open = controls.classList.toggle('arena-stat-help-open');
        info.setAttribute('aria-expanded', String(open));
      }, { label: `${name} details` });
      info.setAttribute('aria-controls', help.id);
      info.setAttribute('aria-describedby', help.id);
      info.setAttribute('aria-expanded', 'false');
      controls.addEventListener('keydown', (event) => {
        if (event.key !== 'Escape') return;
        controls.classList.remove('arena-stat-help-open');
        controls.classList.add('arena-stat-help-dismissed');
        info.setAttribute('aria-expanded', 'false');
      });
      controls.addEventListener('focusout', (event) => {
        if (controls.contains(event.relatedTarget)) return;
        controls.classList.remove('arena-stat-help-open', 'arena-stat-help-dismissed');
        info.setAttribute('aria-expanded', 'false');
      });
      controls.addEventListener('pointerleave', () => controls.classList.remove('arena-stat-help-dismissed'));
      controls.append(info, increase, help);
      row.append(description, controls);
      stats.append(row);
    }
    panel.append(points);
    if (run.spendHistory.length) {
      const { key } = run.spendHistory.at(-1);
      const name = arenaStats.find((stat) => stat.key === key).name;
      panel.append(control(`Undo last point · ${name}`,
        () => advance(() => undoArenaPoint(run), 'arena-undo-stat'), { id: 'arena-undo-stat', className: 'quiet' }));
    }
    panel.append(stats);
  }

  function showMilestones(panel) {
    const unlocked = arenaStats.filter(({ key }) => run.milestones[key]);
    if (!unlocked.length) return;
    const section = node('details', '', 'arena-milestones');
    section.open = root.querySelector('.arena-milestones')?.open ?? false;
    const summary = node('summary', `Unlocked perks · ${unlocked.map(({ key, name }) => `${name} ${run.milestones[key]}`).join(', ')}`);
    summary.id = 'arena-perks-summary';
    section.append(summary);
    for (const { key, name, perks } of unlocked) {
      const level = run.milestones[key];
      const effects = perks.slice(0, perkTier(run, key)).map((effect, index) => `Level ${perkThresholds[index]} · ${effect}`);
      section.append(node('p', `${name} · Protected at ${level}.`));
      const list = node('ul');
      for (const text of effects) list.append(node('li', text));
      section.append(list);
    }
    panel.append(section);
  }

  function permanentRewardDialog() {
    const notices = run.journey.rewardNotices;
    const id = notices[0];
    const reward = journeyRewards[id];
    const dialog = node('dialog', '', 'arena-unlock-dialog');
    const title = node('h2', 'Permanent reward earned');
    title.id = 'arena-reward-heading';
    dialog.setAttribute('aria-labelledby', title.id);
    const reveal = node('article', '', `arena-loot-card${reward.rarity ? ` arena-loot-${reward.rarity.toLowerCase()}` : ''}`);
    const almanacRank = (run.journey.almanacRank ?? 1) - notices.filter((notice) => notice === 'almanac').length + 1;
    const description = id === 'almanac'
      ? `Rank ${almanacRank} · Harvest swings take ${Math.min(50, 17 + 3 * almanacRank)}% less time on future runs.`
      : journeyRewardDescription(id);
    reveal.append(node('small', reward.rarity ? `${reward.rarity} Lucky Candy` : 'Permanent bonus'),
      node('h3', reward.name), node('p', description),
      node('p', journeyRewardSource(run.journey, id), 'muted'));
    const dismiss = () => advance(() => {
      notices.shift();
      return true;
    }, 'arena-panel-heading');
    dialog.append(title, reveal);
    if (notices.length > 1) dialog.append(node('p', `${notices.length - 1} more to review`, 'muted'));
    dialog.append(control(notices.length > 1 ? 'Next reward' : 'Close', dismiss, { className: 'primary' }));
    dialog.addEventListener('cancel', (event) => {
      event.preventDefault();
      dismiss();
    });
    return dialog;
  }

  function milestoneDialog() {
    const found = run.legendaryNotices.length > 0;
    const blessing = run.legendaryNotices.includes(angelCard.id);
    const dialog = node('dialog', '', `arena-unlock-dialog${found ? ' arena-legendary-dialog' : ''}`);
    dialog.setAttribute('aria-labelledby', 'arena-unlock-heading');
    const title = node('h2', blessing ? angelCard.name : found ? 'Legendary companion found!'
      : run.rematchNotices.length ? 'Rematch prize equipped!' : 'Congratulations!');
    title.id = 'arena-unlock-heading';
    dialog.append(title);
    for (const id of run.rematchNotices) {
      const prize = bossRewards.flatMap((reward) => bossChoices(run, reward)).find((choice) => choice.id === id);
      if (!prize) continue;
      const reveal = node('article', '', 'arena-loot-card arena-loot-specialty');
      reveal.append(node('h3', prize.name), node('p', prize.detail));
      dialog.append(reveal);
    }
    for (const id of run.legendaryNotices) {
      const card = id === angelCard.id ? angelCard : legendaryCards.find((item) => item.id === id);
      if (!card) continue;
      const reveal = node('article', '', 'arena-loot-card arena-loot-legendary');
      reveal.append(node('small', 'Legendary · Equipped for this run'));
      if (card === angelCard) {
        reveal.append(angelReveal(), node('p', card.note), node('p', legendaryCards.map(({ name }) => name).join(' · ')));
      } else reveal.append(node('h3', card.name), node('p', card.note));
      dialog.append(reveal);
    }
    for (const { stat, level } of run.milestoneNotices) {
      const { name, perks } = arenaStats.find(({ key }) => key === stat);
      dialog.append(node('h3', `${name} ${level} unlocked!`),
        node('p', `${perks[perkThresholds.indexOf(level)]} Setbacks can’t lower ${name} below ${level}.`));
    }
    const dismiss = () => advance(() => {
      run.milestoneNotices = [];
      run.legendaryNotices = [];
      run.rematchNotices = [];
        return true;
    }, milestoneReturnId ?? 'arena-panel-heading');
    dialog.append(control('Close', dismiss, { className: 'primary' }));
    dialog.addEventListener('cancel', (event) => {
      event.preventDefault();
      dismiss();
    });
    return dialog;
  }

  function angelReveal() {
    const scene = node('div', '', 'arena-angel-reveal');
    scene.setAttribute('aria-hidden', 'true');
    const angel = node('canvas', '', 'arena-angel-sprite');
    angel.width = 54;
    angel.height = 37;
    const ctx = angel.getContext('2d');
    const blocks = [
      [33, 22, 1, 11, 2], [44, 24, 0, 7, 1],
      [42, 2, 8, 17, 6], [43, 5, 12, 16, 8], [44, 9, 17, 12, 6],
      [42, 35, 8, 17, 6], [43, 33, 12, 16, 8], [44, 33, 17, 12, 6],
      [33, 22, 5, 12, 9], [10, 24, 7, 8, 7], [43, 21, 14, 14, 16],
      [44, 24, 14, 7, 17], [42, 19, 25, 18, 7], [43, 17, 31, 22, 4],
      [44, 16, 15, 8, 3], [44, 32, 15, 8, 3],
    ];
    for (const [color, x, y, width, height] of blocks) {
      ctx.fillStyle = arenaPalette[color];
      ctx.fillRect(x, y, width, height);
    }
    scene.append(angel);
    for (let index = 0; index < legendaryCards.length; index += 1) {
      const glow = node('span', '✦', 'arena-angel-gift');
      glow.style.setProperty('--gift', String(index));
      scene.append(glow);
    }
    const dwarf = node('canvas', '', 'arena-angel-dwarf');
    dwarf.width = 25;
    dwarf.height = 24;
    const dwarfCtx = dwarf.getContext('2d');
    for (const [color, x, y, width, height] of [
      [12, 5, 3, 17, 5], [15, 6, 7, 16, 7], [0, 17, 8, 2, 2], [28, 8, 11, 10, 5],
      [29, 7, 15, 15, 5], [12, 8, 20, 5, 4], [12, 17, 20, 5, 4],
    ]) {
      dwarfCtx.fillStyle = arenaPalette[color];
      dwarfCtx.fillRect(x, y, width, height);
    }
    scene.append(dwarf);
    return scene;
  }

  function syncMilestoneDialog() {
    const dialog = root.querySelector('.arena-unlock-dialog');
    if (!dialog) return;
    if (location.hash === '#arena' && !dialog.open) dialog.showModal();
    if (location.hash !== '#arena' && dialog.open) dialog.close();
  }

  function showRewardCards(panel) {
    const message = node('p', `${challengers[run.stage].name} went down in ${run.lastFightRounds} rounds.`, 'arena-points');
    panel.append(message);
    const rewards = run.legacyCards ?? run.cards.map((id) => rewardCards.find((card) => card.id === id)).filter(Boolean);
    const cards = node('div', '', 'arena-loot');
    for (const item of rewards) {
      const rarity = item === angelCard ? 'legendary' : item.kind;
      const card = node('article', '', `arena-loot-card arena-loot-${rarity}`);
      const effects = Object.entries(item.effects).map(([stat, change]) => {
        const name = arenaStats.find((entry) => entry.key === stat).name;
        const applied = (run.adjustedCards?.[item.id]?.[stat] ?? change)
          - (stat === 'luck' ? run.luckConversions?.[item.id] ?? 0 : 0);
        return applied === 0 ? change < 0 ? `${name} protected` : '' : `${applied < 0 ? '−' : '+'}${Math.abs(applied)} ${name}`;
      }).filter(Boolean);
      const converted = run.luckConversions?.[item.id];
      if (converted) effects.push(`+${converted} spendable stat ${converted === 1 ? 'point' : 'points'} from excess Luck`);
      if (item.potionUpgrade === 'potionBonus') effects.push('+1 potion each fight');
      if (item.potionUpgrade === 'potionTier') effects.push(`Potions now heal ${Math.round(potionStrengths[run.potionTier] * 100)}%`);
      const typeLabel = item.appearance ? `Uncommon · New ${item.appearance}` : rarity;
      card.append(node('small', typeLabel), node('h3', item.name));
      if (effects.length) card.append(node('p', effects.join(' · ')));
      if (item.note) card.append(node('p', item.note, 'muted'));
      cards.append(card);
    }
    if (rewards.length) panel.append(cards);
  }

  function showBossChoice(panel, reward) {
    const heading = node('h3', `Choose a prize from ${challengers[reward.wins - 1].name}`);
    const choices = node('div', '', 'arena-boss-rewards');
    for (const prize of reward.choices) {
      const card = node('article', '', 'arena-loot-card arena-loot-specialty');
      card.append(node('p', prize.detail), control(prize.name,
        () => advance(() => chooseBossReward(run, prize.id), 'arena-panel-heading'), { className: 'primary' }));
      choices.append(card);
    }
    panel.append(heading, choices);
  }

  function openRunSetup() {
    setRunSetup(run);
  }

  function reviewRetirement() {
    stopAutoPlay();
    settleBackgroundWork();
    if (backgroundWorkAt !== undefined) backgroundWorkAt = performance.now();
    confirmRestart = 'run';
    render();
    const cancel = root.querySelector('#arena-cancel-restart');
    cancel.focus();
    cancel.scrollIntoView({ block: 'nearest' });
  }

  function renderRetirement(panel) {
    const marks = run.journey.legacyMarks ?? 0;
    const available = retirementMarks(run);
    const queued = run.journey.prestigeOwned.filter((id) => !run.journey.prestigeActive.includes(id));
    const section = node('section', '', 'arena-loot-card');
    section.append(node('h3', 'Prestige · Retire & restart'));
    section.append(node('p', queued.length
      ? `Restart to activate ${queued.map((id) => prestigeBoxes[id].name).join(', ')}.`
      : `You have ${run.journey.emeralds} emeralds. Prestige boxes carry over and activate when you start your next run.`),
    control('Visit Prestige Shop', () => {
      shopView = 'prestige';
      prestigeAisle = 'all';
      shopMessage = '';
      changeJourneyView('shop');
    }, { className: 'secondary' }));
    if (run.phase === 'loot' && run.stage === normalFightCount - 1 && run.clears <= 3) {
      const shelf = prestigeShelves.find(({ clears }) => clears === run.clears);
      section.append(node('p', run.clears === 3
        ? 'Five Undead boxes unlocked. You can continue straight into the undead arena or restart to activate anything you buy.'
        : `${shelf.boxes.length} new boxes unlocked in the Prestige Shop.`, 'arena-points'));
    }
    if (available) {
      section.append(node('p', legacyBonusText(marks + available), 'muted'));
    }
    if (queued.length || available) section.append(control('Review restart', reviewRetirement, { className: 'secondary' }));
    panel.append(section);
  }

  function setRunSetup(previous) {
    stopAutoPlay();
    backgroundWorkAt = undefined;
    clearPondLine();
    pondDisplay = undefined;
    pondMessage = '';
    shopMessage = '';
    shopView = 'gold';
    shopAisle = 'harvest';
    prestigeAisle = 'all';
    confirmRestart = undefined;
    journeyView = 'arena';
    run = newArenaRun(previous, 'setup', true);
    save();
    render();
    root.querySelector('#arena-panel-heading').focus();
  }

  function beginRun() {
    run = newArenaRun(run);
    journeyView = 'arena';
    if (run.journey) run.journey.view = journeyView;
    save();
    render();
    root.querySelector('#arena-panel-heading').focus();
  }

  function changeJourneyView(view, returnFocus = true) {
    if (view === journeyView) {
      if (view === 'collection' && browseRewards) {
        browseRewards = false;
        render();
        if (returnFocus) root.querySelector('#arena-panel-heading').focus({ preventScroll: true });
      }
      return;
    }
    const leavingPassiveView = isPassiveJourneyView();
    stopAutoPlay();
    if (leavingPassiveView) settleBackgroundWork();
    if (journeyView === 'fishing') {
      clearPondLine(true);
      pondDisplay = undefined;
    }
    if (!isPassiveJourneyView(view)) backgroundWorkAt = undefined;
    journeyView = view;
    if (view === 'collection') browseRewards = false;
    run.journey.view = view;
    if (isPassiveJourneyView() && run.journey.activity && !run.journey.paused) {
      backgroundWorkAt ??= performance.now();
    } else if (!isPassiveJourneyView() && !(leavingPassiveView && view === run.journey.activity)) {
      run.journey.paused = true;
    }
    save();
    render();
    syncAutoPlay();
    if (returnFocus && !root.querySelector('dialog[open]')) {
      root.querySelector('#arena-panel-heading').focus({ preventScroll: true });
    }
  }

  function permanentNoticeLabel() {
    const count = run.journey?.rewardNotices?.length ?? 0;
    if (!count) return '';
    return count === 1 ? '1 new permanent reward to review' : `${count} new permanent rewards to review`;
  }

  function updatePermanentNotice() {
    const notice = root.querySelector('.arena-permanent-notice');
    if (!notice) return;
    const label = permanentNoticeLabel();
    if (notice.textContent !== label) notice.textContent = label;
    notice.hidden = !label && journeyView !== 'fishing' && !isJourneyWorkView();
  }

  function journeySummary() {
    const journey = run.journey;
    return journeyView === 'harvest' ? `Harvest cycles finished: ${journey.carrots}`
      : `${journey.coins} coins · ${journey.emeralds} emeralds · ${journeyWeapons[journey.weapon].name} · ${journeyWeaponLevel(journey.weapons[journey.weapon].level)}`;
  }

  function showGameTips(section, openerId) {
    if (!tipsDialog) {
      tipsDialog = node('dialog', '', 'arena-unlock-dialog arena-game-tips');
      const heading = node('h2', 'Game tips');
      heading.id = 'arena-tips-heading';
      tipsDialog.setAttribute('aria-labelledby', heading.id);
      const header = node('div', '', 'arena-tips-header');
      const close = control('Close', () => tipsDialog.close(), { className: 'secondary' });
      close.autofocus = true;
      header.append(heading, close);
      tipsDialog.append(header);
      const tips = [
        ['harvest', 'Harvesting', 'Start harvesting to earn coins. Spend them in the Shop on bigger harvest batches, fewer swings per batch, gear, and supplies for your next fight.'],
        ['training', 'Training Yard', 'Practice improves your equipped weapon’s accuracy. Train it to Level 3 to buy the next weapon. Beat Slym once to unlock automatic training to Level 3 or max.'],
        ['arena', 'Arena', 'The dwarf fights automatically. Check the recommended weapon and level before entering, and use temporary shop supplies for tough fights.'],
        ['fishing', 'Fishing Pond', 'Cast, watch the bubbles, and press Catch when the bobber dips. Fishing adds Pond Luck, which helps you find Lucky Candies. Upgrade rods in the Gold Shop’s Fishing aisle for more time to reel in and better odds of rare catches. The Everhook unlocks Auto-catch while the pond is open. You can harvest or practice in the background while fishing.'],
        ['luck', 'Luck and Lucky Candies', 'You can find candies while harvesting, finishing a practice level, or winning a fight. Raising the arena Luck stat helps you find candy more often and improves the odds of higher rarities, up to Luck 25. Pond Luck gives a separate bonus to finding candy.'],
        ['rewards', 'Permanent Rewards', 'Lucky Candies give future runs faster work, more coins, or arena bonuses. Common and Uncommon candies can stack up to three copies. Rare and Epic candies can stack up to two. Each Legendary candy can be found once. New finds are queued for review while you keep playing.'],
        ['prestige', 'Prestige', 'Earn emeralds from arena victories, harvest upgrades, weapon purchases, Level 3 and later weapon training, and the first Wishfin each run. Each fight pays one emerald. Every fifth fight pays five. Spend emeralds in the Prestige Shop. Boxes activate when you restart. Unspent emeralds, boxes, and permanent rewards carry over. The Traveler’s Strongbox also keeps your unspent gold. Arena gear, practice, and unprotected Pond Luck reset.'],
        ['replays', 'Why play again?', 'Your first two victories over the GM each open more Prestige Boxes. The second run has tougher superbosses. Keep playing to see what the third victory unlocks.'],
      ];
      for (const [id, title, copy] of tips) {
        const topic = node('section', '', 'arena-tip-topic');
        const titleElement = node('h3', title);
        titleElement.id = `arena-tip-${id}`;
        titleElement.tabIndex = -1;
        topic.append(titleElement, node('p', copy));
        tipsDialog.append(topic);
      }
      document.body.append(tipsDialog);
    }
    tipsDialog.onclose = () => {
      if (location.hash === '#arena') document.getElementById(openerId)?.focus({ preventScroll: true });
      syncAutoPlay();
    };
    tipsDialog.showModal();
    syncAutoPlay();
    tipsDialog.scrollTop = 0;
    if (section) tipsDialog.querySelector(`#arena-tip-${section}`)?.focus();
  }

  function renderJourneyNav(layout) {
    const header = node('div', '', 'arena-journey-header');
    const nav = node('div', '', 'arena-journey-nav');
    nav.setAttribute('role', 'group');
    nav.setAttribute('aria-label', 'Dwarf activities');
    for (const [view, name] of [
      ['harvest', 'Harvesting'], ['shop', 'Shop'], ['training', 'Training Yard'],
      ['arena', 'Arena'], ['fishing', 'Fishing Pond'], ['collection', 'Permanent Rewards'],
    ]) {
      const tab = control(name, () => changeJourneyView(view), {
        disabled: ['fight', 'defeat'].includes(run.phase) && view !== 'arena' && !canUseJourney(run),
      });
      tab.setAttribute('aria-pressed', String(journeyView === view));
      nav.append(tab);
    }
    const help = control('?', () => showGameTips(null, 'arena-game-tips'),
      { id: 'arena-game-tips', className: 'secondary arena-game-tips-button', label: 'Game tips' });
    help.title = 'Click for game tips';
    help.setAttribute('aria-haspopup', 'dialog');
    nav.append(help);
    header.append(nav, node('p', journeySummary(), 'arena-journey-summary'));
    const label = permanentNoticeLabel();
    const notice = control(label, () => {
      if (journeyView === 'collection') render();
      else changeJourneyView('collection');
    }, { className: 'secondary arena-permanent-notice' });
    notice.hidden = !label && journeyView !== 'fishing' && !isJourneyWorkView();
    notice.setAttribute('aria-live', 'polite');
    header.append(notice);
    if (run.phase === 'fight' && run.legacyArenaFight && journeyView !== 'arena') {
      header.append(node('p', 'Your arena fight is paused. Choose Arena when you want to resume it.', 'muted'));
    }
    layout.append(header);
  }

  function journeyRewardDetails(id) {
    const reward = journeyRewards[id];
    return `${reward.name} · ${journeyRewardDescription(id)}`;
  }

  function journeyRewardDescription(id) {
    if (id === 'almanac') {
      const rank = Math.max(1, run.journey.almanacRank ?? 1);
      return `Rank ${rank} · Harvest swings take ${17 + 3 * rank}% less time on future runs.`;
    }
    return journeyRewards[id].detail;
  }

  function renderLegacySetup(panel) {
    const journey = run.journey;
    if (!journey?.earned.length) return;
    const details = node('details', '', 'arena-milestones');
    details.append(node('summary', `Permanent rewards · ${journey.enabled.length} enabled`));
    const options = node('fieldset', '', 'arena-journey-rewards');
    options.append(node('legend', 'Permanent rewards for this run'));
    for (const id of journey.earned) {
      const label = node('label');
      const input = node('input');
      input.type = 'checkbox';
      input.checked = journey.enabled.includes(id);
      input.addEventListener('change', () => {
        journey.enabled = journey.earned.filter((reward) => reward === id ? input.checked : journey.enabled.includes(reward));
        details.querySelector('summary').textContent = `Permanent rewards · ${journey.enabled.length} enabled`;
        save();
      });
      label.append(input, node('span', journeyRewardDetails(id)));
      options.append(label);
    }
    details.append(options);
    panel.append(details);
  }

  function renderJourneyWork(panel, heading, canvas) {
    const harvest = journeyView === 'harvest';
    heading.textContent = harvest ? `${journeyCrop(run.journey).name} Patch` : 'Training Yard';
    const toggle = control('', () => advance(() => {
      const journey = run.journey;
      if (!canWork()) return startJourneyActivity(run, journeyView, !harvest && journey.activity === 'training' && journey.trainToMax, journey.trainingTarget);
      stopAutoPlay();
      journey.paused = true;
      return true;
    }, 'arena-work'), { id: 'arena-work', className: 'primary' });
    const maxToggle = !harvest && run.journey.earned.includes('slym') ? control('', () => advance(() => {
      const journey = run.journey;
      if (journey.activity === 'training' && journey.trainToMax) journey.trainToMax = false;
      else if (!canWork()) return startJourneyActivity(run, 'training', true);
      else journey.trainToMax = true;
      return true;
    }, 'arena-work')) : null;
    const levelThree = maxToggle ? control('Train to Level 3', () => advance(
      () => startJourneyActivity(run, 'training', true, weaponPurchaseTrainingLevel), 'arena-work')) : null;
    const controls = node('div', '', 'arena-work-controls');
    controls.append(toggle);
    if (levelThree) controls.append(levelThree);
    if (maxToggle) controls.append(maxToggle);
    const details = node('div');
    panel.append(controls, details);
    workDisplay = { canvas, details, toggle, maxToggle, levelThree };
    updateJourneyWork(true);
  }

  function trainingWrapText(count) {
    return count ? `Training Wraps: ${count} · Next ${count === 1 ? 'swing gets' : `${count} swings get`} +25% practice credit.` : '';
  }

  function renderJourneyWorkDetails(panel) {
    const journey = run.journey;
    const harvest = journeyView === 'harvest';
    const weapon = journey.weapons[journey.weapon];
    const view = {};
    panel.replaceChildren();
    if (harvest) {
      const crop = journeyCrop(journey);
      const count = journeyCropCount(journey);
      view.coins = node('p', '', 'arena-points arena-harvest-coins');
      panel.append(view.coins);
      panel.append(node('p', `${count} ${(count === 1 ? crop.name : crop.plural).toLowerCase()} at a time · ${journeyHarvestPay(journey)} ${journeyHarvestPay(journey) === 1 ? 'coin' : 'coins'} per cycle`, 'arena-points'));
      if (run.fightsWon >= harvestCrops.potato.afterWins) {
        const crops = node('div', '', 'actions');
        for (const [id, choice] of Object.entries(harvestCrops)) {
          crops.append(control(choice.plural, () => advance(() => selectJourneyCrop(run, id), `arena-crop-${id}`),
            { id: `arena-crop-${id}`, disabled: choice === crop }));
        }
        panel.append(crops);
      }
    } else {
      panel.append(node('p', `${journeyWeapons[journey.weapon].name} · ${journeyWeaponLevel(weapon.level)}`, 'arena-points'));
    }
    const total = harvest ? journeyHarvestGoal(journey) : journeyTrainingGoal(journey);
    if (total) {
      view.progress = node('progress', '', 'arena-work-progress');
      view.progress.setAttribute('aria-label', harvest ? 'Harvest cycle' : 'Practice swings');
      view.counter = node('p', '', 'muted');
      panel.append(view.progress, view.counter);
    } else panel.append(node('p', 'Weapon mastered.', 'arena-points'));
    if (!harvest) {
      const stage = journeyEntryStage(run);
      if (stage < percentRollFightCount) {
        const chance = journeyHitChance(stage, journey.weapon, weapon.level);
        const nextChance = total ? journeyHitChance(stage, journey.weapon, weapon.level + 1) : null;
        panel.append(node('p',
          `${chance}% standard hit chance against ${challengers[stage].name}${nextChance ? ` · Next level: ${nextChance}%` : ''}.`, 'muted'));
      } else {
        const bonus = journeyAttackBonus(journey);
        panel.append(node('p', `Arena attack modifier with this weapon: ${bonus >= 0 ? '+' : ''}${bonus}.`, 'muted'));
      }
      view.wraps = node('p', '', 'muted');
      panel.append(view.wraps);
      if (journey.active.includes('slym')) {
        panel.append(node('p', 'Slym’s Practice Medal · 1.1 swings of progress per swing', 'muted'));
      }
      if (total && journey.activity === 'training' && journey.trainToMax) {
        const target = journey.trainingTarget ?? journeyWeapons[journey.weapon].drills.length;
        panel.append(node('p', `Training to Level ${target}`, 'arena-points'));
      }
    }
    return view;
  }

  function updateJourneyWork(rebuildDetails) {
    if (rebuildDetails) workDisplay.values = renderJourneyWorkDetails(workDisplay.details);
    const journey = run.journey;
    const harvest = journeyView === 'harvest';
    const weapon = journey.weapons[journey.weapon];
    const total = harvest ? journeyHarvestGoal(journey) : journeyTrainingGoal(journey);
    const { coins, wraps, progress, counter } = workDisplay.values;
    if (coins) updateText(coins, `Coins: ${journey.coins}`);
    if (wraps) {
      updateText(wraps, trainingWrapText(journey.wraps));
      wraps.hidden = !journey.wraps;
    }
    if (progress) {
      const current = harvest ? journey.swings : weapon.practice + (weapon.practiceFraction ?? (weapon.practiceTenths ?? 0) * 2) / 20;
      progress.max = total;
      progress.value = current;
      updateText(counter, `${current} of ${total} swings${harvest ? '' : ` toward Level ${weapon.level + 1}`}`);
    }
    const label = harvest ? 'harvesting' : 'practice';
    const working = canWork();
    updateText(workDisplay.toggle, working ? `Pause ${label}` : journey.activity === journeyView ? `Resume ${label}` : `Start ${label}`);
    workDisplay.toggle.disabled = !total;
    if (workDisplay.maxToggle) {
      updateText(workDisplay.maxToggle, journey.activity === 'training' && journey.trainToMax ? 'Stop after this level' : 'Train to Max');
      workDisplay.maxToggle.hidden = !total;
      workDisplay.levelThree.hidden = weapon.level >= weaponPurchaseTrainingLevel
        || (journey.activity === 'training' && journey.trainToMax && journey.trainingTarget === weaponPurchaseTrainingLevel);
    }
    const summary = root.querySelector('.arena-journey-summary');
    if (summary) updateText(summary, journeySummary());
    const background = root.querySelector('#arena-background-work');
    if (background) background.hidden = !working;
    updatePermanentNotice();
  }

  function updateText(element, value) {
    if (element.textContent !== value) element.textContent = value;
  }

  function journeyWeaponPreview(stage, weapon) {
    const level = run.journey.weapons[weapon]?.level ?? 0;
    const queuedPower = Object.entries(journeyOffers)
      .filter(([id, offer]) => offer.nextFight && queuedFightItem(run.journey, id))
      .reduce((sum, [, offer]) => sum + (offer.stats?.power ?? 0), 0);
    const prepGap = journeyPreparationGap(run, stage, weapon, level);
    const earlyChance = Math.max(1, Math.min(100, journeyHitChance(stage, weapon, level)
      + (queuedFightItem(run.journey, 'edgeOil') ? 8 : 0) + 4 * prestigeTotal(run.journey, 'aim') - 5 * prepGap));
    const opposedBonus = weaponAttackModifier(weapon, level)
      + (queuedFightItem(run.journey, 'edgeOil') ? 3 : 0) + prestigeTotal(run.journey, 'aim')
      + (challengers[stage]?.undead ? prestigeTotal(run.journey, 'undeadAim') : 0);
    const accuracy = stage < percentRollFightCount ? `${earlyChance}% hit chance`
      : `Weapon attack modifier ${signedNumber(opposedBonus)}`;
    const damage = journeyCleanDamage(stage, weapon, effectiveStats(run).power + queuedPower);
    return `${journeyWeaponLevel(level)} · ${accuracy} · ${damage} damage on a clean Strike`;
  }

  function equipJourneyWeapon(weapon) {
    return advance(() => {
      if (!run.journey.weapons[weapon] || run.journey.weapon === weapon) return false;
      run.journey.weapon = weapon;
      return true;
    }, 'arena-panel-heading');
  }

  function renderPrestigeShop(panel, aisle) {
    const { journey } = run;
    const queued = journey.prestigeOwned.filter((id) => !journey.prestigeActive.includes(id));
    const availableCount = Object.values(prestigeBoxes).filter((box) => run.clears >= box.clears).length;
    panel.append(node('p', `${journey.emeralds} emeralds · ${journey.prestigeOwned.length} / ${availableCount} unlocked boxes owned`, 'arena-points'),
      node('p', 'Buy a box now and activate it on your next run. Retire whenever you’re ready, or save up for several boxes.', 'muted'));
    if (queued.length) {
      panel.append(node('p', `Ready for next run · ${queued.map((id) => prestigeBoxes[id].name).join(', ')}`, 'arena-points'),
        control('Review prestige restart', reviewRetirement, { className: 'secondary' }));
    }
    for (const shelf of prestigeShelves) {
      if (shelf.clears >= 3 && run.clears < shelf.clears) continue;
      const boxes = aisle ? shelf.boxes.filter(([id]) => aisle.prestige.includes(id)) : shelf.boxes;
      if (!boxes.length) continue;
      const section = node('section', '', 'arena-shop-section');
      section.append(node('h3', shelf.name));
      if (run.clears < shelf.clears) {
        section.append(node('p', `Beat the GM ${shelf.clears === 1 ? 'once' : 'twice'} to open this shelf.`, 'muted'));
      } else {
        const cards = node('div', '', 'arena-journey-cards');
        for (const [id] of boxes) {
          const box = prestigeBoxes[id];
          const owned = journey.prestigeOwned.includes(id);
          const active = journey.prestigeActive.includes(id);
          const card = node('article', '', 'arena-loot-card');
          card.append(node('h4', box.name), node('p', box.detail));
          if (owned) card.append(node('p', active ? 'Active this run' : 'Owned · Activates next run', 'arena-points'));
          else {
            const price = `${box.cost} emeralds`;
            card.append(control(`Buy for ${price}`, () => advance(() => {
              if (!buyPrestigeBox(run, id)) return false;
              shopMessage = `Bought ${box.name}. It activates on your next run. ${journey.emeralds} emeralds remaining.`;
              return true;
            }, `arena-shop-aisle-${aisle?.id ?? 'all'}`), { label: `Buy ${box.name} for ${price}`, disabled: journey.emeralds < box.cost }));
          }
          cards.append(card);
        }
        section.append(cards);
      }
      panel.append(section);
    }
  }

  function renderPondRodShop(panel) {
    const { journey } = run;
    const equipped = journey.pondRodRank ?? 0;
    panel.append(node('p', 'Buy rods in order. Your best rod equips automatically and carries over to future runs.', 'muted'));
    const cards = node('div', '', 'arena-journey-cards');
    for (const [rank, rod] of pondRods.entries()) {
      const card = node('article', '', 'arena-loot-card');
      card.append(node('h3', rod.name), node('p', pondRodDetail(rod)),
        node('p', pondFish.map((fish, index) => `${fish.rarity} ${rod.odds[index]}%`).join(' · '), 'muted'));
      if (rank <= equipped) {
        card.append(node('p', rank === equipped ? 'Equipped' : 'Owned', 'arena-points'));
      } else {
        const locked = rank !== equipped + 1;
        const price = `${rod.cost.toLocaleString('en-US')} coins`;
        card.append(control(locked ? `Locked · ${price}` : `Buy for ${price}`, () => advance(() => {
          if (!buyPondRod(run, rank)) return false;
          shopMessage = `${rod.name} equipped. ${journey.coins.toLocaleString('en-US')} coins remaining.`;
          return true;
        }, 'arena-shop-aisle-fishing'), { disabled: locked || journey.coins < rod.cost,
          label: `${locked ? 'Locked' : 'Buy'} ${rod.name} · ${price}` }));
        if (locked) card.append(node('p', `Requires the ${pondRods[rank - 1].name}.`, 'muted'));
      }
      cards.append(card);
    }
    panel.append(cards);
  }

  function renderJourneyShop(panel, heading) {
    heading.textContent = 'Shop';
    const filters = node('div', '', 'arena-journey-nav arena-shop-tabs');
    filters.setAttribute('role', 'group');
    filters.setAttribute('aria-label', 'Shop sections');
    for (const [id, label] of [['gold', 'Gold Shop'], ['prestige', 'Prestige Shop']]) {
      const button = control(label, () => {
        shopView = id;
        shopMessage = '';
        render();
        root.querySelector(`#arena-shop-view-${id}`)?.focus({ preventScroll: true });
      }, { id: `arena-shop-view-${id}` });
      button.setAttribute('aria-pressed', String(shopView === id));
      filters.append(button);
    }
    panel.append(filters);
    const aisles = node('div', '', 'arena-journey-nav arena-shop-aisles');
    const browsingPrestige = shopView === 'prestige';
    aisles.setAttribute('role', 'group');
    aisles.setAttribute('aria-label', 'Shop aisles');
    const aisleOptions = browsingPrestige ? [{ id: 'all', label: 'All boxes' }, ...shopAisles] : shopAisles;
    for (const { id, label } of aisleOptions) {
      const button = control(label, () => {
        if (browsingPrestige) prestigeAisle = id;
        else shopAisle = id;
        shopMessage = '';
        render();
        root.querySelector(`#arena-shop-aisle-${id}`)?.focus({ preventScroll: true });
      }, { id: `arena-shop-aisle-${id}` });
      button.setAttribute('aria-pressed', String((browsingPrestige ? prestigeAisle : shopAisle) === id));
      aisles.append(button);
    }
    panel.append(aisles);
    if (shopMessage) {
      const receipt = node('p', shopMessage, 'arena-points');
      receipt.setAttribute('role', 'status');
      panel.append(receipt);
    }
    if (shopView === 'prestige') {
      renderPrestigeShop(panel, shopAisles.find(({ id }) => id === prestigeAisle));
      return;
    }
    if (shopAisle === 'fishing') {
      renderPondRodShop(panel);
      return;
    }
    const stage = journeyEntryStage(run);
    if (shopAisle === 'training') {
      panel.append(node('p', `Training Wraps available: ${run.journey.wraps.toLocaleString('en-US')}`, 'arena-points'),
        node('p', 'Buy any pack again to add to your shared supply. Each wrap adds 25% progress to one practice swing.', 'muted'));
    }
    function offerCard(id) {
      const offer = currentJourneyOffer(run, id);
      const owned = journeyOfferOwned(run.journey, id);
      const locked = !owned && !journeyOfferUnlocked(run, offer);
      const card = node('article', '', 'arena-loot-card');
      card.append(node('h3', offer.name), node('p', offer.detail));
      if (offer.wrapCount) {
        const purchases = run.journey.wrapPurchases[id] ?? 0;
        const period = run.journey.wrapPurchaseHistoryIncomplete ? 'since update' : 'this run';
        const quantity = node('p', '', 'arena-shop-quantity');
        quantity.append(node('span', `${offer.purchaseUnit} bought ${period}`), node('strong', purchases.toLocaleString('en-US')));
        card.append(quantity);
      }
      if (offer.previous && !locked && journeyFights[stage]) card.append(node('p', journeyWeaponPreview(stage, id), 'muted'));
      if (locked && needsWeaponTraining(run.journey, offer)) {
        card.append(node('p', `Train ${journeyWeapons[offer.previous].name} to Level ${weaponPurchaseTrainingLevel} first.`, 'muted'));
      }
      if (locked && offer.requiresCarrotMastery && !masteredTwoCarrots(run.journey)) {
        card.append(node('p', 'First master harvesting two carrots in one swing.', 'muted'));
      }
      if (locked && run.fightsWon < (offer.afterWins ?? 0)) {
        card.append(node('p', `Available after fight ${offer.afterWins}.`, 'muted'));
      }
      if (locked && run.clears < (offer.afterClears ?? 0)) {
        card.append(node('p', 'Available when the undead arena opens.', 'muted'));
      }
      if (offer.previous && owned) {
        const equipped = run.journey.weapon === id;
        card.append(control(equipped ? 'Equipped' : `Equip ${offer.name}`, () => equipJourneyWeapon(id), { disabled: equipped }));
      } else {
        const status = offer.nextFight ? 'Ready for next fight'
          : ['almanac', 'grip', 'carrotEdge'].includes(id) ? 'Maxed out' : 'Owned';
        const price = `${offer.cost} ${offer.cost === 1 ? 'coin' : 'coins'}`;
        const wrapQuantity = offer.wrapCount === 1 ? '1 wrap' : `${offer.wrapCount} wraps`;
        const purchase = offer.wrapCount ? `Buy ${wrapQuantity} · ${price}` : `Buy for ${price}`;
        card.append(control(owned ? status : locked ? `Locked · ${offer.cost} coins` : purchase,
        () => advance(() => {
          if (!buyJourneyOffer(run, id)) return false;
          shopMessage = offer.wrapCount ? `Added ${wrapQuantity}. ${run.journey.wraps.toLocaleString('en-US')} Training Wraps available. ${run.journey.coins} coins remaining.`
            : `Bought ${offer.name} for ${offer.cost} coins. ${run.journey.coins} coins remaining.`;
          return true;
        }, `arena-shop-${id}`),
        { id: `arena-shop-${id}`, disabled: (locked && !owned) || owned || run.journey.coins < offer.cost,
          label: offer.wrapCount ? `Buy ${offer.name} · ${price} for ${wrapQuantity}`
            : `${offer.name} · ${locked ? 'Locked' : owned ? status : price}` }));
      }
      return card;
    }
    const sections = {
      harvest: [
        ['Harvest upgrades · This run', ['carrotEdge', 'grip', 'potatoGrip']],
        ['Permanent bonuses · Future runs', ['almanac', 'cloverDrop']],
      ],
      training: [
        ['Training supplies · One swing per wrap', ['wrap', 'wrapBundle', 'wrapBox']],
        ['Weapons', Object.keys(journeyWeapons)],
        ['Permanent bonuses · Future runs', ['sparringSugar']],
      ],
      arena: [
        ['Temporary bonuses · Next boss attempt', Object.keys(journeyOffers).filter((id) => journeyOffers[id].nextFight)],
        ['Permanent bonuses · Future runs', ['ironBrittle', 'quickChew']],
      ],
    };
    function startingWeaponCard() {
      const card = node('article', '', 'arena-loot-card');
      const equipped = run.journey.weapon === 'grass';
      card.append(node('h3', 'Blade of Grass'));
      if (journeyFights[stage]) card.append(node('p', journeyWeaponPreview(stage, 'grass'), 'muted'));
      card.append(control(equipped ? 'Equipped' : 'Equip Blade of Grass', () => equipJourneyWeapon('grass'), { disabled: equipped }));
      return card;
    }
    for (const [name, ids] of sections[shopAisle]) {
      const section = node('section', '', 'arena-shop-section');
      const offers = node('div', '', 'arena-journey-cards');
      const visible = ids.filter((id) => run.clears >= 3 || (journeyOffers[id]?.afterWins ?? 0) < normalFightCount);
      offers.append(...visible.map((id) => id === 'grass' ? startingWeaponCard() : offerCard(id)));
      section.append(node('h3', name), offers);
      panel.append(section);
    }
  }

  function renderJourneyCollection(panel, heading) {
    heading.textContent = browseRewards ? 'All Permanent Rewards' : 'Permanent Rewards';
    const journey = run.journey;
    if (!browseRewards) {
      panel.append(node('p', `${journey.earned.length} permanent ${journey.earned.length === 1 ? 'reward' : 'rewards'} earned`, 'arena-points'));
      const cards = node('div', '', 'arena-journey-cards');
      for (const id of journey.earned) {
        const reward = journeyRewards[id];
        const card = node('article', '', `arena-loot-card${reward.rarity ? ` arena-loot-${reward.rarity.toLowerCase()}` : ''}`);
        const active = journey.active.includes(id);
        const count = rewardCount(journey, id);
        const activeCopies = active ? journey.activeRewardCounts?.[id] ?? 1 : 0;
        const status = count > 1 ? `${activeCopies} active · ${count} owned` : active ? 'Active' : 'Available next run';
        card.append(node('small', status), node('h3', reward.name),
          node('p', journeyRewardDescription(id)), node('p', journeyRewardSource(journey, id), 'muted'));
        if (id === 'almanac' && active) {
          const rank = journey.activeAlmanacRank ?? 1;
          card.append(node('p', `Rank ${rank} this run · ${17 + 3 * rank}% less time per harvest swing`, 'muted'));
        }
        cards.append(card);
      }
      if (cards.childElementCount) panel.append(cards);
      else panel.append(node('p', 'Your permanent rewards will appear here when you earn them.', 'muted'));
      panel.append(control('Browse all permanent rewards', () => {
        browseRewards = true;
        render();
        root.querySelector('#arena-panel-heading').focus();
      }, { className: 'quiet' }));
      return;
    }
    panel.append(control('Back to your rewards', () => changeJourneyView('collection'), { className: 'quiet' }));
    const pools = [['harvest', 'Harvest batch'], ['training', 'Training drill'], ['arena', 'Arena win']]
      .map(([id, name]) => ({ name, entries: journeyCandyPool(run, id) }));
    const earnedCards = node('div', '', 'arena-journey-cards');
    const undiscoveredCards = node('div', '', 'arena-journey-cards');
    for (const [id, reward] of Object.entries(journeyRewards)) {
      if (rewardFilters.rarity && reward.rarity !== rewardFilters.rarity) continue;
      if (rewardFilters.source === 'milestones' && (reward.rarity || id === 'almanac')) continue;
      if (rewardFilters.source === 'shop' && id !== 'almanac' && !journeyOffers[id]?.candy) continue;
      if (['harvest', 'training', 'arena'].includes(rewardFilters.source)
        && ![rewardFilters.source, 'any'].includes(reward.source)) continue;
      const earned = journey.earned.includes(id);
      const card = node('article', '', `arena-loot-card${reward.rarity ? ` arena-loot-${reward.rarity.toLowerCase()}` : ''}`);
      const state = journey.active.includes(id) ? 'Active' : earned ? 'Banked for next run' : 'Undiscovered';
      card.append(node('small', reward.rarity ? `${reward.rarity} candy · ${state}` : state),
        node('h3', reward.name), node('p', journeyRewardDescription(id)));
      if (earned) card.append(node('p', journeyRewardSource(journey, id), 'muted'));
      if (reward.source && rewardCount(journey, id) < candyLimit(reward)) {
        const odds = pools.flatMap(({ name, entries }) => {
          const entry = entries.find((candidate) => candidate.id === id);
          return entry ? [`${name}: ${Number((100 * entry.chance).toFixed(3))}%`] : [];
        });
        card.append(node('p', odds.join(' · '), 'muted'));
      }
      (earned ? earnedCards : undiscoveredCards).append(card);
    }
    const filters = node('div', '', 'arena-reward-filters');
    for (const [key, label, choices] of [
      ['rarity', 'Rarity', [['', 'All rarities'], ...['Common', 'Uncommon', 'Rare', 'Epic', 'Legendary'].map((name) => [name, name])]],
      ['source', 'Source', [['', 'All sources'], ['harvest', 'Harvesting'], ['training', 'Training Yard'],
        ['arena', 'Arena victories'], ['milestones', 'Boss milestones'], ['shop', 'Shop']]],
    ]) {
      const id = `arena-reward-filter-${key}`;
      const wrapper = node('label', label);
      const select = node('select');
      select.id = id;
      for (const [value, name] of choices) {
        const option = node('option', name);
        option.value = value;
        option.selected = rewardFilters[key] === value;
        select.append(option);
      }
      select.addEventListener('change', () => {
        rewardFilters[key] = select.value;
        render();
        root.querySelector(`#${id}`).focus({ preventScroll: true });
      });
      wrapper.append(select);
      filters.append(wrapper);
    }
    panel.append(node('p', `Luck ${effectiveStats(run).luck} · Permanent rewards earned: ${journey.earned.length}`, 'arena-points'), filters);
    if (earnedCards.childElementCount) panel.append(node('h3', 'Your rewards'), earnedCards);
    if (undiscoveredCards.childElementCount) {
      panel.append(node('h3', 'Still to find'),
        node('p', 'These are possible rewards. Your active bonuses appear under Your rewards.', 'muted'),
        undiscoveredCards);
    }
    if (!earnedCards.childElementCount && !undiscoveredCards.childElementCount) {
      panel.append(node('p', 'No rewards match these filters.', 'muted'));
    }
  }

  function renderJourneyEntry(panel, stage, retry = false) {
    const journey = run.journey;
    const entry = journeyFights[stage];
    const name = challengers[stage].name;
    const paid = Boolean(journey.paidEntries[stage]);
    const fee = journeyEntryFee(journey, stage);
    const canEnter = paid || journey.coins >= fee;
    const preview = node('section', '', 'arena-entry-preview');
    preview.append(node('h3', retry ? `Retry ${name}` : `Next ${isBossFight(stage) ? 'superboss' : 'boss'} · ${name}`),
      node('p', `Recommended · ${journeyWeapons[entry.recommended].name}, Level ${journeyRecommendedLevel(run, stage)}`, 'arena-points'));
    if (stage === 0 && journey.pendingShortcutEmeralds) {
      preview.append(node('p', 'Beat Slym to collect emeralds for the upgrades your Prestige Boxes skipped.', 'muted'));
    }
    const comparison = node('div', '', 'arena-journey-cards');
    const weapons = Object.keys(journeyWeapons).filter((weapon) => journey.weapons[weapon]
      || (journeyOffers[weapon]?.previous && journeyOfferUnlocked(run, journeyOffers[weapon])));
    for (const weapon of weapons) {
      const current = journey.weapon === weapon;
      const card = node('article', '', 'arena-loot-card');
      card.append(node('small', current ? 'Equipped' : journey.weapons[weapon] ? 'Owned' : 'Shop'),
        node('h4', journeyWeapons[weapon].name), node('p', journeyWeaponPreview(stage, weapon)));
      if (!current && journey.weapons[weapon]) {
        card.append(control(`Equip ${journeyWeapons[weapon].name}`, () => equipJourneyWeapon(weapon)));
      } else if (!journey.weapons[weapon]) card.append(control('View in shop', () => {
        shopView = 'gold';
        shopAisle = 'training';
        shopMessage = '';
        changeJourneyView('shop');
      }));
      comparison.append(card);
    }
    const buttons = node('div', '', 'actions');
    buttons.append(control(retry ? `Retry ${name}` : `Fight ${name}`, nextFight, {
      className: 'primary', id: 'arena-next', disabled: !canEnter,
    }), control('Train weapon', () => changeJourneyView('training')));
    if (!canEnter || retry) buttons.append(control(canEnter ? 'Harvest coins' : 'Harvest for entry coins', () => changeJourneyView('harvest')));
    if (retry) buttons.append(control('Visit shop', () => {
      shopView = 'gold';
      shopAisle = 'arena';
      shopMessage = '';
      changeJourneyView('shop');
    }));
    const emeraldPrize = isBossFight(stage) ? 5 : 1;
    preview.append(comparison, node('p', fee === 0 ? 'Free entry' : paid ? 'Entry paid for this run. Retries are free.'
      : `Entry costs ${fee} coins. Retries are free this run.`, 'muted'),
    node('p', `Victory earns ${journeyVictoryGold(journey, stage)} coins and ${emeraldPrize} ${emeraldPrize === 1 ? 'emerald' : 'emeralds'}.`, 'muted'), buttons);
    if (stage >= 2 && stage < percentRollFightCount) preview.insertBefore(node('p', 'Hit chances are for a standard Strike. Guard and openings change the odds.', 'muted'), buttons);
    const preparation = journeyPreparationGap(run, stage, journey.weapon, journey.weapons[journey.weapon].level);
    if (preparation) preview.insertBefore(node('p',
      `Your weapon training is ${preparation} ${preparation === 1 ? 'point' : 'points'} below the recommendation. This opponent is harder to hit and hits back harder. You can still enter.`, 'muted'), buttons);
    const supplies = Object.entries(journeyOffers).filter(([id, offer]) => offer.nextFight && queuedFightItem(journey, id));
    if (supplies.length) preview.insertBefore(node('p',
      'Ready for next attempt · ' + supplies.map(([, offer]) => offer.name).join(', '), 'arena-points'), buttons);
    panel.append(preview);
  }

  function nextFight() {
    advance(() => startArenaFight(run), 'arena-panel-heading');
    if (run.phase === 'fight') root.querySelector('.arena-scene').scrollIntoView({ block: 'start' });
  }

  function showClearBonuses(panel) {
    if (!run.clears && !run.godModeUnlocked) return;
    const unlocked = clearBonuses.slice(0, run.clears);
    const earned = unlocked.find(({ id }) => id === run.newClearBonus);
    if (earned && run.stage === normalFightCount - 1 && (run.phase === 'loot' || run.phase === 'champion')) {
      panel.append(node('p', `New replay bonus unlocked · ${earned.name}`, 'arena-points'));
      panel.append(node('p', [
        'Rare cards can now drop.',
        'Epic cards can now drop.',
        'Legendary companions can now drop. The undead arena is open.',
      ][run.clears - 1], 'muted'));
    }
    const details = node('details', '', 'arena-clear-bonuses');
    details.open = run.phase === 'setup' || (root.querySelector('.arena-clear-bonuses')?.open ?? Boolean(earned));
    details.append(node('summary', `Replay bonuses · ${unlocked.length} of ${clearBonuses.length} unlocked`));
    for (const bonus of unlocked) {
      const input = node('input');
      input.type = 'checkbox';
      input.checked = run.selectedBonuses.includes(bonus.id);
      input.addEventListener('change', () => {
        run.selectedBonuses = unlocked.filter(({ id }) => id === bonus.id ? input.checked : run.selectedBonuses.includes(id))
          .map(({ id }) => id);
        save();
      });
      const label = node('label');
      label.append(input, node('span', `${bonus.name} · ${bonus.detail}`));
      details.append(label);
    }
    function godStatusText() {
      if (!run.godModeUnlocked) return 'Defeat the boss in fight 40 to unlock God Mode.';
      return 'Choose which God Mode bonuses to use in your next run.';
    }
    if (run.godModeUnlocked) {
      for (const [key, text] of [
        ['selectedCompanions', 'Start with all five Legendary companions'],
        ['selectedImmunity', 'Damage immunity'],
      ]) {
        const toggle = node('input');
        toggle.type = 'checkbox';
        toggle.checked = run[key];
        toggle.addEventListener('change', () => {
          run[key] = toggle.checked;
          save();
        });
        const label = node('label');
        label.append(toggle, node('span', text));
        details.append(label);
      }
    }
    const godStatus = node('p', godStatusText(), 'muted');
    godStatus.setAttribute('role', 'status');
    details.append(godStatus);
    panel.append(details);
  }

  function render(effects = []) {
    const layout = node('div', '', 'arena-layout');
    const hasJourneyNav = run?.journey && run.phase !== 'setup';
    const setting = hasJourneyNav && ['harvest', 'training', 'fishing'].includes(journeyView) ? journeyView : undefined;
    if (hasJourneyNav) renderJourneyNav(layout);
    const scene = node('div', '', 'arena-scene');
    const canvas = node('canvas', '', 'arena-pixels');
    canvas.width = 320;
    canvas.height = 128;
    canvas.setAttribute('aria-hidden', 'true');
    scene.append(canvas);
    if (run && run.phase !== 'setup' && journeyView === 'arena') {
      const round = run.phase === 'fight' || run.phase === 'defeat' ? run.round : run.lastFightRounds;
      const fight = `Fight ${run.stage + 1} / ${run.clears >= 3 ? challengers.length : normalFightCount}`;
      const counter = round ? `${fight} · Round ${round}` : fight;
      scene.append(node('p', hasDamageImmunity(run) ? `${counter} · Damage immunity` : counter, 'arena-scene-counter'));
    }
    if (!['shop', 'collection'].includes(journeyView)) layout.append(scene);
    const panel = node('section', '', 'panel arena-panel');
    if (setting === 'fishing') panel.classList.add('arena-fishing-view');
    else if (setting) panel.classList.add('arena-work-view');
    const heading = node('h2');
    heading.id = 'arena-panel-heading';
    heading.tabIndex = -1;
    panel.setAttribute('aria-labelledby', heading.id);
    panel.append(heading);

    if (!run) {
      heading.textContent = 'The gladiator trials';
      panel.append(node('p', 'The city hasn’t been kind to a broke dwarf. The arena promises fame, a fortune, and a meal for anyone who makes it to the end.'),
        node('p', `Defeat ${normalFightCount} challengers, from Slym to the Enraged GM.`, 'muted'),
        control('Enter the arena', openRunSetup, { className: 'primary' }));
    } else if (run.phase === 'setup') {
      heading.textContent = 'Set up your run';
      if (run.clears || run.godModeUnlocked) {
        panel.append(node('p', 'Choose your bonuses before assigning stat points.', 'muted'));
        showClearBonuses(panel);
      } else if (!run.journey?.earned.length) {
        panel.append(node('p', 'Beat Slym to earn your first permanent reward.', 'muted'));
      }
      if (run.journey?.legacyMarks) panel.append(node('p', legacyBonusText(run.journey.legacyMarks), 'arena-points'));
      const startingWeapon = startingJourneyWeapon(run.journey);
      if (startingWeapon !== 'grass') {
        panel.append(node('p', `Starting weapon · ${journeyWeapons[startingWeapon].name} equipped`, 'arena-points'));
      }
      if (retirementGold(run.journey)) {
        panel.append(node('p', `Traveler’s Strongbox · ${run.journey.coins.toLocaleString('en-US')} gold carried over`, 'arena-points'));
      }
      renderLegacySetup(panel);
      panel.append(control('Continue to stat points', beginRun, { className: 'primary arena-next' }));
    } else if (hasJourneyNav && journeyView !== 'arena') {
      if (setting === 'fishing') renderJourneyFishing(panel, heading, canvas);
      else if (setting) renderJourneyWork(panel, heading, canvas);
      else if (journeyView === 'shop') renderJourneyShop(panel, heading);
      else renderJourneyCollection(panel, heading);
    } else if (run.phase === 'fight') {
      const foe = challengers[run.stage];
      const stats = arenaCombatStats(run);
      const boss = isBossFight(run.stage);
      const reward = pendingBossReward(run);
      const scoreboard = node('div', '', 'arena-scoreboard');
      heading.textContent = foe.name;
      if (boss) panel.append(node('p', run.replaySuperboss ? 'Superboss rematch' : 'Superboss fight', 'arena-boss-label'));
      if (run.stage === finalStage) {
        panel.append(node('p', finalWardActive(run)
          ? `Soul Ward · ${run.legendary.length} / ${requiredLegendaryAllies} Legendary allies. The boss is protected.`
          : `Soul Ward broken · ${requiredLegendaryAllies} Legendary allies have opened the way.`, 'arena-points'));
      }
      if (reward) showBossChoice(panel, reward);
      scoreboard.append(health('Dwarf', run.playerHp, playerMaxHp(stats)), health(foe.name, run.enemyHp, runEnemyMaxHp(run), true));
      if (boss) scoreboard.append(node('p', `Boss potions: ${run.enemyPotions} / 3`, 'arena-boss-stock muted'));
      if (run.tetanus) scoreboard.append(node('p', `Tetanus · ${poisonDamage(run)} poison damage per round`, 'arena-boss-stock muted'));
      if (run.potionWard) scoreboard.append(node('p', 'Potion ward active', 'arena-player-status muted'));
      if (asleep(run)) {
        const rounds = run.sleepUntil - run.round + 1;
        scoreboard.append(node('p', `Asleep · ${rounds} ${rounds === 1 ? 'round' : 'rounds'} left`, 'arena-combat-status'));
      }
      if (nullified(run)) {
        const stat = arenaStats.find(({ key }) => key === run.nullifiedStat);
        const rounds = run.nullifyUntil - run.round + 1;
        scoreboard.append(node('p', `${stat.name} perks suppressed · ${rounds} ${rounds === 1 ? 'round' : 'rounds'} left`, 'arena-combat-status'));
      }
      if (run.fortressUntil >= run.round) {
        scoreboard.append(node('p', `Spirit fortress · ${run.fortressUntil - run.round + 1} rounds left`, 'arena-combat-status'));
      }
      const nextMove = enemyIntent(run);
      const cue = intents[nextMove];
      if (foe.shape === 'dm') {
        const spellMeters = node('p', '', 'arena-combat-status arena-dm-meters');
        for (const spell of dmSpells) {
          const charge = Math.round(spellCharge(run, spell) * 100);
          spellMeters.append(node('span', `${spell.name} ${charge}%`, `arena-meter-${spell.id}`));
        }
        scoreboard.append(spellMeters);
      }
      const danger = ['heavy', 'sleep', 'nullify'].includes(nextMove);
      const intention = node('p', '', danger ? 'arena-intent arena-danger'
        : nextMove === 'potion' ? 'arena-intent arena-boss-heal' : 'arena-intent');
      const cueName = nextMove === 'heavy' && foe.heavyName ? `${foe.heavyName} incoming`
        : nextMove === 'strike' && foe.strikeName ? `Enemy next: ${quickStrikeName(foe)} (Quick Strike)`
        : danger ? cue.name : `Enemy next: ${cue.name}`;
      intention.append(node('strong', cueName), document.createTextNode(` · ${cue.text}`));
      const charge = Math.round(enemyPowerCharge(run) * 100);
      intention.append(node('span', ` Challenger power: ${charge}%.`, 'sr-only'));
      const log = node('div', '', 'arena-log muted');
      log.setAttribute('role', 'status');
      log.append(node('p', run.lastMessage));
      for (const line of run.lastRolls) log.append(node('p', line, 'arena-dice-log'));
      const combat = node('div', '', 'arena-combat-controls');
      const nextAction = run.combatPaused ? 'Fight paused'
        : reward ? 'Waiting for boss prize choice' : `Dwarf next: ${actions[autoArenaAction(run)]}`;
      const stock = [`Potions: ${run.potions}`];
      if (run.legendary.includes('lantern-pixie')) stock.push(`Pixie heals: ${run.pixieHeals}`);
      const status = node('div');
      status.append(node('strong', nextAction), node('p', stock.join(' · '), 'muted'));
      const toggleId = 'arena-combat-pause';
      combat.append(status, control(run.combatPaused ? 'Resume fight' : 'Pause fight', () => {
        advance(() => {
          run.combatPaused = !run.combatPaused;
          return true;
        }, toggleId);
      }, { id: toggleId, disabled: Boolean(reward) }));
      panel.append(scoreboard, intention, combat, log);
    } else if (run.phase === 'ready' || run.phase === 'loot') {
      const final = run.stage === challengers.length - 1 || (run.stage === normalFightCount - 1 && !canEnterUndead(run));
      const rematch = run.phase === 'loot' && canEnterUndead(run);
      heading.textContent = run.phase === 'ready' ? 'Prepare your dwarf'
        : isBossFight(run.stage) ? 'Boss defeated' : 'After the fight';
      const reward = pendingBossReward(run);
      if (reward) showBossChoice(panel, reward);
      const prize = bossRewards.find(({ wins }) => wins === run.stage + 1)?.choices
        .find(({ id }) => id === run.bossPrizes[run.stage + 1]);
      if (prize) panel.append(node('p', `Boss prize claimed · ${prize.name}`, 'arena-points'));
      if (run.stage === 4 && run.bossPrizes[5] === 'sharpening-stone') {
        panel.append(node('p', 'Boss prize claimed · Sharpening Stone', 'arena-points'));
      }
      const rematchPrize = bossRewards.find(({ wins }) => wins + normalFightCount === run.stage + 1);
      if (rematchPrize) {
        const prize = bossChoices(run, rematchPrize).find(({ id }) => id === run.rematchPrizes[rematchPrize.wins]);
        if (prize) panel.append(node('p', `Rematch prize equipped · ${prize.name}`, 'arena-points'));
      }
      if (run.phase === 'loot') showRewardCards(panel);
      if (run.journey && run.phase === 'loot' && (run.stage === 0 || isBossFight(run.stage))) renderRetirement(panel);
      const completedEntry = run.phase === 'loot' && run.journey && journeyFights[run.stage];
      if (run.phase === 'loot' && run.journey?.lastFightPayout) {
        panel.append(node('p', `${challengers[run.stage].name} paid ${run.journey.lastFightPayout} coins.`, 'muted'));
      }
      if (run.phase === 'loot' && run.journey?.lastEmeraldPayout) {
        const payout = run.journey.lastEmeraldPayout;
        panel.append(node('p', `Victory earned ${payout} ${payout === 1 ? 'emerald' : 'emeralds'}.`, 'arena-points'));
      }
      if (run.phase === 'loot' && run.journey?.lastShortcutEmeraldPayout) {
        const amount = run.journey.lastShortcutEmeraldPayout;
        panel.append(node('p', `Prestige head start earned ${amount} ${amount === 1 ? 'emerald' : 'emeralds'} for the milestones you skipped.`, 'arena-points'));
      }
      if (completedEntry?.reward && run.journey.earned.includes(completedEntry.reward)) {
        const banked = run.journey.active.includes(completedEntry.reward) ? 'Permanent reward active' : 'Permanent reward banked';
        panel.append(node('p', `${banked} · ${journeyRewardDetails(completedEntry.reward)}`, 'arena-points'));
        if (run.stage === 0) panel.append(node('p', 'Train to Max is unlocked permanently in the Training Yard.', 'muted'));
        if (run.stage === 4) panel.append(node('p', 'Potatoes are available in Harvesting.', 'muted'));
      }
      if (run.phase === 'loot' && run.journey?.lastArenaCandy) {
        panel.append(node('p', `Lucky Candy · ${journeyRewardDetails(run.journey.lastArenaCandy)}`, 'arena-points'));
      }
      if (run.stage === finalStage && run.godModeUnlocked) {
        panel.append(node('p', 'God Mode unlocked · Legendary companions and damage immunity are now available for future runs.', 'arena-points'));
      }
      if (!final) statControls(panel);
      if (!reward) {
        const nextBoss = run.phase === 'loot' && !final && isBossFight(run.stage + 1);
        if (nextBoss && !(run.journey && journeyFights[run.stage + 1])) {
          panel.append(node('p', `Boss next · ${challengers[run.stage + 1].name}`, 'arena-boss-label'));
        }
        if (run.stage === finalStage - 1) panel.append(node('p',
          `The Soul Ward needs ${requiredLegendaryAllies} Legendary allies. Your party has ${run.legendary.length}.`, 'muted'));
        const stage = journeyEntryStage(run);
        if (run.journey && !final && journeyFights[stage]) renderJourneyEntry(panel, stage);
        else panel.append(control(run.phase === 'ready' ? 'Fight Slym' : final ? 'Claim the title' : rematch ? 'Enter the undead arena'
          : nextBoss ? 'Challenge the boss' : 'Next Challenger', nextFight,
          { className: 'primary arena-next', id: 'arena-next' }));
      }
    } else {
      const won = run.phase === 'champion';
      heading.textContent = won ? run.stage >= normalFightCount ? 'Undead Arena Champion' : 'Arena Champion' : 'The trials are over';
      panel.append(node('p', won ? 'The GM puts down the dice. “Okay. Now whose turn is it?”' : `${challengers[run.stage].name} ended the run on round ${run.round}.`, 'arena-points'),
        node('p', `${run.fightsWon} challengers defeated · ${run.totalRounds} rounds played`, 'muted'));
      showClearBonuses(panel);
      if (won && run.stage === finalStage) panel.append(node('p', 'God Mode unlocked.', 'arena-points'));
      if (won && canEnterUndead(run)) panel.append(control('Enter the undead arena',
        nextFight, { className: 'primary arena-next' }));
      if (run.journey && !won) {
        if (run.journey.lostPondLuck) panel.append(node('p', 'You lost your unprotected Pond Luck.', 'muted'));
        if (!run.journey.recovered) {
          const loss = Math.floor(run.journey.coins / 2);
          panel.append(node('p', `Restore this run and lose ${loss} coins. Keep your emeralds, weapons, training, and progress.`, 'muted'),
            control('Recover from defeat', () => advance(() => recoverJourneyAttempt(run), 'arena-panel-heading'), { className: 'primary arena-next' }),
            control('Start over', () => { root.querySelector('#arena-restart').click(); }));
        } else {
          panel.append(node('p', 'Run recovered. You can shop, train, or retry.', 'arena-points'));
          if (run.points) statControls(panel);
          if (journeyFights[run.stage]) renderJourneyEntry(panel, run.stage, true);
          else panel.append(control(`Retry ${challengers[run.stage].name}`, nextFight, { className: 'primary arena-next' }));
        }
      } else panel.append(control('Start a new run', openRunSetup, { className: 'primary arena-next' }));
    }

    if (run && journeyView === 'arena') {
      if (run.phase === 'ready' && run.journey) renderRetirement(panel);
      if (run.phase === 'ready' || run.phase === 'loot') showClearBonuses(panel);
      showMilestones(panel);
    }
    layout.append(panel);
    if (run) {
      const footer = node('div', '', 'arena-footer');
      const pause = control('Pause & return to Character', () => {
        stopAutoPlay();
        if (run.phase === 'fight') run.combatPaused = true;
        settleBackgroundWork();
        backgroundWorkAt = undefined;
        clearPondLine(true);
        if (run.journey) run.journey.paused = true;
        confirmRestart = undefined;
        save();
        render();
        location.hash = 'character';
      }, { id: 'arena-pause' });
      if (run.phase !== 'fight' && (canWork() || (isPassiveJourneyView() && canWorkInBackground()))) {
        footer.append(control('Return to Character · Keep working', () => {
          stopAutoPlay();
          backgroundWorkAt ??= performance.now();
          clearPondLine(true);
          save();
          location.hash = 'character';
        }, { id: 'arena-background-work' }));
      }
      const restart = control(run.journey?.earned.length ? 'Prestige · Retire & restart' : 'Restart',
        reviewRetirement, { className: 'quiet', id: 'arena-restart' });
      if (run.phase !== 'setup') footer.append(restart);
      footer.append(pause);
      const testing = node('details', '', 'arena-testing');
      testing.open = confirmRestart === 'hard' || Boolean(root.querySelector('.arena-testing')?.open);
      const testingSummary = node('summary', 'Testing');
      testingSummary.id = 'arena-testing-summary';
      testing.append(testingSummary, control('Hard Restart Arena', () => {
        stopAutoPlay();
        settleBackgroundWork();
        if (backgroundWorkAt !== undefined) backgroundWorkAt = performance.now();
        confirmRestart = 'hard';
        render();
        root.querySelector('#arena-cancel-restart').focus();
      }, { id: 'arena-hard-restart', className: 'secondary' }));
      if (confirmRestart) {
        const hard = confirmRestart === 'hard';
        const confirmation = node('div', '', 'panel arena-restart-confirm');
        confirmation.append(node('p', hard
          ? 'Erase all arena progress? This clears emeralds, Prestige Boxes, permanent rewards, Lucky Candies, clear counts, and God Mode. Tabletop characters, notes, and themes are kept.'
          : run.journey
          ? 'Restart at the Carrot Patch? Arena equipment, practice, and unprotected Pond Luck reset. Fishing rods, permanent rewards, and arena unlocks carry over.'
          : 'Start over from Slym? This replaces your current arena run.'));
        if (!hard && run.journey) {
          const marks = run.journey.legacyMarks ?? 0;
          const available = retirementMarks(run);
          const queued = run.journey.prestigeOwned.filter((id) => !run.journey.prestigeActive.includes(id));
          if (queued.length) confirmation.append(node('p', `Activate next run · ${queued.map((id) => prestigeBoxes[id].name).join(', ')}`, 'arena-points'));
          const startingWeapon = startingJourneyWeapon(run.journey);
          if (startingWeapon !== 'grass') {
            confirmation.append(node('p', `Start with ${journeyWeapons[startingWeapon].name} equipped.`, 'arena-points'));
          }
          confirmation.append(node('p', `Carry ${run.journey.emeralds} emeralds into your next run.`, 'muted'));
          confirmation.append(node('p', run.journey.prestigeOwned.includes('strongbox')
            ? `Traveler’s Strongbox carries ${retirementGold(run.journey).toLocaleString('en-US')} gold into your next run.`
            : 'Your unspent gold resets on restart.', 'muted'));
          if (available || marks) confirmation.append(node('p',
            available ? `Bank ${available} Legacy Mark${available === 1 ? '' : 's'} for ${marks + available} total.`
              : `Keep your ${marks} Legacy Mark${marks === 1 ? '' : 's'}.`, 'arena-points'),
            node('p', legacyBonusText(marks + available), 'muted'));
        }
        if (!hard && run.journey?.earned.length) {
          const rewards = node('ul');
          for (const id of run.journey.earned) rewards.append(node('li', journeyRewardDetails(id)));
          const rewardDetails = node('details', '', 'arena-milestones');
          rewardDetails.append(node('summary', `${run.journey.earned.length} permanent rewards carry over`), rewards);
          confirmation.append(rewardDetails);
        }
        confirmation.append(
          control('Cancel', () => {
            confirmRestart = undefined;
            if (backgroundWorkAt !== undefined) backgroundWorkAt = performance.now();
            render();
            syncAutoPlay();
            root.querySelector(hard ? '#arena-hard-restart' : '#arena-restart').focus();
          }, { id: 'arena-cancel-restart' }),
          hard ? control('Erase arena progress', () => setRunSetup(undefined), { className: 'primary' })
            : control(retirementMarks(run) ? 'Bank marks & restart' : 'Restart run', openRunSetup, { className: 'primary' }));
        if (hard) testing.append(confirmation);
        else layout.append(confirmation);
      }
      layout.append(footer, testing);
    }
    if (storageError) layout.append(node('p', 'Game storage is unavailable. Progress will last for this session.', 'notice'));
    if (run && journeyView === 'arena' && combatNoticeCount()) layout.append(milestoneDialog());
    if (run && journeyView === 'collection' && permanentNoticeLabel()) layout.append(permanentRewardDialog());
    root.replaceChildren(layout);
    syncMilestoneDialog();

    if (setting === 'fishing') {
      if (pondFrame !== undefined) window.cancelAnimationFrame(pondFrame);
      paintPond();
    } else animateScene(canvas, effects, setting);
  }

  window.addEventListener('hashchange', () => {
    if (location.hash === '#arena' && backgroundWorkAt !== undefined) {
      stopAutoPlay();
      settleBackgroundWork();
      if (!isPassiveJourneyView() || run.journey.paused) backgroundWorkAt = undefined;
      render();
    } else if (location.hash !== '#arena' && run && backgroundWorkAt === undefined) {
      let changed = false;
      if (run.phase === 'fight' && !run.combatPaused) {
        run.combatPaused = true;
        changed = true;
      }
      if (run.journey && !run.journey.paused) {
        run.journey.paused = true;
        changed = true;
      }
      if (changed) {
        save();
        render();
      }
    }
    if (location.hash !== '#arena') {
      clearPondLine(true);
      if (tipsDialog?.open) tipsDialog.close();
    }
    else if (journeyView === 'fishing' && pondFrame === undefined && pondDisplay) paintPond();
    syncMilestoneDialog();
    syncAutoPlay();
  });
  document.addEventListener('visibilitychange', () => {
    if (location.hash === '#arena' && run?.phase !== 'fight' && run?.journey) {
      if (document.hidden) {
        if (run.journey.activity && !run.journey.paused) backgroundWorkAt ??= performance.now();
      } else if (backgroundWorkAt !== undefined) {
        settleBackgroundWork();
        if (!isPassiveJourneyView()) {
          backgroundWorkAt = undefined;
          render();
        } else {
          updatePermanentNotice();
          if (journeyView === 'fishing') updatePondWork();
        }
      }
    }
    if (journeyView === 'fishing' && arenaIsVisible() && pondFrame === undefined && pondDisplay) paintPond();
    syncAutoPlay();
  });
  render();
  syncAutoPlay();
}

if (typeof document !== 'undefined') mountArena();
