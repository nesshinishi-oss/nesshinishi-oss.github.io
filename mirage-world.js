/* ============================================================
   パチモン — 幻影諸島 (ミラージュ アーキペラゴ) ワールド
   game.js の よみこみ後に 実行され、マップ データを おぎなう。
   ここで つかう ざひょうは すべて かくだい後の 最終ざひょう。
   ============================================================ */
'use strict';

(function () {
  /* ---------- しまの かたち / ゾーン ---------- */
  const ZONES = [
    { zone:'mirageport',  x:286, y:122, rx:24, ry:18 },
    { zone:'prismfields', x:318, y:108, rx:26, ry:20 },
    { zone:'glassbay',    x:332, y:146, rx:26, ry:18 },
    { zone:'venomwood',   x:364, y:112, rx:26, ry:20 },
    { zone:'starfall',    x:352, y:78,  rx:22, ry:16 },
    { zone:'ironworks',   x:388, y:148, rx:26, ry:18 },
    { zone:'voidmarsh',   x:406, y:86,  rx:24, ry:17 },
    { zone:'colossus',    x:432, y:124, rx:26, ry:19 },
    { zone:'phantomcity', x:452, y:80,  rx:24, ry:18 },
    { zone:'mirrorlake',  x:486, y:116, rx:24, ry:17 },
    { zone:'dragonpeak',  x:500, y:72,  rx:24, ry:18 },
    { zone:'elitegate',   x:500, y:152, rx:22, ry:16 },
  ];
  for (const z of ZONES) {
    ISLAND.push({ x:z.x, y:z.y, rx:z.rx, ry:z.ry });
    REGIONS.push({ zone:z.zone, x:z.x, y:z.y, rx:z.rx, ry:z.ry });
  }

  /* ---------- 草むら (エンカウント ゾーン) ---------- */
  const PATCH_DEFS = [
    ['mirageport', [[274,120,6,4],[278,116,4,3],[290,118,4,3],[301,126,5,3]]],
    ['prismfields', [[306,104,5,4],[318,96,5,3],[328,110,4,4]]],
    ['glassbay', [[329,145,6,4],[322,146,5,3],[338,150,4,3],[328,134,4,3]]],
    ['venomwood', [[353,123,5,4],[354,108,5,4],[366,116,5,4],[374,100,4,3],[368,113,6,3]]],
    ['starfall', [[342,74,5,3],[354,84,4,3],[347,81,5,3],[343,86,3,3]]],
    ['ironworks', [[378,146,5,3],[392,150,4,3],[396,138,4,3],[371,138,5,3]]],
    ['voidmarsh', [[392,85,5,4],[416,85,5,4],[410,90,4,3],[414,89,5,3],[398,86,3,3]]],
    ['colossus', [[444,122,6,4],[420,124,5,3],[432,132,4,3],[440,114,4,3]]],
    ['phantomcity', [[440,76,5,4],[454,86,4,3],[440,89,6,3],[462,88,4,4]]],
    ['mirrorlake', [[497,124,5,4],[481,125,4,3],[474,114,5,3],[469,122,5,3],[481,128,3,3]]],
    ['dragonpeak', [[489,74,6,4],[488,68,5,3],[502,82,4,3],[508,64,4,3],[493,82,3,3],[512,70,3,3]]],
    ['elitegate', [[492,150,4,3],[504,156,4,3],[486,156,5,3],[508,156,3,3]]],
  ];
  for (const [zone, list] of PATCH_DEFS) {
    for (const [x, y, w, h] of list) PATCHES.push({ zone, x, y, w, h });
  }

  /* ---------- みずべの 陆桥 (しまの すきまを つなぐ) ---------- */
  BRIDGES.push(
    { x:296, y:110, w:26, h:16 },
    { x:318, y:116, w:16, h:26 },
    { x:330, y:104, w:36, h:14 },
    { x:346, y:84,  w:12, h:26 },
    { x:362, y:116, w:42, h:22 },
    { x:380, y:134, w:16, h:16 },
    { x:398, y:92,  w:22, h:22 },
    { x:402, y:118, w:40, h:20 },
    { x:420, y:96,  w:36, h:22 },
    { x:438, y:92,  w:28, h:22 },
    { x:456, y:100, w:40, h:22 },
    { x:474, y:94,  w:38, h:30 },
    { x:484, y:128, w:32, h:28 },
  );

  /* ---------- みち ---------- */
  const PATHS_ADD = [
    /* 港 → プリズム草原 → ガラスの入り江 */
    [[286,132],[292,126],[300,118],[310,112],[318,112],[326,118],[330,132],[332,142]],
    /* プリズム草原 → ベノム霧林 */
    [[318,112],[334,108],[350,108],[364,112]],
    /* ベノム霧林 → 星降りの丘 */
    [[364,112],[358,98],[352,88],[352,82]],
    /* ベノム霧林 → 錆鉄の工場 */
    [[364,112],[372,124],[382,138],[388,146]],
    /* 錆鉄の工場 → 闘技の巨蛋 */
    [[388,146],[404,140],[420,132],[432,128]],
    /* 闘技の巨蛋 → 幻影の都 */
    [[432,128],[440,114],[446,100],[452,92]],
    /* ベノム霧林 → 虚ろの湿原 */
    [[364,112],[380,102],[394,92],[406,88]],
    /* 幻影の都 → 鏡の湖 → 竜骨の霊峰 */
    [[452,92],[464,100],[476,108],[486,114]],
    [[486,114],[492,96],[496,84],[500,76]],
    /* 鏡の湖 → 四天王の門 */
    [[486,114],[492,132],[496,142],[500,148]],
    /* 港の フェリー */
    [[286,132],[292,132],[298,130]],
    /* たてもの への みち */
    [[280,116],[286,120],[286,124]],
    [[294,116],[292,122],[290,126]],
    [[318,112],[316,106],[314,105]],
    [[332,142],[330,142],[328,142]],
    [[332,142],[338,144],[342,148]],
    [[364,112],[360,108],[354,108]],
    [[364,112],[370,108],[374,108]],
    [[352,82],[352,78],[348,77],[346,76]],
    [[388,146],[382,146],[378,146]],
    [[388,146],[394,146],[396,146]],
    [[406,88],[402,86],[400,84]],
    [[432,128],[428,124],[422,122]],
    [[432,128],[438,124],[442,122]],
    [[452,92],[448,84],[442,78]],
    [[452,92],[458,84],[464,78]],
    [[486,114],[480,114],[476,114]],
    [[500,76],[496,72],[490,70]],
    [[500,76],[506,72],[510,70]],
    /* あたらしい パチマート への みち */
    [[342,147],[346,147],[350,147]],
    [[346,107],[350,107],[352,107]],
    [[378,145],[382,145],[386,145]],
    [[422,121],[426,121],[430,121]],
    [[442,77],[446,77],[450,77]],
    [[490,69],[494,69],[498,69]],
    [[500,148],[500,148]],
    /* パチもん とう の ふなつきば */
    [[198,171],[198,177],[198,180]],
  ];
  for (const p of PATHS_ADD) PATHS.push(p);

  /* ---------- たてもの ---------- */
  BUILDINGS.push(
    { x:278, y:112, w:5, h:3, type:'center', name:'ミラージュ港 パチモンセンター' },
    { x:292, y:112, w:5, h:3, type:'shop',   name:'ミラージュ港 パチマート' },
    { x:312, y:100, w:5, h:3, type:'center', name:'プリズム草原 パチモンセンター' },
    { x:326, y:138, w:5, h:3, type:'gym', gymId:'sky', name:'そらのジム' },
    { x:340, y:144, w:5, h:3, type:'center', name:'ガラスの入り江 パチモンセンター' },
    { x:352, y:104, w:5, h:3, type:'center', name:'ベノム霧林 パチモンセンター' },
    { x:372, y:104, w:5, h:3, type:'gym', gymId:'venom', name:'どくのジム' },
    { x:344, y:72,  w:5, h:3, type:'center', name:'星降りの丘 パチモンセンター' },
    { x:376, y:142, w:5, h:3, type:'center', name:'錆鉄の工場 パチモンセンター' },
    { x:394, y:142, w:5, h:3, type:'gym', gymId:'iron', name:'はがねのジム' },
    { x:398, y:80,  w:5, h:3, type:'center', name:'虚ろの湿原 パチモンセンター' },
    { x:420, y:118, w:5, h:3, type:'center', name:'闘技の巨蛋 パチモンセンター' },
    { x:440, y:118, w:5, h:3, type:'gym', gymId:'combat', name:'かくとうのジム' },
    { x:440, y:74,  w:5, h:3, type:'center', name:'幻影の都 パチモンセンター' },
    { x:462, y:74,  w:5, h:3, type:'gym', gymId:'phantom', name:'まぼろしのジム' },
    { x:474, y:110, w:5, h:3, type:'center', name:'鏡の湖 パチモンセンター' },
    { x:488, y:66,  w:5, h:3, type:'center', name:'竜骨の霊峰 パチモンセンター' },
    { x:508, y:66,  w:5, h:3, type:'gym', gymId:'dragon', name:'りゅうのジム' },
    /* ジムの ある ゾーンに パチマートを 1つずつ */
    { x:348, y:144, w:5, h:3, type:'shop', name:'ガラスの入り江 パチマート' },
    { x:344, y:104, w:5, h:3, type:'shop', name:'ベノム霧林 パチマート' },
    { x:384, y:142, w:5, h:3, type:'shop', name:'錆鉄の工場 パチマート' },
    { x:428, y:118, w:5, h:3, type:'shop', name:'闘技の巨蛋 パチマート' },
    { x:448, y:74,  w:5, h:3, type:'shop', name:'幻影の都 パチマート' },
    { x:496, y:66,  w:5, h:3, type:'shop', name:'竜骨の霊峰 パチマート' },
    { x:496, y:144, w:5, h:3, type:'elite', name:'四天王の間' },
  );

  /* ---------- NPC ---------- */
  const C = {
    ferry:  { cap:'#2f6f9e', jacket:'#3f6fa5', pack:'#d8e8f0', skin:'#ffd9b8', hair:'#2c2c34' },
    guide:  { cap:'#ffd23e', jacket:'#4a559e', pack:'#fff', skin:'#ffe0c2', hair:'#3a2c1c' },
    ranger: { cap:'#4f9e55', jacket:'#3f7a44', pack:'#c8e8b0', skin:'#e8c8a0', hair:'#3a2c1c' },
    diver:  { cap:'#4aa3df', jacket:'#2f6f9e', pack:'#d8e8f0', skin:'#ffd9b8', hair:'#2c2c34' },
    alchem: { cap:'#a05fa8', jacket:'#6f3f7a', pack:'#e8d8f0', skin:'#ffe0c2', hair:'#2c2c34' },
    eng:    { cap:'#8f9fb0', jacket:'#5f6f80', pack:'#d8e0e8', skin:'#e8c8a0', hair:'#3a2c1c' },
    gladi:  { cap:'#c0504d', jacket:'#8a2f2c', pack:'#f0d0a8', skin:'#e8c8a0', hair:'#2c2c34' },
    medium: { cap:'#7b5ea7', jacket:'#4a3570', pack:'#2c2340', skin:'#e8c8a0', hair:'#1f1a33' },
    dragon: { cap:'#6b4fd8', jacket:'#4a35a5', pack:'#c9b2ea', skin:'#ffe0c2', hair:'#2c2c34' },
    elite:  { cap:'#ffd23e', jacket:'#20242e', pack:'#ffd23e', skin:'#ffe0c2', hair:'#2c2c34' },
  };

  NPCS.push(
    { id:'ferry_old', x:200, y:180, name:'ふなのり', ferry:{ to:{ x:296, y:132 }, destName:'幻影諸島', dir:'down' }, colors:C.ferry },
    { id:'ferry_mirage', x:292, y:132, name:'ふなのり', ferry:{ back:true, to:{ x:202, y:180 }, destName:'パチもん とう', dir:'down' }, colors:C.ferry },
    { id:'guide_m1', x:300, y:114, name:'みちあんない', guide:true, colors:C.guide },
    { id:'mirage_ranger', x:312, y:120, name:'しまの レンジャー', trainer:'mirage_ranger', colors:C.ranger },
    { id:'mirage_diver', x:326, y:148, name:'うみの ダイバー', trainer:'mirage_diver', colors:C.diver },
    { id:'guide_m2', x:352, y:110, name:'みちあんない', guide:true, colors:C.guide },
    { id:'mirage_alchemist', x:358, y:116, name:'ベノムの けんきゅうしゃ', trainer:'mirage_alchemist', colors:C.alchem },
    { id:'mirage_engineer', x:384, y:148, name:'こうじょうの ぎし', trainer:'mirage_engineer', colors:C.eng },
    { id:'guide_m3', x:438, y:128, name:'みちあんない', guide:true, colors:C.guide },
    { id:'mirage_gladiator', x:428, y:130, name:'闘技の けんし', trainer:'mirage_gladiator', colors:C.gladi },
    { id:'mirage_medium', x:452, y:90, name:'幻影の れいのう', trainer:'mirage_medium', colors:C.medium },
    { id:'guide_m4', x:490, y:112, name:'みちあんない', guide:true, colors:C.guide },
    { id:'mirage_dragonrider', x:500, y:84, name:'りゅうの きし', trainer:'mirage_dragonrider', colors:C.dragon },
    { id:'mirage_eliteguard', x:504, y:150, name:'四天王の 番人', trainer:'mirage_eliteguard', colors:C.elite },
  );

  /* ---------- かんばん ---------- */
  SIGNS.push(
    { x:286, y:120, text:'ミラージュ港\n← パチもん とう / ↑ プリズム草原' },
    { x:326, y:134, text:'↑ そらのジム\nひこうタイプの ジムリーダー ソラハ' },
    { x:368, y:110, text:'ベノム霧林\n→ どくのジム / ↓ 錆鉄の工場' },
    { x:392, y:136, text:'錆鉄の工場\n→ はがねのジム' },
    { x:436, y:122, text:'闘技の巨蛋\n↑ 幻影の都 / → 鏡の湖' },
    { x:456, y:84,  text:'幻影の都\n↑ ゴーストのジム / → 鏡の湖' },
    { x:504, y:84,  text:'竜骨の霊峰\n↑ りゅうのジム / ↓ 四天王の門' },
    { x:500, y:156, text:'四天王の門\n12この バッジが ひつよう' },
    { x:198, y:176, text:'ミラージュ港 ゆき フェリー\nチャンピオンを こえた ものだけが のれる' },
  );

  /* ---------- かくしアイテム ---------- */
  HIDDEN_ITEMS.push(
    { x:304, y:124, item:'pachiball' },
    { x:340, y:152, item:'hyperpotion' },
    { x:360, y:120, item:'fullrestore' },
    { x:396, y:146, item:'maxrevive' },
    { x:444, y:130, item:'hyperball' },
    { x:486, y:108, item:'hyperpotion' },
    { x:506, y:90,  item:'maxrevive' },
    { x:352, y:90,  item:'pachiball' },
  );

  /* ---------- いけ ---------- */
  LAKES.push(
    { x:342, y:156, rx:5.5, ry:3.0 },
    { x:410, y:94,  rx:4.5, ry:2.6 },
    { x:490, y:124, rx:6.0, ry:3.2 },
  );

  /* ---------- ゾーンの けしき ---------- */
  const themes = {
    mirageport: {
      ground:['#74c8b8','#6abdad'], detail:'#9ee8d8', groundMotif:'grass',
      path:['#e8dcc0','#ded2b4'], pathMotif:'cobble', pathLine:'#c4b48c',
      tall:['#4fae9a','#3f8f80'], tallStyle:'blades',
      tree:'palm', leaf:['#3fb89a','#2f9a80','#7fe0c8'], trunk:'#8a6a4a',
      rock:'riverrock', rockCol:['#8fb8b0','#bfe0d8'],
      flower:'shell', flowerCol:['#ffe0b0','#ffb08a','#fff4e0'],
      ledge:['#a88a5c','#8a6a4a'], ledgeTop:'#6abdad', gate:'#ffd23e',
      accent:'#7fe8d8', ambient:'seabreeze',
    },
    prismfields: {
      ground:['#8fd07a','#84c86e'], detail:'#b8e8a0', groundMotif:'grass',
      path:['#dcc8a0','#d2be96'], pathMotif:'dirt', pathLine:'#bfa676',
      tall:['#5fb85f','#4a9e4a'], tallStyle:'blades',
      tree:'broadleaf', leaf:['#4fb86a','#3a9a55','#8fe0a0'], trunk:'#6b4a2f',
      rock:'boulder', rockCol:['#a0a890','#c8d0b8'],
      flower:'daisy', flowerCol:['#ffffff','#ffd7e8','#a8d8ff'],
      ledge:['#a8835c','#8a6a4a'], ledgeTop:'#84c86e', gate:'#ffd23e',
      accent:'#c8f0a0', ambient:'petals',
    },
    glassbay: {
      ground:['#f0e0b0','#e8d8a4'], detail:'#fff4d0', groundMotif:'sand',
      path:['#f4ecc8','#ece4bc'], pathMotif:'sand', pathLine:'#d8c890',
      tall:['#7fc8b0','#5fa890'], tallStyle:'reed',
      tree:'palm', leaf:['#4fc8a0','#3fa880','#8fe8c8'], trunk:'#b08a5a',
      rock:'searock', rockCol:['#a8c8c0','#d0e8e0'],
      flower:'shell', flowerCol:['#ffe0c8','#ffb8a0','#ffffff'],
      ledge:['#c8a878','#a88a5c'], ledgeTop:'#e8d8a4', gate:'#ffd23e',
      accent:'#8fe8ff', ambient:'spray',
    },
    venomwood: {
      ground:['#6a8a5a','#5f7f50'], detail:'#8fb87a', groundMotif:'moss',
      path:['#6f5f4a','#65563f'], pathMotif:'moss', pathLine:'#52452f',
      tall:['#4a7a4a','#3a6638'], tallStyle:'fern',
      tree:'willow', leaf:['#6f8a4a','#4f6a3a','#9fb86a'], trunk:'#4a3a2a',
      rock:'mossy', rockCol:['#6f7a5a','#93a07a'],
      flower:'glowshroom', flowerCol:['#c8ffa0','#8fe070','#ffffff'],
      ledge:['#5a4a32','#4a3a28'], ledgeTop:'#5f7f50', gate:'#ffd23e',
      accent:'#b8ff8a', ambient:'spores',
    },
    starfall: {
      ground:['#8a9ac8','#7f8fbd'], detail:'#b8c8f0', groundMotif:'grass',
      path:['#b8b0d0','#aea6c8'], pathMotif:'gravel', pathLine:'#8f88a8',
      tall:['#6a7ab8','#5668a0'], tallStyle:'blades',
      tree:'pine', leaf:['#6a7ab8','#4f5f98','#c8d8ff'], trunk:'#4a4a6a',
      rock:'stormrock', rockCol:['#8f9ac8','#b8c8f0'],
      flower:'boltbloom', flowerCol:['#fff0a0','#ffd23e','#ffffff'],
      ledge:['#7a6a8a','#5f5070'], ledgeTop:'#7f8fbd', gate:'#ffd23e',
      accent:'#d8e8ff', ambient:'goldmotes',
    },
    ironworks: {
      ground:['#8f8f88','#84847d'], detail:'#b0b0a8', groundMotif:'stone',
      path:['#b8ae9c','#aa9f8d'], pathMotif:'gravel', pathLine:'#8f8574',
      tall:['#8a7a52','#75683f'], tallStyle:'dry',
      tree:'dead', leaf:['#7a8060','#5f6548','#9aa07a'], trunk:'#6b5a46',
      rock:'ore', rockCol:['#8f9aa8','#b8c8d8'],
      flower:'crystal', flowerCol:['#8ad8ff','#c8f0ff','#ffffff'],
      ledge:['#7a7a6a','#5f5f50'], ledgeTop:'#84847d', gate:'#ffd23e',
      accent:'#ffb05c', ambient:'dust',
    },
    voidmarsh: {
      ground:['#5a7a6a','#4f6a5f'], detail:'#7fa890', groundMotif:'swamp',
      path:['#5a5f4a','#52563f'], pathMotif:'moss', pathLine:'#45482f',
      tall:['#4a7a6a','#3a5f55'], tallStyle:'reed',
      tree:'willow', leaf:['#4f6a5a','#3a5044','#7f9a88'], trunk:'#3f3a2f',
      rock:'mossy', rockCol:['#5f6a5a','#7f8a7a'],
      flower:'glowshroom', flowerCol:['#8fffd0','#5fe0b0','#ffffff'],
      ledge:['#4a4a3a','#3a3a2e'], ledgeTop:'#4f6a5f', gate:'#ffd23e',
      accent:'#8fffc0', ambient:'fireflies',
    },
    colossus: {
      ground:['#c0a888','#b59d7d'], detail:'#d8c4a8', groundMotif:'canyon',
      path:['#c8b490','#bfaa86'], pathMotif:'gravel', pathLine:'#a89070',
      tall:['#8a7a52','#75683f'], tallStyle:'dry',
      tree:'dead', leaf:['#8a8060','#6f6548','#a89a7a'], trunk:'#6b5a46',
      rock:'sandstone', rockCol:['#c8a878','#e0c8a0'],
      flower:'lavavent', flowerCol:['#ff9a5c','#ffd27a','#fff0c0'],
      ledge:['#a88a5c','#8a6a4a'], ledgeTop:'#b59d7d', gate:'#ffd23e',
      accent:'#ff9a5c', ambient:'dust',
    },
    phantomcity: {
      ground:['#6f5f8a','#66577f'], detail:'#a890c8', groundMotif:'tile',
      path:['#8f7fa8','#85759e'], pathMotif:'tile', pathLine:'#6f5f88',
      tall:['#5f4f7a','#4f3f68'], tallStyle:'blades',
      tree:'willow', leaf:['#7a5f9a','#5f4a7a','#b8a0d8'], trunk:'#4a3a5a',
      rock:'column', rockCol:['#8f7fa8','#b8a8d0'],
      flower:'rune', flowerCol:['#d8b8ff','#a88fd8','#ffffff'],
      ledge:['#6a5a7a','#564868'], ledgeTop:'#66577f', gate:'#ffd23e',
      accent:'#d8b8ff', ambient:'goldmotes',
    },
    mirrorlake: {
      ground:['#7fb8b8','#74adad'], detail:'#a8e0e0', groundMotif:'wet',
      path:['#c8d8d8','#bed0d0'], pathMotif:'snow', pathLine:'#a0b8b8',
      tall:['#5f9a9a','#4f8888'], tallStyle:'reed',
      tree:'willow', leaf:['#5fb8a8','#4a9a8a','#a8e8d8'], trunk:'#6a5a4a',
      rock:'wetrock', rockCol:['#8fb8b8','#c0e0e0'],
      flower:'lotus', flowerCol:['#ffc8e0','#a8e0ff','#fff0f8'],
      ledge:['#8a7a6a','#6f6254'], ledgeTop:'#74adad', gate:'#ffd23e',
      accent:'#bff0ff', ambient:'spray',
    },
    dragonpeak: {
      ground:['#d8e8f0','#cfe0ea'], detail:'#ffffff', groundMotif:'snow',
      path:['#e8f4f8','#dfeef4'], pathMotif:'snow', pathLine:'#b8d0dc',
      tall:['#9fc8c0','#8ab8b0'], tallStyle:'dry',
      tree:'pine', leaf:['#5f8a8a','#4a7070','#c8f0f0'], trunk:'#4a3f3a',
      rock:'snowrock', rockCol:['#b8d0dc','#e8f8ff'],
      flower:'snowflake', flowerCol:['#ffffff','#c8f0ff','#8fd8f0'],
      ledge:['#a0b8c0','#8aa0aa'], ledgeTop:'#cfe0ea', gate:'#ffd23e',
      accent:'#bff0ff', ambient:'snow',
    },
    elitegate: {
      ground:['#5f5a6a','#56515f'], detail:'#8f88a0', groundMotif:'stone',
      path:['#8f88a0','#857e96'], pathMotif:'tile', pathLine:'#6f6880',
      tall:['#5a5468','#4a4558'], tallStyle:'blades',
      tree:'dead', leaf:['#7a7088','#5f566a','#a89ab8'], trunk:'#4a4452',
      rock:'column', rockCol:['#8f88a0','#c0b8d0'],
      flower:'rune', flowerCol:['#ffd23e','#c8a82a','#fff4c0'],
      ledge:['#6a6070','#554c5a'], ledgeTop:'#56515f', gate:'#ffd23e',
      accent:'#ffd23e', ambient:'goldmotes',
    },
  };
  Object.assign(ZONE_THEMES, themes);

  /* ---------- バッジ ゲート ---------- */
  Object.assign(ZONE_REQ, {
    mirageport: 6,
    prismfields: 6,
    glassbay: 6,
    venomwood: 7,
    starfall: 7,
    ironworks: 8,
    voidmarsh: 8,
    colossus: 9,
    phantomcity: 10,
    mirrorlake: 10,
    dragonpeak: 11,
    elitegate: 12,
  });
})();

/* ワールドマップ用 (drawWorldMap から よみこむ) */
var MIRAGE_MAP_LABELS = [
  ['ミラージュ港', 286, 134], ['プリズム草原', 318, 100], ['ガラスの入り江', 332, 154],
  ['ベノム霧林', 364, 118], ['星降りの丘', 352, 74], ['錆鉄の工場', 388, 156],
  ['虚ろの湿原', 406, 80], ['闘技の巨蛋', 432, 136], ['幻影の都', 446, 92],
  ['鏡の湖', 486, 126], ['竜骨の霊峰', 500, 52], ['四天王の門', 500, 162],
];
var MIRAGE_GYM_MARKERS = [
  ['sky', 328, 136], ['venom', 374, 102], ['iron', 396, 140],
  ['combat', 442, 116], ['phantom', 464, 72], ['dragon', 510, 64],
];
