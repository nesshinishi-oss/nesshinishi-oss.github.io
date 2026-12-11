/* ビジュアルギャラリー再生成用（一時ファイル）。ゲームのページ内で実行する。 */
(function () {
  'use strict';
  const SAVE_BASE = 'http://127.0.0.1:8124/save/';
  const FONT = (px, w) => (w ? w + ' ' : '') + px + 'px "DotGothic16","Yu Gothic",sans-serif';
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  function mk(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
  function round(c, x, y, w, h, r, col) { c.fillStyle = col; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); }
  function label(c, s, x, y, font, col, align) {
    c.font = font; c.fillStyle = col; c.textAlign = align || 'center'; c.textBaseline = 'middle'; c.fillText(s, x, y);
  }
  async function savePng(cv, name) {
    const blob = await new Promise(res => cv.toBlob(res, 'image/png'));
    const r = await fetch(SAVE_BASE + name, { method: 'POST', body: blob });
    if (!r.ok) throw new Error('save failed ' + name + ' ' + r.status);
    return name + ' (' + blob.size + 'b)';
  }
  function state() { return { DEX_ORDER, SPECIES, ART, drawPachimon, map, drawTile, zoneAt, zoneTheme, T, TILE, MAP_W, MAP_H, CHUNK, getTerrainChunk, REGIONS }; }

  /* ---------- 全310種 コンタクトシート ---------- */
  async function sheetAll() {
    const ids = DEX_ORDER.slice();
    const cols = 14, cw = 142, ch = 152;
    const rows = Math.ceil(ids.length / cols);
    const W = cols * cw, H = rows * ch;
    const cv = mk(W, H), c = cv.getContext('2d');
    c.fillStyle = '#0d1226'; c.fillRect(0, 0, W, H);
    ids.forEach((id, i) => {
      const x = (i % cols) * cw, y = Math.floor(i / cols) * ch;
      round(c, x + 3, y + 3, cw - 6, ch - 6, 11, '#1a2138');
      c.save();
      drawPachimon(c, id, x + cw / 2, y + ch - 38, 1.16, 0, {});
      c.restore();
      label(c, SPECIES[id].name, x + cw / 2, y + ch - 15, FONT(13), '#dfe6f5');
    });
    return savePng(cv, 'all310.png');
  }

  /* ---------- 全310種 シルエット ---------- */
  async function sheetSil() {
    const ids = DEX_ORDER.slice();
    const cols = 14, cw = 142, ch = 152;
    const rows = Math.ceil(ids.length / cols);
    const W = cols * cw, H = rows * ch;
    const cv = mk(W, H), c = cv.getContext('2d');
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#eef4fc'); g.addColorStop(1, '#d4e0f0');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    ids.forEach((id, i) => {
      const x = (i % cols) * cw, y = Math.floor(i / cols) * ch;
      c.strokeStyle = 'rgba(120,140,180,.22)'; c.strokeRect(x + 0.5, y + 0.5, cw - 1, ch - 1);
      const t = mk(cw, ch), tc = t.getContext('2d');
      drawPachimon(tc, id, cw / 2, ch - 30, 1.13, 0, {});
      const im = tc.getImageData(0, 0, cw, ch), d = im.data;
      for (let p = 0; p < d.length; p += 4) {
        if (d[p + 3] > 70) { d[p] = 0x1c; d[p + 1] = 0x2c; d[p + 2] = 0x52; d[p + 3] = 255; }
        else { d[p + 3] = 0; }
      }
      tc.putImageData(im, 0, 0);
      c.drawImage(t, x, y);
      label(c, SPECIES[id].name, x + cw / 2, y + ch - 12, FONT(11), '#33405f');
    });
    return savePng(cv, 'silhouettes310.png');
  }

  /* ---------- 32ゾーンの景観 ---------- */
  function bestView(r, tw, th) {
    let best = { dx: 0, dy: 0, score: -1e9 };
    for (let dy = -4; dy <= 4; dy += 2) for (let dx = -4; dx <= 4; dx += 2) {
      const cx = r.x + dx, cy = r.y + dy;
      if (cx < tw || cy < th || cx >= MAP_W - tw || cy >= MAP_H - th) continue;
      let s = 0, water = 0;
      for (let y = cy - 5; y < cy + 5; y++) for (let x = cx - 7; x < cx + 7; x++) {
        const t = map[y] && map[y][x];
        if (t === T.FLOWER) s += 2.2;
        else if (t === T.TALL) s += 1.2;
        else if (t === T.TREE) s += 1.6;
        else if (t === T.PATH) s += 0.5;
        else if (t === T.WATER) { s += 0.4; water++; }
        else if (t === T.SNOW) s += 0.3;
        else if (t === T.SAND) s += 0.3;
        else if (t === T.GRASS) s += 0.05;
        else if (t === T.WALL) s -= 0.2;
      }
      if (water > 55) s -= (water - 55) * 0.4;
      if (s > best.score) best = { dx, dy, score: s };
    }
    return { x: r.x + best.dx, y: r.y + best.dy };
  }
  /* 幻影諸島は 見どころ（港・入り江・湖・遺構）が 中心から ずれるため、
     15×10 の 切り出し位置を ゾーンごとに 微調整する。 */
  const MIRAGE_VIEW = {
    mirageport: [288, 126], prismfields: [314, 110], glassbay: [340, 152],
    venomwood: [366, 114], starfall: [354, 82], ironworks: [392, 152],
    voidmarsh: [410, 90], colossus: [438, 130], phantomcity: [456, 84],
    mirrorlake: [486, 124], dragonpeak: [502, 76], elitegate: [500, 156],
  };
  async function sheetZones() {
    const zones = REGIONS.map(r => {
      const v = MIRAGE_VIEW[r.zone] ? { x: MIRAGE_VIEW[r.zone][0], y: MIRAGE_VIEW[r.zone][1] } : { x: r.x, y: r.y };
      return {
        key: r.zone,
        name: (typeof ENCOUNTERS !== 'undefined' && ENCOUNTERS[r.zone]) ? ENCOUNTERS[r.zone].name : r.zone,
        ambient: (typeof ZONE_THEMES !== 'undefined' && ZONE_THEMES[r.zone]) ? (ZONE_THEMES[r.zone].ambient || '') : '',
        x: v.x, y: v.y,
      };
    });
    const cols = 4, tw = 15, th = 10, cellW = 520, cellH = Math.round(cellW * th / tw);
    const headH = 28, gap = 14, pad = 16;
    const rows = Math.ceil(zones.length / cols);
    const W = pad * 2 + cols * cellW + (cols - 1) * gap;
    const H = pad * 2 + rows * (cellH + headH) + (rows - 1) * gap;
    const cv = mk(W, H), c = cv.getContext('2d');
    c.fillStyle = '#0d1226'; c.fillRect(0, 0, W, H);
    zones.forEach((z, i) => {
      const col = i % cols, row = Math.floor(i / cols);
      const x = pad + col * (cellW + gap), y = pad + row * (cellH + headH + gap);
      round(c, x, y, cellW, headH, 7, '#141b34');
      label(c, z.name, x + 12, y + headH / 2 + 1, FONT(14, 'bold'), '#eaf0ff', 'left');
      label(c, z.ambient, x + cellW - 12, y + headH / 2 + 1, FONT(11), '#7fe0c0', 'right');
      const sx = clamp(Math.round(z.x - tw / 2), 0, MAP_W - tw);
      const sy = clamp(Math.round(z.y - th / 2), 0, MAP_H - th);
      const t = mk(tw * TILE, th * TILE), tc = t.getContext('2d');
      tc.save(); tc.translate(-sx * TILE, -sy * TILE);
      for (let yy = sy; yy < sy + th; yy++) for (let xx = sx; xx < sx + tw; xx++) {
        drawTile(tc, xx, yy, map[yy][xx], zoneTheme(zoneAt(xx, yy)));
      }
      tc.restore();
      c.save();
      c.beginPath(); c.roundRect(x, y + headH, cellW, cellH, 7); c.clip();
      c.imageSmoothingEnabled = false;
      c.drawImage(t, x, y + headH, cellW, cellH);
      c.restore();
      c.strokeStyle = '#2c3566'; c.lineWidth = 2;
      c.beginPath(); c.roundRect(x, y, cellW, cellH + headH, 7); c.stroke();
    });
    return savePng(cv, 'zones.png');
  }

  /* ---------- 12バッジ ---------- */
  async function sheetBadges() {
    const order = ['rock', 'cascade', 'forest', 'blaze', 'thunder', 'frost', 'sky', 'venom', 'iron', 'combat', 'phantom', 'dragon'];
    const leaderKey = { rock: 'gymleader', cascade: 'gymleader2', forest: 'gymleader3', blaze: 'gymleader4', thunder: 'gymleader5', frost: 'gymleader6', sky: 'gymleader7', venom: 'gymleader8', iron: 'gymleader9', combat: 'gymleader10', phantom: 'gymleader11', dragon: 'gymleader12' };
    const icon = { rock: '⛰', cascade: '💧', forest: '🌿', blaze: '🔥', thunder: '⚡', frost: '❄', sky: '☁', venom: '☠', iron: '⚙', combat: '🥊', phantom: '👻', dragon: '🐉' };
    const cols = 6, cardW = 286, cardH = 288, gap = 16, pad = 22, headerH = 96;
    const rows = 2;
    const W = pad * 2 + cols * cardW + (cols - 1) * gap;
    const H = headerH + pad + rows * cardH + (rows - 1) * gap + pad;
    const cv = mk(W, H), c = cv.getContext('2d');
    c.fillStyle = '#0b1026'; c.fillRect(0, 0, W, H);
    label(c, 'バッジコレクション', pad + 4, 40, FONT(34, 'bold'), '#ffd23e', 'left');
    label(c, '12の ジムバッジを あつめて、ぜんぶの ゲートを ひらこう', pad + 6, 72, FONT(14), '#9aa6d5', 'left');

    for (let n = 0; n < order.length; n++) {
      const bd = order[n];
      const col = n % cols, row = Math.floor(n / cols);
      const x = pad + col * (cardW + gap), y = headerH + row * (cardH + gap);
      const B = (typeof BADGES !== 'undefined') ? BADGES[bd] : { name: bd, color: '#ffd23e' };
      const info = (typeof ZONE_REQ !== 'undefined') ? Object.entries(ZONE_REQ).filter(([z, r]) => r === (n + 1)).map(([z]) => z) : [];
      const leader = (typeof TRAINERS !== 'undefined' && TRAINERS[leaderKey[bd]]) ? TRAINERS[leaderKey[bd]].name : '';
      /* バッジの 説明文から ジムの ある ゾーン名を とりだす（ゲートの 必要数とは 別） */
      const gymZone = B.desc && B.desc.indexOf('の ジムで') > 0 ? B.desc.split('の ジムで')[0] : '';

      round(c, x, y, cardW, cardH, 14, '#141b34');
      c.strokeStyle = B.color + '99'; c.lineWidth = 2; c.beginPath(); c.roundRect(x + 1, y + 1, cardW - 2, cardH - 2, 14); c.stroke();
      label(c, 'バッジ ' + (n + 1), x + cardW / 2, y + 22, FONT(12, 'bold'), '#8fa0d0');

      const gx = x + cardW / 2, gy = y + 78;
      const rg = c.createRadialGradient(gx, gy, 4, gx, gy, 46);
      rg.addColorStop(0, B.color + 'ee'); rg.addColorStop(0.55, B.color + '66'); rg.addColorStop(1, B.color + '00');
      c.fillStyle = rg; c.beginPath(); c.arc(gx, gy, 46, 0, Math.PI * 2); c.fill();
      c.fillStyle = 'rgba(255,255,255,.94)'; c.beginPath(); c.arc(gx, gy, 30, 0, Math.PI * 2); c.fill();
      c.fillStyle = B.color; c.beginPath(); c.arc(gx, gy, 30, 0, Math.PI * 2); c.globalAlpha = 0.18; c.fill(); c.globalAlpha = 1;
      label(c, icon[bd] || B.icon || '★', gx, gy + 1, '30px "Segoe UI Emoji","DotGothic16",sans-serif', '#1a2038');

      label(c, B.name, gx, y + 132, FONT(17, 'bold'), B.color);
      label(c, leader, gx, y + 156, FONT(13), '#c9d4f5');
      if (gymZone) label(c, gymZone, gx, y + 176, FONT(11), '#8fa0d0');

      label(c, 'ひらく ゲート', gx, y + 202, FONT(11, 'bold'), '#7fe0c0');
      const names = info.map(z => ENCOUNTERS[z] ? ENCOUNTERS[z].name : z);
      const shown = names.slice(0, 3);
      shown.forEach((nm, k) => label(c, '・' + nm, gx, y + 220 + k * 15, FONT(11), '#b9c4e6'));
      if (names.length > 3) label(c, 'ほか ' + (names.length - 3) + 'ゾーン', gx, y + 220 + shown.length * 15, FONT(10), '#7f8cba');
    }
    return savePng(cv, 'badges.png');
  }

  /* ---------- ワールドマップ（両島） ---------- */
  async function sheetWorld() {
    const s = 4;
    const mapW = MAP_W * s, mapH = MAP_H * s;
    const headerH = 78, legendH = 52;
    const W = mapW, H = headerH + mapH + legendH;
    const cv = mk(W, H), c = cv.getContext('2d');
    c.fillStyle = '#0b1026'; c.fillRect(0, 0, W, H);
    c.fillStyle = '#1b6ea6'; c.fillRect(0, headerH, mapW, mapH);
    c.save(); c.beginPath(); c.rect(0, headerH, mapW, mapH); c.clip();
    for (let cy = 0; cy * CHUNK < MAP_H; cy++) for (let cx = 0; cx * CHUNK < MAP_W; cx++) {
      const chunk = getTerrainChunk(cx, cy);
      c.drawImage(chunk, cx * CHUNK * s, headerH + cy * CHUNK * s, CHUNK * s, CHUNK * s);
    }
    c.restore();

    const pill = (text, px, py, fg, bg, font) => {
      c.font = font || FONT(12, 'bold');
      const tw = c.measureText(text).width;
      c.fillStyle = bg; c.beginPath(); c.roundRect(px - tw / 2 - 5, py - 10, tw + 10, 20, 9); c.fill();
      c.fillStyle = fg; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, px, py + 1);
    };

    const orig = [
      ['はじまりの町', 25, 126], ['わかば草原', 48, 104], ['ざわめきの森', 20, 76], ['ガレキ山脈', 38, 42],
      ['なぎさ街道', 74, 133], ['みなと町', 126, 131], ['こだまの深森', 67, 88], ['かざんの いただき', 143, 65],
      ['かみなり台地', 98, 24], ['こおりの さかみち', 152, 29], ['チャンピオンロード', 100, 54],
      ['かわべの こみち', 17, 100], ['すなの おか', 55, 112], ['あなぐらの 鉱山', 55, 59], ['いずみの 湿地', 101, 100],
      ['ささやぶの 小径', 122, 86], ['たきつぼの 滝', 104, 68], ['わななきの 渓谷', 104, 35], ['しろい 原野', 138, 45], ['こだいの 遺跡', 126, 53],
    ];
    for (const [text, x, y] of orig) pill(text, x * 1.5 * s, headerH + y * 1.5 * s, '#fff', 'rgba(8,16,36,.72)');
    if (typeof MIRAGE_MAP_LABELS !== 'undefined') {
      for (const [text, x, y] of MIRAGE_MAP_LABELS) pill(text, x * s, headerH + y * s, '#efe6ff', 'rgba(22,12,44,.78)');
    }

    /* gates */
    const seen = new Set();
    c.textAlign = 'center'; c.textBaseline = 'middle';
    for (const g of GATES) {
      if (seen.has(g.zone)) continue; seen.add(g.zone);
      const gx = g.x * s, gy = headerH + g.y * s;
      c.fillStyle = '#20242e'; c.beginPath(); c.arc(gx, gy, 12, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#ffb45c'; c.lineWidth = 2; c.stroke();
      c.fillStyle = '#ffd23e'; c.font = FONT(12, 'bold'); c.fillText(String(g.badges), gx, gy + 1);
    }

    /* gym / elite markers */
    for (const b of BUILDINGS) {
      let col = null;
      if (b.type === 'gym' && b.gymId && typeof BADGES !== 'undefined' && BADGES[b.gymId]) col = BADGES[b.gymId].color;
      else if (b.type === 'elite') col = '#ffd23e';
      if (!col) continue;
      const mx = (b.x + b.w / 2) * s, my = headerH + (b.y + b.h / 2) * s;
      c.save(); c.translate(mx, my); c.rotate(Math.PI / 4);
      c.fillStyle = '#fff'; c.fillRect(-7, -7, 14, 14);
      c.fillStyle = col; c.fillRect(-5, -5, 10, 10);
      c.restore();
    }

    label(c, 'パチモン ワールドマップ', 26, 32, FONT(36, 'bold'), '#ffd23e', 'left');
    label(c, MAP_W + ' × ' + MAP_H + ' タイル ・ 32ゾーン ・ バッジゲートで ひらく', 28, 62, FONT(15), '#9aa6d5', 'left');

    /* legend */
    const ly = headerH + mapH + legendH / 2;
    c.fillStyle = '#0b1026'; c.fillRect(0, headerH + mapH, W, legendH);
    let lx = 28;
    c.fillStyle = '#ffd23e'; c.beginPath(); c.arc(lx + 6, ly, 6, 0, Math.PI * 2); c.fill();
    label(c, 'ジム', lx + 20, ly + 1, FONT(13), '#eaf0ff', 'left'); lx += 90;
    c.strokeStyle = '#ffb45c'; c.fillStyle = '#20242e'; c.lineWidth = 2;
    c.beginPath(); c.arc(lx + 6, ly, 10, 0, Math.PI * 2); c.fill(); c.stroke();
    c.fillStyle = '#ffd23e'; c.font = FONT(11, 'bold'); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('6', lx + 6, ly + 1);
    label(c, 'バッジゲート（必要バッジ数）', lx + 22, ly + 1, FONT(13), '#eaf0ff', 'left');

    return savePng(cv, 'world.png');
  }

  /* ---------- 全体マップ（Nキー画面） ---------- */
  async function sheetWorldMap() {
    const W = 1400, H = Math.round(W * MAP_H / MAP_W);
    const cv = mk(W, H);
    drawWorldMap(cv);
    return savePng(cv, 'worldmap.png');
  }

  /* ---------- 色違いコレクション ---------- */
  async function sheetShiny() {
    const picks = ['miragedragon', 'miragequeen', 'glacialphantom', 'tenpestral', 'forgegolem',
      'kagenmirage', 'lightningmirage', 'dreamirage', 'prismlevia', 'illusionmoth'];
    const cols = 5, cardW = 252, cardH = 214, gap = 16, pad = 22, headerH = 92;
    const rows = Math.ceil(picks.length / cols);
    const W = pad * 2 + cols * cardW + (cols - 1) * gap;
    const H = headerH + pad + rows * cardH + (rows - 1) * gap + pad;
    const cv = mk(W, H), c = cv.getContext('2d');
    c.fillStyle = '#0b1026'; c.fillRect(0, 0, W, H);
    label(c, '色違いコレクション', pad + 4, 40, FONT(34, 'bold'), '#ffd23e', 'left');
    label(c, '出現率 1/256 ・ スプライトは 色相シフト ＋ きらめきで 表現', pad + 6, 72, FONT(14), '#9aa6d5', 'left');
    picks.forEach((id, i) => {
      const col = i % cols, row = Math.floor(i / cols);
      const x = pad + col * (cardW + gap), y = headerH + row * (cardH + gap);
      round(c, x, y, cardW, cardH, 14, '#141b34');
      c.strokeStyle = '#2c3566'; c.lineWidth = 2; c.beginPath(); c.roundRect(x + 1, y + 1, cardW - 2, cardH - 2, 14); c.stroke();
      label(c, SPECIES[id].name, x + cardW / 2, y + 24, FONT(15, 'bold'), '#eaf0ff');
      const ny = y + cardH - 42;
      c.save(); drawPachimon(c, id, x + cardW * 0.30, ny, 0.92, 0, {}); c.restore();
      c.save(); drawPachimon(c, id, x + cardW * 0.70, ny, 0.92, 0, { shiny: true }); c.restore();
      label(c, 'ふつう', x + cardW * 0.30, y + cardH - 16, FONT(11), '#9aa6d5');
      label(c, '★ いろちがい', x + cardW * 0.70, y + cardH - 16, FONT(11), '#ffd23e');
    });
    return savePng(cv, 'shiny.png');
  }

  window.__gallerySheets = {
    all: sheetAll, sil: sheetSil, zones: sheetZones,
    badges: sheetBadges, world: sheetWorld, worldmap: sheetWorldMap, shiny: sheetShiny,
  };

  window.__generateGallery = async function () {
    const log = [];
    log.push(await sheetAll());
    log.push(await sheetSil());
    log.push(await sheetZones());
    log.push(await sheetBadges());
    log.push(await sheetWorld());
    log.push(await sheetWorldMap());
    log.push(await sheetShiny());
    return log;
  };
})();
