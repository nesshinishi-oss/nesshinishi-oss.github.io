/* ============================================================
   パチモン — 幻影諸島の スプライト
   60しゅ すべてに 専用の いろ・かたち・かざりを わりあてる。
   sprites.js の よみこみ後に 実行され、ART を うわがきする。
   既存の パチモンと シルエットが かさならないよう、
   すくない かたち・新しい もよう・めだつ かざりを つかう。
   ============================================================ */
'use strict';

(function () {
  const M = {
    /* ==== ひこう / エスパー 3だんしんか ==== */
    soramame:    { shape:'bird', c1:'#bfeee0', c2:'#4f9a8a', c3:'#f0fffa', beak:'#f2c14a', eyes:'sparkle', tailfan:true, crest:true, acc:'plume', pattern:'star' },
    kazewashi:   { shape:'owl', c1:'#8fc4e8', c2:'#4f86bc', c3:'#e8f7ff', beak:'#f2b03c', eyes:'sharp', big:true, crest:true, tailfan:true, wingspan:true, pattern:'stripe', acc:'sigil' },
    tenpestral:  { shape:'peacock', c1:'#f4e6a8', c2:'#c8a03c', c3:'#fffbe0', beak:'#e8902c', eyes:'ring', big:true, crest:true, tailfan:true, wingspan:true, aura:true, acc:'crown', pattern:'diamond' },

    /* ==== どく / じめん 3だんしんか ==== */
    dokunuma:    { shape:'frog', c1:'#c8b06a', c2:'#8a6a3a', c3:'#f0e0b0', eyes:'sleepy', pattern:'spots', acc:'sigil' },
    hedoron:     { shape:'frog', c1:'#8a5fae', c2:'#5f3f80', c3:'#e6cdf5', eyes:'sharp', big:true, spikes:true, pattern:'checker' },
    venomirage:  { shape:'jelly', c1:'#b06fd0', c2:'#6f3f9a', c3:'#f0d8ff', eyes:'ring', big:true, aura:true, tentacles:true, pattern:'swirl', acc:'gem' },

    /* ==== はがね / じめん 3だんしんか ==== */
    kugiru:      { shape:'rock', c1:'#a8b4c0', c2:'#6f7d8c', c3:'#d8e0e8', eyes:'dot', metal:true, pattern:'scale' },
    suchiirun:   { shape:'golem', c1:'#8f9aa8', c2:'#5f6a78', c3:'#c8d2dc', eyes:'sharp', big:true, spikes:true, metal:true, arms:true, pattern:'checker' },
    forgegolem:  { shape:'golem', c1:'#7a8088', c2:'#4a5058', c3:'#b8c0c8', eyes:'ring', big:true, spikes:true, metal:true, arms:true, aura:true, acc:'sigil', pattern:'scale' },

    /* ==== かくとう / はがね 3だんしんか ==== */
    kobushi:     { shape:'fighter', c1:'#e0b080', c2:'#a86a3a', c3:'#f8e8c8', eyes:'sharp', acc:'bandana' },
    kakugou:     { shape:'fighter', c1:'#c88a5a', c2:'#7a4a2a', c3:'#f0d0a8', eyes:'sharp', big:true, steel:true, shoulders:true, pattern:'stripe' },
    saikyouzan:  { shape:'golem', c1:'#e0c070', c2:'#8a6a2a', c3:'#fff0c0', eyes:'ring', big:true, steel:true, aura:true, acc:'crown', pattern:'diamond' },

    /* ==== ゴースト / あく 3だんしんか ==== */
    hitodama:    { shape:'orb', c1:'#a8c8f0', c2:'#6f8fc0', c3:'#e8f4ff', eyes:'sparkle', flame:true, pattern:'flame' },
    kagerou:     { shape:'ghost', c1:'#7a5fa8', c2:'#4a3570', c3:'#c8b0e8', eyes:'sharp', grin:true, arms:true, big:true, pattern:'swirl' },
    phantomirage:{ shape:'ghost', c1:'#9f7fd0', c2:'#5f3f8a', c3:'#e6d4ff', eyes:'ring', big:true, aura:true, arms:true, pattern:'patch', acc:'mask' },

    /* ==== ドラゴン / エスパー 3だんしんか ==== */
    uroko:       { shape:'seahorse', c1:'#7fd0b0', c2:'#3f9070', c3:'#d8fff0', eyes:'sparkle', horn:true, pattern:'scale' },
    rindra:      { shape:'raptor', c1:'#4fbf8f', c2:'#2a7a5a', c3:'#c8ffe8', eyes:'sharp', big:true, horn:true, pattern:'scale', acc:'sigil' },
    miragedragon:{ shape:'dragon', c1:'#8f7fe0', c2:'#4a3a9a', c3:'#e0d8ff', eyes:'ring', big:true, horn:true, aura:true, wingspan:true, pattern:'diamond', acc:'gem' },

    /* ==== みず / エスパー 3だんしんか ==== */
    mizushizuku: { shape:'jelly', c1:'#8fd8f0', c2:'#4a90b8', c3:'#e8faff', eyes:'sparkle', bubble:true, tentacles:true, acc:'gem' },
    purizumo:    { shape:'squid', c1:'#9fb8f0', c2:'#5f78c0', c3:'#e0e8ff', eyes:'ring', big:true, tentacles:true, pattern:'stripe' },
    prismlevia:  { shape:'leviathan', c1:'#c8f0ff', c2:'#6fa8d8', c3:'#ffffff', eyes:'ring', big:true, aura:true, acc:'gem', pattern:'scale' },

    /* ==== ほのお / フェアリー 3だんしんか ==== */
    himebi:      { shape:'fox', c1:'#f8a8a0', c2:'#d05f6a', c3:'#ffe0d8', eyes:'sparkle', flame:'small', tail:true, pattern:'flame' },
    kagaribi:    { shape:'phoenix', c1:'#f07f8f', c2:'#b83f5a', c3:'#ffd8e0', eyes:'sharp', big:true, flame:'big', tail:true, pattern:'swirl' },
    miragequeen: { shape:'phoenix', c1:'#ffd07a', c2:'#c88a2a', c3:'#fff4d0', eyes:'ring', big:true, flame:'big', tail:true, aura:true, acc:'crown', pattern:'diamond' },

    /* ==== くさ / じめん 3だんしんか ==== */
    wakagusa:    { shape:'sprout', c1:'#a8d878', c2:'#5f9a3a', c3:'#e8ffc8', eyes:'dot', bud:true, pattern:'star' },
    morimira:    { shape:'treant', c1:'#7fbf62', c2:'#3f7a3a', c3:'#d8f5b8', eyes:'sleepy', big:true, flower:'#f2e07a', pattern:'spots' },
    "gen'eiju":  { shape:'treant', c1:'#5f9f7a', c2:'#2a5f4a', c3:'#c8f0d8', eyes:'ring', big:true, aura:true, acc:'crown', pattern:'scale' },

    /* ==== でんき / ひこう 3だんしんか ==== */
    pikami:      { shape:'mouse', c1:'#c8f4ff', c2:'#4a90c0', c3:'#ffffff', eyes:'sparkle', tail:'bolt', pattern:'star' },
    denkou:      { shape:'mouse', c1:'#8fd8f0', c2:'#2f6f9a', c3:'#e8faff', eyes:'sharp', big:true, tail:'bolt', wingspan:true, pattern:'zigzag' },
    lightningmirage: { shape:'owl', c1:'#ffe86a', c2:'#c8a01a', c3:'#fffbe0', beak:'#e8902c', eyes:'ring', big:true, wingspan:true, bolt:true, aura:true, acc:'crown', pattern:'star' },

    /* ==== こおり / ゴースト 3だんしんか ==== */
    yukimi:      { shape:'snowball', c1:'#e0f4ff', c2:'#9fc8e0', c3:'#ffffff', eyes:'sparkle', small:true, crystal:true },
    koorikage:   { shape:'jelly', c1:'#bfe8f8', c2:'#6fa8c8', c3:'#eafaff', eyes:'sharp', big:true, crystal:true, tentacles:true, pattern:'swirl' },
    glacialphantom: { shape:'crystal', c1:'#8fd0e8', c2:'#3f7fa8', c3:'#dff6ff', eyes:'ring', big:true, aura:true, crystal:true, arms:true, pattern:'diamond', acc:'mask' },

    /* ==== むし / エスパー 3だんしんか ==== */
    mirabae:     { shape:'moth', c1:'#f0a8b8', c2:'#b85f7a', c3:'#ffe0e8', eyes:'sparkle', wings:true, pattern:'star' },
    moufu:       { shape:'moth', c1:'#c88fd8', c2:'#7a4a9a', c3:'#f0d8ff', eyes:'sharp', big:true, wings:true, spikes:true, pattern:'spots' },
    illusionmoth:{ shape:'moth', c1:'#a87fd0', c2:'#5f3f8a', c3:'#e8d8ff', eyes:'ring', big:true, wings:true, aura:true, pattern:'eye', acc:'sigil' },

    /* ==== ノーマル / フェアリー 2だんしんか ==== */
    fuwami:      { shape:'sheep', c1:'#fff4f8', c2:'#e0c8d8', c3:'#ffffff', eyes:'sparkle', acc:'bell', pattern:'star' },
    fuwamirage:  { shape:'sheep', c1:'#ffd8e8', c2:'#e89ac0', c3:'#fff8fc', eyes:'ring', big:true, aura:true, acc:'crown', pattern:'diamond' },

    /* ==== いわ / あく 2だんしんか ==== */
    iwami:       { shape:'rock', c1:'#a89078', c2:'#6f5a44', c3:'#d8c4a8', eyes:'sharp', horns:true, pattern:'scale' },
    gansekimirage:{ shape:'crystal', c1:'#7a5f9a', c2:'#4a3568', c3:'#d8b8f0', eyes:'ring', big:true, aura:true, spikes:true, pattern:'swirl', acc:'mask' },

    /* ==== じめん / かくとう 2だんしんか ==== */
    tsuchikozou: { shape:'mole', c1:'#c8a878', c2:'#8a6a44', c3:'#e8d8b8', eyes:'dot', acc:'goggles' },
    daichigouzan:{ shape:'bear', c1:'#b89a68', c2:'#7a5f3a', c3:'#e0d0a8', eyes:'ring', big:true, arms:true, spikes:true, aura:true, pattern:'scale', acc:'sigil' },

    /* ==== あく / かくとう 2だんしんか ==== */
    shadowinu:   { shape:'fox', c1:'#6f5f80', c2:'#3a2f4a', c3:'#b8a8c8', eyes:'sharp', tail:true, pattern:'flame' },
    yamiookami:  { shape:'fox', c1:'#4f3f6a', c2:'#241a3a', c3:'#a08fc0', eyes:'ring', big:true, tail:true, aura:true, pattern:'flame', acc:'mask' },

    /* ==== どく / ひこう 2だんしんか ==== */
    dokubane:    { shape:'bat', c1:'#b08fd0', c2:'#6f4f9a', c3:'#e8d8ff', eyes:'sharp', fangs:true, pattern:'spots' },
    venomwing:   { shape:'bat', c1:'#8f5fae', c2:'#4a2a6a', c3:'#d8b8f0', eyes:'ring', big:true, fangs:true, horns:true, aura:true, pattern:'swirl', acc:'mask' },

    /* ==== はがね / ひこう 2だんしんか ==== */
    haganehane:  { shape:'bird', c1:'#b8c8d8', c2:'#6f8090', c3:'#e8f0f8', beak:'#c8a03c', eyes:'sharp', metal:true, tailfan:true, pattern:'scale' },
    steelfeather:{ shape:'bird', c1:'#8fa8c0', c2:'#4a6078', c3:'#d8e8f8', beak:'#c8902c', eyes:'ring', big:true, metal:true, tailfan:true, wingspan:true, spikes:true, pattern:'checker', acc:'visor' },

    /* ==== ゴースト / はがね 2だんしんか ==== */
    kanabou:     { shape:'mummy', c1:'#9f9fb0', c2:'#5f5f78', c3:'#d8d8e8', eyes:'sharp', metal:true, arms:true },
    ghostarmor:  { shape:'armor', c1:'#8f9fb8', c2:'#4a5a78', c3:'#d0e0f0', eyes:'ring', big:true, metal:true, spikes:true, aura:true, pattern:'checker', acc:'mask' },

    /* ==== ドラゴン / ほのお 2だんしんか ==== */
    ryuuhi:      { shape:'lizard', c1:'#f0a05a', c2:'#b85f2a', c3:'#ffe0b0', eyes:'sharp', horn:true, flame:'small', pattern:'flame' },
    kagenmirage: { shape:'dragon', c1:'#c86a4a', c2:'#7a2a1a', c3:'#ffd0a0', eyes:'ring', big:true, horn:true, flame:'big', aura:true, wingspan:true, pattern:'flame', acc:'mask' },

    /* ==== みず / こおり 2だんしんか ==== */
    kooriuo:     { shape:'fish', c1:'#bfe8f8', c2:'#6fa8c8', c3:'#ffffff', eyes:'dot', bubble:true, pattern:'scale' },
    icerevia:    { shape:'seadragon', c1:'#8fd8f0', c2:'#3f7fa8', c3:'#e8faff', eyes:'ring', big:true, crystal:true, aura:true, pattern:'scale', acc:'gem' },

    /* ==== エスパー / フェアリー 2だんしんか ==== */
    yumemi:      { shape:'star', c1:'#c8e8ff', c2:'#6fa0d0', c3:'#f0faff', eyes:'sleepy', ring:true, pattern:'star' },
    dreamirage:  { shape:'orb', c1:'#d0b0f0', c2:'#8f6ab8', c3:'#f8e8ff', eyes:'sparkle', big:true, ring:true, aura:true, moon:true, acc:'halo', pattern:'star' },

    /* ==== くさ / エスパー 2だんしんか ==== */
    hanami:      { shape:'seed', c1:'#f8b8d0', c2:'#c87a9a', c3:'#fff0f8', eyes:'sparkle', flower:'#ffd7e8', pattern:'star' },
    flowermirage:{ shape:'flower', c1:'#f0a0c8', c2:'#b85f8a', c3:'#fff0f8', eyes:'ring', big:true, aura:true, acc:'flower', pattern:'swirl' },

    /* ==== でんき / はがね 2だんしんか ==== */
    denji:       { shape:'gear', c1:'#f0d060', c2:'#a8902a', c3:'#fff4b0', eyes:'dot', metal:true, pattern:'zigzag' },
    boltmirage:  { shape:'automaton', c1:'#f0c840', c2:'#8a6a1a', c3:'#fff0a0', eyes:'ring', big:true, metal:true, spikes:true, aura:true, acc:'visor', pattern:'checker' },

    /* ==== ベースを 大きく かえた 既存種 ==== */
    steellix:    { shape:'wyrm', c1:'#b8c4d0', c2:'#7f8a9a', c3:'#e0e8f0', eyes:'sharp', metal:true, pattern:'checker' },
    ironwyrm:    { shape:'wyrm', c1:'#9aa8b8', c2:'#5f6a7a', c3:'#d0dce8', eyes:'ring', horn:true, big:true, metal:true, wings:true, aura:true, acc:'sigil', pattern:'scale' },
    monsoon:     { shape:'stormserpent', c1:'#5fb8a8', c2:'#2f7f72', c3:'#d8f5ee', eyes:'sharp', fins:true, pattern:'swirl' },
    monsoonprime:{ shape:'stormserpent', c1:'#3f8fa8', c2:'#1f5f72', c3:'#c8f0f8', eyes:'ring', fins:true, crown:true, big:true, aura:true, pattern:'diamond' },
    hebin:       { shape:'naga', c1:'#a86fc0', c2:'#6f3f8a', c3:'#e8c8f5', eyes:'sharp', hood:true, pattern:'scale' },
    hebinaga:    { shape:'naga', c1:'#8f4fae', c2:'#5f2a7a', c3:'#e8c8ff', eyes:'ring', hood:true, big:true, aura:true, acc:'crown', pattern:'diamond' },
    denkiunagi:  { shape:'thundereel', c1:'#5f8ac8', c2:'#2f4f8a', c3:'#f0e04a', eyes:'sharp', pattern:'zigzag' },
    denkiunagin: { shape:'thundereel', c1:'#4f7ab8', c2:'#1f3f7a', c3:'#fff06a', eyes:'ring', big:true, aura:true, acc:'sigil', pattern:'zigzag' },

    /* ==== 新規 40: 3だんしんか ==== */
    bibiri:      { shape:'sprout', c1:'#d8f07a', c2:'#7aa83a', c3:'#fff8b0', eyes:'sparkle', pattern:'star', acc:'bell' },
    denkisou:    { shape:'treant', c1:'#8fd06a', c2:'#3f8a4a', c3:'#fff0a0', eyes:'sharp', big:true, flower:'#ffe04a', pattern:'zigzag', acc:'sigil' },
    raikouju:    { shape:'treant', c1:'#5fa85a', c2:'#2a6a3a', c3:'#fff2a0', eyes:'ring', big:true, aura:true, acc:'crown', pattern:'zigzag' },
    kajiba:      { shape:'lizard', c1:'#f0a05a', c2:'#b85f2a', c3:'#ffe0b0', eyes:'sharp', flame:'small', pattern:'flame' },
    kouba:       { shape:'bear', c1:'#c88a5a', c2:'#7a4a2a', c3:'#f0d0a8', eyes:'sharp', big:true, metal:true, pattern:'stripe', acc:'collar' },
    haganeou:    { shape:'golem', c1:'#b8a878', c2:'#6f5a3a', c3:'#ffe08a', eyes:'ring', big:true, metal:true, aura:true, spikes:true, pattern:'diamond', acc:'crown' },
    tsuchimomo:  { shape:'seed', c1:'#f0c8a0', c2:'#a87a5a', c3:'#ffe8d0', eyes:'sleepy', pattern:'spots', acc:'flower' },
    sabakuri:    { shape:'flower', c1:'#e8c890', c2:'#a8864a', c3:'#fff0d0', eyes:'sparkle', big:true, flower:'#ffd7e8', pattern:'star', acc:'flower' },
    daichihime:  { shape:'deer', c1:'#f0d8b0', c2:'#b88a5a', c3:'#fff8e0', eyes:'ring', big:true, antlers:true, aura:true, pattern:'diamond', acc:'crown' },
    dokukiba:    { shape:'scorpion', c1:'#b8a85a', c2:'#6f5a2a', c3:'#f0e08a', eyes:'sharp', pattern:'spots' },
    dokuhagane:  { shape:'scorpion', c1:'#8f9a6a', c2:'#4a5a3a', c3:'#d8e8a0', eyes:'sharp', big:true, metal:true, spikes:true, pattern:'checker' },
    venomgear:   { shape:'automaton', c1:'#8f9a5a', c2:'#4a5a2a', c3:'#e8f0a0', eyes:'ring', big:true, metal:true, aura:true, acc:'mask', pattern:'swirl' },
    yomibito:    { shape:'orb', c1:'#b8a8f0', c2:'#6f5aa8', c3:'#f0e8ff', eyes:'sleepy', ring:true, pattern:'star' },
    kurayami:    { shape:'ghost', c1:'#7a6aa8', c2:'#3a2f5f', c3:'#c8b8e8', eyes:'sharp', big:true, arms:true, pattern:'swirl' },
    yominoou:    { shape:'ghost', c1:'#5f4f8a', c2:'#2a1f4a', c3:'#c8b0f0', eyes:'ring', big:true, aura:true, arms:true, acc:'crown', pattern:'patch' },
    denkimushi:  { shape:'worm', c1:'#d8f06a', c2:'#7a9a2a', c3:'#fff8a0', eyes:'dot', pattern:'zigzag' },
    jiraibachi:  { shape:'mantis', c1:'#c8d85a', c2:'#6f8a2a', c3:'#fff0a0', eyes:'sharp', big:true, wings:true, pattern:'stripe' },
    raijinmoth:  { shape:'moth', c1:'#e8e06a', c2:'#8f7a2a', c3:'#fff8c0', eyes:'ring', big:true, wings:true, aura:true, pattern:'zigzag', acc:'sigil' },
    kooriryuu:   { shape:'dragon', c1:'#bfe8f8', c2:'#6fa8c8', c3:'#ffffff', eyes:'sharp', small:true, horn:true, pattern:'scale' },
    hyourin:     { shape:'dragon', c1:'#9fd8f0', c2:'#4f8fb8', c3:'#e8faff', eyes:'sharp', big:true, horn:true, wings:true, crystal:true, pattern:'diamond' },
    hyougaryuu:  { shape:'dragon', c1:'#7fc8e8', c2:'#3f7fa8', c3:'#e0f8ff', eyes:'ring', big:true, horn:true, wings:true, aura:true, crystal:true, acc:'crown', pattern:'scale' },
    tsubakaze:   { shape:'bird', c1:'#c8d8f0', c2:'#6f8fb8', c3:'#f0f8ff', beak:'#f2b03c', eyes:'sharp', tailfan:true, pattern:'stripe' },
    sunakaze:    { shape:'griffin', c1:'#e8d0a0', c2:'#a87a4a', c3:'#fff8e0', beak:'#f2b03c', eyes:'sharp', big:true, wings:true, pattern:'spots' },
    arashitaka:  { shape:'griffin', c1:'#d8b878', c2:'#8f6a3a', c3:'#fff0d0', beak:'#f2b03c', eyes:'ring', big:true, wings:true, aura:true, acc:'crown', pattern:'diamond' },

    /* ==== 新規 40: 2だんしんか ==== */
    ishiden:     { shape:'rock', c1:'#a8a890', c2:'#6f6f5a', c3:'#e8e8c8', eyes:'dot', pattern:'zigzag' },
    ganrai:      { shape:'golem', c1:'#b0a888', c2:'#6f6a4a', c3:'#fff0a0', eyes:'ring', big:true, metal:true, spikes:true, pattern:'zigzag', acc:'sigil' },
    kusabine:    { shape:'cactus', c1:'#a8c86a', c2:'#5f8a3a', c3:'#e8f5b0', eyes:'sleepy', pattern:'stripe' },
    haganelea:   { shape:'treant', c1:'#8fbf7a', c2:'#4a7a4a', c3:'#d8f0c0', eyes:'sharp', big:true, metal:true, spikes:true, pattern:'checker', acc:'sigil' },
    kooribane:   { shape:'snowball', c1:'#dff4ff', c2:'#9fc8e0', c3:'#ffffff', eyes:'sparkle', crystal:true, pattern:'diamond' },
    hyougane:    { shape:'golem', c1:'#bfe0f0', c2:'#6f9ab8', c3:'#ffffff', eyes:'ring', big:true, metal:true, crystal:true, spikes:true, pattern:'diamond' },
    kobushimaru: { shape:'fighter', c1:'#e8b080', c2:'#a86a3a', c3:'#ffe8c8', eyes:'sharp', acc:'bandana' },
    seikenshi:   { shape:'fighter', c1:'#f0d090', c2:'#a8863a', c3:'#fff8d0', eyes:'ring', big:true, aura:true, steel:true, acc:'crown', pattern:'diamond' },
    dokume:      { shape:'jelly', c1:'#c8a8e0', c2:'#7a5a9a', c3:'#f0e0ff', eyes:'sleepy', pattern:'spots' },
    psychodoku:  { shape:'orb', c1:'#b88fd8', c2:'#6f4a8a', c3:'#f8e8ff', eyes:'ring', big:true, aura:true, ring:true, moon:true, pattern:'swirl' },
    tsuchibou:   { shape:'mole', c1:'#b8a888', c2:'#6f5a44', c3:'#e8d8b8', eyes:'dot', pattern:'patch' },
    meidou:      { shape:'ghost', c1:'#a898b8', c2:'#5f4f6f', c3:'#e8d8f0', eyes:'ring', big:true, arms:true, aura:true, pattern:'swirl' },
    tsuchimaru:  { shape:'mole', c1:'#c8b090', c2:'#8a6a4a', c3:'#f0e0c0', eyes:'sleepy', pattern:'spots' },
    daichimaru:  { shape:'bear', c1:'#c8a878', c2:'#7a5a3a', c3:'#f0e0b8', eyes:'ring', big:true, arms:true, spikes:true, aura:true, pattern:'scale' },
    kokuryuu:    { shape:'lizard', c1:'#6f5a8a', c2:'#3a2a4a', c3:'#c8b0e0', eyes:'sharp', horn:true, pattern:'flame' },
    ankokuryuu:  { shape:'hydra', c1:'#4f3a6a', c2:'#24183a', c3:'#b8a0d8', eyes:'ring', big:true, aura:true, wings:true, pattern:'flame', acc:'mask' },
  };

  /* しんかで つくられた かりの ART を すてて、専用 ART に いれかえる */
  for (const id of Object.keys(M)) {
    delete ART[id];
    ART[id] = M[id];
  }
})();
