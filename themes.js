'use strict';

(() => {
  const themes = [
    { id: 'default', name: 'Default', caption: 'Violet, gold, and a few extra sparkles.' },
    { id: 'enchanted', name: 'Enchanted', caption: 'Pastel rainbows, fluffy clouds, and a plush unicorn.' },
    { id: 'blood', name: 'Thirst for Blood', caption: 'Midnight black, crimson, and horror-comic splatters.' },
    { id: 'wizard', name: 'Wizard', caption: 'Navy robes, spell circles, and golden fireballs.' },
    { id: 'artificer', name: 'Artificer', caption: 'Brushed metal, golden brass, and stitched leather.' },
    { id: 'druid', name: 'Druid', caption: 'Spring greens, wildflowers, and woodland friends.' },
    { id: 'fighter', name: 'Fighter', caption: 'Steel gray, warm embers, swords, and axes.' },
    { id: 'warlock', name: 'Warlock', caption: 'Midnight blue, ghost-green flames, and broken chains.' },
    { id: 'bard', name: 'Bard', caption: 'Autumn reds and oranges, a lute, and a tavern drum.' },
    { id: 'autumn-rose', name: 'Autumn Rose', caption: 'Earthy forest green, dusty rose petals, and warm parchment cream.' },
  ];
  const storageKey = 'adventurers-dice-theme';
  const root = document.documentElement;
  const grid = document.getElementById('theme-grid');
  const themeColor = document.querySelector('meta[name="theme-color"]');

  function make(tag, className, text) {
    const el = document.createElement(tag);
    el.className = className;
    if (text) el.textContent = text;
    return el;
  }

  function canvasFor(className) {
    const canvas = make('canvas', className);
    canvas.width = 440;
    canvas.height = 240;
    canvas.setAttribute('aria-hidden', 'true');
    return canvas;
  }

  function drawSticker(canvas, id) {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const ink = '#291f38';
    ctx.setTransform(2, 0, 0, 2, 0, 0);
    ctx.clearRect(0, 0, 220, 120);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    function shape(path, fill, stroke = ink, width = 2.8) {
      const form = new Path2D(path);
      if (fill) { ctx.fillStyle = fill; ctx.fill(form); }
      if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(form); }
    }

    function oval(x, y, rx, ry, fill, stroke = null, angle = 0) {
      ctx.beginPath();
      ctx.ellipse(x, y, rx, ry, angle, 0, Math.PI * 2);
      if (fill) { ctx.fillStyle = fill; ctx.fill(); }
      if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 2.5; ctx.stroke(); }
    }

    function sparkle(x, y, size, color) {
      shape(`M ${x} ${y - size} Q ${x + 1} ${y - 1} ${x + size} ${y}
        Q ${x + 1} ${y + 1} ${x} ${y + size} Q ${x - 1} ${y + 1} ${x - size} ${y}
        Q ${x - 1} ${y - 1} ${x} ${y - size} Z`, color, null);
    }

    function backdrop(main, accent) {
      oval(111, 64, 61, 43, main, null, -.14);
      oval(111, 64, 67, 48, null, accent, -.14);
      oval(51, 35, 2, 2, accent);
      oval(171, 93, 2, 2, accent);
      sparkle(42, 62, 7, accent);
      sparkle(175, 34, 8, accent);
      sparkle(160, 17, 4, accent);
    }

    function gear(x, y, teeth, radius, fill, center) {
      ctx.save();
      ctx.translate(x, y);
      const points = Array.from({ length: teeth * 4 }, (_, index) => {
        const a = index * Math.PI * 2 / (teeth * 4);
        const r = index % 4 < 2 ? radius : radius - 5;
        return `${Math.cos(a) * r} ${Math.sin(a) * r}`;
      });
      shape(`M ${points.join(' L ')} Z`, fill);
      oval(0, 0, radius * .57, radius * .57, center, ink);
      oval(0, 0, radius * .21, radius * .21, ink);
      ctx.restore();
    }

    function leaf(x, y, angle, fill) {
      ctx.save(); ctx.translate(x, y); ctx.rotate(angle);
      shape('M -12 1 Q -6 -14 14 -10 Q 10 10 -12 1 Z', fill, '#563b39', 1.8);
      shape('M -16 4 L 8 -7', null, '#563b39', 1.4);
      ctx.restore();
    }

    function saber(x, y, angle, trim, double) {
      ctx.save(); ctx.translate(x, y); ctx.rotate(angle);
      if (double) {
        shape('M -3 -19 L 4 -19 L 5 -32 L 12 -29 Q 17 -24 15 -13 Q 8 -14 5 -10 L 4 22 Q 0 25 -4 22 Z', '#cbd3df');
        shape('M -4 -30 Q -14 -29 -21 -32 Q -26 -24 -20 -13 Q -11 -10 -4 -15 Z', '#9eaabb');
        shape('M 7 -24 Q 12 -22 12 -17 M -18 -26 L -8 -24', null, '#f4f2e8', 2);
      } else {
        shape('M -5 8 L -7 -29 L 0 -41 L 8 -29 L 5 8 Z', '#d7deea');
        shape('M 0 -33 L 1 6', null, '#8797ae', 2);
        shape('M -13 7 Q 0 3 13 7 L 11 12 L -11 12 Z', trim);
        shape('M -4 12 H 4 L 4 26 Q 0 30 -4 26 Z', '#493534');
        shape('M -3 18 L 3 16 M -3 23 L 3 21', null, trim, 1.6);
      }
      ctx.restore();
    }

    switch (id) {
      case 'enchanted':
        backdrop('#cdb4ee72', '#fff5fd');
        shape('M 74 97 Q 63 84 70 72 Q 56 64 68 51 Q 69 34 90 36 Q 106 19 130 40 Q 148 52 140 76 Q 154 82 145 96 Z', '#b389de', '#653f8b');
        shape('M 121 42 Q 127 18 141 25 Q 141 44 132 50 M 95 39 Q 89 15 75 22 Q 75 41 85 51', '#f7e7ff', '#653f8b');
        shape('M 109 42 L 111 17 Q 113 12 117 18 L 124 42 Z', '#eecb80', '#8a625c');
        shape('M 112 25 L 120 29 M 111 32 L 122 36', null, '#b48770', 1.5);
        shape('M 91 40 Q 112 32 129 45 Q 142 55 143 74 Q 148 92 128 98 Q 109 105 86 96 Q 71 89 77 67 Q 77 51 91 40 Z', '#fff2fc', '#653f8b');
        shape('M 83 52 Q 90 28 110 42 Q 104 56 94 63 Q 97 50 83 52 Z', '#85d5c9', '#4e928d');
        shape('M 89 73 Q 94 77 98 72 M 119 71 Q 123 76 128 70', null, '#51385c');
        oval(90, 83, 5.5, 2.5, '#efabc8'); oval(129, 82, 5.5, 2.5, '#efabc8');
        shape('M 105 83 Q 111 90 118 82', null, '#996d9a', 2);
        sparkle(59, 84, 5, '#70cfc1'); sparkle(153, 66, 5, '#fff5fc');
        break;
      case 'blood':
        backdrop('#871e3777', '#ff8799');
        shape('M 69 63 Q 55 52 71 47 Q 54 29 78 39 Q 81 19 91 39 Q 107 18 111 42 Q 139 27 134 46 Q 161 44 147 58 Q 178 67 149 73 Q 161 93 139 87 Q 142 113 125 97 Q 112 111 106 95 Q 82 112 82 88 Q 56 93 66 77 Q 45 73 69 63 Z', '#bc294e', '#5f1730');
        shape('M 85 54 Q 103 32 124 45 Q 141 60 138 80 L 147 93 L 131 91 L 126 101 L 114 95 L 98 103 L 98 94 L 78 97 L 84 78 Q 77 61 85 54 Z', '#fce7de', '#4c2430', 3.4);
        oval(98, 65, 7, 10, '#321b26', null, .18); oval(122, 65, 7, 10, '#321b26', null, -.2);
        oval(110, 83, 5, 7, '#321b26');
        oval(57, 30, 3, 5, '#e54c65', null, -.4); oval(157, 49, 3, 6, '#e54c65', null, .5);
        oval(168, 76, 4, 2.5, '#e54c65', null, .25);
        break;
      case 'wizard':
        backdrop('#7761bb5c', '#f7d582');
        shape('M 66 96 L 78 53 L 91 44 L 117 44 L 130 60 L 139 97 Q 103 106 66 96 Z', '#6663bd', '#24244d');
        shape('M 91 49 L 105 68 L 116 49 L 117 100 L 91 101 Z', '#393777', '#292952');
        shape('M 90 66 Q 103 72 118 65 L 117 73 Q 105 80 91 73 Z', '#e8ae62');
        shape('M 66 46 Q 84 40 84 38 L 95 19 L 126 18 Q 115 27 119 37 L 137 43 Q 141 52 115 53 Q 83 56 66 46 Z', '#a281d9', '#34294f');
        shape('M 83 40 Q 106 43 121 37 L 126 42 Q 103 49 77 44 Z', '#4654a0');
        shape('M 157 85 Q 136 74 144 58 Q 150 66 152 56 Q 164 49 161 35 Q 182 46 179 67 Q 177 85 157 85 Z', '#f39461', '#82425a');
        shape('M 159 78 Q 149 71 156 63 Q 163 60 167 51 Q 176 72 159 78 Z', '#ffe393', null);
        sparkle(102, 28, 5, '#ffe393'); sparkle(77, 79, 5, '#ffe393');
        break;
      case 'artificer':
        backdrop('#8e959974', '#f4d592');
        shape('M 62 62 Q 105 73 149 51 L 158 75 Q 112 98 68 87 Z', '#8a6146', '#493a31');
        shape('M 69 67 Q 110 77 150 57 M 72 83 Q 115 90 154 71', null, '#f3ca85', 1.6);
        gear(91, 57, 9, 31, '#d5ad55', '#fde19a');
        gear(135, 79, 8, 23, '#a1b0b4', '#d4dce0');
        gear(144, 37, 7, 19, '#bda05f', '#f1d48a');
        oval(77, 44, 2.5, 2.5, '#ffe0a1'); oval(141, 70, 2, 2, '#fff0bb');
        break;
      case 'druid':
        backdrop('#a8cf6574', '#fff1b6');
        shape('M 132 59 Q 148 48 157 65 Q 156 78 144 84 Q 130 80 130 67 Z', '#b98a69', '#5c493a');
        shape('M 137 68 Q 144 61 153 68 L 149 77 Q 144 82 139 76 Z', '#f2d3a9', null);
        shape('M 134 60 L 126 53 L 138 55 M 153 60 L 163 54 L 153 55 M 137 56 Q 127 44 130 34 M 132 46 L 123 40 M 151 55 Q 160 43 158 34 M 156 46 L 166 41', null, '#685046', 2.2);
        oval(140, 66, 2, 2, '#4b4239'); oval(150, 66, 2, 2, '#4b4239');
        shape('M 89 92 Q 57 96 55 78 Q 55 62 75 69 Q 71 85 91 79 Z', '#c8794d', '#68443d');
        shape('M 56 75 Q 64 70 75 69 Q 72 77 74 82 Q 62 85 56 75 Z', '#f6dfb9', null);
        shape('M 78 73 Q 76 61 87 58 L 83 42 L 99 53 L 114 44 L 111 61 Q 123 71 108 83 Q 95 92 78 73 Z', '#d78853', '#68443d');
        shape('M 80 71 Q 89 66 98 77 Q 102 67 115 70 Q 115 80 100 84 Q 88 85 80 71 Z', '#f9e2bb', null);
        oval(91, 68, 2.2, 1.8, '#483839'); oval(108, 67, 2.2, 1.8, '#483839'); oval(100, 77, 2.3, 1.5, '#483839');
        leaf(77, 28, -.32, '#7eb351'); leaf(164, 92, .55, '#92ba5c');
        for (const [x, y] of [[67, 43], [158, 30], [149, 99]]) {
          oval(x - 3, y, 3, 2, '#fff8da'); oval(x + 3, y, 3, 2, '#fff8da');
          oval(x, y - 3, 2, 3, '#fff8da'); oval(x, y + 3, 2, 3, '#fff8da'); oval(x, y, 2, 2, '#dda724');
        }
        break;
      case 'fighter':
        backdrop('#8795ad51', '#f9a678');
        shape('M 83 76 Q 79 56 89 49 L 111 40 L 134 49 Q 142 59 138 79 Q 123 94 109 101 Q 90 91 83 76 Z', '#596578', '#282c35');
        shape('M 110 47 L 131 55 L 130 75 L 110 90 L 90 74 L 89 55 Z', '#758194', '#3c4555');
        saber(102, 64, -.7, '#e68f62', false);
        saber(125, 67, .75, '#ca6661', true);
        sparkle(69, 76, 6, '#e1715b'); sparkle(151, 80, 6, '#ffb08a');
        break;
      case 'warlock':
        backdrop('#447d675e', '#a0efad');
        shape('M 79 91 Q 65 68 79 53 Q 80 64 88 56 Q 99 43 96 29 Q 110 35 110 49 Q 125 43 127 20 Q 151 41 142 64 Q 157 61 157 50 Q 173 75 147 98 Q 111 109 79 91 Z', '#52b98c', '#215750', 3.5);
        shape('M 87 84 Q 78 70 90 58 Q 112 43 134 57 Q 149 64 144 81 L 136 86 L 136 96 H 97 L 97 86 Z', '#c9f6bd', '#2b6159');
        oval(102, 72, 7, 6, '#254b4d', null, .25); oval(130, 72, 7, 6, '#254b4d', null, -.25);
        shape('M 113 83 L 116 77 L 119 83 Z M 106 90 L 106 96 M 116 90 L 116 96 M 126 90 L 126 96', '#35635b', '#35635b', 1.8);
        for (let i = 0; i < 4; i++) oval(53 + 9 * i, 92 + (i % 2) * 2, 9, 4, null, '#a6b9c5', -.38);
        for (let i = 0; i < 3; i++) oval(147 + 9 * i, 104 - i * 2, 8, 4, null, '#a6b9c5', -.35);
        break;
      case 'bard':
        backdrop('#c8523e72', '#ffd18c');
        shape('M 129 70 L 131 95 Q 155 108 181 91 L 180 65 Z', '#a85d53', '#4a3031');
        oval(155, 69, 26, 11, '#f3d1a1', '#4a3031', -.06);
        shape('M 132 76 L 142 99 L 151 79 L 161 99 L 173 76', null, '#efbc81', 2);
        ctx.save(); ctx.translate(103, 63); ctx.rotate(.55);
        shape('M -4 -35 L 5 -35 L 7 1 Q 21 6 21 22 Q 20 39 0 39 Q -21 36 -21 21 Q -20 7 -6 1 Z', '#d99156', '#583a36');
        shape('M -6 -36 Q 0 -44 6 -37 L 5 -29 L -5 -29 Z', '#a35846', '#583a36');
        oval(0, 19, 6.2, 6.2, '#64423e'); oval(0, 19, 8.5, 8.5, null, '#f0b975');
        shape('M -8 31 H 8 M -2 -33 L -3 31 M 2 -33 L 3 31', null, '#f7db9b', 1.25);
        ctx.restore();
        shape('M 59 48 L 60 31 L 71 33 M 149 34 L 150 19 L 161 21 L 160 31', null, '#edb46d', 2.5);
        oval(56, 47, 4.5, 3.2, '#edb46d'); oval(147, 34, 4, 3, '#edb46d'); oval(158, 31, 4, 3, '#edb46d');
        leaf(66, 88, -.48, '#e38448'); leaf(184, 46, .62, '#ce6257');
        break;
      case 'autumn-rose':
        backdrop('#46695066', '#e2c9ab');
        shape('M 84 96 Q 94 78 108 66 M 108 66 Q 123 76 138 92', null, '#3e6449', 3.4);
        leaf(82, 76, -.65, '#4c7556');
        leaf(142, 78, .55, '#3e6649');
        leaf(136, 44, -.28, '#588261');
        leaf(75, 51, .42, '#41684b');
        shape('M 140 50 Q 152 38 161 48 Q 160 61 146 64 Q 135 59 140 50 Z', '#9c4b5b', '#4d2430');
        shape('M 144 49 Q 152 43 157 50 Q 153 58 145 57 Z', '#c97887', '#61303d', 1.8);
        shape('M 83 56 Q 82 33 108 32 Q 134 32 135 56 Q 136 80 109 82 Q 83 82 83 56 Z', '#8f4454', '#46212c');
        shape('M 90 52 Q 95 36 111 39 Q 129 41 127 59 Q 124 76 105 74 Q 87 72 90 52 Z', '#b56171', '#5a2936');
        shape('M 96 55 Q 100 43 112 45 Q 122 48 119 60 Q 115 69 104 67 Q 95 65 96 55 Z', '#d48794', '#6b3341', 2.2);
        shape('M 103 55 Q 108 48 114 53 Q 114 61 106 60 Q 101 58 103 55 Z', '#ead3b7', '#864857', 1.6);
        sparkle(64, 38, 6, '#e6d2b8');
        sparkle(164, 72, 5, '#e2a3ad');
        sparkle(122, 22, 4, '#e6d2b8');
        break;
      default:
        shape('M 110 31 L 136 47 L 136 79 L 110 95 L 83 79 L 83 47 Z', '#53377788', '#a691d7');
        shape('M 83 47 L 110 58 L 136 47 M 83 79 L 110 58 L 136 79 M 110 58 L 110 95', null, '#b5a0e3', 1.8);
        sparkle(108, 59, 17, '#f7d896'); sparkle(152, 42, 8, '#addbd9'); sparkle(66, 65, 8, '#dcc2fa');
        sparkle(147, 81, 5, '#f7d896'); sparkle(80, 26, 6, '#f1d9fe');
        oval(61, 42, 2, 2, '#f7d896'); oval(161, 70, 2, 2, '#f1d9fe');
    }
  }

  const wallpapers = {
    default: { colors: ['#bb92f1', '#87dad7', '#f7d395'], motifs: [
      ['stars', .16, .16, 1.35, -.22], ['stars', .82, .22, 1.12, .18], ['stars', .17, .83, .90, .10],
      ['stars', .80, .87, 1.45, -.18], ['stars', .97, .57, .70, .32],
    ] },
    enchanted: { colors: ['#b483dd', '#5cbeb3', '#fffef8'], motifs: [
      ['rainbow', .20, .88, 1.60, -.10], ['rainbow', .83, .31, 2.25, .06],
      ['cloud', .10, .16, 1.55, -.10], ['cloud', .59, .22, .82, .03],
      ['cloud', .95, .51, 1.60, -.04], ['cloud', .79, .84, 1.90, .02], ['cloud', .41, .67, 1.1, -.08],
      ['stars', .95, .15, .68, 0], ['stars', .70, .72, .62, .16],
    ] },
    blood: { colors: ['#e54169', '#a92c52', '#fac4bf'], motifs: [
      ['splatter', .11, .13, 1.72, -.2], ['splatter', .93, .27, 1.52, .5], ['splatter', .04, .72, 1.58, .68],
      ['splatter', .88, .86, 2.12, -.33], ['splatter', .83, .66, .65, .24],
    ] },
    wizard: { colors: ['#987bed', '#789dea', '#f8cd7b'], motifs: [
      ['rune', .13, .22, 1.30, -.12], ['rune', .78, .28, 1.75, .16], ['rune', .90, .77, 2.08, -.11],
      ['rune', .06, .79, 1.00, .24], ['rune', .58, .60, .76, -.26],
      ['fireball', .96, .31, 1.07, -.24], ['fireball', .71, .19, .75, -.37], ['fireball', .19, .62, .80, -.46],
      ['fireball', .84, .68, 1.03, -.44], ['fireball', .66, .87, .86, -.33], ['fireball', .32, .90, .70, -.33],
    ] },
    artificer: { colors: ['#d3ad61', '#a9bbbf', '#a78054'], motifs: [
      ['gear', .08, .16, 1.85, .12], ['gear', .18, .24, .85, .30], ['gear', .92, .30, 1.45, -.28],
      ['gear', .86, .87, 2.04, .23], ['gear', .96, .76, .95, -.18], ['gear', .11, .81, .88, .10],
    ] },
    druid: { colors: ['#739c49', '#3f9479', '#e6ad48'], motifs: [
      ['sprig', .11, .17, 1.43, .21], ['blossom', .89, .17, 1.68, -.16], ['blossom', .95, .40, .84, .20],
      ['sprig', .91, .86, 1.8, -.35], ['blossom', .14, .80, .93, .1], ['sprig', .06, .89, 1.47, .36],
    ] },
    fighter: { colors: ['#acb5c7', '#db6b59', '#ffac70'], motifs: [
      ['blade', .11, .21, 1.53, -.56], ['blade', .90, .19, 1.32, .50], ['shield', .94, .65, 1.41, .04],
      ['blade', .84, .87, 1.77, .72], ['shield', .09, .82, 1.19, -.15], ['stars', .16, .47, .57, -.13],
    ] },
    warlock: { colors: ['#78d297', '#488f90', '#bef7c2'], motifs: [
      ['chain', .12, .15, 1.56, .44], ['flame', .90, .21, 1.42, .03], ['chain', .94, .52, 1.27, 1.39],
      ['flame', .86, .88, 1.75, -.31], ['flame', .10, .80, 1.06, .20], ['chain', .16, .93, 1.25, -.30],
    ] },
    bard: { colors: ['#f0a154', '#dc6a69', '#ffd28b'], motifs: [
      ['lantern', .08, .22, 1.35, .03], ['lantern', .91, .17, 1.72, -.10], ['music', .81, .32, .80, .20],
      ['music', .16, .76, 1.44, -.13], ['autumn', .94, .68, 1.55, .34], ['autumn', .83, .91, 1.52, -.24],
      ['autumn', .08, .92, 1.21, .65],
    ] },
    'autumn-rose': { colors: ['#b86675', '#558262', '#e1ccb1'], motifs: [
      ['rose', .11, .19, 1.45, -.14], ['sprig', .89, .18, 1.55, -.22], ['rose', .91, .78, 1.72, .18],
      ['sprig', .10, .82, 1.50, .30], ['rose', .80, .35, .90, .12], ['sprig', .22, .62, .85, -.35],
    ] },
  };

  const wallpaperPaths = {
    cloud: 'M -45 12 Q -48 -6 -28 -8 Q -21 -25 -5 -15 Q 10 -38 28 -16 Q 49 -14 49 6 Q 45 20 25 19 H -26 Q -39 22 -45 12 Z',
    splatter: 'M -38 -6 Q -63 -25 -30 -19 Q -45 -50 -20 -33 L -5 -16 Q 2 -44 13 -36 L 16 -17 Q 43 -36 34 -13 Q 65 -11 39 0 Q 65 22 31 19 Q 37 49 18 29 L 4 13 Q -12 44 -21 20 Q -57 42 -36 15 Q -62 20 -38 -6 Z',
    blade: 'M -4 47 H 4 V 23 H 15 V 16 H 6 L 9 -27 L 0 -46 L -9 -27 L -6 16 H -15 V 23 H -4 Z',
    shield: 'M -31 -22 Q 0 -32 31 -22 L 27 8 Q 19 27 0 37 Q -20 27 -27 8 Z',
    flame: 'M -24 28 Q -53 8 -30 -19 Q -28 -3 -18 -11 Q 0 -27 -7 -50 Q 25 -34 19 -10 Q 32 -12 34 -28 Q 53 8 22 30 Q 0 43 -24 28 Z',
    autumn: 'M -43 3 L -28 -8 L -38 -22 L -18 -16 L -19 -35 L -3 -22 L 8 -42 L 18 -22 L 39 -28 L 32 -8 L 52 1 L 28 11 L 36 25 L 9 20 L 5 34 L -9 20 L -28 27 L -24 13 Z',
  };

  function drawWallpaper(canvas, id) {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const width = document.documentElement.clientWidth;
    const height = window.innerHeight;
    if (!width || !height) return;
    const ratio = Math.min(window.devicePixelRatio || 1, 1.75);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.lineWidth = 1.7;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    const { colors: [main, accent, gleam], motifs } = wallpapers[id];
    const light = id === 'enchanted' || id === 'druid';

    function shape(path, fill, stroke, opacity = 1) {
      const form = new Path2D(path);
      ctx.save();
      ctx.globalAlpha = opacity;
      if (fill) { ctx.fillStyle = fill; ctx.fill(form); }
      if (stroke) { ctx.strokeStyle = stroke; ctx.stroke(form); }
      ctx.restore();
    }

    function ring(x, y, rx, ry, color, opacity, fill = false) {
      ctx.save();
      ctx.globalAlpha = opacity;
      ctx.beginPath();
      ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
      if (fill) { ctx.fillStyle = color; ctx.fill(); }
      else { ctx.strokeStyle = color; ctx.stroke(); }
      ctx.restore();
    }

    function star(x, y, size, color, opacity) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(size, size);
      shape('M 0 -1 Q .14 -.15 1 0 Q .15 .14 0 1 Q -.14 .15 -1 0 Q -.15 -.14 0 -1 Z', color, null, opacity);
      ctx.restore();
    }

    function mist(x, y, radius, color, opacity) {
      ctx.save();
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
      gradient.addColorStop(0, color);
      gradient.addColorStop(1, 'transparent');
      ctx.globalAlpha = opacity;
      ctx.fillStyle = gradient;
      ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
      ctx.restore();
    }

    function cloud(x, y, scale) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(scale, scale);
      shape(wallpaperPaths.cloud, '#b4a7d5', null, .22);
      ctx.translate(0, -4);
      shape(wallpaperPaths.cloud, '#fffdfc', '#eee4fa', .88);
      shape('M -33 11 Q -21 17 -4 16 M 4 16 H 25', null, '#d8c7ed', .57);
      ctx.restore();
    }

    function rainbow() {
      const stripes = ['#eab0ce', '#f4c5af', '#f9df9a', '#a5d8b0', '#8ccfd8', '#bcafe9'];
      for (const [index, color] of stripes.entries()) {
        const radius = 64 - index * 6;
        ctx.save();
        ctx.lineWidth = 6.8;
        shape(`M ${-radius} 9 A ${radius} ${radius * .82} 0 0 1 ${radius} 9`, null, color, .85);
        ctx.restore();
      }
      cloud(-53, 15, .57);
      cloud(57, 15, .68);
    }

    mist(.18 * width, .21 * height, Math.max(width * .44, height * .6), main, .22);
    mist(.85 * width, .64 * height, Math.max(width * .35, height * .54), accent, .20);
    if (id === 'druid' || id === 'bard') mist(.92 * width, .11 * height, Math.max(90, width * .3), gleam, .20);

    ctx.save();
    ctx.scale(width / 1200, height / 780);
    const sweep = 'M -80 522 C 120 310 270 390 478 269 S 870 117 1280 246';
    const lower = 'M -80 740 C 217 500 521 740 795 499 S 1070 375 1280 493';
    if (id === 'druid') {
      shape('M -75 639 Q 160 290 468 473 T 900 547 Q 1080 446 1250 322 V 850 H -75 Z', '#79b06a', null, .14);
      shape('M -30 702 Q 245 475 541 645 T 1230 540 V 845 H -30 Z', '#5caf7e', null, .20);
      shape('M -30 746 Q 332 655 473 716 T 964 685 L 1230 575 V 810 H -30 Z', '#c5ce66', null, .22);
      shape('M -20 736 Q 354 644 584 737 Q 839 812 1240 588', null, accent, .19);
    } else if (id === 'artificer') {
      shape('M -60 283 L 720 -38 H 1080 L -85 458 Z M 520 844 L 1240 535 V 813 Z', '#bacbcc', null, .09);
      shape('M -50 390 L 945 -35 M -50 417 L 970 -35 M 440 835 L 1260 492 M 475 835 L 1260 514', null, gleam, .36);
      shape('M 856 -28 L 1240 187 V 243 L 755 -28 Z', '#c68e51', null, .15);
      for (let i = 0; i < 15; i++) {
        ring(18 + i * 87, 394 - i * 36.5, 3.4, 3.4, main, .48, true);
        ring(498 + i * 60, 813 - i * 25.5, 3.4, 3.4, main, .42, true);
      }
    } else if (id === 'wizard') {
      shape('M 780 -60 Q 652 200 842 382 Q 1006 538 1250 478 V -60 Z', accent, null, .095);
      shape('M 864 -55 Q 700 175 920 371 Q 1050 486 1240 418 M 890 -60 Q 742 155 947 344 Q 1083 456 1240 380', null, main, .16);
      shape('M 360 780 Q 515 593 744 643 T 1240 588', null, accent, .23);
    } else if (id === 'blood' || id === 'fighter') {
      shape('M -55 660 L 600 -12 H 753 L 130 808 H -55 Z M 815 805 L 1240 305 V 548 L 975 805 Z', main, null, .10);
      shape('M 19 794 L 696 -36 M 861 813 L 1240 332', null, accent, .19);
    } else if (id !== 'enchanted') {
      shape(`${sweep} C 930 142 788 161 493 295 S 113 428 -70 579 Z`, main, null, light ? .16 : .14);
      shape(`${lower} C 1035 403 961 447 817 523 S 203 535 -80 775 Z`, accent, null, .13);
      for (const [path, y, opacity] of [[sweep, -10, .27], [sweep, 13, .14], [lower, -7, .23], [lower, 11, .13]]) {
        ctx.save(); ctx.translate(0, y);
        shape(path, null, gleam, opacity);
        ctx.restore();
      }
    }
    ctx.restore();

    function stamp(kind, x, y, factor, angle) {
      ctx.save();
      ctx.translate(x * width, y * height);
      const scale = factor * Math.max(.57, Math.min(width / 1050, 1.5));
      ctx.scale(scale, scale);
      ctx.rotate(angle);
      if (kind === 'rainbow') {
        rainbow();
      } else if (kind === 'cloud') {
        cloud(0, 0, 1);
      } else if (kind === 'fireball') {
        mist(13, 0, 48, '#ff733e', .32);
        shape('M -66 -4 Q -35 -8 -18 -20 Q -2 -34 17 -27 Q 40 -22 40 3 Q 39 23 20 29 Q 1 34 -18 22 Q -34 12 -61 18 L -37 8 Z', '#f18153', '#ffc077', .72);
        shape('M -41 3 Q -24 -1 -10 -13 Q 2 -24 20 -17 Q 32 -12 32 3 Q 29 23 11 22 Q -5 22 -19 12 Z', '#ffc773', null, .91);
        shape('M -6 5 Q 5 -12 18 -9 Q 29 -5 27 6 Q 26 14 13 16 Q 2 17 -6 5 Z', '#fff0b0', null, .9);
        for (const [x, y, r] of [[-46, -20, 4], [-58, 26, 3], [-34, 25, 4], [-67, -13, 2]]) {
          star(x, y, r, '#ffc878', .65);
        }
      } else if (wallpaperPaths[kind]) {
        shape(wallpaperPaths[kind], main, accent, light ? .24 : .28);
        if (kind === 'splatter') {
          for (const [x, y, radius] of [[-46, -35, 5], [39, -34, 7], [48, 33, 4], [19, 52, 8], [-52, 21, 4]]) {
            ring(x, y, radius, radius * .7, main, .40, true);
          }
        } else if (kind === 'blade') {
          shape('M 0 -32 L 0 13 M -6 17 L 8 17', null, gleam, .37);
        } else if (kind === 'shield') {
          shape('M 0 -22 V 24 M -16 -7 H 16', null, gleam, .32);
        } else if (kind === 'flame') {
          shape('M -14 29 Q -26 8 -6 -8 Q -1 2 12 -17 Q 36 5 16 28', gleam, null, .29);
        } else if (kind === 'autumn') {
          shape('M -30 4 L 34 0 M -4 3 L -13 -20 M 8 1 L 10 18 M 17 0 L 27 -14', null, gleam, .38);
        }
      } else if (kind === 'gear') {
        const teeth = Array.from({ length: 48 }, (_, i) => {
          const angle = i * Math.PI / 24;
          const radius = i % 4 < 2 ? 54 : 44;
          return `${Math.cos(angle) * radius} ${Math.sin(angle) * radius}`;
        });
        shape(`M ${teeth.join(' L ')} Z`, main, gleam, .25);
        ring(0, 0, 34, 34, gleam, .46);
        ring(0, 0, 28, 28, accent, .30, true);
        ring(0, 0, 11, 11, gleam, .50);
      } else if (kind === 'rune') {
        ring(0, 0, 56, 56, accent, .60);
        ring(0, 0, 45, 45, main, .72);
        ring(0, 0, 31, 31, accent, .39);
        shape('M 0 -44 L 38 22 H -38 Z M 0 44 L 38 -22 H -38 Z', null, main, .56);
        for (let k = 0; k < 8; k++) {
          ctx.save();
          ctx.rotate(k * Math.PI / 4);
          shape('M -3 -50 L 0 -53 L 3 -50 M 0 -51 V -47', null, gleam, .67);
          ctx.restore();
        }
        star(0, 0, 7, gleam, .76);
      } else if (kind === 'stars') {
        for (const [x, y, r] of [[-55, 9, 4], [-29, -21, 7], [1, 4, 5], [28, -8, 11], [47, 23, 6], [9, -37, 5]]) {
          star(x, y, r, r > 6 ? gleam : main, light ? .61 : .66);
        }
      } else if (kind === 'chain') {
        for (let i = -2; i <= 2; i++) {
          ring(i * 18, i * 5, i % 2 ? 8 : 12, i % 2 ? 5 : 7, main, .38);
          ring(i * 18, i * 5 - 2, 8, 3, gleam, .20);
        }
      } else if (kind === 'music') {
        shape('M -35 22 L -33 -16 L 2 -24 V 9 M 18 25 L 18 -7 L 35 -12 M -52 40 Q 10 24 50 13 M -50 46 Q 5 32 54 21', null, gleam, .31);
        ring(-41, 24, 8, 5, main, .42, true); ring(-5, 11, 8, 5, main, .42, true); ring(12, 26, 7, 4, main, .42, true);
      } else if (kind === 'lantern') {
        mist(0, 0, 52, gleam, .20);
        shape('M -24 -22 H 24 L 18 28 H -18 Z M -30 -22 H 30 L 14 -33 H -14 Z M -23 27 H 23 V 34 H -23 Z', main, gleam, .30);
        shape('M 0 -33 V -50 M -12 -17 L -8 22 M 12 -17 L 8 22', null, gleam, .35);
        shape('M -7 19 Q -12 7 0 -4 Q 13 8 7 19 Z', gleam, null, .55);
      } else if (kind === 'sprig') {
        shape('M -6 47 Q 13 -3 -2 -47', null, accent, .48);
        shape('M 3 15 Q -26 13 -29 -17 Q -5 -19 3 15 Z M 6 -3 Q 11 -25 38 -28 Q 40 -9 6 -3 Z M 3 -20 Q -17 -29 -15 -48 Q 4 -46 3 -20 Z M 0 31 Q 13 19 30 21 Q 27 35 0 31 Z', main, accent, .36);
      } else if (kind === 'blossom') {
        for (let k = 0; k < 5; k++) {
          const angle = k * Math.PI * .4;
          ring(Math.cos(angle) * 14, Math.sin(angle) * 14, 10, 10, '#fff4bc', .75, true);
        }
        ring(0, 0, 7, 7, gleam, .74, true);
        ring(31, 26, 5, 5, gleam, .42, true); ring(-24, -27, 4, 4, accent, .34, true);
      } else if (kind === 'rose') {
        shape('M -32 10 Q -22 -14 -4 -8 Q -18 16 -32 10 Z M 32 -8 Q 18 -20 4 -6 Q 18 12 32 -8 Z', accent, gleam, .32);
        ring(0, 0, 26, 23, main, .30, true);
        ring(0, 0, 26, 23, gleam, .32, false);
        ring(-2, -1, 17, 15, main, .38, true);
        shape('M -14 2 Q -10 -14 6 -11 Q 18 -5 12 9 Q 4 17 -10 11', null, gleam, .46);
        ring(1, 0, 7, 6, gleam, .36, true);
      }
      ctx.restore();
    }

    for (const motif of motifs) stamp(...motif);
    const count = width < 560 ? 25 : 43;
    for (let i = 0; i < count; i++) {
      const seed = (i * 5791 + id.length * 1297) % 7727;
      const x = (seed / 7727) * width;
      const wave = .45 + .27 * Math.sin(x / width * 5.6 - 1.3);
      const y = (wave + (((i * 37) % 61) - 30) / 122) * height;
      if (id !== 'artificer' && i % 5 === 0) star(x, y, 2.5 + i % 4, gleam, light ? .48 : .57);
      else ring(x, y, 1.2 + i % 3 * .38, 1.2 + i % 3 * .38, i % 2 ? main : gleam, .36, true);
    }
  }

  const wallpaper = canvasFor('theme-wallpaper');
  document.body.prepend(wallpaper);
  const sticker = canvasFor('roller-sticker');
  document.querySelector('#roller .page-heading').append(sticker);

  let resizeFrame;
  window.addEventListener('resize', () => {
    if (resizeFrame !== undefined) return;
    resizeFrame = window.requestAnimationFrame(() => {
      resizeFrame = undefined;
      drawWallpaper(wallpaper, root.dataset.theme);
    });
  });

  function applyTheme(id) {
    root.dataset.theme = location.hash === '#arena' ? 'default' : id;
    drawSticker(sticker, id);
    drawWallpaper(wallpaper, root.dataset.theme);
    themeColor.content = getComputedStyle(root).getPropertyValue('--theme-page').trim();
  }

  let saved;
  try { saved = localStorage.getItem(storageKey); } catch { /* Browser storage is optional. */ }
  let current = themes.some(({ id }) => id === saved) ? saved : 'default';

  for (const { id, name, caption } of themes) {
    const choice = make('label', 'theme-choice');
    choice.dataset.theme = id;
    const radio = document.createElement('input');
    radio.type = 'radio';
    radio.name = 'app-theme';
    radio.value = id;
    radio.checked = id === current;
    radio.setAttribute('aria-label', name);
    radio.addEventListener('change', () => {
      if (!radio.checked) return;
      current = id;
      applyTheme(current);
      try { localStorage.setItem(storageKey, id); }
      catch { document.getElementById('storage-error').hidden = false; }
    });
    const preview = make('span', 'theme-choice-preview');
    const artwork = canvasFor('theme-choice-art');
    drawSticker(artwork, id);
    const die = make('span', 'die-icon die-20');
    die.setAttribute('aria-hidden', 'true');
    const svgNS = 'http://www.w3.org/2000/svg';
    const dieSvg = document.createElementNS(svgNS, 'svg');
    dieSvg.setAttribute('viewBox', '0 0 64 64');
    dieSvg.setAttribute('class', 'die-svg');
    for (const [points, fill] of [
      ['32,3 7,17 32,16', 'var(--die-light)'], ['32,3 57,17 32,16', 'var(--die-light)'],
      ['7,17 32,16 16,43', 'var(--die-light)'], ['57,17 32,16 48,43', 'var(--die-dark)'],
      ['7,17 7,47 16,43', 'var(--die-dark)'], ['57,17 57,47 48,43', 'var(--die-deep)'],
      ['7,47 16,43 32,61', 'var(--die-dark)'], ['16,43 48,43 32,61', 'var(--die-deep)'],
      ['48,43 57,47 32,61', 'var(--die-deep)'], ['32,16 48,43 16,43', 'var(--die-mid)'],
    ]) {
      const poly = document.createElementNS(svgNS, 'polygon');
      poly.setAttribute('points', points);
      poly.setAttribute('fill', fill);
      poly.setAttribute('stroke', 'var(--die-edge)');
      poly.setAttribute('stroke-width', '1.15');
      poly.setAttribute('stroke-linejoin', 'round');
      dieSvg.append(poly);
    }
    die.append(dieSvg, make('span', 'die-number', '20'));
    preview.append(artwork, die);
    const indicator = make('span', 'theme-choice-indicator');
    indicator.setAttribute('aria-hidden', 'true');
    const description = make('span', 'theme-choice-caption');
    description.append(make('strong', '', name), make('small', '', caption));
    choice.append(radio, indicator, preview, description);
    grid.append(choice);
  }
  window.addEventListener('hashchange', () => {
    const theme = location.hash === '#arena' ? 'default' : current;
    if (root.dataset.theme !== theme) applyTheme(current);
  });
  applyTheme(current);
})();
