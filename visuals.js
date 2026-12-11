/* ============================================================
   パチモン — 家族ごとの ユニークな 見た目ベース
   sprites.js / mirage-sprites.js の あとに よみこみ、
   しんか系ごとに かぶらない シルエットを わりあてる。

   CRITTER_PLANS の 1つ 1つが ちがう 体型・あたま・あし・
   しっぽ・はね・ツノ・かお・せなか・かざり の くみあわせ。
   同じ しんか系の なかだけ かたちを ゆずりあう。
   ============================================================ */
'use strict';

const CRITTER_PLANS = Object.create(null);

(function () {
  const P = CRITTER_PLANS;

  /* ---------- 家族ごとの ベース設計 ---------- */
  const FAM = {
    /* まるい からだ / ちいさな あし */
    purin:        { cat:'float', float:true, body:'blob',   head:'round', legs:'none',      arms:'short', tail:'puff',  face:'cute',    extra:'none',       s:1.02, bw:30, bh:26, hw:21, hh:20 },
    dokudoku:     { cat:'beast',            body:'seg',    head:'small', legs:'centipede', arms:'none',  tail:'none',  face:'sleepy',  extra:'antennae',   s:0.94, bw:17, bh:14, hw:15, hh:15 },
    kazeppo:      { cat:'air',              body:'round',  head:'round', legs:'biped',     arms:'none',  tail:'fin',   face:'beak',    wings:'feather', s:0.84, bw:22, bh:22, hw:18, hh:18 },
    iwagorou:     { cat:'beast',            body:'box',    head:'box',   legs:'quad',      arms:'short', tail:'thick', face:'sharp',   back:'crystal',     s:1.02, bw:29, bh:27, hw:22, hh:21 },
    sandpan:      { cat:'beast',            body:'long', head:'long', legs:'quad',      arms:'none',  tail:'thin',  face:'sharp',   horns:'ears',       s:0.98, bw:34, bh:22, hw:21, hh:18 },
    kaminarin:    { cat:'beast',            body:'tall',   head:'round', legs:'biped',     arms:'short', tail:'bolt',  face:'cute',    horns:'pair',       s:0.92, bw:25, bh:30, hw:21, hh:20 },
    honoo:        { cat:'beast',            body:'squat',  head:'wedge', legs:'quad',      arms:'none',  tail:'flame', face:'sharp',   back:'spikes',      s:1.0,  bw:32, bh:22, hw:21, hh:18 },
    mizugami:     { cat:'water',            body:'squat',  head:'small', legs:'quad',      arms:'short', tail:'thin',  face:'cute',    back:'shell', neck:14, s:1.0, bw:33, bh:22, hw:18, hh:17 },
    morino:       { cat:'plant',            body:'round',  head:'round', legs:'quad',      arms:'short', tail:'thin',  face:'cute',    back:'bulb', horns:'frill', s:0.96, bw:27, bh:26, hw:22, hh:21 },
    tsukiyo:      { cat:'float', float:true, body:'orb',    head:'round', legs:'none',      arms:'none',  tail:'wisp',  face:'sleepy',  extra:'orbs', horns:'crest', s:0.96, bw:25, bh:25, hw:23, hh:22 },
    tetsuo:       { cat:'human',            body:'tall', head:'wide', legs:'quad',      arms:'short', tail:'thick', face:'cyclops', back:'plates',      s:1.04, bw:30, bh:28, hw:21, hh:20 },
    emberpup:     { cat:'beast',            body:'long', head:'wedge', legs:'biped',      arms:'none',  tail:'flame', face:'sharp',   horns:'ears',       s:0.98, bw:33, bh:23, hw:21, hh:18 },
    sparkit:      { cat:'beast',            body:'tall',   head:'round', legs:'hopper',    arms:'short', tail:'puff',  face:'cute',    horns:'ears',       s:0.9,  bw:24, bh:29, hw:20, hh:19 },
    pebblet:      { cat:'beast',            body:'squat',  head:'wide',  legs:'biped',     arms:'short', tail:'none',  face:'cute',    back:'crystal',     s:0.86, bw:29, bh:20, hw:21, hh:18 },
    frostmite:    { cat:'float', float:true, body:'crystal',head:'small', legs:'none',      arms:'short', tail:'wisp',  face:'sleepy',  horns:'single',     s:0.88, bw:20, bh:24, hw:17, hh:17 },
    sandlet:      { cat:'beast',            body:'seg',    head:'wedge', legs:'none',      arms:'none',  tail:'spike', face:'sharp',   back:'fin',         s:1.0,  bw:18, bh:15, hw:20, hh:18 },
    lavae:        { cat:'beast',            body:'seg', head:'wide', legs:'centipede', arms:'none',  tail:'none',  face:'sleepy',  back:'spikes',      s:0.94, bw:17, bh:14, hw:15, hh:15 },
    ghostling:    { cat:'float', float:true, body:'lantern',head:'round', legs:'none',      arms:'short', tail:'wisp',  face:'grin',    horns:'single',     s:0.94, bw:24, bh:25, hw:21, hh:20 },
    grimurtle:    { cat:'water',            body:'squat',  head:'round', legs:'quad',      arms:'short', tail:'spike', face:'sharp',   back:'shell',       s:1.02, bw:33, bh:23, hw:21, hh:20 },
    caracara:     { cat:'air',              body:'round',  head:'wedge', legs:'biped',     arms:'none',  tail:'fin',   face:'beak',    wings:'feather',    s:1.0,  bw:27, bh:26, hw:21, hh:19 },
    kuwagatan:    { cat:'air',              body:'box',    head:'wide',  legs:'centipede', arms:'none',  tail:'none',  face:'mask',    wings:'insect', horns:'antlers', s:0.98, bw:27, bh:24, hw:23, hh:18 },
    hotarubi:     { cat:'air', float:true,  body:'round',  head:'small', legs:'none',      arms:'short', tail:'wisp',  face:'cute',    wings:'insect', extra:'orbs', s:0.84, bw:22, bh:22, hw:17, hh:17 },
    amenbou:      { cat:'air',              body:'long',   head:'small', legs:'long',      arms:'long',  tail:'thin',  face:'cute',    back:'none',        s:0.96, bw:31, bh:18, hw:15, hh:15 },
    kumonosuke:   { cat:'beast',            body:'seg',    head:'small', legs:'long',      arms:'none',  tail:'none',  face:'cyclops', back:'spikes',      s:1.0,  bw:20, bh:15, hw:16, hh:16 },
    suzumeppo:    { cat:'air',              body:'round', head:'round', legs:'hopper',     arms:'none',  tail:'fin',   face:'beak',    wings:'feather',    s:0.82, bw:21, bh:21, hw:18, hh:18 },
    karasuke:     { cat:'air',              body:'tall',   head:'wedge', legs:'biped',     arms:'none',  tail:'fork',  face:'beak',    wings:'feather',    s:0.98, bw:24, bh:29, hw:20, hh:18 },
    fukurouno:    { cat:'air',              body:'round',  head:'wide',  legs:'biped',     arms:'none',  tail:'none',  face:'beak',    wings:'feather', horns:'ears', s:1.0, bw:28, bh:27, hw:25, hh:22 },
    usagitchi:    { cat:'beast',            body:'pear',   head:'round', legs:'hopper',    arms:'short', tail:'puff',  face:'cute',    horns:'ears',       s:0.94, bw:26, bh:27, hw:20, hh:20 },
    risunon:      { cat:'beast',            body:'pear', head:'round', legs:'quad',     arms:'short', tail:'fluff', face:'cute',    horns:'ears',       s:0.9,  bw:24, bh:25, hw:21, hh:20 },
    hitsujiin:    { cat:'beast',            body:'round', head:'wide', legs:'quad',      arms:'short', tail:'puff',  face:'cute',    back:'wool', horns:'antlers', s:1.0, bw:28, bh:25, hw:21, hh:20 },
    wanigame:     { cat:'water',            body:'long', head:'wide', legs:'long',      arms:'none',  tail:'thick', face:'tusks',   back:'spikes',      s:1.06, bw:36, bh:23, hw:23, hh:18 },
    kamereon:     { cat:'beast',            body:'squat', head:'wedge', legs:'long',      arms:'none',  tail:'curl',  face:'cyclops', back:'fin',         s:0.96, bw:31, bh:21, hw:21, hh:18 },
    kaerun:       { cat:'water',            body:'squat',  head:'wide',  legs:'hopper',    arms:'short', tail:'none',  face:'cute',    back:'none',        s:0.92, bw:33, bh:20, hw:24, hh:19 },
    imorinu:      { cat:'water',            body:'long',   head:'wide',  legs:'quad',      arms:'none',  tail:'fin',   face:'cute',    back:'fin',         s:0.9,  bw:31, bh:20, hw:21, hh:17 },
    sakanappa:    { cat:'water',            body:'torpedo',head:'round', legs:'none',      arms:'none',  tail:'fin',   face:'cute',    back:'fin',         s:0.96, bw:30, bh:21, hw:20, hh:19 },
    eirian:       { cat:'water', float:true, body:'torpedo',head:'wide',  legs:'none',      arms:'none',  tail:'thin',  face:'cute',    wings:'fin',        s:1.02, bw:36, bh:18, hw:23, hh:16 },
    hitoden:      { cat:'float', float:true, body:'star',   head:'small', legs:'none',      arms:'none',  tail:'none',  face:'cute',    extra:'orbs',       s:0.98, bw:27, bh:27, hw:15, hh:15 },
    unyoro:       { cat:'water',            body:'seg', head:'long', legs:'centipede', arms:'none',  tail:'wisp',  face:'sleepy',  back:'none',        s:0.9,  bw:17, bh:14, hw:15, hh:15 },
    kinokono:     { cat:'plant',            body:'squat',  head:'cap',   legs:'biped',     arms:'short', tail:'none',  face:'sleepy',  back:'cap',         s:0.98, bw:27, bh:21, hw:24, hh:20 },
    himawarin:    { cat:'plant',            body:'tall',   head:'wide',  legs:'long',      arms:'short', tail:'none',  face:'cute',    back:'petals',      s:1.02, bw:24, bh:30, hw:23, hh:20 },
    morinoko:     { cat:'plant',            body:'round',  head:'box',   legs:'biped',     arms:'short', tail:'none',  face:'sleepy',  back:'cap', extra:'spores', s:0.92, bw:26, bh:24, hw:22, hh:19 },
    rubin:        { cat:'human',            body:'box',    head:'box',   legs:'biped',     arms:'short', tail:'none',  face:'sharp',   back:'crystal', horns:'single', s:1.0, bw:27, bh:27, hw:21, hh:20 },
    safai:        { cat:'beast',            body:'long', head:'wedge', legs:'long',      arms:'none',  tail:'spike', face:'sharp',   back:'crystal',     s:1.0, bw:33, bh:22, hw:22, hh:18 },
    kurisuta:     { cat:'float', float:true, body:'crystal', head:'round', legs:'none',      arms:'short', tail:'wisp',  face:'cute',    extra:'orbs',       s:0.95, bw:21, bh:26, hw:17, hh:17 },
    maguman:      { cat:'beast',            body:'squat',  head:'wide',  legs:'quad',      arms:'none',  tail:'thick', face:'tusks',   back:'spikes',      s:1.08, bw:35, bh:23, hw:24, hh:20 },
    kagebou:      { cat:'beast',            body:'round', head:'wide', legs:'long',     arms:'long',  tail:'thin',  face:'grin',    horns:'pair',       s:0.95, bw:26, bh:25, hw:24, hh:21 },
    yumemiru:     { cat:'float', float:true, body:'orb', head:'wide', legs:'none',      arms:'short', tail:'wisp',  face:'sleepy',  extra:'orbs', horns:'crest', s:0.95, bw:24, bh:24, hw:22, hh:21 },
    zashikiwarashi:{cat:'float', float:true, body:'pear',   head:'round', legs:'biped',     arms:'short', tail:'none',  face:'cute',    extra:'orbs',       s:0.9,  bw:25, bh:25, hw:21, hh:20 },
    kodora:       { cat:'beast',            body:'long', head:'round', legs:'quad',      arms:'none',  tail:'thick', face:'sharp',   wings:'bat', horns:'pair', s:1.0, bw:34, bh:24, hw:22, hh:19 },
    soramame:     { cat:'air',              body:'long', head:'round', legs:'biped',     arms:'none',  tail:'fin',   face:'beak',    wings:'feather', horns:'crest', s:0.95, bw:26, bh:25, hw:21, hh:20 },
    dokunuma:     { cat:'water',            body:'squat', head:'wide', legs:'centipede',    arms:'short', tail:'none',  face:'tusks',   back:'spikes',      s:0.98, bw:34, bh:21, hw:24, hh:19 },
    kobushi:      { cat:'human',            body:'tall', head:'wide', legs:'biped',     arms:'long',  tail:'none',  face:'sharp',   extra:'mane',       s:1.0,  bw:24, bh:30, hw:20, hh:19 },
    hitodama:     { cat:'float', float:true, body:'blob',   head:'small', legs:'none',      arms:'short', tail:'flame', face:'grin',    extra:'orbs',       s:0.84, bw:20, bh:21, hw:16, hh:16 },
    wakagusa:     { cat:'plant',            body:'pear', head:'small', legs:'biped',     arms:'short', tail:'none',  face:'cute',    back:'bulb', horns:'frill', s:0.9, bw:24, bh:25, hw:20, hh:19 },
    pikami:       { cat:'beast',            body:'round', head:'small', legs:'biped',     arms:'short', tail:'bolt',  face:'cute',    horns:'ears',       s:0.9,  bw:24, bh:24, hw:21, hh:20 },
    yukimi:       { cat:'float', float:true, body:'round',  head:'round', legs:'none',      arms:'short', tail:'wisp',  face:'cute',    back:'crystal',     s:0.84, bw:21, bh:21, hw:19, hh:18 },
    fuwami:       { cat:'beast',            body:'round', head:'small', legs:'quad',      arms:'short', tail:'puff',  face:'cute',    back:'wool', horns:'pair', s:0.98, bw:27, bh:25, hw:20, hh:19 },
    iwami:        { cat:'human',            body:'box', head:'round', legs:'quad',      arms:'short', tail:'none',  face:'cyclops', back:'crystal',     s:1.05, bw:30, bh:28, hw:21, hh:20 },
    tsuchikozou:  { cat:'beast',            body:'round', head:'box', legs:'quad',      arms:'claw',  tail:'thin',  face:'sleepy',  back:'none',        s:0.94, bw:28, bh:24, hw:20, hh:18 },
    shadowinu:    { cat:'beast',            body:'long', head:'wedge', legs:'hopper',      arms:'none',  tail:'fluff', face:'sharp',   horns:'ears',       s:1.0,  bw:33, bh:23, hw:21, hh:18 },
    dokubane:     { cat:'air',              body:'round', head:'wide', legs:'hopper',     arms:'none',  tail:'none',  face:'tusks',   wings:'bat', horns:'ears', s:0.94, bw:25, bh:24, hw:23, hh:20 },
    haganehane:   { cat:'air',              body:'box', head:'wedge', legs:'quad',     arms:'none',  tail:'fin',   face:'beak',    wings:'feather',    s:1.0,  bw:26, bh:25, hw:21, hh:19 },
    ryuuhi:       { cat:'beast',            body:'long', head:'wedge', legs:'none',      arms:'none',  tail:'flame', face:'sharp',   wings:'bat', horns:'pair', s:1.02, bw:35, bh:24, hw:22, hh:19 },
    yumemi:       { cat:'float', float:true, body:'orb', head:'small', legs:'none',      arms:'short', tail:'wisp',  face:'sleepy',  extra:'halo', horns:'crest', s:0.9,  bw:23, bh:23, hw:21, hh:20 },
    hanami:       { cat:'plant',            body:'pear', head:'wide', legs:'biped',     arms:'short', tail:'none',  face:'cute',    back:'petals', horns:'frill', s:0.9, bw:24, bh:24, hw:20, hh:19 },
    bibiri:       { cat:'plant',            body:'pear', head:'small', legs:'hopper',     arms:'short', tail:'bolt',  face:'cute',    back:'bulb',        s:0.86, bw:23, bh:24, hw:19, hh:18 },
    kajiba:       { cat:'human',            body:'tall', head:'wedge', legs:'quad',     arms:'claw',  tail:'flame', face:'sharp',   back:'spikes',      s:1.08, bw:28, bh:31, hw:21, hh:19 },
    tsuchimomo:   { cat:'beast',            body:'long',   head:'round', legs:'long',      arms:'short', tail:'puff',  face:'cute',    horns:'antlers',    s:0.98, bw:31, bh:22, hw:20, hh:19 },
    yomibito:     { cat:'float', float:true, body:'lantern',head:'wide',  legs:'none',      arms:'short', tail:'wisp',  face:'sleepy',  horns:'crest',      s:0.95, bw:23, bh:24, hw:23, hh:20 },
    kooriryuu:    { cat:'beast',            body:'long', head:'wide', legs:'biped',      arms:'none',  tail:'spike', face:'sharp',   wings:'bat', horns:'antlers', s:1.02, bw:35, bh:24, hw:22, hh:19 },
    ishiden:      { cat:'beast',            body:'box',    head:'wide',  legs:'biped',     arms:'short', tail:'none',  face:'grin',    back:'crystal',     s:0.9,  bw:26, bh:23, hw:22, hh:19 },
    kusabine:     { cat:'plant',            body:'tall', head:'small', legs:'long',     arms:'blade', tail:'none',  face:'sleepy',  back:'spikes',      s:1.0,  bw:23, bh:30, hw:16, hh:16 },
    kooribane:    { cat:'air',              body:'pear', head:'wedge', legs:'biped',     arms:'none',  tail:'fin',   face:'beak',    wings:'feather', horns:'crest', s:0.92, bw:25, bh:24, hw:20, hh:19 },
    kobushimaru:  { cat:'human',            body:'tall', head:'small', legs:'biped',     arms:'blade', tail:'thin',  face:'sharp',   back:'none',        s:0.98, bw:23, bh:29, hw:19, hh:18 },
    dokume:       { cat:'float', float:true, body:'blob',   head:'wide',  legs:'none',      arms:'short', tail:'wisp',  face:'cyclops', extra:'orbs',       s:0.92, bw:24, bh:23, hw:23, hh:19 },
    tsuchibou:    { cat:'beast',            body:'squat', head:'box', legs:'quad',      arms:'claw',  tail:'none',  face:'cyclops', back:'spikes',      s:0.94, bw:30, bh:21, hw:20, hh:18 },
    tsuchimaru:   { cat:'beast',            body:'round', head:'round', legs:'tripod',      arms:'short', tail:'puff',  face:'cute',    horns:'ears',       s:1.0,  bw:28, bh:25, hw:21, hh:20 },
  };

  /* ---------- レイアウト計算 ---------- */
  function cGeom(p) {
    const s = p.s || 1;
    const bw = (p.bw || 28) * s, bh = (p.bh || 30) * s;
    const bx = (p.bx || 0) * s, by = (p.by || -34) * s;
    const neck = (p.neck || 0) * s;
    let hw = (p.hw || 23) * s, hh = (p.hh || 22) * s;
    if (p.head === 'wide') { hw *= 1.16; hh *= 0.9; }
    else if (p.head === 'small') { hw *= 0.82; hh *= 0.82; }
    else if (p.head === 'long') { hw *= 0.84; hh *= 1.2; }
    else if (p.head === 'box') { hw *= 1.04; hh *= 0.94; }
    const hx = (p.hx != null ? p.hx * s : bx);
    const hy = (p.hy != null ? p.hy * s : (by - bh - hh * 0.42 - neck));
    return { bx, by, bw, bh, hx, hy, hw, hh, neck, s };
  }

  /* ---------- しっぽ ---------- */
  function cTail(ctx, a, p, g, t) {
    const st = p.tail || 'none';
    if (st === 'none') return;
    const { bx, by, bw, bh } = g;
    const sx = bx - bw * 0.58, sy = by + bh * 0.2;
    const sway = Math.sin(t / 430);
    ctx.save();
    if (st === 'wisp') {
      for (let i = 0; i < 3; i++) {
        ctx.globalAlpha = 0.7 - i * 0.18;
        circle(ctx, bx + Math.sin(t / 520 + i * 1.7) * (7 + i * 2), by + bh * 0.72 + i * 12, Math.max(3, 8 - i * 1.6), i % 2 ? a.c2 : a.c3);
      }
      ctx.globalAlpha = 1;
    } else if (st === 'puff') {
      circle(ctx, sx - 7, sy + 7, Math.max(4, bw * 0.26), a.c3);
      circle(ctx, sx - 10, sy + 3, Math.max(3, bw * 0.16), a.c2);
    } else if (st === 'thin' || st === 'spike' || st === 'bolt' || st === 'flame' || st === 'fork') {
      ctx.strokeStyle = a.c2; ctx.lineWidth = Math.max(4, bw * 0.2); ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(sx - bw * 0.9, sy + 7, sx - bw * 1.25, sy - bh * 0.45); ctx.stroke();
      const ex = sx - bw * 1.25, ey = sy - bh * 0.45;
      if (st === 'spike') poly(ctx, [ex, ey - 7, ex - bw * 0.42, ey - 1, ex, ey + 8], a.c3);
      else if (st === 'bolt') poly(ctx, [ex + 3, ey - 14, ex + bw * 0.38, ey - 4, ex + 4, ey - 2, ex + bw * 0.44, ey + 12, ex - 5, ey + 2, ex + 1, ey + 10, ex - bw * 0.36, ey - 5], a.c3);
      else if (st === 'flame') {
        for (const [dx, dy, r] of [[0, -4, 0.34], [0.2, -0.55, 0.22], [-0.1, -0.8, 0.14]]) {
          el(ctx, ex + bw * dx, ey + bh * dy, bw * r, bh * r * 1.2, r > 0.25 ? a.c3 : '#ffd23e');
        }
      } else if (st === 'fork') {
        poly(ctx, [ex, ey, ex - bw * 0.34, ey - bh * 0.45, ex - bw * 0.05, ey - bh * 0.15], a.c3);
        poly(ctx, [ex, ey, ex - bw * 0.06, ey - bh * 0.52, ex + bw * 0.26, ey - bh * 0.2], a.c3);
      }
    } else if (st === 'thick') {
      ctx.strokeStyle = a.c2; ctx.lineWidth = Math.max(8, bw * 0.38); ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(sx - bw * 0.85, sy + bh * 0.3, sx - bw * 1.3, sy - bh * 0.16); ctx.stroke();
      circle(ctx, sx - bw * 1.34, sy - bh * 0.18, Math.max(5, bw * 0.22), a.c3);
    } else if (st === 'fluff') {
      ctx.strokeStyle = a.c2; ctx.lineWidth = Math.max(6, bw * 0.3); ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(sx - bw * 0.7, sy - bh * 0.1, sx - bw * 0.95, sy - bh * 0.55); ctx.stroke();
      circle(ctx, sx - bw * 1.0, sy - bh * 0.62, Math.max(7, bw * 0.3), a.c3);
      circle(ctx, sx - bw * 1.12, sy - bh * 0.78, Math.max(5, bw * 0.2), a.c2);
    } else if (st === 'fin') {
      poly(ctx, [sx, sy, sx - bw * 0.9, sy - bh * 0.62, sx - bw * 0.72, sy + bh * 0.12, sx - bw * 0.24, sy + bh * 0.28], a.c2);
      poly(ctx, [sx - bw * 0.12, sy + 1, sx - bw * 0.62, sy - bh * 0.32, sx - bw * 0.4, sy + bh * 0.14], a.c3);
    } else if (st === 'curl') {
      ctx.strokeStyle = a.c2; ctx.lineWidth = Math.max(5, bw * 0.23); ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(sx - bw * 0.45, sy + bh * 0.12, bw * 0.42, -0.6, Math.PI * 1.5); ctx.stroke();
      circle(ctx, sx - bw * 0.12, sy + bh * 0.42, Math.max(3, bw * 0.1), a.c3);
    }
    ctx.restore();
  }

  /* ---------- はね ---------- */
  function cWings(ctx, a, p, g, t) {
    const st = p.wings || 'none';
    if (st === 'none') return;
    const { bx, by, bw, bh } = g;
    const flap = Math.sin(t / 250) * 0.09;
    for (const sg of [-1, 1]) {
      ctx.save();
      ctx.translate(bx + sg * bw * 0.5, by - bh * 0.18);
      ctx.rotate(sg * flap);
      if (st === 'bat') {
        poly(ctx, [0, 0, sg * bw * 1.35, -bh * 0.98, sg * bw * 1.55, -bh * 0.12, sg * bw * 0.86, bh * 0.34], a.c2);
        poly(ctx, [0, 0, sg * bw * 1.0, -bh * 0.62, sg * bw * 0.7, -bh * 0.1], a.c3);
      } else if (st === 'feather') {
        for (let i = 0; i < 3; i++) {
          el(ctx, sg * bw * (0.72 + i * 0.28), -bh * (0.22 + i * 0.2), bw * 0.56, bh * 0.23, i % 2 ? a.c2 : a.c3, sg * (-0.46 - i * 0.12));
        }
      } else if (st === 'insect') {
        ctx.globalAlpha = 0.82;
        el(ctx, sg * bw * 0.88, -bh * 0.52, bw * 0.72, bh * 0.36, a.c2, sg * -0.5);
        el(ctx, sg * bw * 0.64, -bh * 0.02, bw * 0.54, bh * 0.28, a.c3, sg * -0.18);
        ctx.globalAlpha = 1;
      } else if (st === 'fin') {
        poly(ctx, [0, 0, sg * bw * 1.16, -bh * 0.18, sg * bw * 0.74, bh * 0.34], a.c2);
        poly(ctx, [0, 0, sg * bw * 0.82, bh * 0.02, sg * bw * 0.5, bh * 0.3], a.c3);
      } else if (st === 'energy') {
        ctx.strokeStyle = a.c3; ctx.lineWidth = 4; ctx.globalAlpha = 0.65;
        for (let i = 0; i < 3; i++) {
          ctx.beginPath(); ctx.moveTo(0, 0);
          ctx.quadraticCurveTo(sg * bw * (0.8 + i * 0.2), -bh * (0.55 + i * 0.2), sg * bw * (1.18 + i * 0.12), -bh * (0.08 + i * 0.1));
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
      }
      ctx.restore();
    }
  }

  /* ---------- せなか ---------- */
  function cBack(ctx, a, p, g, t) {
    const st = p.back || 'none';
    if (st === 'none') return;
    const { bx, by, bw, bh } = g;
    if (st === 'spikes') {
      for (let i = -2; i <= 2; i++) {
        poly(ctx, [bx + i * bw * 0.32 - bw * 0.11, by - bh * 0.68, bx + i * bw * 0.32, by - bh * (1.0 + (Math.abs(i) % 2 ? 0.15 : 0.02)), bx + i * bw * 0.32 + bw * 0.11, by - bh * 0.68], i % 2 ? a.c3 : a.c2);
      }
    } else if (st === 'shell') {
      el(ctx, bx, by - bh * 0.08, bw * 0.98, bh * 0.86, a.c2);
      el(ctx, bx, by - bh * 0.12, bw * 0.68, bh * 0.58, a.c3);
    } else if (st === 'fin') {
      poly(ctx, [bx - bw * 0.12, by - bh * 0.66, bx + bw * 0.02, by - bh * 1.36, bx + bw * 0.24, by - bh * 0.66], a.c2);
    } else if (st === 'crystal') {
      for (const [dx, hy, w] of [[-0.42, 1.18, 0.1], [0, 1.52, 0.14], [0.4, 1.12, 0.09]]) {
        poly(ctx, [bx + dx * bw, by - bh * 0.5, bx + dx * bw + bw * w, by - bh * hy, bx + dx * bw + bw * w * 2.4, by - bh * 0.5], a.c3);
      }
    } else if (st === 'pack') {
      ctx.fillStyle = a.c2;
      ctx.fillRect(bx - bw * 0.5, by - bh * 0.98, bw, bh * 0.52);
      ctx.strokeStyle = a.c3; ctx.lineWidth = 2;
      ctx.strokeRect(bx - bw * 0.5, by - bh * 0.98, bw, bh * 0.52);
    } else if (st === 'wool') {
      for (let i = 0; i < 6; i++) circle(ctx, bx + (i - 2.5) * bw * 0.34, by - bh * (0.82 + (i % 2) * 0.14), Math.max(6, bw * 0.28), a.c3);
    } else if (st === 'cap') {
      el(ctx, bx, by - bh * 0.42, bw * 1.52, bh * 0.56, a.c2);
      el(ctx, bx, by - bh * 0.46, bw * 1.2, bh * 0.4, a.c3);
    } else if (st === 'petals') {
      for (let i = 0; i < 7; i++) {
        const ang = (i / 7) * Math.PI * 2;
        el(ctx, bx + Math.cos(ang) * bw * 0.9, by - bh * 0.76 + Math.sin(ang) * bh * 0.5, 13, 7, i % 2 ? a.c3 : a.c2, ang);
      }
    } else if (st === 'bulb') {
      for (const dx of [-0.5, 0, 0.5]) {
        circle(ctx, bx + dx * bw, by - bh * 0.86, Math.max(5, bw * 0.22), a.c3);
        circle(ctx, bx + dx * bw, by - bh * 0.86, Math.max(2, bw * 0.1), a.c2);
      }
    } else if (st === 'plates') {
      for (let i = -1; i <= 1; i++) {
        ctx.fillStyle = i % 2 ? a.c2 : a.c3;
        ctx.fillRect(bx + i * bw * 0.55 - bw * 0.18, by - bh * 0.72, bw * 0.36, bh * 0.34);
      }
    }
  }

  /* ---------- あし ---------- */
  function cLegs(ctx, a, p, g, t) {
    const st = p.legs || 'quad';
    const { bx, by, bw, bh } = g;
    const top = by + bh * 0.55;
    if (st === 'none') {
      if (p.float) {
        for (let i = 0; i < 3; i++) {
          ctx.globalAlpha = 0.55 - i * 0.12;
          circle(ctx, bx + (i - 1) * bw * 0.42, by + bh * 0.95 + 10 + Math.sin(t / 500 + i) * 4, Math.max(3, bw * 0.12), a.c3);
        }
        ctx.globalAlpha = 1;
      }
      return;
    }
    const footY = -3;
    if (st === 'quad' || st === 'claw') {
      for (const sg of [-1, 1]) {
        limb(ctx, bx + sg * bw * 0.55, top, bx + sg * bw * 0.62, footY + 2, a.c1, Math.max(7, bw * 0.26));
        el(ctx, bx + sg * bw * 0.64, footY, Math.max(6, bw * 0.24), Math.max(4, bh * 0.14), a.c1);
        if (st === 'claw') for (let k = -1; k <= 1; k++) poly(ctx, [bx + sg * bw * 0.64 + k * 5, footY + 2, bx + sg * bw * 0.64 + k * 5 + 2, footY + 9, bx + sg * bw * 0.64 + k * 5 + 4, footY + 2], a.c3);
      }
    } else if (st === 'biped') {
      for (const sg of [-1, 1]) {
        limb(ctx, bx + sg * bw * 0.32, top, bx + sg * bw * 0.36, footY + 2, a.c1, Math.max(8, bw * 0.28));
        el(ctx, bx + sg * bw * 0.38, footY, Math.max(7, bw * 0.28), Math.max(5, bh * 0.16), a.c2);
      }
    } else if (st === 'long') {
      for (const sg of [-1, 1]) {
        limb(ctx, bx + sg * bw * 0.34, top, bx + sg * bw * 0.5, footY + 2, a.c1, Math.max(6, bw * 0.2));
        el(ctx, bx + sg * bw * 0.54, footY, Math.max(6, bw * 0.22), Math.max(4, bh * 0.12), a.c2);
      }
    } else if (st === 'hopper') {
      for (const sg of [-1, 1]) {
        el(ctx, bx + sg * bw * 0.62, top - 2, Math.max(8, bw * 0.28), Math.max(10, bh * 0.4), a.c1, sg * 0.4);
        el(ctx, bx + sg * bw * 0.78, footY + 1, Math.max(9, bw * 0.32), Math.max(5, bh * 0.15), a.c1);
      }
    } else if (st === 'centipede') {
      for (let i = 0; i < 6; i++) {
        const sg = i % 2 ? 1 : -1, yy = by + bh * (0.2 + Math.floor(i / 2) * 0.24);
        limb(ctx, bx + sg * bw * 0.6, yy, bx + sg * bw * 0.95, yy + 8, a.c2, 3);
      }
    } else if (st === 'tripod') {
      for (const sg of [-1, 0, 1]) {
        limb(ctx, bx + sg * bw * 0.45, top, bx + sg * bw * 0.62, footY + 2, a.c1, Math.max(6, bw * 0.22));
        el(ctx, bx + sg * bw * 0.64, footY, Math.max(5, bw * 0.2), Math.max(4, bh * 0.12), a.c2);
      }
    }
  }

  /* ---------- うで ---------- */
  function cArms(ctx, a, p, g, t) {
    const st = p.arms || 'none';
    if (st === 'none') return;
    const { bx, by, bw, bh } = g;
    const sy = by + bh * 0.05;
    for (const sg of [-1, 1]) {
      if (st === 'short') {
        el(ctx, bx + sg * bw * 0.98, sy, Math.max(5, bw * 0.18), Math.max(7, bh * 0.22), a.c1, sg * 0.35);
      } else if (st === 'long') {
        limb(ctx, bx + sg * bw * 0.78, sy - bh * 0.1, bx + sg * bw * 1.08, sy + bh * 0.48, a.c1, Math.max(5, bw * 0.17));
        circle(ctx, bx + sg * bw * 1.1, sy + bh * 0.52, Math.max(3, bw * 0.1), a.c3);
      } else if (st === 'claw') {
        limb(ctx, bx + sg * bw * 0.82, sy - bh * 0.08, bx + sg * bw * 1.04, sy + bh * 0.3, a.c1, Math.max(6, bw * 0.2));
        for (let k = -1; k <= 1; k++) poly(ctx, [bx + sg * bw * 1.04, sy + bh * 0.3, bx + sg * bw * (1.16 + k * 0.04), sy + bh * (0.46 + k * 0.05), bx + sg * bw * 1.02, sy + bh * 0.34], a.c3);
      } else if (st === 'blade') {
        poly(ctx, [bx + sg * bw * 0.8, sy - bh * 0.16, bx + sg * bw * 1.14, sy - bh * 0.62, bx + sg * bw * 1.22, sy + bh * 0.1, bx + sg * bw * 0.9, sy + bh * 0.2], a.c2);
        poly(ctx, [bx + sg * bw * 0.88, sy - bh * 0.12, bx + sg * bw * 1.08, sy - bh * 0.46, bx + sg * bw * 1.1, sy - bh * 0.02], a.c3);
      }
    }
  }

  /* ---------- からだ ---------- */
  function cBody(ctx, a, p, g, t) {
    const { bx, by, bw, bh } = g;
    const st = p.body || 'round';
    const wob = Math.sin(t / 520) * 0.8;
    if (st === 'seg') {
      for (let i = 0; i < 3; i++) {
        const r = bw * (1 - i * 0.12), yy = by + bh * 0.7 - i * bh * 0.78;
        el(ctx, bx, yy, r, bh * 0.56, i % 2 ? a.c2 : a.c1);
        if (i < 2) el(ctx, bx, yy - 2, r * 0.42, bh * 0.3, a.c3);
      }
      return;
    }
    if (st === 'box') {
      const x = bx - bw, y = by - bh, w = bw * 2, h = bh * 2;
      ctx.fillStyle = a.c1;
      if (ctx.roundRect) { ctx.beginPath(); ctx.roundRect(x, y, w, h, Math.min(11, bw * 0.3)); ctx.fill(); }
      else ctx.fillRect(x, y, w, h);
      ctx.strokeStyle = a.c2; ctx.lineWidth = 3;
      if (ctx.roundRect) { ctx.beginPath(); ctx.roundRect(x, y, w, h, Math.min(11, bw * 0.3)); ctx.stroke(); }
      else ctx.strokeRect(x, y, w, h);
      return;
    }
    if (st === 'pear') {
      el(ctx, bx, by + bh * 0.3, bw * 0.98, bh * 0.78, a.c1);
      el(ctx, bx, by - bh * 0.18, bw * 0.72, bh * 0.86, a.c1);
      return;
    }
    if (st === 'torpedo') {
      el(ctx, bx, by, bw * 1.15, bh * 0.76 + wob, a.c1);
      return;
    }
    if (st === 'crystal') {
      poly(ctx, [bx, by - bh * 1.32, bx + bw, by - bh * 0.05, bx + bw * 0.55, by + bh, bx - bw * 0.55, by + bh, bx - bw, by - bh * 0.05], a.c1);
      poly(ctx, [bx, by - bh * 1.32, bx + bw * 0.34, by - bh * 0.1, bx, by + bh * 0.62], a.c2);
      poly(ctx, [bx, by - bh * 1.32, bx - bw * 0.34, by - bh * 0.1, bx, by + bh * 0.62], a.c3);
      return;
    }
    if (st === 'star') {
      const n = 5;
      ctx.beginPath();
      for (let i = 0; i < n * 2; i++) {
        const ang = -Math.PI / 2 + (i * Math.PI) / n;
        const rr = i % 2 ? bw * 0.46 : bw;
        const px = bx + Math.cos(ang) * rr, py = by + Math.sin(ang) * rr * (bh / bw);
        i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
      }
      ctx.closePath(); ctx.fillStyle = a.c1; ctx.fill();
      circle(ctx, bx, by, bw * 0.28, a.c3);
      return;
    }
    if (st === 'blob') {
      el(ctx, bx, by, bw, bh * 0.94, a.c1);
      el(ctx, bx - bw * 0.72, by + bh * 0.12, bw * 0.62, bh * 0.66, a.c1);
      el(ctx, bx + bw * 0.72, by + bh * 0.06, bw * 0.58, bh * 0.62, a.c1);
      return;
    }
    if (st === 'lantern') {
      const w = bw * 0.95, h = bh * 1.02;
      ctx.fillStyle = a.c1;
      if (ctx.roundRect) { ctx.beginPath(); ctx.roundRect(bx - w, by - h, w * 2, h * 2, Math.min(16, bw * 0.5)); ctx.fill(); }
      else ctx.fillRect(bx - w, by - h, w * 2, h * 2);
      ctx.strokeStyle = a.c2; ctx.lineWidth = 3;
      if (ctx.roundRect) { ctx.beginPath(); ctx.roundRect(bx - w, by - h, w * 2, h * 2, Math.min(16, bw * 0.5)); ctx.stroke(); }
      else ctx.strokeRect(bx - w, by - h, w * 2, h * 2);
      return;
    }
    if (st === 'orb') {
      circle(ctx, bx, by, bw * 1.02, a.c1);
      circle(ctx, bx, by, bw * 0.7, a.c3);
      ctx.strokeStyle = a.c2; ctx.lineWidth = 2.4; ctx.globalAlpha = 0.7;
      ctx.beginPath(); ctx.ellipse(bx, by, bw * 1.28, bh * 0.42, -0.28, 0, TAU); ctx.stroke();
      ctx.globalAlpha = 1;
      return;
    }
    const w = st === 'tall' ? bw * 0.86 : st === 'squat' ? bw * 1.18 : st === 'long' ? bw * 1.16 : bw;
    const h = st === 'tall' ? bh * 1.18 : st === 'squat' ? bh * 0.72 : st === 'long' ? bh * 0.82 : bh;
    el(ctx, bx, by, w, h + wob, a.c1);
  }

  /* ---------- あたま ---------- */
  function cHead(ctx, a, p, g, t) {
    const { hx, hy, hw, hh } = g;
    const st = p.head || 'round';
    if (st === 'box') {
      const x = hx - hw, y = hy - hh, w = hw * 2, h = hh * 2;
      ctx.fillStyle = a.c1;
      if (ctx.roundRect) { ctx.beginPath(); ctx.roundRect(x, y, w, h, Math.min(10, hw * 0.34)); ctx.fill(); }
      else ctx.fillRect(x, y, w, h);
      ctx.strokeStyle = a.c2; ctx.lineWidth = 2.6;
      if (ctx.roundRect) { ctx.beginPath(); ctx.roundRect(x, y, w, h, Math.min(10, hw * 0.34)); ctx.stroke(); }
      else ctx.strokeRect(x, y, w, h);
    } else if (st === 'cap') {
      el(ctx, hx, hy, hw * 1.04, hh * 0.9, a.c1);
      el(ctx, hx, hy - hh * 0.42, hw * 1.32, hh * 0.64, a.c2);
      el(ctx, hx, hy - hh * 0.5, hw * 1.05, hh * 0.46, a.c3);
    } else if (st === 'wedge') {
      poly(ctx, [hx - hw, hy - hh * 0.72, hx + hw * 0.7, hy - hh * 0.92, hx + hw * 1.14, hy + hh * 0.12, hx + hw * 0.7, hy + hh * 0.82, hx - hw, hy + hh * 0.72], a.c1);
    } else if (st === 'hood') {
      el(ctx, hx, hy, hw, hh, a.c1);
      poly(ctx, [hx - hw * 0.7, hy - hh * 0.2, hx - hw * 1.38, hy - hh * 0.92, hx - hw * 0.82, hy + hh * 0.62], a.c2);
      poly(ctx, [hx + hw * 0.7, hy - hh * 0.2, hx + hw * 1.38, hy - hh * 0.92, hx + hw * 0.82, hy + hh * 0.62], a.c2);
    } else {
      el(ctx, hx, hy, hw, hh, a.c1);
    }
  }

  /* ---------- ツノ・みみ・とさか ---------- */
  function cHorns(ctx, a, p, g, t) {
    const st = p.horns || 'none';
    if (st === 'none') return;
    const { hx, hy, hw, hh } = g;
    if (st === 'pair') {
      for (const sg of [-1, 1]) {
        poly(ctx, [hx + sg * hw * 0.44, hy - hh * 0.5, hx + sg * hw * 0.68, hy - hh * 1.22, hx + sg * hw * 0.84, hy - hh * 0.42], a.c3);
      }
    } else if (st === 'single') {
      poly(ctx, [hx - hw * 0.16, hy - hh * 0.6, hx, hy - hh * 1.52, hx + hw * 0.16, hy - hh * 0.6], a.c3);
    } else if (st === 'antlers') {
      ctx.strokeStyle = a.c3; ctx.lineWidth = 4; ctx.lineCap = 'round';
      for (const sg of [-1, 1]) {
        const bx = hx + sg * hw * 0.38, by = hy - hh * 0.66;
        ctx.beginPath();
        ctx.moveTo(bx, by); ctx.lineTo(bx + sg * hw * 0.5, by - hh * 0.92);
        ctx.moveTo(bx + sg * hw * 0.18, by - hh * 0.32); ctx.lineTo(bx + sg * hw * 0.68, by - hh * 0.52);
        ctx.moveTo(bx + sg * hw * 0.5, by - hh * 0.92); ctx.lineTo(bx + sg * hw * 0.86, by - hh * 1.28);
        ctx.stroke();
        circle(ctx, bx + sg * hw * 0.86, by - hh * 1.28, 4, a.c3);
      }
    } else if (st === 'crest') {
      for (let i = -1; i <= 1; i++) {
        poly(ctx, [hx + i * hw * 0.3 - hw * 0.12, hy - hh * 0.62, hx + i * hw * 0.3, hy - hh * (1.0 + (i ? 0.16 : 0.34)), hx + i * hw * 0.3 + hw * 0.12, hy - hh * 0.62], i % 2 ? a.c3 : a.c2);
      }
    } else if (st === 'ears') {
      for (const sg of [-1, 1]) {
        el(ctx, hx + sg * hw * 0.38, hy - hh * 0.72, hw * 0.17, hh * 0.62, a.c1, sg * 0.2);
        el(ctx, hx + sg * hw * 0.4, hy - hh * 0.78, hw * 0.09, hh * 0.42, a.c3, sg * 0.2);
      }
    } else if (st === 'frill') {
      for (const sg of [-1, 1]) {
        poly(ctx, [hx + sg * hw * 0.52, hy - hh * 0.18, hx + sg * hw * 1.28, hy - hh * 0.82, hx + sg * hw * 0.88, hy + hh * 0.28], a.c2);
      }
    }
  }

  /* ---------- かお ---------- */
  function cFace(ctx, a, p, g, t) {
    const { hx, hy, hw, hh } = g;
    const ey = hy - hh * 0.02;
    const er = Math.max(3.6, hw * 0.21);
    const face = p.face || 'cute';
    if (face === 'mask') {
      el(ctx, hx, ey, hw * 1.02, hh * 0.38, '#25233a');
      el(ctx, hx, ey, hw * 0.9, hh * 0.28, '#3f3b58');
      for (const sg of [-1, 1]) {
        el(ctx, hx + sg * hw * 0.36, ey, er * 1.15, er * 0.82, a.c3);
        circle(ctx, hx + sg * hw * 0.36, ey, er * 0.5, '#ffffff');
      }
    } else if (face === 'cyclops') {
      circle(ctx, hx, ey, er * 1.9, '#ffffff');
      circle(ctx, hx, ey, er * 0.92, '#2b2b33');
      circle(ctx, hx - er * 0.3, ey - er * 0.3, er * 0.28, '#ffffff');
    } else if (face === 'sleepy') {
      ctx.strokeStyle = '#2b2b33'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
      for (const sg of [-1, 1]) {
        ctx.beginPath(); ctx.arc(hx + sg * hw * 0.34, ey, er * 0.72, 0.12 * Math.PI, 0.88 * Math.PI); ctx.stroke();
      }
    } else if (face === 'sharp') {
      EYE_STYLE = 'sharp';
      eyeDot(ctx, hx - hw * 0.34, ey, er);
      eyeDot(ctx, hx + hw * 0.34, ey, er);
      EYE_STYLE = a.eyes || 'dot';
    } else {
      eyeDot(ctx, hx - hw * 0.34, ey, er);
      eyeDot(ctx, hx + hw * 0.34, ey, er);
    }
    if (face === 'beak') {
      poly(ctx, [hx + hw * 0.04, hy + hh * 0.16, hx + hw * 0.82, hy + hh * 0.28, hx + hw * 0.04, hy + hh * 0.5], a.beak || '#f2b03c');
    } else if (face === 'tusks') {
      smile(ctx, hx, hy + hh * 0.36, hh * 0.62);
      for (const sg of [-1, 1]) poly(ctx, [hx + sg * hw * 0.22, hy + hh * 0.36, hx + sg * hw * 0.32, hy + hh * 0.8, hx + sg * hw * 0.42, hy + hh * 0.34], a.c3);
    } else if (face === 'grin') {
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(hx - hw * 0.32, hy + hh * 0.3); ctx.quadraticCurveTo(hx, hy + hh * 0.66, hx + hw * 0.32, hy + hh * 0.3); ctx.stroke();
      ctx.strokeStyle = '#2b2b33'; ctx.lineWidth = 1.4;
      for (let i = -0.18; i <= 0.19; i += 0.12) { ctx.beginPath(); ctx.moveTo(hx + hw * i, hy + hh * 0.3); ctx.lineTo(hx + hw * i, hy + hh * 0.44); ctx.stroke(); }
    } else if (face === 'mask') {
      smile(ctx, hx, hy + hh * 0.42, hh * 0.44);
    } else {
      smile(ctx, hx, hy + hh * 0.36, hh * 0.58);
    }
    if (face === 'cute' || face === 'sleepy') {
      blush(ctx, hx - hw * 0.64, hy + hh * 0.18, Math.max(3, hw * 0.14));
      blush(ctx, hx + hw * 0.64, hy + hh * 0.18, Math.max(3, hw * 0.14));
    }
  }

  /* ---------- かざり ---------- */
  function cExtra(ctx, a, p, g, t) {
    const st = p.extra || 'none';
    if (st === 'none') return;
    const { bx, by, bw, bh, hx, hy, hw, hh } = g;
    if (st === 'antennae') {
      ctx.strokeStyle = a.c2; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
      for (const sg of [-1, 1]) {
        const ex = hx + sg * hw * 0.55 + Math.sin(t / 480 + sg) * 2, ey2 = hy - hh * 1.5;
        ctx.beginPath(); ctx.moveTo(hx + sg * hw * 0.26, hy - hh * 0.82); ctx.quadraticCurveTo(hx + sg * hw * 0.72, hy - hh * 1.18, ex, ey2); ctx.stroke();
        circle(ctx, ex, ey2, Math.max(2.5, hw * 0.11), a.c3);
      }
    } else if (st === 'orbs') {
      for (let i = 0; i < 3; i++) {
        const ang = t / 800 + i * (TAU / 3);
        const ox = bx + Math.cos(ang) * bw * 1.55, oy = by + Math.sin(ang * 1.2) * bh * 1.2;
        ctx.globalAlpha = 0.3; circle(ctx, ox, oy, Math.max(4, bw * 0.2), a.c3);
        ctx.globalAlpha = 0.9; circle(ctx, ox, oy, Math.max(2, bw * 0.1), a.c3);
        ctx.globalAlpha = 1;
      }
    } else if (st === 'halo') {
      ctx.strokeStyle = a.c3; ctx.lineWidth = Math.max(2, hw * 0.12); ctx.globalAlpha = 0.85;
      ctx.beginPath(); ctx.ellipse(hx, hy - hh * 1.35, hw * 0.8, hh * 0.22, 0, 0, TAU); ctx.stroke();
      ctx.globalAlpha = 1;
    } else if (st === 'mane') {
      for (let i = 0; i < 7; i++) {
        const ang = Math.PI * 0.95 + (i / 6) * Math.PI * 1.1;
        poly(ctx, [hx + Math.cos(ang) * hw * 0.9, hy + Math.sin(ang) * hh * 0.9, hx + Math.cos(ang) * hw * 1.35, hy + Math.sin(ang) * hh * 1.35, hx + Math.cos(ang + 0.18) * hw * 0.92, hy + Math.sin(ang + 0.18) * hh * 0.92], i % 2 ? a.c2 : a.c3);
      }
    } else if (st === 'pseudopods') {
      for (let i = 0; i < 3; i++) {
        const px = bx + (i - 1) * bw * 0.52;
        el(ctx, px, by + bh * 0.92, bw * 0.24, bh * 0.3, i % 2 ? a.c2 : a.c1, 0.2 * (i - 1));
      }
    } else if (st === 'spores') {
      for (let i = 0; i < 4; i++) {
        const px = hx + Math.sin(t / 700 + i * 2) * hw, py = hy - hh * 1.2 - (i % 2) * 9;
        ctx.globalAlpha = 0.5; circle(ctx, px, py, Math.max(2, hw * 0.12), a.c3); ctx.globalAlpha = 1;
      }
    }
  }

  /* ---------- 本体 ---------- */
  function _critter(ctx, a, t) {
    const p = CRITTER_PLANS[a.shape];
    if (!p) { _mouse(ctx, a, t); return; }
    const g = cGeom(p);
    const sc = a.small ? 0.84 : a.big ? 1.15 : 1;
    ctx.save();
    ctx.scale(sc, sc);

    cWings(ctx, a, p, g, t);
    cBack(ctx, a, p, g, t);
    cTail(ctx, a, p, g, t);
    cLegs(ctx, a, p, g, t);
    cBody(ctx, a, p, g, t);
    /* おなか */
    if (['round', 'tall', 'squat', 'long', 'pear', 'torpedo', 'blob'].includes(p.body || 'round')) {
      el(ctx, g.bx, g.by + g.bh * 0.3, g.bw * 0.52, g.bh * 0.4, a.c3);
    }
    cArms(ctx, a, p, g, t);
    if (g.neck > 0) limb(ctx, g.bx, g.by - g.bh * 0.72, g.hx, g.hy + g.hh * 0.7, a.c1, Math.max(9, g.hw * 0.55));
    cHead(ctx, a, p, g, t);
    cHorns(ctx, a, p, g, t);
    cFace(ctx, a, p, g, t);
    cExtra(ctx, a, p, g, t);
    ctx.restore();
  }

  /* ---------- 登録 ---------- */
  for (const [root, cfg] of Object.entries(FAM)) {
    const name = 'fx_' + root;
    cfg._root = root;
    P[name] = cfg;
  }

  /* アンカー (パーツの かざり位置) */
  for (const [name, cfg] of Object.entries(P)) {
    const g = cGeom(cfg);
    ANCHORS[name] = {
      body: [g.bx, g.by, g.bw, g.bh],
      head: [g.hx, g.hy, Math.max(g.hw, g.hh)],
      neck: [g.hx, g.hy + g.hh * 0.8],
    };
  }

  /* ---------- 家族の ART に べースを わりあてる ---------- */
  function familyMembers(root) {
    const out = [root];
    let cur = root, guard = 0;
    while (SPECIES[cur] && SPECIES[cur].evolve && SPECIES[cur].evolve.into && guard++ < 12) {
      cur = SPECIES[cur].evolve.into;
      if (!SPECIES[cur]) break;
      out.push(cur);
    }
    return out;
  }

  for (const [root, cfg] of Object.entries(FAM)) {
    const name = 'fx_' + root;
    const members = familyMembers(root);
    members.forEach((id, i) => {
      if (!ART[id]) return;
      ART[id].shape = name;
      delete ART[id].small;
      if (i > 0 && !ART[id].big) ART[id].big = true;
    });
  }

  /* 家族の なかで つかって いない かたちに そろえる */
  const FIX = {
    kugiru: 'golem', uroko: 'raptor', miragedragon: 'raptor',
    mizushizuku: 'leviathan', purizumo: 'leviathan',
    kanabou: 'armor', kooriuo: 'seadragon',
    denji: 'automaton', venomgear: 'scorpion',
    denkimushi: 'mantis', raijinmoth: 'mantis',
    tsubakaze: 'griffin', kokuryuu: 'hydra',
  };
  for (const [id, shape] of Object.entries(FIX)) {
    if (ART[id]) ART[id].shape = shape;
  }

  /* drawShape から よべるように グローバルへ */
  window._critter = _critter;
})();
