/* ============================================================
   パチモン — 幻影諸島 (ミラージュ アーキペラゴ) データ
   パチローを たおした あとへ すすむ、第2の しま。
   ・6つの ジム (ひこう / どく / はがね / かくとう / ゴースト / ドラゴン)
   ・四天王 4人 れんぞく バトル
   ・60しゅ の あたらしい パチモン (すべて しんかライン つき)
   ============================================================ */
'use strict';

/* ---------- あたらしい とくせい (26) ---------- */
Object.assign(ABILITIES, {
  flamebody:   { name:'ほのおのからだ', desc:'さわられた ときに 30%の かくりつで やけどさせる。' },
  poisonpoint: { name:'どくのトゲ',     desc:'さわられた ときに 30%の かくりつで どくを あたえる。' },
  effectspore: { name:'ほうし',         desc:'さわられた ときに 30%の かくりつで ねむり・どく・まひの どれかに する。' },
  ironbarbs:   { name:'てつのトゲ',     desc:'さわってきた あいてに さいだい HPの 1/8 の ダメージを あたえる。' },
  defiant:     { name:'まけんき',       desc:'あいてに のうりょくを さげられると こうげきが 2だんかい あがる。' },
  competitive: { name:'かちき',         desc:'あいてに のうりょくを さげられると とくこうが 2だんかい あがる。' },
  infiltrator: { name:'すりぬけ',       desc:'あいての かべや みがわりを むしして わざを あてる。' },
  moldbreaker: { name:'かたやぶり',     desc:'あいての とくせいを むしして わざを あてる。' },
  scrappy:     { name:'きもったま',     desc:'ノーマル・かくとうタイプの わざで ゴーストに あたる。' },
  stormdrain:  { name:'よびみず',       desc:'みずタイプの わざを うけとめて とくこうを 1だんかい あげる。' },
  lightningrod:{ name:'ひらいしん',     desc:'でんきタイプの わざを うけとめて とくこうを 1だんかい あげる。' },
  sapsipper:   { name:'そうしょく',     desc:'くさタイプの わざを うけとめて こうげきを 1だんかい あげる。' },
  flashfire:   { name:'もらいび',       desc:'ほのおタイプの わざを うけとめて、ほのおわざが つよくなる。' },
  waterabsorb: { name:'ちょすい',       desc:'みずタイプの わざを うけとめて HPを 1/4 かいふくする。' },
  voltabsorb:  { name:'ちくでん',       desc:'でんきタイプの わざを うけとめて HPを 1/4 かいふくする。' },
  dryskin:     { name:'かんそうはだ',   desc:'みずを うけとめて かいふくする。ほのおの ダメージが ふえる。' },
  heatproof:   { name:'たいねつ',       desc:'ほのおタイプの わざの ダメージを はんぶんに する。' },
  filter:      { name:'フィルター',     desc:'こうかばつぐんの ダメージを 0.75ばい に する。' },
  tintedlens:  { name:'いろめがね',     desc:'いまひとつの ダメージを 2ばい に する。' },
  adaptability:{ name:'てきおうりょく', desc:'タイプ一致の わざの いりょくが 2ばい に なる。' },
  sheerforce:  { name:'ちからずく',     desc:'ついかこうかの ある わざの いりょくが 1.3ばい。ついかこうかは なくなる。' },
  reckless:    { name:'すてみ',         desc:'はんどうの ある わざの いりょくが 1.2ばい に なる。' },
  ironfist:    { name:'てつのこぶし',   desc:'パンチの わざの いりょくが 1.2ばい に なる。' },
  strongjaw:   { name:'がんじょうあご', desc:'かみつきの わざの いりょくが 1.5ばい に なる。' },
  toughclaws:  { name:'かたいツメ',     desc:'さわる わざの いりょくが 1.3ばい に なる。' },
  prankster:   { name:'いたずらごころ', desc:'へんかわざを さきに だせる。' },
});

/* ---------- あたらしい わざ (141) ---------- */
Object.assign(MOVES, {
  /* ノーマル (8) */
  mirageclaw:   { name:'げんえいづめ', type:'normal', cat:'phys', power:70, acc:100, pp:20, contact:true, secondary:{ chance:0.3, stat:'atk', stages:-1 } },
  prismtackle:  { name:'プリズムタックル', type:'normal', cat:'phys', power:90, acc:100, pp:15, contact:true, secondary:{ chance:0.2, stat:'spe', stages:-1 } },
  starfall:     { name:'スターフォール', type:'normal', cat:'phys', power:100, acc:90, pp:10, secondary:{ chance:0.2, flinch:true } },
  miragehowl:   { name:'げんえいのさけび', type:'normal', cat:'status', power:0, acc:null, pp:15, effect:{ kind:'stat2', target:'self', stats:[['atk',1],['spe',1]] } },
  miragebeam:   { name:'ミラージュビーム', type:'normal', cat:'spec', power:80, acc:100, pp:15, secondary:{ chance:0.2, stat:'acc', stages:-1 } },
  restorelight: { name:'かいふくのひかり', type:'normal', cat:'status', power:0, acc:null, pp:10, effect:{ kind:'heal', ratio:0.5 } },
  echoingvoice:{ name:'エコーボイス', type:'normal', cat:'status', power:0, acc:null, pp:20, effect:{ kind:'stat2', target:'self', stats:[['spa',1],['spe',1]] } },
  crushgrip:    { name:'にぎりつぶす', type:'normal', cat:'phys', power:100, acc:95, pp:10, contact:true, secondary:{ chance:0.3, stat:'def', stages:-1 } },

  /* ほのお (8) */
  mirageflame:  { name:'げんえいのほのお', type:'fire', cat:'spec', power:75, acc:100, pp:15, secondary:{ chance:0.1, status:'brn' } },
  emberstorm:   { name:'ひのあらし', type:'fire', cat:'spec', power:95, acc:95, pp:10, secondary:{ chance:0.2, status:'brn' } },
  blazeclaw:    { name:'ブレイズクロー', type:'fire', cat:'phys', power:80, acc:100, pp:15, contact:true, secondary:{ chance:0.2, status:'brn' } },
  infernowave:  { name:'インフェルノウェーブ', type:'fire', cat:'spec', power:110, acc:85, pp:5, secondary:{ chance:0.1, status:'brn' } },
  firefeather:  { name:'ほのおのつばさ', type:'fire', cat:'phys', power:60, acc:100, pp:20, priority:1, contact:true },
  heatveil:     { name:'ねつのかべ', type:'fire', cat:'status', power:0, acc:null, pp:20, effect:{ kind:'stat', target:'self', stat:'spd', stages:2 } },
  sunburst:     { name:'サンバースト', type:'fire', cat:'spec', power:120, acc:90, pp:5, selfAfter:{ stat:'spa', stages:-2 } },
  flamewheel:   { name:'かえんしゃりん', type:'fire', cat:'phys', power:85, acc:100, pp:15, contact:true, selfAfter:{ stat:'spe', stages:1 } },

  /* みず (8) */
  mirrorwave:   { name:'ミラーウェーブ', type:'water', cat:'status', power:0, acc:null, pp:20, effect:{ kind:'screen', screen:'lightscreen', turns:5 } },
  coralcrush:   { name:'コーラルクラッシュ', type:'water', cat:'phys', power:85, acc:100, pp:15, contact:true, secondary:{ chance:0.2, stat:'def', stages:-1 } },
  tidalprism:   { name:'タイダルプリズム', type:'water', cat:'spec', power:100, acc:95, pp:10, secondary:{ chance:0.2, stat:'spd', stages:-1 } },
  aquaveil:     { name:'みずのベール', type:'water', cat:'status', power:0, acc:null, pp:20, effect:{ kind:'stat', target:'self', stat:'def', stages:2 } },
  brinejet:     { name:'ブラインジェット', type:'water', cat:'phys', power:55, acc:100, pp:20, priority:1, contact:true },
  deepdive:     { name:'ふかしずみ', type:'water', cat:'phys', power:100, acc:100, pp:10, charge:true, contact:true },
  bubbleveil:   { name:'バブルベール', type:'water', cat:'status', power:0, acc:null, pp:20, effect:{ kind:'stat2', target:'self', stats:[['spd',1],['spe',1]] } },
  oceanorb:     { name:'オーシャンオーブ', type:'water', cat:'spec', power:115, acc:85, pp:5, selfAfter:{ stat:'spe', stages:-1 } },

  /* でんき (8) */
  miragebolt:   { name:'げんえいボルト', type:'electric', cat:'spec', power:80, acc:100, pp:15, secondary:{ chance:0.1, status:'par' } },
  voltfeather:  { name:'ボルトフェザー', type:'electric', cat:'phys', power:65, acc:100, pp:20, contact:true, secondary:{ chance:0.3, status:'par' } },
  thunderstorm: { name:'サンダーストーム', type:'electric', cat:'spec', power:100, acc:90, pp:10, secondary:{ chance:0.1, status:'par' } },
  chargefield:  { name:'チャージフィールド', type:'electric', cat:'status', power:0, acc:null, pp:20, effect:{ kind:'stat2', target:'self', stats:[['spa',1],['spd',1]] } },
  staticclaw:   { name:'スタティッククロー', type:'electric', cat:'phys', power:75, acc:100, pp:15, contact:true, secondary:{ chance:0.2, status:'par' } },
  lightningwhip:{ name:'いなずまのムチ', type:'electric', cat:'phys', power:90, acc:95, pp:10, contact:true, critBonus:1 },
  ioncannon:    { name:'イオンキャノン', type:'electric', cat:'spec', power:120, acc:80, pp:5, selfAfter:{ stat:'spa', stages:-2 } },
  sparkveil:    { name:'スパークベール', type:'electric', cat:'status', power:0, acc:null, pp:20, effect:{ kind:'stat', target:'self', stat:'spe', stages:2 } },

  /* くさ (8) */
  mirageleaf:   { name:'げんえいのはっぱ', type:'grass', cat:'spec', power:70, acc:100, pp:20, drain:0.5 },
  thornwhip:    { name:'いばらのムチ', type:'grass', cat:'phys', power:65, acc:100, pp:20, contact:true },
  bloomprism:   { name:'ブルームプリズム', type:'grass', cat:'spec', power:95, acc:100, pp:10, drain:0.5 },
  forestveil:   { name:'もりのベール', type:'grass', cat:'status', power:0, acc:null, pp:20, effect:{ kind:'stat2', target:'self', stats:[['def',1],['spd',1]] } },
  seedcannon:   { name:'タネキャノン', type:'grass', cat:'phys', power:25, acc:100, pp:20, multihit:[2,5] },
  petalstorm:   { name:'はなのあらし', type:'grass', cat:'spec', power:110, acc:85, pp:5, secondary:{ chance:0.3, status:'confuse' } },
  rootgrasp:    { name:'ねっこづかみ', type:'grass', cat:'phys', power:80, acc:100, pp:15, contact:true, secondary:{ chance:0.3, stat:'spe', stages:-1 } },
  photosynth:   { name:'ひかりごうせい', type:'grass', cat:'status', power:0, acc:null, pp:10, effect:{ kind:'heal', ratio:0.5 } },

  /* こおり (8) */
  mirageice:    { name:'げんえいのこおり', type:'ice', cat:'spec', power:75, acc:100, pp:15, secondary:{ chance:0.1, status:'frz' } },
  frostclaw:    { name:'フロストクロー', type:'ice', cat:'phys', power:75, acc:100, pp:15, contact:true, secondary:{ chance:0.1, status:'frz' } },
  prismhail:    { name:'プリズムヘイル', type:'ice', cat:'spec', power:95, acc:100, pp:10, secondary:{ chance:0.2, stat:'spe', stages:-1 } },
  iceveil:      { name:'こおりのベール', type:'ice', cat:'status', power:0, acc:null, pp:20, effect:{ kind:'stat', target:'self', stat:'def', stages:2 } },
  snowburst:    { name:'スノーバースト', type:'ice', cat:'spec', power:60, acc:100, pp:20, secondary:{ chance:1, stat:'spe', stages:-1 } },
  glaciercrash: { name:'グレイシャークラッシュ', type:'ice', cat:'phys', power:110, acc:85, pp:5, contact:true, secondary:{ chance:0.2, stat:'def', stages:-1 } },
  frozenmirror: { name:'こおりのまきもの', type:'ice', cat:'status', power:0, acc:null, pp:20, effect:{ kind:'stat', target:'self', stat:'spd', stages:2 } },
  absolutezero: { name:'ぜったいれいど', type:'ice', cat:'spec', power:130, acc:75, pp:5, selfAfter:{ stat:'spa', stages:-2 } },

  /* かくとう (8) */
  miragepunch:  { name:'げんえいパンチ', type:'fighting', cat:'phys', power:70, acc:100, pp:20, contact:true, punch:true, secondary:{ chance:0.2, stat:'def', stages:-1 } },
  meteorfist:   { name:'メテオフィスト', type:'fighting', cat:'phys', power:90, acc:95, pp:10, contact:true, punch:true, secondary:{ chance:0.2, flinch:true } },
  battlecry:    { name:'たたかいのさけび', type:'fighting', cat:'status', power:0, acc:null, pp:15, effect:{ kind:'stat', target:'self', stat:'atk', stages:2 } },
  shadowkick:   { name:'シャドウキック', type:'fighting', cat:'phys', power:85, acc:100, pp:10, contact:true, critBonus:1 },
  auraveil:     { name:'オーラベール', type:'fighting', cat:'status', power:0, acc:null, pp:20, effect:{ kind:'stat2', target:'self', stats:[['spd',1],['spe',1]] } },
  dragonuppercut:{ name:'ドラゴンアッパー', type:'fighting', cat:'phys', power:100, acc:90, pp:10, contact:true, punch:true, secondary:{ chance:0.3, flinch:true } },
  finalblow:    { name:'ファイナルブロー', type:'fighting', cat:'phys', power:120, acc:85, pp:5, contact:true, punch:true, selfAfter:{ stat:'def', stages:-1 }, selfAfter2:{ stat:'spd', stages:-1 } },
  counterstance:{ name:'カウンタースタンス', type:'fighting', cat:'status', power:0, acc:null, pp:20, effect:{ kind:'stat2', target:'self', stats:[['def',1],['spa',1]] } },

  /* どく (8) */
  miragevenom:  { name:'げんえいのどく', type:'poison', cat:'spec', power:75, acc:100, pp:15, secondary:{ chance:0.3, status:'psn' } },
  toxicclaw:    { name:'トキシッククロー', type:'poison', cat:'phys', power:75, acc:100, pp:15, contact:true, secondary:{ chance:0.3, status:'psn' } },
  venomstorm:   { name:'ベノムストーム', type:'poison', cat:'spec', power:95, acc:95, pp:10, secondary:{ chance:0.2, status:'psn' } },
  acidveil:     { name:'アシッドベール', type:'poison', cat:'status', power:0, acc:null, pp:20, effect:{ kind:'stat', target:'self', stat:'def', stages:2 } },
  poisonfeather:{ name:'どくのつばさ', type:'poison', cat:'phys', power:60, acc:100, pp:20, contact:true, secondary:{ chance:0.2, status:'psn' } },
  sludgewave:   { name:'ヘドロウェーブ', type:'poison', cat:'spec', power:110, acc:85, pp:5, secondary:{ chance:0.1, status:'psn' } },
  corrode:      { name:'ふしょく', type:'poison', cat:'status', power:0, acc:100, pp:15, effect:{ kind:'stat', target:'foe', stat:'def', stages:-2 } },
  plaguewind:   { name:'プラグウィンド', type:'poison', cat:'spec', power:90, acc:100, pp:10, doubleIfStatus:true },

  /* じめん (8) */
  mirageearth:  { name:'げんえいのつち', type:'ground', cat:'spec', power:75, acc:100, pp:15 },
  sandclaw:     { name:'サンドクロー', type:'ground', cat:'phys', power:75, acc:100, pp:15, contact:true, secondary:{ chance:0.3, stat:'acc', stages:-1 } },
  terraquake:   { name:'テラクエイク', type:'ground', cat:'phys', power:100, acc:100, pp:10, secondary:{ chance:0.2, stat:'spe', stages:-1 } },
  dustveil:     { name:'すなのベール', type:'ground', cat:'status', power:0, acc:null, pp:20, effect:{ kind:'stat2', target:'self', stats:[['eva',1],['spd',1]] } },
  mudcannon:    { name:'マッドキャノン', type:'ground', cat:'spec', power:85, acc:95, pp:10, secondary:{ chance:0.3, stat:'spe', stages:-1 } },
  rockfall:     { name:'ロックフォール', type:'ground', cat:'phys', power:110, acc:85, pp:5, secondary:{ chance:0.2, flinch:true } },
  desertveil:   { name:'さばくのベール', type:'ground', cat:'status', power:0, acc:null, pp:20, effect:{ kind:'stat', target:'self', stat:'spd', stages:2 } },
  earthpillar:  { name:'アースピラー', type:'ground', cat:'spec', power:115, acc:85, pp:5, secondary:{ chance:0.3, flinch:true } },

  /* ひこう (8) */
  miragewing:   { name:'げんえいのつばさ', type:'flying', cat:'phys', power:75, acc:100, pp:15, contact:true, secondary:{ chance:0.2, stat:'spe', stages:-1 } },
  galeburst:    { name:'ゲイルバースト', type:'flying', cat:'spec', power:75, acc:100, pp:15, secondary:{ chance:0.3, flinch:true } },
  skyprism:     { name:'スカイプリズム', type:'flying', cat:'spec', power:95, acc:100, pp:10, secondary:{ chance:0.2, stat:'spa', stages:-1 } },
  windveil:     { name:'かぜのベール', type:'flying', cat:'status', power:0, acc:null, pp:20, effect:{ kind:'stat', target:'self', stat:'spe', stages:2 } },
  featherstorm: { name:'フェザーストーム', type:'flying', cat:'phys', power:25, acc:100, pp:20, multihit:[2,5] },
  tempest:      { name:'テンペスト', type:'flying', cat:'spec', power:110, acc:80, pp:5, secondary:{ chance:0.1, status:'confuse' } },
  talonstrike:  { name:'タロンストライク', type:'flying', cat:'phys', power:90, acc:100, pp:10, contact:true, critBonus:1 },
  skyfall:      { name:'スカイフォール', type:'flying', cat:'phys', power:120, acc:85, pp:5, contact:true, recoil:1/3 },

  /* エスパー (8) */
  miragemind:   { name:'げんえいのちえ', type:'psychic', cat:'spec', power:75, acc:100, pp:15, secondary:{ chance:0.2, stat:'spa', stages:-1 } },
  dreamclaw:    { name:'ドリームクロー', type:'psychic', cat:'phys', power:75, acc:100, pp:15, contact:true, secondary:{ chance:0.2, status:'slp' } },
  prismbeam:    { name:'プリズムビーム', type:'psychic', cat:'spec', power:95, acc:100, pp:10, secondary:{ chance:0.1, status:'confuse' } },
  mindveil:     { name:'こころのベール', type:'psychic', cat:'status', power:0, acc:null, pp:20, effect:{ kind:'stat2', target:'self', stats:[['spa',1],['spd',1]] } },
  psychowave:   { name:'サイコウェーブ', type:'psychic', cat:'status', power:0, acc:100, pp:20, effect:{ kind:'stat2', target:'foe', stats:[['spd',-1],['spe',-1]] } },
  illusionfist: { name:'イリュージョンフィスト', type:'psychic', cat:'phys', power:90, acc:100, pp:10, contact:true, punch:true, secondary:{ chance:0.2, stat:'spd', stages:-1 } },
  astralbeam:   { name:'アストラルビーム', type:'psychic', cat:'spec', power:115, acc:85, pp:5, secondary:{ chance:0.3, status:'confuse' } },
  futuresight:  { name:'みらいよち', type:'psychic', cat:'spec', power:120, acc:100, pp:10, charge:true },

  /* むし (7) */
  miragebug:    { name:'げんえいのむし', type:'bug', cat:'phys', power:70, acc:100, pp:20, contact:true },
  silkspray:    { name:'シルクスプレー', type:'bug', cat:'status', power:0, acc:95, pp:25, effect:{ kind:'stat', target:'foe', stat:'spe', stages:-2 } },
  prismsting:   { name:'プリズムスティング', type:'bug', cat:'phys', power:85, acc:100, pp:10, contact:true, secondary:{ chance:0.2, status:'psn' } },
  mothveil:     { name:'モスベール', type:'bug', cat:'status', power:0, acc:null, pp:20, effect:{ kind:'stat', target:'self', stat:'spd', stages:2 } },
  swarmwave:    { name:'スウォームウェーブ', type:'bug', cat:'spec', power:90, acc:100, pp:10, secondary:{ chance:0.3, stat:'spe', stages:-1 } },
  carapacecrush:{ name:'カラパスクラッシュ', type:'bug', cat:'phys', power:100, acc:90, pp:10, contact:true, secondary:{ chance:0.3, stat:'def', stages:-1 } },
  illusionscale:{ name:'イリュージョンスケイル', type:'bug', cat:'spec', power:80, acc:100, pp:15, secondary:{ chance:0.2, stat:'spa', stages:-1 } },

  /* いわ (8) */
  miragestone:  { name:'げんえいのいわ', type:'rock', cat:'phys', power:75, acc:95, pp:15, secondary:{ chance:0.3, stat:'def', stages:-1 } },
  prismrock:    { name:'プリズムロック', type:'rock', cat:'spec', power:75, acc:100, pp:15, secondary:{ chance:0.2, status:'confuse' } },
  bouldercrash: { name:'ボルダークラッシュ', type:'rock', cat:'phys', power:100, acc:90, pp:10, secondary:{ chance:0.2, flinch:true } },
  stoneveil:    { name:'いわのベール', type:'rock', cat:'status', power:0, acc:null, pp:20, effect:{ kind:'stat', target:'self', stat:'def', stages:2 } },
  sandblast:    { name:'サンドブラスト', type:'rock', cat:'phys', power:25, acc:90, pp:15, multihit:[2,5] },
  crystalcannon:{ name:'クリスタルキャノン', type:'rock', cat:'spec', power:110, acc:85, pp:5, selfAfter:{ stat:'spe', stages:-1 } },
  rockwave:     { name:'ロックウェーブ', type:'rock', cat:'phys', power:90, acc:100, pp:10, secondary:{ chance:0.2, flinch:true } },
  ancientforce: { name:'こだいのちから', type:'rock', cat:'spec', power:85, acc:100, pp:10, selfChance:{ chance:0.3, stat:'spa', stages:1 } },

  /* ゴースト (8) */
  mirageghost:  { name:'げんえいのたましい', type:'ghost', cat:'spec', power:75, acc:100, pp:15, secondary:{ chance:0.3, stat:'spa', stages:-1 } },
  phantomclaw:  { name:'ファントムクロー', type:'ghost', cat:'phys', power:75, acc:100, pp:15, contact:true },
  spiritwave:   { name:'スピリットウェーブ', type:'ghost', cat:'spec', power:95, acc:100, pp:10, secondary:{ chance:0.2, status:'confuse' } },
  shadowveil:   { name:'かげのベール', type:'ghost', cat:'status', power:0, acc:null, pp:20, effect:{ kind:'stat', target:'self', stat:'eva', stages:2 } },
  soulsteal:    { name:'ソウルスティール', type:'ghost', cat:'spec', power:80, acc:100, pp:10, drain:0.5 },
  hauntingwail:{ name:'ホーンティングワイル', type:'ghost', cat:'spec', power:90, acc:100, pp:10, secondary:{ chance:0.3, stat:'spd', stages:-1 } },
  nightfall:    { name:'ナイトフォール', type:'ghost', cat:'spec', power:115, acc:85, pp:5, selfAfter:{ stat:'spd', stages:-1 } },
  curse:        { name:'のろい', type:'ghost', cat:'status', power:0, acc:100, pp:10, effect:{ kind:'stat2', target:'foe', stats:[['atk',-1],['spa',-1]] } },

  /* ドラゴン (8) */
  miragedraco:  { name:'げんえいりゅう', type:'dragon', cat:'spec', power:80, acc:100, pp:15, secondary:{ chance:0.2, stat:'atk', stages:-1 } },
  dragonfang:   { name:'ドラゴンファング', type:'dragon', cat:'phys', power:80, acc:100, pp:15, contact:true, bite:true, secondary:{ chance:0.2, flinch:true } },
  prismdragon:  { name:'プリズムドラゴン', type:'dragon', cat:'spec', power:100, acc:95, pp:10, secondary:{ chance:0.2, status:'confuse' } },
  wyrmveil:     { name:'りゅうのベール', type:'dragon', cat:'status', power:0, acc:null, pp:20, effect:{ kind:'stat2', target:'self', stats:[['atk',1],['spa',1]] } },
  scaleburst:   { name:'スケイルバースト', type:'dragon', cat:'phys', power:25, acc:100, pp:20, multihit:[2,5] },
  dragonstorm:  { name:'ドラゴンストーム', type:'dragon', cat:'spec', power:115, acc:85, pp:5, secondary:{ chance:0.2, status:'par' } },
  skyclaw:      { name:'スカイクロー', type:'dragon', cat:'phys', power:100, acc:90, pp:10, contact:true, secondary:{ chance:0.3, flinch:true } },
  originroar:   { name:'オリジンロア', type:'dragon', cat:'status', power:0, acc:100, pp:10, effect:{ kind:'stat2', target:'foe', stats:[['atk',-1],['spd',-1]] } },

  /* あく (7) */
  miragedark:   { name:'げんえいのやみ', type:'dark', cat:'spec', power:75, acc:100, pp:15, secondary:{ chance:0.3, stat:'spd', stages:-1 } },
  nightclaw:    { name:'ナイトクロー', type:'dark', cat:'phys', power:75, acc:100, pp:15, contact:true, critBonus:1 },
  voidwave:     { name:'ヴォイドウェーブ', type:'dark', cat:'spec', power:95, acc:100, pp:10, secondary:{ chance:0.2, stat:'spa', stages:-1 } },
  darkveil:     { name:'やみのベール', type:'dark', cat:'status', power:0, acc:null, pp:20, effect:{ kind:'stat', target:'self', stat:'spd', stages:2 } },
  shadowfang:   { name:'シャドウファング', type:'dark', cat:'phys', power:85, acc:100, pp:10, contact:true, bite:true, secondary:{ chance:0.2, flinch:true } },
  nightmare:    { name:'あくむ', type:'dark', cat:'status', power:0, acc:60, pp:15, effect:{ kind:'status', status:'slp' } },
  blackhole:    { name:'ブラックホール', type:'dark', cat:'spec', power:115, acc:85, pp:5, secondary:{ chance:0.2, status:'confuse' } },

  /* はがね (8) */
  miragesteel:  { name:'げんえいのはがね', type:'steel', cat:'phys', power:75, acc:100, pp:15, contact:true, secondary:{ chance:0.3, stat:'def', stages:-1 } },
  prismcannon:  { name:'プリズムキャノン', type:'steel', cat:'spec', power:75, acc:100, pp:15, secondary:{ chance:0.2, stat:'spa', stages:-1 } },
  ironstorm:    { name:'アイアンストーム', type:'steel', cat:'phys', power:95, acc:90, pp:10 },
  steelvow:     { name:'はがねのちかい', type:'steel', cat:'status', power:0, acc:null, pp:20, effect:{ kind:'stat2', target:'self', stats:[['def',1],['spd',1]] } },
  metalspike:   { name:'メタルスパイク', type:'steel', cat:'phys', power:60, acc:100, pp:20, contact:true, secondary:{ chance:0.3, stat:'def', stages:-1 } },
  railcannon:   { name:'レールキャノン', type:'steel', cat:'spec', power:110, acc:85, pp:5, secondary:{ chance:0.2, status:'par' } },
  titaniumcrash:{ name:'チタンクラッシュ', type:'steel', cat:'phys', power:120, acc:80, pp:5, contact:true, selfAfter:{ stat:'spe', stages:-1 } },
  magnetveil:   { name:'じきのベール', type:'steel', cat:'status', power:0, acc:null, pp:20, effect:{ kind:'stat', target:'self', stat:'spe', stages:2 } },

  /* フェアリー (8) */
  miragefairy:  { name:'げんえいのようせい', type:'fairy', cat:'spec', power:75, acc:100, pp:15, secondary:{ chance:0.3, stat:'atk', stages:-1 } },
  prismkiss:    { name:'プリズムキッス', type:'fairy', cat:'spec', power:70, acc:100, pp:10, drain:0.75 },
  feywind:      { name:'フェイウィンド', type:'fairy', cat:'spec', power:95, acc:100, pp:10, secondary:{ chance:0.2, status:'confuse' } },
  fairyveil:    { name:'ようせいのベール', type:'fairy', cat:'status', power:0, acc:null, pp:20, effect:{ kind:'stat', target:'self', stat:'spd', stages:2 } },
  moonpetal:    { name:'ムーンペタル', type:'fairy', cat:'phys', power:85, acc:100, pp:15, contact:true, secondary:{ chance:0.2, stat:'atk', stages:-1 } },
  starlight:    { name:'スターライト', type:'fairy', cat:'spec', power:110, acc:90, pp:5, secondary:{ chance:0.2, stat:'spd', stages:-1 } },
  dreamkiss:    { name:'ドリームキッス', type:'fairy', cat:'status', power:0, acc:70, pp:10, effect:{ kind:'status', status:'slp' } },
  radiance:     { name:'レディアンス', type:'fairy', cat:'spec', power:120, acc:85, pp:5, selfAfter:{ stat:'spa', stages:-2 } },

  /* 既存わざの 補完 (新パチモンの わざ構成で 参照) */
  hurricane:    { name:'ぼうふう', type:'flying', cat:'spec', power:110, acc:70, pp:5, secondary:{ chance:0.3, status:'confuse' } },
  leafstorm:    { name:'リーフストーム', type:'grass', cat:'spec', power:130, acc:90, pp:5, selfAfter:{ stat:'spa', stages:-2 } },
});

/* 範囲わざ */
for (const id of ['starfall','emberstorm','thunderstorm','petalstorm','prismhail','swarmwave','spiritwave','voidwave','feywind','dragonstorm','venomstorm']) {
  if (MOVES[id]) { MOVES[id].target = 'allAdjacent'; MOVES[id].spread = true; }
}
for (const id of ['miragebeam','mirageflame','miragebolt','mirageleaf','mirageice','miragepunch','miragevenom','mirageearth','miragewing','miragemind','mirageghost','miragedraco','miragedark','miragefairy']) {
  if (MOVES[id]) { MOVES[id].target = 'allFoes'; MOVES[id].spread = true; }
}

/* ---------- あたらしい パチモン (60) ---------- */
Object.assign(SPECIES, {
  /* ==== 3だんしんか 1: ひこう / エスパー ==== */
  soramame: {
    id:'soramame', name:'ソラマメ', types:['flying'],
    base:{hp:45,atk:55,def:45,spa:50,spd:40,spe:75}, catch:150, exp:72, growth:'mediumSlow', ability:'toughclaws',
    evolve:{ level:30, into:'kazewashi' },
    learn:[[1,'peck'],[1,'growl'],[5,'quickattack'],[9,'wingattack'],[13,'charm'],[17,'aerialace'],[21,'agility'],[25,'miragewing'],[29,'roost'],[33,'galeburst']],
    desc:'しまの かぜに のって とぶ ちいさな とり。つばさの さきが プリズムの ように ひかる。',
  },
  kazewashi: {
    id:'kazewashi', name:'カゼワシ', types:['flying'],
    base:{hp:65,atk:85,def:65,spa:80,spd:60,spe:105}, catch:90, exp:145, growth:'mediumSlow', ability:'toughclaws',
    evolve:{ level:52, into:'tenpestral' },
    learn:[[1,'peck'],[1,'quickattack'],[1,'wingattack'],[1,'miragewing'],[24,'aerialace'],[28,'agility'],[32,'roost'],[36,'galeburst'],[40,'featherstorm'],[44,'bravebird'],[48,'skyprism']],
    desc:'かぜを よみ、あらしを よぶ ワシ。ひとばたきで うみの きりを ふきとばす。',
  },
  tenpestral: {
    id:'tenpestral', name:'テンペストール', types:['flying','psychic'],
    base:{hp:110,atk:145,def:115,spa:125,spd:105,spe:165}, catch:22, exp:320, growth:'mediumSlow', ability:'toughclaws',
    from:'kazewashi', evoStage:3,
    learn:[[1,'miragewing'],[1,'galeburst'],[1,'agility'],[1,'roost'],[1,'hypnosis'],[1,'lightscreen'],[10,'aerialace'],[10,'wingattack'],[10,'swift'],[20,'extremespeed'],[20,'psyshock'],[30,'skyprism'],[30,'fly'],[30,'talonstrike'],[30,'psychic'],[30,'thunderbolt'],[36,'tempest'],[40,'futuresight'],[42,'bravebird'],[48,'featherstorm'],[54,'skyfall'],[60,'windveil'],[68,'hurricane']],
    desc:'てんこうを あやつる 幻影の ワシ。その つばさは みる ものの きおくに のこる。',
  },

  /* ==== 3だんしんか 2: どく / みず ==== */
  dokunuma: {
    id:'dokunuma', name:'ドクヌマ', types:['poison','ground'],
    base:{hp:50,atk:55,def:50,spa:45,spd:50,spe:40}, catch:160, exp:70, growth:'mediumSlow', ability:'waterabsorb',
    evolve:{ level:32, into:'hedoron' },
    learn:[[1,'poisonsting'],[1,'watergun'],[5,'leer'],[9,'mudslap'],[13,'acidarmor'],[17,'sludge'],[21,'venoshock'],[25,'bubblebeam'],[29,'miragevenom'],[33,'toxic']],
    desc:'どくの ぬまに すむ ちいさな いきもの。からだの うわずみが いつも あわだっている。',
  },
  hedoron: {
    id:'hedoron', name:'ヘドロン', types:['poison','ground'],
    base:{hp:75,atk:85,def:75,spa:65,spd:75,spe:60}, catch:90, exp:142, growth:'mediumSlow', ability:'waterabsorb',
    evolve:{ level:54, into:'venomirage' },
    learn:[[1,'poisonsting'],[1,'watergun'],[1,'sludge'],[1,'miragevenom'],[24,'bubblebeam'],[28,'acidarmor'],[32,'toxic'],[36,'sludgebomb'],[40,'toxicclaw'],[44,'venomstorm'],[48,'surf']],
    desc:'ぬまの ヘドロが かたまって うまれた。においは つよいが、こころは やさしい。',
  },
  venomirage: {
    id:'venomirage', name:'ヴェノミラージュ', types:['poison','ground'],
    base:{hp:127,atk:152,def:122,spa:107,spd:123,spe:114}, catch:20, exp:325, growth:'mediumSlow', ability:'poisonpoint',
    from:'hedoron', evoStage:3,
    learn:[[1,'sludgebomb'],[1,'surf'],[1,'toxic'],[1,'venomstorm'],[1,'acidarmor'],[1,'corrode'],[1,'mudslap'],[1,'aquajet'],[10,'bulldoze'],[20,'poisonjab'],[20,'venoshock'],[20,'sludge'],[20,'dig'],[20,'scald'],[20,'waterfall'],[30,'mudcannon'],[32,'toxicclaw'],[38,'hydropump'],[40,'earthpillar'],[44,'sludgewave'],[50,'plaguewind'],[56,'acidveil'],[64,'venomstorm'],[72,'oceanorb']],
    desc:'どくの ぬまを しはいする 幻影。みずの なかに ゆれる すがたは、ゆめか うつつか わからない。',
  },

  /* ==== 3だんしんか 3: はがね / いわ ==== */
  kugiru: {
    id:'kugiru', name:'クギル', types:['steel','ground'],
    base:{hp:50,atk:55,def:65,spa:30,spd:45,spe:35}, catch:150, exp:68, growth:'mediumSlow', ability:'ironbarbs',
    evolve:{ level:34, into:'suchiirun' },
    learn:[[1,'metalclaw'],[1,'harden'],[5,'rockthrow'],[9,'leer'],[13,'irondefense'],[17,'bulletpunch'],[21,'headbutt'],[25,'irontail'],[29,'metalspike'],[33,'ironstorm']],
    desc:'クギの ように かたい からだ。いわに ささって ねる しゅうせいが ある。',
  },
  suchiirun: {
    id:'suchiirun', name:'スチールン', types:['steel','ground'],
    base:{hp:80,atk:85,def:105,spa:40,spd:60,spe:40}, catch:85, exp:140, growth:'mediumSlow', ability:'heatproof',
    evolve:{ level:56, into:'forgegolem' },
    learn:[[1,'metalclaw'],[1,'harden'],[1,'irontail'],[1,'metalspike'],[24,'irondefense'],[28,'rockslide'],[32,'ironstorm'],[36,'stoneedge'],[40,'steelvow'],[44,'railcannon'],[48,'titaniumcrash']],
    desc:'てつの からに いわを まといつけた。こうじょうの おとを たてながら あるく。',
  },
  forgegolem: {
    id:'forgegolem', name:'フォージゴーレム', types:['steel','ground'],
    base:{hp:135,atk:155,def:175,spa:95,spd:125,spe:60}, catch:18, exp:330, growth:'mediumSlow', ability:'ironbarbs',
    from:'suchiirun', evoStage:3,
    learn:[[1,'irontail'],[1,'stoneedge'],[1,'irondefense'],[1,'ironstorm'],[1,'bulletpunch'],[1,'rockblast'],[1,'sandstorm'],[1,'rest'],[10,'metalspike'],[10,'metalclaw'],[10,'rockthrow'],[20,'rockslide'],[20,'powergem'],[20,'miragestone'],[30,'bouldercrash'],[34,'titaniumcrash'],[40,'railcannon'],[40,'crystalcannon'],[46,'rockwave'],[52,'steelvow'],[58,'magnetveil'],[66,'meteormash'],[74,'earthquake']],
    desc:'こだいの かろに ひそむ てつの きょじん。その いちげきは やまを くだく。',
  },

  /* ==== 3だんしんか 4: かくとう / はがね ==== */
  kobushi: {
    id:'kobushi', name:'コブシ', types:['fighting'],
    base:{hp:50,atk:60,def:45,spa:30,spd:40,spe:55}, catch:150, exp:70, growth:'mediumSlow', ability:'ironfist',
    evolve:{ level:32, into:'kakugou' },
    learn:[[1,'karatechop'],[1,'leer'],[5,'machpunch'],[9,'headbutt'],[13,'bulkup'],[17,'brickbreak'],[21,'miragepunch'],[25,'meteorfist'],[29,'shadowkick'],[33,'closecombat']],
    desc:'ちいさな こぶしを もつ れんしゅうか。まいにち いわを たたいて きたえている。',
  },
  kakugou: {
    id:'kakugou', name:'カクゴウ', types:['fighting','steel'],
    base:{hp:75,atk:100,def:80,spa:40,spd:55,spe:75}, catch:85, exp:142, growth:'mediumSlow', ability:'defiant',
    evolve:{ level:54, into:'saikyouzan' },
    learn:[[1,'karatechop'],[1,'machpunch'],[1,'brickbreak'],[1,'miragepunch'],[24,'bulkup'],[28,'meteorfist'],[32,'shadowkick'],[36,'dragonuppercut'],[40,'battlecry'],[44,'closecombat'],[48,'finalblow']],
    desc:'かくごを きめた けんし。その こぶしは はがねの ように かたい。',
  },
  saikyouzan: {
    id:'saikyouzan', name:'サイキョウザン', types:['fighting','steel'],
    base:{hp:120,atk:170,def:120,spa:85,spd:115,spe:135}, catch:16, exp:335, growth:'mediumSlow', ability:'ironfist',
    from:'kakugou', evoStage:3,
    learn:[[1,'meteorfist'],[1,'closecombat'],[1,'battlecry'],[1,'dragonuppercut'],[1,'machpunch'],[1,'seismictoss'],[1,'bulletpunch'],[1,'irondefense'],[10,'karatechop'],[20,'brickbreak'],[20,'poisonjab'],[20,'extremespeed'],[20,'firepunch'],[20,'thunderpunch'],[30,'shadowkick'],[30,'meteormash'],[30,'stoneedge'],[34,'finalblow'],[40,'ironstorm'],[46,'counterstance'],[52,'auraveil'],[58,'titaniumcrash'],[66,'closecombat'],[74,'finalblow']],
    desc:'しゅぎょうの すえに かみの いきに たっした かくとうか。ひとつの こぶしで いわを けずる。',
  },

  /* ==== 3だんしんか 5: ゴースト / あく ==== */
  hitodama: {
    id:'hitodama', name:'ヒトダマ', types:['ghost','fire'],
    base:{hp:45,atk:35,def:40,spa:65,spd:50,spe:70}, catch:150, exp:72, growth:'mediumSlow', ability:'prankster',
    evolve:{ level:33, into:'kagerou' },
    learn:[[1,'lick'],[1,'confuseray'],[5,'nightshade'],[9,'hex'],[13,'shadowclaw'],[17,'willowisp'],[21,'shadowball'],[25,'mirageghost'],[29,'soulsteal'],[33,'curse']],
    desc:'よるの みちに ただよう ちいさな ひ。いたずらが すきだが、なかまを まもる。',
  },
  kagerou: {
    id:'kagerou', name:'カゲロウ', types:['ghost','psychic'],
    base:{hp:65,atk:60,def:55,spa:95,spd:70,spe:90}, catch:85, exp:140, growth:'mediumSlow', ability:'prankster',
    evolve:{ level:55, into:'phantomirage' },
    learn:[[1,'lick'],[1,'nightshade'],[1,'shadowball'],[1,'mirageghost'],[24,'shadowclaw'],[28,'nastyplot'],[32,'darkpulse'],[36,'spiritwave'],[40,'soulsteal'],[44,'nightfall'],[48,'hauntingwail']],
    desc:'かげが うすい ひに だけ あらわれる。その わらいごえは みずの おと に にている。',
  },
  phantomirage: {
    id:'phantomirage', name:'ファントムミラージュ', types:['ghost','psychic'],
    base:{hp:110,atk:105,def:95,spa:165,spd:120,spe:150}, catch:15, exp:340, growth:'mediumSlow', ability:'infiltrator',
    from:'kagerou', evoStage:3,
    learn:[[1,'shadowball'],[1,'darkpulse'],[1,'nightfall'],[1,'hauntingwail'],[1,'nightshade'],[1,'confuseray'],[1,'willowisp'],[1,'hypnosis'],[20,'shadowclaw'],[20,'phantomclaw'],[20,'hex'],[20,'dreamclaw'],[20,'psyshock'],[20,'suckerpunch'],[30,'dreameater'],[34,'shadowforce'],[40,'spiritwave'],[40,'futuresight'],[46,'blackhole'],[52,'nastyplot'],[58,'curse'],[66,'nightfall'],[74,'shadowveil']],
    desc:'まぼろしの ように あらわれて きえる。その すがたを とらえた ものは いない。',
  },

  /* ==== 3だんしんか 6: ドラゴン / エスパー ==== */
  uroko: {
    id:'uroko', name:'ウロコ', types:['dragon'],
    base:{hp:50,atk:60,def:50,spa:50,spd:45,spe:60}, catch:140, exp:74, growth:'slow', ability:'sheerforce',
    evolve:{ level:36, into:'rindra' },
    learn:[[1,'dragonbreath'],[1,'leer'],[5,'headbutt'],[9,'dragonclaw'],[13,'agility'],[17,'dragonpulse'],[21,'mirageclaw'],[25,'dragonrush'],[29,'miragedraco'],[33,'dragonfang']],
    desc:'うろこが かがみの ように ひかる ちいさな りゅう。にじを わたって あそぶ。',
  },
  rindra: {
    id:'rindra', name:'リンドラ', types:['dragon','psychic'],
    base:{hp:75,atk:90,def:70,spa:95,spd:70,spe:85}, catch:80, exp:150, growth:'slow', ability:'sheerforce',
    evolve:{ level:58, into:'miragedragon' },
    learn:[[1,'dragonbreath'],[1,'dragonclaw'],[1,'dragonpulse'],[1,'miragedraco'],[26,'dragonrush'],[30,'dragonfang'],[34,'prismbeam'],[38,'agility'],[42,'prismdragon'],[46,'dragonstorm'],[50,'skyclaw']],
    desc:'りゅうの ちを ひく けんじゃ。めを とじると みらいの かたちが みえる。',
  },
  miragedragon: {
    id:'miragedragon', name:'ミラージュドラゴン', types:['dragon','psychic'],
    base:{hp:125,atk:140,def:120,spa:150,spd:125,spe:130}, catch:12, exp:345, growth:'slow', ability:'sheerforce',
    from:'rindra', evoStage:3,
    learn:[[1,'prismdragon'],[1,'dragonstorm'],[1,'psychic'],[1,'skyclaw'],[1,'dragondance'],[1,'scaleburst'],[1,'calmmind'],[10,'dragonbreath'],[20,'dragonclaw'],[20,'dragonfang'],[30,'dragonrush'],[30,'dragonuppercut'],[30,'flamethrower'],[30,'icebeam'],[30,'thunderbolt'],[36,'dracometeor'],[40,'skyfall'],[42,'astralbeam'],[48,'wyrmveil'],[54,'originroar'],[62,'dragonstorm'],[70,'futuresight'],[78,'outrage']],
    desc:'くうかんを ゆがめて あらわれる 幻影の りゅう。その なきごえは たにまに ひびく。',
  },

  /* ==== 3だんしんか 7: みず / エスパー ==== */
  mizushizuku: {
    id:'mizushizuku', name:'ミズシズク', types:['water','fairy'],
    base:{hp:50,atk:40,def:45,spa:60,spd:50,spe:55}, catch:160, exp:68, growth:'mediumSlow', ability:'competitive',
    evolve:{ level:30, into:'purizumo' },
    learn:[[1,'watergun'],[1,'growl'],[5,'bubblebeam'],[9,'withdraw'],[13,'confusion'],[17,'aurorabeam'],[21,'mirrorwave'],[25,'surf'],[29,'aquaveil'],[33,'prismbeam']],
    desc:'しずくの からだを もつ みずの せいれい。なみだを みると なぜか きれいに なる。',
  },
  purizumo: {
    id:'purizumo', name:'プリズモ', types:['water','psychic'],
    base:{hp:80,atk:55,def:70,spa:105,spd:80,spe:75}, catch:85, exp:142, growth:'mediumSlow', ability:'competitive',
    evolve:{ level:52, into:'prismlevia' },
    learn:[[1,'watergun'],[1,'bubblebeam'],[1,'mirrorwave'],[1,'prismbeam'],[24,'surf'],[28,'aquaveil'],[32,'psybeam'],[36,'bubbleveil'],[40,'tidalprism'],[44,'prismdragon'],[48,'oceanorb']],
    desc:'みずの なかで くっせつして みえる、ふしぎな すがた。にじの こどもと よばれる。',
  },
  prismlevia: {
    id:'prismlevia', name:'プリズムリヴァイア', types:['water','psychic'],
    base:{hp:115,atk:95,def:115,spa:165,spd:125,spe:130}, catch:14, exp:335, growth:'mediumSlow', ability:'competitive',
    from:'purizumo', evoStage:3,
    learn:[[1,'surf'],[1,'psychic'],[1,'tidalprism'],[1,'astralbeam'],[1,'aquajet'],[1,'mirrorwave'],[1,'raindance'],[1,'lightscreen'],[1,'reflect'],[1,'recover'],[20,'scald'],[20,'waterfall'],[20,'bubblebeam'],[20,'aurorabeam'],[20,'psybeam'],[20,'psyshock'],[30,'thunderbolt'],[34,'hydropump'],[40,'prismbeam'],[40,'blizzard'],[46,'oceanorb'],[52,'mindveil'],[58,'prismhail'],[66,'psychic'],[74,'futuresight']],
    desc:'うみの そこに しずむ 幻影の りゅう。ひかりを まげて、みる ものを まどわせる。',
  },

  /* ==== 3だんしんか 8: ほのお / フェアリー ==== */
  himebi: {
    id:'himebi', name:'ヒメビ', types:['fire','fairy'],
    base:{hp:45,atk:40,def:40,spa:65,spd:50,spe:60}, catch:150, exp:70, growth:'mediumSlow', ability:'flamebody',
    evolve:{ level:31, into:'kagaribi' },
    learn:[[1,'ember'],[1,'growl'],[5,'charm'],[9,'willowisp'],[13,'fairywind'],[17,'flamewheel'],[21,'mirageflame'],[25,'flamethrower'],[29,'heatveil'],[33,'dazzlinggleam']],
    desc:'ちいさな ほのおの おひめさま。ないている ひとを みると、そばで あたためてくれる。',
  },
  kagaribi: {
    id:'kagaribi', name:'カガリビ', types:['fire','fairy'],
    base:{hp:70,atk:50,def:60,spa:105,spd:80,spe:90}, catch:85, exp:145, growth:'mediumSlow', ability:'flamebody',
    evolve:{ level:53, into:'miragequeen' },
    learn:[[1,'ember'],[1,'fairywind'],[1,'mirageflame'],[1,'flamewheel'],[24,'flamethrower'],[28,'heatveil'],[32,'drainingkiss'],[36,'firefeather'],[40,'infernowave'],[44,'moonblast'],[48,'sunburst']],
    desc:'かがりびの ように ゆれる おどりを おどる。その ひかりは みる ものの こころを あたためる。',
  },
  miragequeen: {
    id:'miragequeen', name:'ミラージュクイーン', types:['fire','fairy'],
    base:{hp:115,atk:90,def:105,spa:170,spd:130,spe:145}, catch:13, exp:340, growth:'mediumSlow', ability:'flamebody',
    from:'kagaribi', evoStage:3,
    learn:[[1,'flamethrower'],[1,'moonblast'],[1,'infernowave'],[1,'starlight'],[1,'heatveil'],[1,'sunnyday'],[1,'willowisp'],[1,'fairywind'],[10,'firefeather'],[10,'drainingkiss'],[20,'blazeclaw'],[20,'prismkiss'],[30,'emberstorm'],[30,'flamewheel'],[30,'moonpetal'],[30,'playrough'],[34,'fireblast'],[40,'dazzlinggleam'],[46,'radiance'],[50,'overheat'],[52,'sunburst'],[58,'fairyveil'],[66,'dreamkiss'],[74,'moonblast']],
    desc:'幻影の しまを みまもる ほのおの じょおう。その かがりびは けっして きえない。',
  },

  /* ==== 3だんしんか 9: くさ / じめん ==== */
  wakagusa: {
    id:'wakagusa', name:'ワカクサ', types:['grass','normal'],
    base:{hp:55,atk:50,def:55,spa:45,spd:50,spe:40}, catch:160, exp:68, growth:'mediumSlow', ability:'sapsipper',
    evolve:{ level:32, into:'morimira' },
    learn:[[1,'vinewhip'],[1,'growl'],[5,'razorleaf'],[9,'leechseed'],[13,'mudslap'],[17,'bulldoze'],[21,'thornwhip'],[25,'mirageleaf'],[29,'seedcannon'],[33,'rootgrasp']],
    desc:'あたらしい しまの どこにでも はえる わかくさ。ふまれるほど たくましく なる。',
  },
  morimira: {
    id:'morimira', name:'モリミラ', types:['grass','ground'],
    base:{hp:90,atk:70,def:85,spa:60,spd:75,spe:65}, catch:85, exp:145, growth:'mediumSlow', ability:'sapsipper',
    evolve:{ level:54, into:'gen\'eiju' },
    learn:[[1,'vinewhip'],[1,'razorleaf'],[1,'thornwhip'],[1,'mirageleaf'],[24,'bulldoze'],[28,'seedcannon'],[32,'rootgrasp'],[36,'earthpower'],[40,'bloomprism'],[44,'forestveil'],[48,'petalstorm']],
    desc:'もりの きおくを やどした くさの せいれい。あるくと あしもとから はなが さく。',
  },
  "gen'eiju": {
    id:'gen\'eiju', name:'ゲンエイジュ', types:['grass','ground'],
    base:{hp:140,atk:125,def:135,spa:110,spd:120,spe:115}, catch:13, exp:335, growth:'mediumSlow', ability:'sapsipper',
    from:'morimira', evoStage:3,
    learn:[[1,'energyball'],[1,'earthpower'],[1,'bloomprism'],[1,'petalstorm'],[1,'leechseed'],[1,'synthesis'],[1,'sleeppowder'],[1,'seedcannon'],[1,'bulletseed'],[10,'razorleaf'],[10,'bulldoze'],[20,'gigadrain'],[20,'thornwhip'],[20,'rootgrasp'],[20,'dig'],[20,'sandclaw'],[30,'petalblizzard'],[30,'ancientforce'],[34,'solarbeam'],[40,'earthpillar'],[46,'forestveil'],[52,'photosynth'],[58,'terraquake'],[66,'leafstorm'],[74,'earthpower']],
    desc:'もりの ぬしと よばれる 幻影の じゅ。その ねは しまの ちていを つらぬく。',
  },

  /* ==== 3だんしんか 10: でんき / ひこう ==== */
  pikami: {
    id:'pikami', name:'ピカミ', types:['electric','fairy'],
    base:{hp:40,atk:45,def:35,spa:55,spd:40,spe:80}, catch:150, exp:70, growth:'mediumFast', ability:'lightningrod',
    evolve:{ level:30, into:'denkou' },
    learn:[[1,'thundershock'],[1,'growl'],[5,'quickattack'],[9,'thunderwave'],[13,'spark'],[17,'chargebeam'],[21,'voltfeather'],[25,'miragebolt'],[29,'sparkveil'],[33,'thunderbolt']],
    desc:'かみなりの かけらから うまれた。おこると しっぽの でんきが はげしくなる。',
  },
  denkou: {
    id:'denkou', name:'デンコウ', types:['electric','flying'],
    base:{hp:65,atk:65,def:55,spa:100,spd:65,spe:105}, catch:85, exp:145, growth:'mediumFast', ability:'lightningrod',
    evolve:{ level:52, into:'lightningmirage' },
    learn:[[1,'thundershock'],[1,'quickattack'],[1,'voltfeather'],[1,'miragebolt'],[24,'thunderwave'],[28,'chargebeam'],[32,'sparkveil'],[36,'thunderstorm'],[40,'lightningwhip'],[44,'thunderbolt'],[48,'thunder']],
    desc:'いなずまと いっしょに とぶ とり。その すがたは よるの そらに いなずまを えがく。',
  },
  lightningmirage: {
    id:'lightningmirage', name:'ライトニングミラージュ', types:['electric','flying'],
    base:{hp:105,atk:115,def:95,spa:160,spd:105,spe:165}, catch:12, exp:340, growth:'mediumFast', ability:'lightningrod',
    from:'denkou', evoStage:3,
    learn:[[1,'thunderstorm'],[1,'thunder'],[1,'thunderbolt'],[1,'voltfeather'],[1,'thunderwave'],[1,'thundershock'],[1,'agility'],[10,'chargebeam'],[10,'aerialace'],[10,'wingattack'],[20,'spark'],[20,'staticclaw'],[20,'thunderpunch'],[20,'extremespeed'],[30,'wildcharge'],[30,'fly'],[34,'lightningwhip'],[40,'ioncannon'],[40,'bravebird'],[40,'hurricane'],[46,'chargefield'],[52,'sparkveil'],[58,'tempest'],[66,'thunder'],[74,'thunderstorm']],
    desc:'かみなりの ぬし。はばたく たびに そらが ひかり、うみが とどろく。',
  },

  /* ==== 3だんしんか 11: こおり / ゴースト ==== */
  yukimi: {
    id:'yukimi', name:'ユキミ', types:['ice','fairy'],
    base:{hp:50,atk:40,def:50,spa:60,spd:55,spe:50}, catch:150, exp:70, growth:'mediumSlow', ability:'dryskin',
    evolve:{ level:33, into:'koorikage' },
    learn:[[1,'icywind'],[1,'growl'],[5,'aurorabeam'],[9,'hail'],[13,'confuseray'],[17,'shadowclaw'],[21,'mirageice'],[25,'frostclaw'],[29,'snowburst'],[33,'shadowball']],
    desc:'ゆきの ふる よるに あらわれる こども。つめたい てで さわると、なぜか あったかい。',
  },
  koorikage: {
    id:'koorikage', name:'コオリカゲ', types:['ice','ghost'],
    base:{hp:75,atk:65,def:60,spa:100,spd:80,spe:90}, catch:85, exp:145, growth:'mediumSlow', ability:'dryskin',
    evolve:{ level:55, into:'glacialphantom' },
    learn:[[1,'icywind'],[1,'shadowclaw'],[1,'mirageice'],[1,'frostclaw'],[24,'snowburst'],[28,'shadowball'],[32,'iceveil'],[36,'prismhail'],[40,'soulsteal'],[44,'glaciercrash'],[48,'nightfall']],
    desc:'こおりの かげ。ゆきの なかで みつけると、その あと けっして わすれられない。',
  },
  glacialphantom: {
    id:'glacialphantom', name:'グレイシャルファントム', types:['ice','ghost'],
    base:{hp:120,atk:110,def:105,spa:160,spd:125,spe:130}, catch:13, exp:340, growth:'mediumSlow', ability:'dryskin',
    from:'koorikage', evoStage:3,
    learn:[[1,'icebeam'],[1,'shadowball'],[1,'prismhail'],[1,'nightfall'],[1,'hail'],[1,'haze'],[1,'iceveil'],[1,'nightshade'],[1,'willowisp'],[10,'icywind'],[10,'snowburst'],[20,'aurorabeam'],[20,'frostclaw'],[20,'icepunch'],[20,'shadowclaw'],[20,'phantomclaw'],[20,'hex'],[34,'blizzard'],[40,'absolutezero'],[40,'glaciercrash'],[46,'frozenmirror'],[52,'shadowveil'],[58,'nightfall'],[66,'icebeam'],[74,'spiritwave']],
    desc:'ひょうがの おくに すむ 幻影。その ためいきは ふれた ものを こおらせる。',
  },

  /* ==== 3だんしんか 12: むし / どく ==== */
  mirabae: {
    id:'mirabae', name:'ミラバエ', types:['bug','fairy'],
    base:{hp:45,atk:45,def:40,spa:55,spd:45,spe:70}, catch:160, exp:68, growth:'mediumFast', ability:'effectspore',
    evolve:{ level:30, into:'moufu' },
    learn:[[1,'bugbite'],[1,'stringshot'],[5,'poisonsting'],[9,'xscissor'],[13,'venoshock'],[17,'silkspray'],[21,'miragebug'],[25,'prismsting'],[29,'mothveil'],[33,'bugbuzz']],
    desc:'かがみの はねを もつ ちいさな むし。ひかりを あびると にじいろに かがやく。',
  },
  moufu: {
    id:'moufu', name:'モウフ', types:['bug','psychic'],
    base:{hp:70,atk:60,def:55,spa:105,spd:75,spe:90}, catch:85, exp:142, growth:'mediumFast', ability:'effectspore',
    evolve:{ level:52, into:'illusionmoth' },
    learn:[[1,'bugbite'],[1,'poisonsting'],[1,'miragebug'],[1,'prismsting'],[24,'silkspray'],[28,'venoshock'],[32,'bugbuzz'],[36,'swarmwave'],[40,'mothveil'],[44,'sludgebomb'],[48,'venomstorm']],
    desc:'やわらかな りんぷんを まきちらす ガ。その りんぷんは みる ものに ゆめを みせる。',
  },
  illusionmoth: {
    id:'illusionmoth', name:'イリュージョンモス', types:['bug','psychic'],
    base:{hp:115,atk:105,def:100,spa:165,spd:120,spe:140}, catch:12, exp:340, growth:'mediumFast', ability:'effectspore',
    from:'moufu', evoStage:3,
    learn:[[1,'bugbuzz'],[1,'sludgebomb'],[1,'swarmwave'],[1,'venomstorm'],[1,'megadrain'],[1,'stringshot'],[1,'hypnosis'],[1,'lightscreen'],[10,'bugbite'],[10,'confusion'],[20,'xscissor'],[20,'miragebug'],[20,'psybeam'],[20,'psyshock'],[30,'prismsting'],[30,'carapacecrush'],[30,'psychic'],[30,'dreameater'],[34,'illusionscale'],[40,'mothveil'],[46,'silkspray'],[52,'sludgewave'],[58,'plaguewind'],[66,'bugbuzz'],[74,'venomstorm']],
    desc:'はねの もようを みた ものは、もう おなじ ゆめを みられないという。',
  },

  /* ==== 2だんしんか 13: ノーマル / フェアリー ==== */
  fuwami: {
    id:'fuwami', name:'フワミ', types:['normal','fairy'],
    base:{hp:70,atk:40,def:45,spa:55,spd:60,spe:45}, catch:140, exp:75, growth:'mediumFast', ability:'adaptability',
    evolve:{ level:38, into:'fuwamirage' },
    learn:[[1,'tackle'],[1,'growl'],[5,'charm'],[9,'headbutt'],[13,'fairywind'],[17,'bodyslam'],[21,'drainingkiss'],[25,'miragefairy'],[29,'dazzlinggleam'],[33,'moonlight']],
    desc:'ふわふわの わたげに つつまれた いきもの。さわると しあわせな きもちに なる。',
  },
  fuwamirage: {
    id:'fuwamirage', name:'フワミラージュ', types:['normal','fairy'],
    base:{hp:135,atk:85,def:100,spa:125,spd:135,spe:110}, catch:48, exp:225, growth:'mediumFast', ability:'adaptability',
    from:'fuwami', evoStage:2,
    learn:[[1,'bodyslam'],[1,'moonblast'],[1,'dazzlinggleam'],[1,'miragefairy'],[1,'charm'],[1,'sing'],[1,'rest'],[1,'protect'],[10,'swift'],[10,'drainingkiss'],[20,'headbutt'],[20,'mirageclaw'],[20,'prismkiss'],[30,'playrough'],[30,'crushgrip'],[30,'starfall'],[30,'moonpetal'],[36,'feywind'],[40,'doubleedge'],[42,'fairyveil'],[48,'starlight'],[50,'hyperbeam'],[54,'radiance'],[62,'moonlight'],[70,'prismtackle']],
    desc:'わたげの おくに かくれている ようせい。その ゆめは みる ものの ねがいを かなえる。',
  },

  /* ==== 2だんしんか 14: いわ / あく ==== */
  iwami: {
    id:'iwami', name:'イワミ', types:['rock','dark'],
    base:{hp:60,atk:65,def:60,spa:30,spd:40,spe:35}, catch:150, exp:74, growth:'mediumSlow', ability:'strongjaw',
    evolve:{ level:40, into:'gansekimirage' },
    learn:[[1,'tackle'],[1,'harden'],[5,'rockthrow'],[9,'bite'],[13,'sandstorm'],[17,'rockslide'],[21,'crunch'],[25,'miragestone'],[29,'stoneedge'],[33,'miragedark']],
    desc:'いわの われめから うまれた いきもの。くらくて せまい ところが すき。',
  },
  gansekimirage: {
    id:'gansekimirage', name:'ガンセキミラージュ', types:['rock','dark'],
    base:{hp:130,atk:155,def:150,spa:85,spd:100,spe:105}, catch:45, exp:230, growth:'mediumSlow', ability:'strongjaw',
    from:'iwami', evoStage:2,
    learn:[[1,'stoneedge'],[1,'crunch'],[1,'miragestone'],[1,'miragedark'],[1,'rockblast'],[1,'sandblast'],[1,'sandstorm'],[10,'bite'],[10,'rockthrow'],[20,'dragonfang'],[20,'rockslide'],[20,'powergem'],[20,'darkpulse'],[20,'knockoff'],[30,'prismrock'],[30,'shadowfang'],[30,'bouldercrash'],[30,'ancientforce'],[30,'foulplay'],[30,'earthquake'],[36,'crystalcannon'],[42,'blackhole'],[48,'stoneveil'],[54,'nightclaw'],[62,'rockwave'],[70,'titaniumcrash']],
    desc:'いわの からだに やみを やどした。その かみつきは どんな よろいも つらぬく。',
  },

  /* ==== 2だんしんか 15: じめん / かくとう ==== */
  tsuchikozou: {
    id:'tsuchikozou', name:'ツチコゾウ', types:['ground','fighting'],
    base:{hp:65,atk:60,def:55,spa:30,spd:40,spe:45}, catch:150, exp:74, growth:'mediumSlow', ability:'scrappy',
    evolve:{ level:40, into:'daichigouzan' },
    learn:[[1,'mudslap'],[1,'leer'],[5,'karatechop'],[9,'bulldoze'],[13,'dig'],[17,'brickbreak'],[21,'mirageearth'],[25,'earthquake'],[29,'closecombat'],[33,'sandclaw']],
    desc:'つちの なかから あらわれる ちいさな ぞう。あしおとで じめんが ふるえる。',
  },
  daichigouzan: {
    id:'daichigouzan', name:'ダイチゴウザン', types:['ground','fighting'],
    base:{hp:145,atk:160,def:140,spa:90,spd:105,spe:100}, catch:45, exp:228, growth:'mediumSlow', ability:'scrappy',
    from:'tsuchikozou', evoStage:2,
    learn:[[1,'earthquake'],[1,'closecombat'],[1,'earthpower'],[1,'mirageearth'],[1,'mudslap'],[1,'desertveil'],[1,'sandstorm'],[1,'rockblast'],[1,'machpunch'],[1,'seismictoss'],[1,'counterstance'],[10,'bulldoze'],[10,'karatechop'],[20,'dig'],[20,'sandclaw'],[20,'rockslide'],[20,'brickbreak'],[30,'terraquake'],[30,'mudcannon'],[30,'stoneedge'],[36,'rockfall'],[42,'finalblow'],[48,'dustveil'],[54,'earthpillar'],[62,'meteorfist'],[70,'earthquake']],
    desc:'だいちを ささえる きょぞう。その いちげきは やまを くずし、かわを まげる。',
  },

  /* ==== 2だんしんか 16: あく / かくとう ==== */
  shadowinu: {
    id:'shadowinu', name:'シャドウイヌ', types:['dark','fighting'],
    base:{hp:55,atk:65,def:45,spa:40,spd:40,spe:65}, catch:150, exp:74, growth:'mediumFast', ability:'reckless',
    evolve:{ level:38, into:'yamiookami' },
    learn:[[1,'scratch'],[1,'leer'],[5,'bite'],[9,'quickattack'],[13,'suckerpunch'],[17,'crunch'],[21,'brickbreak'],[25,'nightclaw'],[29,'miragepunch'],[33,'shadowfang']],
    desc:'かげに すむ こいぬ。なきごえは こどもの ように たかく、よるに だけ きこえる。',
  },
  yamiookami: {
    id:'yamiookami', name:'ヤミオオカミ', types:['dark','fighting'],
    base:{hp:115,atk:150,def:100,spa:105,spd:100,spe:145}, catch:45, exp:228, growth:'mediumFast', ability:'reckless',
    from:'shadowinu', evoStage:2,
    learn:[[1,'crunch'],[1,'closecombat'],[1,'nightclaw'],[1,'shadowfang'],[1,'nastyplot'],[1,'nightmare'],[1,'machpunch'],[10,'bite'],[20,'knockoff'],[20,'darkpulse'],[20,'miragedark'],[20,'brickbreak'],[20,'extremespeed'],[30,'nightfall'],[30,'foulplay'],[30,'voidwave'],[30,'wildcharge'],[36,'finalblow'],[40,'doubleedge'],[40,'flareblitz'],[40,'bravebird'],[42,'darkveil'],[48,'blackhole'],[54,'meteorfist'],[62,'suckerpunch'],[70,'closecombat']],
    desc:'つきの ない よるに だけ あらわれる おおかみ。その きばは やみを かみきる。',
  },

  /* ==== 2だんしんか 17: どく / ひこう ==== */
  dokubane: {
    id:'dokubane', name:'ドクバネ', types:['poison','flying'],
    base:{hp:50,atk:55,def:40,spa:50,spd:45,spe:75}, catch:150, exp:74, growth:'mediumFast', ability:'poisonpoint',
    evolve:{ level:38, into:'venomwing' },
    learn:[[1,'poisonsting'],[1,'peck'],[5,'wingattack'],[9,'toxic'],[13,'sludge'],[17,'aerialace'],[21,'poisonjab'],[25,'poisonfeather'],[29,'miragevenom'],[33,'venomstorm']],
    desc:'どくの はねを もつ とり。はばたく たびに うすむらさきの りんぷんが ちる。',
  },
  venomwing: {
    id:'venomwing', name:'ヴェノムウィング', types:['poison','flying'],
    base:{hp:105,atk:145,def:115,spa:110,spd:95,spe:150}, catch:45, exp:228, growth:'mediumFast', ability:'infiltrator',
    from:'dokubane', evoStage:2,
    learn:[[1,'sludgebomb'],[1,'aerialace'],[1,'venomstorm'],[1,'poisonfeather'],[1,'poisonsting'],[1,'toxic'],[1,'corrode'],[1,'peck'],[1,'windveil'],[1,'featherstorm'],[10,'wingattack'],[20,'poisonjab'],[20,'venoshock'],[20,'sludge'],[20,'galeburst'],[30,'bravebird'],[30,'fly'],[30,'talonstrike'],[36,'toxicclaw'],[40,'hurricane'],[42,'tempest'],[48,'plaguewind'],[54,'acidveil'],[62,'sludgewave'],[70,'skyfall']],
    desc:'どくの かぜを まきおこす おおとり。その つばさに ふれた ものは 3にち ねこむ。',
  },

  /* ==== 2だんしんか 18: はがね / ひこう ==== */
  haganehane: {
    id:'haganehane', name:'ハガネハネ', types:['steel','flying'],
    base:{hp:55,atk:60,def:65,spa:35,spd:50,spe:55}, catch:150, exp:76, growth:'mediumSlow', ability:'moldbreaker',
    evolve:{ level:40, into:'steelfeather' },
    learn:[[1,'peck'],[1,'metalclaw'],[5,'wingattack'],[9,'irondefense'],[13,'aerialace'],[17,'irontail'],[21,'metalspike'],[25,'miragewing'],[29,'skyfall'],[33,'ironstorm']],
    desc:'はがねの はねを もつ とり。あめの ひは からだが さびて しまう。',
  },
  steelfeather: {
    id:'steelfeather', name:'スチールフェザー', types:['steel','flying'],
    base:{hp:110,atk:145,def:135,spa:95,spd:110,spe:130}, catch:45, exp:230, growth:'mediumSlow', ability:'moldbreaker',
    from:'haganehane', evoStage:2,
    learn:[[1,'irontail'],[1,'bravebird'],[1,'ironstorm'],[1,'skyfall'],[1,'bulletpunch'],[1,'irondefense'],[1,'peck'],[1,'featherstorm'],[1,'agility'],[10,'metalclaw'],[10,'metalspike'],[10,'wingattack'],[10,'aerialace'],[20,'galeburst'],[30,'railcannon'],[30,'meteormash'],[30,'fly'],[30,'skyprism'],[36,'talonstrike'],[40,'hurricane'],[42,'steelvow'],[48,'magnetveil'],[54,'titaniumcrash'],[62,'skyfall'],[70,'ironstorm']],
    desc:'はがねの つばさで そらを きりさく。その おとは かみなりの ように ひびく。',
  },

  /* ==== 2だんしんか 19: ゴースト / はがね ==== */
  kanabou: {
    id:'kanabou', name:'カナボウ', types:['ghost','steel'],
    base:{hp:50,atk:55,def:70,spa:45,spd:55,spe:35}, catch:140, exp:76, growth:'mediumSlow', ability:'filter',
    evolve:{ level:42, into:'ghostarmor' },
    learn:[[1,'lick'],[1,'harden'],[5,'metalclaw'],[9,'confuseray'],[13,'shadowclaw'],[17,'irondefense'],[21,'shadowball'],[25,'metalspike'],[29,'mirageghost'],[33,'ironstorm']],
    desc:'すてられた かなぼうに たましいが やどった。よるに なると ひとりでに うごく。',
  },
  ghostarmor: {
    id:'ghostarmor', name:'ゴーストアーマー', types:['ghost','steel'],
    base:{hp:105,atk:135,def:175,spa:100,spd:135,spe:75}, catch:45, exp:230, growth:'mediumSlow', ability:'prankster',
    from:'kanabou', evoStage:2,
    learn:[[1,'shadowball'],[1,'flashcannon'],[1,'metalspike'],[1,'mirageghost'],[1,'nightshade'],[1,'confuseray'],[1,'lick'],[1,'bulletpunch'],[1,'irondefense'],[1,'protect'],[1,'substitute'],[1,'rest'],[1,'toxic'],[1,'thunderwave'],[10,'metalclaw'],[20,'shadowclaw'],[20,'phantomclaw'],[20,'hex'],[30,'shadowforce'],[30,'meteormash'],[36,'ironstorm'],[42,'prismcannon'],[48,'nightfall'],[54,'steelvow'],[62,'curse'],[70,'titaniumcrash']],
    desc:'こだいの よろいに のろいが やどった。かつての あるじを いまも さがしている。',
  },

  /* ==== 2だんしんか 20: ドラゴン / ほのお ==== */
  ryuuhi: {
    id:'ryuuhi', name:'リュウヒ', types:['dragon','fire'],
    base:{hp:60,atk:70,def:50,spa:65,spd:50,spe:55}, catch:140, exp:78, growth:'slow', ability:'flashfire',
    evolve:{ level:42, into:'kagenmirage' },
    learn:[[1,'ember'],[1,'leer'],[5,'dragonbreath'],[9,'bite'],[13,'dragonclaw'],[17,'flamethrower'],[21,'dragonpulse'],[25,'miragedraco'],[29,'firefeather'],[33,'dragonfang']],
    desc:'ほのおを はく ちいさな りゅう。ゆめを みながら そらを とぶ。',
  },
  kagenmirage: {
    id:'kagenmirage', name:'カゲンミラージュ', types:['dragon','fire'],
    base:{hp:120,atk:160,def:110,spa:160,spd:110,spe:130}, catch:35, exp:240, growth:'slow', ability:'flashfire',
    from:'ryuuhi', evoStage:2,
    learn:[[1,'flamethrower'],[1,'dragonpulse'],[1,'infernowave'],[1,'miragedraco'],[1,'dragondance'],[1,'scaleburst'],[1,'heatveil'],[1,'sunnyday'],[1,'willowisp'],[10,'dragonbreath'],[20,'dragonclaw'],[20,'dragonfang'],[20,'blazeclaw'],[20,'firepunch'],[30,'dragonrush'],[30,'flamewheel'],[30,'emberstorm'],[32,'fireblast'],[38,'dragonstorm'],[40,'flareblitz'],[44,'skyclaw'],[50,'wyrmveil'],[50,'overheat'],[56,'originroar'],[64,'sunburst'],[72,'dracometeor']],
    desc:'かげと ほのおを あやつる りゅう。その すがたは ゆらめいて、つかもうとすると きえる。',
  },

  /* ==== 2だんしんか 21: みず / こおり ==== */
  kooriuo: {
    id:'kooriuo', name:'コオリウオ', types:['water','ice'],
    base:{hp:55,atk:45,def:50,spa:60,spd:55,spe:55}, catch:150, exp:76, growth:'mediumSlow', ability:'stormdrain',
    evolve:{ level:40, into:'icerevia' },
    learn:[[1,'watergun'],[1,'growl'],[5,'icywind'],[9,'bubblebeam'],[13,'aurorabeam'],[17,'surf'],[21,'icebeam'],[25,'mirageice'],[29,'aquaveil'],[33,'prismhail']],
    desc:'こおりの うろこを もつ さかな。つめたい うみの そこを ゆっくり およぐ。',
  },
  icerevia: {
    id:'icerevia', name:'アイスリヴァイア', types:['water','ice'],
    base:{hp:130,atk:100,def:115,spa:165,spd:125,spe:115}, catch:45, exp:228, growth:'mediumSlow', ability:'stormdrain',
    from:'kooriuo', evoStage:2,
    learn:[[1,'icebeam'],[1,'surf'],[1,'prismhail'],[1,'mirageice'],[1,'hail'],[1,'haze'],[1,'iceveil'],[1,'aquajet'],[1,'mirrorwave'],[10,'icywind'],[10,'snowburst'],[10,'brinejet'],[20,'aurorabeam'],[20,'frostclaw'],[20,'icepunch'],[20,'scald'],[20,'bubblebeam'],[20,'waterfall'],[30,'blizzard'],[36,'tidalprism'],[40,'glaciercrash'],[42,'absolutezero'],[48,'frozenmirror'],[54,'oceanorb'],[62,'blizzard'],[70,'hydropump']],
    desc:'こおりの うみを しはいする りゅう。その といきは うみを こおらせ、ゆきを ふらせる。',
  },

  /* ==== 2だんしんか 22: エスパー / フェアリー ==== */
  yumemi: {
    id:'yumemi', name:'ユメミ', types:['psychic','fairy'],
    base:{hp:45,atk:30,def:40,spa:70,spd:60,spe:65}, catch:140, exp:76, growth:'mediumSlow', ability:'tintedlens',
    evolve:{ level:40, into:'dreamirage' },
    learn:[[1,'confusion'],[1,'growl'],[5,'fairywind'],[9,'psybeam'],[13,'hypnosis'],[17,'calmmind'],[21,'psychic'],[25,'prismbeam'],[29,'miragefairy'],[33,'dreameater']],
    desc:'ゆめの なかに すむ ちいさな せいれい。おきた とき、ゆめの つづきを はなしてくれる。',
  },
  dreamirage: {
    id:'dreamirage', name:'ドリームミラージュ', types:['psychic','fairy'],
    base:{hp:115,atk:80,def:95,spa:160,spd:155,spe:136}, catch:45, exp:228, growth:'mediumSlow', ability:'tintedlens',
    from:'yumemi', evoStage:2,
    learn:[[1,'psychic'],[1,'moonblast'],[1,'astralbeam'],[1,'miragefairy'],[1,'hypnosis'],[1,'storedpower'],[1,'lightscreen'],[1,'reflect'],[1,'rest'],[1,'fairywind'],[10,'confusion'],[10,'drainingkiss'],[20,'psybeam'],[20,'dreamclaw'],[20,'prismkiss'],[20,'dazzlinggleam'],[30,'dreameater'],[30,'moonpetal'],[30,'playrough'],[32,'psyshock'],[38,'starlight'],[44,'dreamkiss'],[50,'mindveil'],[56,'radiance'],[64,'psychic'],[72,'futuresight']],
    desc:'みる ものの ゆめを さまよう せいれい。その ゆめは とても しあわせで、さめたく なくなる。',
  },

  /* ==== 2だんしんか 23: くさ / フェアリー ==== */
  hanami: {
    id:'hanami', name:'ハナミ', types:['grass','psychic'],
    base:{hp:50,atk:40,def:45,spa:65,spd:60,spe:55}, catch:140, exp:76, growth:'mediumSlow', ability:'waterabsorb',
    evolve:{ level:40, into:'flowermirage' },
    learn:[[1,'vinewhip'],[1,'growl'],[5,'fairywind'],[9,'razorleaf'],[13,'leechseed'],[17,'drainingkiss'],[21,'energyball'],[25,'bloomprism'],[29,'mirageleaf'],[33,'moonblast']],
    desc:'はなの なかに かくれている せいれい。はなを つむ ときは、そっと あやまって あげて。',
  },
  flowermirage: {
    id:'flowermirage', name:'フラワーミラージュ', types:['grass','psychic'],
    base:{hp:130,atk:85,def:105,spa:160,spd:140,spe:120}, catch:45, exp:228, growth:'mediumSlow', ability:'waterabsorb',
    from:'hanami', evoStage:2,
    learn:[[1,'energyball'],[1,'moonblast'],[1,'bloomprism'],[1,'miragefairy'],[1,'leechseed'],[1,'synthesis'],[1,'sleeppowder'],[1,'seedcannon'],[1,'bulletseed'],[1,'hypnosis'],[10,'razorleaf'],[10,'drainingkiss'],[20,'gigadrain'],[20,'thornwhip'],[20,'rootgrasp'],[20,'psybeam'],[20,'psyshock'],[30,'petalstorm'],[30,'petalblizzard'],[30,'psychic'],[36,'feywind'],[42,'starlight'],[48,'photosynth'],[54,'fairyveil'],[62,'radiance'],[70,'petalstorm']],
    desc:'はなばたけの ぬし。その かおりは みる ものの こころを いやし、ゆめへ といざなう。',
  },

  /* ==== 2だんしんか 24: でんき / はがね ==== */
  denji: {
    id:'denji', name:'デンジ', types:['electric','steel'],
    base:{hp:50,atk:55,def:60,spa:50,spd:45,spe:45}, catch:150, exp:76, growth:'mediumFast', ability:'voltabsorb',
    evolve:{ level:40, into:'boltmirage' },
    learn:[[1,'thundershock'],[1,'harden'],[5,'metalclaw'],[9,'thunderwave'],[13,'spark'],[17,'flashcannon'],[21,'thunderbolt'],[25,'miragebolt'],[29,'metalspike'],[33,'chargefield']],
    desc:'でんきを ためる ちいさな きかい。かみなりが なると、うれしそうに はしりまわる。',
  },
  boltmirage: {
    id:'boltmirage', name:'ボルトミラージュ', types:['electric','steel'],
    base:{hp:105,atk:125,def:155,spa:140,spd:135,spe:114}, catch:45, exp:228, growth:'mediumFast', ability:'voltabsorb',
    from:'denji', evoStage:2,
    learn:[[1,'thunderbolt'],[1,'flashcannon'],[1,'thunder'],[1,'miragebolt'],[1,'thundershock'],[1,'sparkveil'],[1,'bulletpunch'],[1,'irondefense'],[1,'magnetveil'],[1,'protect'],[10,'chargebeam'],[10,'metalclaw'],[10,'metalspike'],[20,'spark'],[20,'staticclaw'],[20,'thunderpunch'],[20,'voltfeather'],[30,'ioncannon'],[30,'wildcharge'],[30,'meteormash'],[36,'railcannon'],[42,'lightningwhip'],[48,'chargefield'],[54,'steelvow'],[62,'thunderstorm'],[70,'railcannon']],
    desc:'でんきと はがねを あやつる きょだいな きかい。その からだに ふれると すべての でんきが きえる。',
  },
});

/* ---------- 新規パチモン 第2弾 (40) ----------
   幻影諸島の 草むらに 出るのは、ここに いる しんか前の
   すがただけ。どの 系統も さいごまで しんかする。 */
Object.assign(SPECIES, {
  /* ==== 3だんしんか 13: でんき / くさ ==== */
  bibiri: {
    id:'bibiri', name:'ビビリ', types:['electric'],
    base:{hp:48,atk:52,def:45,spa:58,spd:48,spe:62}, catch:150, exp:72, growth:'mediumFast', ability:'static',
    evolve:{ level:32, into:'denkisou' },
    learn:[[1,'thundershock'],[1,'growl'],[5,'vinewhip'],[9,'thunderwave'],[13,'razorleaf'],[17,'spark'],[21,'miragebolt'],[25,'leechseed'],[29,'thunderbolt']],
    desc:'でんきを まとった ちいさな はっぱむし。おどろくと しげみごと ひかって しまう。',
  },
  denkisou: {
    id:'denkisou', name:'デンキソウ', types:['electric','grass'],
    base:{hp:72,atk:70,def:66,spa:90,spd:72,spe:82}, catch:85, exp:145, growth:'mediumFast', ability:'lightningrod',
    evolve:{ level:54, into:'raikouju' },
    learn:[[1,'thundershock'],[1,'vinewhip'],[1,'spark'],[1,'miragebolt'],[24,'razorleaf'],[28,'energyball'],[32,'thunderbolt'],[36,'seedcannon'],[40,'thunder'],[44,'mirageleaf']],
    desc:'かみなりを すう くさの パチモン。はっぱの さきに たまった でんきで よるを てらす。',
  },
  raikouju: {
    id:'raikouju', name:'ライコウジュ', types:['electric','grass'],
    base:{hp:140,atk:98,def:92,spa:168,spd:108,spe:124}, catch:15, exp:338, growth:'mediumFast', ability:'lightningrod',
    from:'denkisou', evoStage:3,
    learn:[[1,'thunderbolt'],[1,'energyball'],[1,'thunder'],[1,'mirageleaf'],[1,'thundershock'],[1,'thunderwave'],[1,'seedcannon'],[1,'bulletseed'],[1,'leechseed'],[1,'synthesis'],[10,'chargebeam'],[10,'vinewhip'],[10,'razorleaf'],[20,'spark'],[20,'thunderpunch'],[20,'gigadrain'],[20,'miragebolt'],[30,'wildcharge'],[34,'leafstorm'],[40,'solarbeam'],[46,'thunderstorm'],[52,'photosynth'],[58,'ioncannon'],[66,'petalstorm']],
    desc:'らいうんの したで そだつ でんきの たいぼく。その えだに ふれると しびれる。',
  },

  /* ==== 3だんしんか 14: ほのお / はがね ==== */
  kajiba: {
    id:'kajiba', name:'カジバ', types:['fire'],
    base:{hp:50,atk:60,def:48,spa:52,spd:45,spe:58}, catch:150, exp:72, growth:'mediumSlow', ability:'blaze',
    evolve:{ level:33, into:'kouba' },
    learn:[[1,'ember'],[1,'growl'],[5,'metalclaw'],[9,'willowisp'],[13,'firepunch'],[17,'flamewheel'],[21,'heatveil'],[25,'blazeclaw'],[29,'fireblast']],
    desc:'かじばの ゆうれいと よばれる こがねの こ。からだの すきまから ひのこが もれる。',
  },
  kouba: {
    id:'kouba', name:'コウバ', types:['fire','steel'],
    base:{hp:78,atk:92,def:82,spa:72,spd:66,spe:70}, catch:85, exp:145, growth:'mediumSlow', ability:'heatproof',
    evolve:{ level:55, into:'haganeou' },
    learn:[[1,'ember'],[1,'metalclaw'],[1,'flamewheel'],[1,'blazeclaw'],[26,'irondefense'],[30,'firepunch'],[34,'metalspike'],[38,'flashcannon'],[42,'heatveil'],[46,'ironstorm']],
    desc:'かじばの たたきだいで そだった はがねの けもの。つめは やけた てつの いろ。',
  },
  haganeou: {
    id:'haganeou', name:'ハガネオウ', types:['fire','steel'],
    base:{hp:105,atk:152,def:158,spa:100,spd:122,spe:100}, catch:16, exp:338, growth:'mediumSlow', ability:'heatproof',
    from:'kouba', evoStage:3,
    learn:[[1,'flareblitz'],[1,'ironstorm'],[1,'fireblast'],[1,'titaniumcrash'],[1,'ember'],[1,'sunnyday'],[1,'willowisp'],[1,'bulletpunch'],[1,'irondefense'],[1,'protect'],[10,'metalclaw'],[10,'metalspike'],[20,'firepunch'],[20,'blazeclaw'],[30,'flamethrower'],[30,'flamewheel'],[30,'irontail'],[36,'flareblitz'],[42,'flashcannon'],[48,'infernowave'],[50,'overheat'],[54,'ironstorm'],[60,'heatveil'],[68,'finalblow']],
    desc:'やまの かじばを まもる てつの おう。その たてがわは どんな ほのおも はねかえす。',
  },

  /* ==== 3だんしんか 15: じめん / フェアリー ==== */
  tsuchimomo: {
    id:'tsuchimomo', name:'ツチモモ', types:['ground'],
    base:{hp:58,atk:48,def:52,spa:50,spd:48,spe:42}, catch:160, exp:68, growth:'mediumSlow', ability:'cutecharm',
    evolve:{ level:32, into:'sabakuri' },
    learn:[[1,'tackle'],[1,'mudslap'],[5,'fairywind'],[9,'bulldoze'],[13,'charm'],[17,'dig'],[21,'drainingkiss'],[25,'earthpower'],[29,'moonblast']],
    desc:'つちの なかで ねむる ももの ような パチモン。あたたかい じめんを このんで すむ。',
  },
  sabakuri: {
    id:'sabakuri', name:'サバクリ', types:['ground','fairy'],
    base:{hp:88,atk:66,def:78,spa:76,spd:72,spe:58}, catch:85, exp:142, growth:'mediumSlow', ability:'cutecharm',
    evolve:{ level:54, into:'daichihime' },
    learn:[[1,'mudslap'],[1,'fairywind'],[1,'bulldoze'],[1,'drainingkiss'],[26,'dig'],[30,'earthpower'],[34,'moonblast'],[38,'sandclaw'],[42,'playrough'],[46,'earthpillar']],
    desc:'さばくに さく はなの つぼみが そだった すがた。あしあとには きんいろの すな が のこる。',
  },
  daichihime: {
    id:'daichihime', name:'ダイチヒメ', types:['ground','fairy'],
    base:{hp:145,atk:82,def:118,spa:168,spd:112,spe:146}, catch:15, exp:335, growth:'mediumSlow', ability:'filter',
    from:'sabakuri', evoStage:3,
    learn:[[1,'earthpower'],[1,'moonblast'],[1,'playrough'],[1,'earthpillar'],[1,'mudslap'],[1,'fairywind'],[1,'moonlight'],[1,'charm'],[1,'rest'],[10,'bulldoze'],[10,'drainingkiss'],[20,'dig'],[20,'sandclaw'],[20,'prismkiss'],[30,'mudcannon'],[30,'earthquake'],[30,'moonpetal'],[36,'earthpower'],[40,'starlight'],[42,'dazzlinggleam'],[48,'terraquake'],[54,'moonblast'],[60,'earthpillar'],[68,'radiance']],
    desc:'だいちの めぐみを まもる ひめ。その あしもとから はなと みどりが あふれでる。',
  },

  /* ==== 3だんしんか 16: どく / はがね ==== */
  dokukiba: {
    id:'dokukiba', name:'ドクキバ', types:['poison'],
    base:{hp:52,atk:58,def:50,spa:48,spd:44,spe:56}, catch:150, exp:72, growth:'mediumSlow', ability:'poisonpoint',
    evolve:{ level:34, into:'dokuhagane' },
    learn:[[1,'poisonsting'],[1,'leer'],[5,'metalclaw'],[9,'acidveil'],[13,'toxicclaw'],[17,'venoshock'],[21,'metalspike'],[25,'corrode'],[29,'sludgebomb']],
    desc:'どくを ふくむ ちいさな きばの パチモン。かみつかれると てつの ように かたくなる。',
  },
  dokuhagane: {
    id:'dokuhagane', name:'ドクハガネ', types:['poison','steel'],
    base:{hp:80,atk:86,def:88,spa:70,spd:68,spe:58}, catch:85, exp:145, growth:'mediumSlow', ability:'ironbarbs',
    evolve:{ level:56, into:'venomgear' },
    learn:[[1,'poisonsting'],[1,'metalclaw'],[1,'toxicclaw'],[1,'metalspike'],[26,'venoshock'],[30,'irondefense'],[34,'sludgebomb'],[38,'flashcannon'],[42,'toxic'],[46,'plaguewind']],
    desc:'さびた よろいを まとった どくの けもの。その トゲに さされると はがねも とける。',
  },
  venomgear: {
    id:'venomgear', name:'ヴェノムギア', types:['poison','steel'],
    base:{hp:108,atk:138,def:152,spa:134,spd:98,spe:100}, catch:16, exp:338, growth:'mediumSlow', ability:'ironbarbs',
    from:'dokuhagane', evoStage:3,
    learn:[[1,'sludgebomb'],[1,'flashcannon'],[1,'ironstorm'],[1,'venomstorm'],[1,'poisonsting'],[1,'acidarmor'],[1,'toxic'],[1,'corrode'],[1,'bulletpunch'],[1,'irondefense'],[1,'protect'],[10,'metalclaw'],[10,'metalspike'],[20,'poisonjab'],[20,'toxicclaw'],[20,'venoshock'],[20,'sludge'],[30,'irontail'],[38,'sludgewave'],[44,'flashcannon'],[50,'plaguewind'],[56,'railcannon'],[62,'venomstorm'],[70,'titaniumcrash']],
    desc:'どくの はがねを きたえた きかいの ような パチモン。まわる ギアから どくの けむりが でる。',
  },

  /* ==== 3だんしんか 17: エスパー / あく ==== */
  yomibito: {
    id:'yomibito', name:'ヨミビト', types:['psychic'],
    base:{hp:52,atk:42,def:48,spa:64,spd:56,spe:52}, catch:150, exp:74, growth:'slow', ability:'owntempo',
    evolve:{ level:33, into:'kurayami' },
    learn:[[1,'confusion'],[1,'leer'],[5,'psybeam'],[9,'hypnosis'],[13,'confuseray'],[17,'shadowclaw'],[21,'miragemind'],[25,'darkpulse'],[29,'psychic']],
    desc:'よみの よるに あらわれる ちいさな みこ。ひとみの おくに 星が うかぶ。',
  },
  kurayami: {
    id:'kurayami', name:'クラヤミ', types:['psychic','dark'],
    base:{hp:76,atk:58,def:68,spa:96,spd:82,spe:70}, catch:85, exp:148, growth:'slow', ability:'infiltrator',
    evolve:{ level:55, into:'yominoou' },
    learn:[[1,'psybeam'],[1,'hypnosis'],[1,'darkpulse'],[1,'miragemind'],[26,'confuseray'],[30,'shadowball'],[34,'psychowave'],[38,'nightclaw'],[42,'nastyplot'],[46,'nightfall']],
    desc:'くらやみの なかで ひかる めを もつ みこ。その こえは ゆめの そこから ひびく。',
  },
  yominoou: {
    id:'yominoou', name:'ヨミノオウ', types:['psychic','dark'],
    base:{hp:140,atk:80,def:92,spa:140,spd:130,spe:128}, catch:14, exp:342, growth:'slow', ability:'infiltrator',
    from:'kurayami', evoStage:3,
    learn:[[1,'psychic'],[1,'darkpulse'],[1,'shadowball'],[1,'nightfall'],[1,'hypnosis'],[1,'confuseray'],[1,'storedpower'],[1,'calmmind'],[1,'lightscreen'],[1,'reflect'],[10,'confusion'],[10,'bite'],[20,'psybeam'],[20,'psyshock'],[20,'crunch'],[20,'suckerpunch'],[20,'nightclaw'],[30,'dreameater'],[30,'foulplay'],[38,'psychowave'],[44,'nastyplot'],[50,'blackhole'],[56,'futuresight'],[62,'astralbeam'],[70,'voidwave']],
    desc:'よみの くにを しはいする おう。その ひとみを のぞいた ものは みらいを みるという。',
  },

  /* ==== 3だんしんか 18: むし / でんき ==== */
  denkimushi: {
    id:'denkimushi', name:'デンキムシ', types:['bug'],
    base:{hp:46,atk:54,def:46,spa:52,spd:44,spe:66}, catch:160, exp:70, growth:'mediumFast', ability:'compoundeyes',
    evolve:{ level:30, into:'jiraibachi' },
    learn:[[1,'stringshot'],[1,'bugbite'],[5,'thundershock'],[9,'thunderwave'],[13,'spark'],[17,'prismsting'],[21,'voltfeather'],[25,'agility'],[29,'thunderbolt']],
    desc:'でんきを まとった ちいさな むし。あしの さきで かみなりを つくる。',
  },
  jiraibachi: {
    id:'jiraibachi', name:'ジライバチ', types:['bug','electric'],
    base:{hp:68,atk:82,def:64,spa:76,spd:62,spe:104}, catch:85, exp:143, growth:'mediumFast', ability:'technician',
    evolve:{ level:52, into:'raijinmoth' },
    learn:[[1,'bugbite'],[1,'thundershock'],[1,'spark'],[1,'prismsting'],[24,'thunderwave'],[28,'xscissor'],[32,'staticclaw'],[36,'thunderbolt'],[40,'swarmwave'],[44,'thunderstorm']],
    desc:'はねの さきから でんきの はりを とばす はち。すばやさで あいてを おいかける。',
  },
  raijinmoth: {
    id:'raijinmoth', name:'ライジンモス', types:['bug','electric'],
    base:{hp:96,atk:112,def:110,spa:140,spd:110,spe:130}, catch:13, exp:340, growth:'mediumFast', ability:'technician',
    from:'jiraibachi', evoStage:3,
    learn:[[1,'xscissor'],[1,'thunderbolt'],[1,'swarmwave'],[1,'staticclaw'],[1,'stringshot'],[1,'megadrain'],[1,'thundershock'],[1,'thunderwave'],[1,'agility'],[1,'lightscreen'],[1,'protect'],[10,'bugbite'],[10,'chargebeam'],[20,'miragebug'],[20,'spark'],[20,'thunderpunch'],[20,'voltfeather'],[30,'prismsting'],[34,'bugbuzz'],[40,'thunder'],[46,'illusionscale'],[52,'thunderstorm'],[58,'carapacecrush'],[66,'ioncannon']],
    desc:'かみなりの よるに あらわれる ちょう。はばたきが らいめいを よびよせる。',
  },

  /* ==== 3だんしんか 19: ドラゴン / こおり ==== */
  kooriryuu: {
    id:'kooriryuu', name:'コオリリュウ', types:['dragon'],
    base:{hp:56,atk:66,def:52,spa:54,spd:50,spe:54}, catch:140, exp:78, growth:'slow', ability:'icebody',
    evolve:{ level:36, into:'hyourin' },
    learn:[[1,'tackle'],[1,'leer'],[5,'dragonbreath'],[9,'icywind'],[13,'harden'],[17,'aurorabeam'],[21,'dragonclaw'],[25,'iceveil'],[29,'dragonpulse']],
    desc:'こおりの どうくつで うまれる ちいさな りゅう。いきが ふれると しもが はしる。',
  },
  hyourin: {
    id:'hyourin', name:'ヒョウリン', types:['dragon','ice'],
    base:{hp:88,atk:100,def:82,spa:82,spd:76,spe:74}, catch:80, exp:155, growth:'slow', ability:'icebody',
    evolve:{ level:58, into:'hyougaryuu' },
    learn:[[1,'dragonbreath'],[1,'icywind'],[1,'dragonclaw'],[1,'aurorabeam'],[28,'icepunch'],[32,'dragonpulse'],[36,'glaciercrash'],[40,'frozenmirror'],[44,'icebeam'],[48,'dragonrush']],
    desc:'ひょうがの りゅう。つばさは こおりで できていて、はばたくと ふぶきが まう。',
  },
  hyougaryuu: {
    id:'hyougaryuu', name:'ヒョウガリュウ', types:['dragon','ice'],
    base:{hp:115,atk:148,def:122,spa:116,spd:114,spe:110}, catch:12, exp:348, growth:'slow', ability:'icebody',
    from:'hyourin', evoStage:3,
    learn:[[1,'dragonrush'],[1,'icebeam'],[1,'glaciercrash'],[1,'dragonstorm'],[1,'dragondance'],[1,'scaleburst'],[1,'hail'],[1,'haze'],[1,'iceveil'],[10,'dragonbreath'],[10,'icywind'],[10,'snowburst'],[20,'dragonclaw'],[20,'dragonfang'],[20,'aurorabeam'],[20,'frostclaw'],[20,'icepunch'],[30,'dragonuppercut'],[40,'blizzard'],[46,'absolutezero'],[52,'dragonstorm'],[58,'prismhail'],[64,'wyrmveil'],[72,'dracometeor']],
    desc:'ひゃっかの こおりを まとった りゅうの おう。その ほえる こえは やまを こおらせる。',
  },

  /* ==== 3だんしんか 20: ひこう / じめん ==== */
  tsubakaze: {
    id:'tsubakaze', name:'ツバカゼ', types:['flying'],
    base:{hp:50,atk:60,def:46,spa:50,spd:44,spe:72}, catch:150, exp:74, growth:'mediumFast', ability:'keeneye',
    evolve:{ level:32, into:'sunakaze' },
    learn:[[1,'peck'],[1,'growl'],[5,'quickattack'],[9,'wingattack'],[13,'sandclaw'],[17,'aerialace'],[21,'bulldoze'],[25,'talonstrike'],[29,'bravebird']],
    desc:'すなを まいて とぶ ちいさな つばめ。あしあとを かぜで けす。',
  },
  sunakaze: {
    id:'sunakaze', name:'スナカゼ', types:['flying','ground'],
    base:{hp:78,atk:94,def:70,spa:72,spd:64,spe:104}, catch:85, exp:150, growth:'mediumFast', ability:'intimidate',
    evolve:{ level:54, into:'arashitaka' },
    learn:[[1,'wingattack'],[1,'sandclaw'],[1,'aerialace'],[1,'talonstrike'],[26,'bulldoze'],[30,'miragewing'],[34,'earthpower'],[38,'skyclaw'],[42,'bravebird'],[46,'earthpillar'],[50,'tempest']],
    desc:'さばくの かぜを おこす わし。つばさの ひとふりで すなの かべを つくる。',
  },
  arashitaka: {
    id:'arashitaka', name:'アラシタカ', types:['flying','ground'],
    base:{hp:108,atk:132,def:146,spa:100,spd:158,spe:132}, catch:14, exp:342, growth:'mediumFast', ability:'intimidate',
    from:'sunakaze', evoStage:3,
    learn:[[1,'bravebird'],[1,'earthpower'],[1,'skyfall'],[1,'tempest'],[1,'peck'],[1,'featherstorm'],[1,'agility'],[1,'roost'],[1,'mudslap'],[10,'wingattack'],[10,'aerialace'],[10,'bulldoze'],[20,'sandclaw'],[20,'rockslide'],[30,'fly'],[30,'talonstrike'],[30,'earthquake'],[30,'stoneedge'],[38,'terraquake'],[44,'skyfall'],[50,'tempest'],[56,'rockfall'],[62,'hurricane'],[70,'skyclaw']],
    desc:'あらしを よぶ そらの おう。つばさが つくる つむじかぜは やまを けずる。',
  },

  /* ==== 2だんしんか 13: いわ / でんき ==== */
  ishiden: {
    id:'ishiden', name:'イシデン', types:['rock'],
    base:{hp:56,atk:62,def:72,spa:50,spd:52,spe:38}, catch:150, exp:76, growth:'mediumSlow', ability:'sturdy',
    evolve:{ level:40, into:'ganrai' },
    learn:[[1,'tackle'],[1,'harden'],[5,'thundershock'],[9,'rockthrow'],[13,'thunderwave'],[17,'rockpolish'],[21,'spark'],[25,'rockblast'],[29,'thunderbolt']],
    desc:'いわに でんきが たまった パチモン。さわると びりっと しびれる。',
  },
  ganrai: {
    id:'ganrai', name:'ガンライ', types:['rock','electric'],
    base:{hp:128,atk:130,def:158,spa:96,spd:98,spe:72}, catch:45, exp:232, growth:'mediumSlow', ability:'lightningrod',
    from:'ishiden', evoStage:2,
    learn:[[1,'rockwave'],[1,'thunderbolt'],[1,'stoneedge'],[1,'staticclaw'],[1,'rockblast'],[1,'sandstorm'],[1,'thundershock'],[1,'thunderwave'],[1,'protect'],[10,'rockthrow'],[10,'chargebeam'],[20,'rockslide'],[20,'powergem'],[20,'miragestone'],[20,'spark'],[20,'thunderpunch'],[30,'wildcharge'],[34,'rockpolish'],[40,'thunder'],[40,'crystalcannon'],[46,'earthpillar'],[52,'ioncannon'],[58,'bouldercrash'],[64,'thunderstorm']],
    desc:'いわの からだに かみなりを ためこむ きょだいな パチモン。その いびきは らいめいの よう。',
  },

  /* ==== 2だんしんか 14: くさ / はがね ==== */
  kusabine: {
    id:'kusabine', name:'クサビ', types:['grass'],
    base:{hp:54,atk:58,def:58,spa:52,spd:50,spe:48}, catch:150, exp:74, growth:'mediumSlow', ability:'sapsipper',
    evolve:{ level:40, into:'haganelea' },
    learn:[[1,'vinewhip'],[1,'harden'],[5,'razorleaf'],[9,'metalclaw'],[13,'leechseed'],[17,'irondefense'],[21,'thornwhip'],[25,'metalspike'],[29,'seedcannon']],
    desc:'はがねの ように かたい くさ。ふまれるほど つよく そだつ。',
  },
  haganelea: {
    id:'haganelea', name:'ハガネレア', types:['grass','steel'],
    base:{hp:135,atk:122,def:148,spa:92,spd:148,spe:88}, catch:45, exp:230, growth:'mediumSlow', ability:'sapsipper',
    from:'kusabine', evoStage:2,
    learn:[[1,'metalspike'],[1,'razorleaf'],[1,'ironstorm'],[1,'seedcannon'],[1,'bulletseed'],[1,'leechseed'],[1,'synthesis'],[1,'sleeppowder'],[1,'bulletpunch'],[1,'protect'],[10,'vinewhip'],[10,'metalclaw'],[20,'thornwhip'],[20,'gigadrain'],[30,'energyball'],[30,'irontail'],[30,'meteormash'],[34,'irondefense'],[40,'seedcannon'],[46,'flashcannon'],[52,'leafstorm'],[58,'titaniumcrash'],[64,'petalstorm']],
    desc:'はがねの はを もつ きょだいな くさ。その つるは てつの ように しなる。',
  },

  /* ==== 2だんしんか 15: こおり / はがね ==== */
  kooribane: {
    id:'kooribane', name:'コオリバネ', types:['ice'],
    base:{hp:52,atk:56,def:62,spa:58,spd:54,spe:44}, catch:150, exp:76, growth:'mediumSlow', ability:'icebody',
    evolve:{ level:40, into:'hyougane' },
    learn:[[1,'tackle'],[1,'harden'],[5,'icywind'],[9,'metalclaw'],[13,'iceveil'],[17,'irondefense'],[21,'aurorabeam'],[25,'frostclaw'],[29,'icebeam']],
    desc:'こおりで できた はねを もつ パチモン。さむい ほど からだが かたくなる。',
  },
  hyougane: {
    id:'hyougane', name:'ヒョウガネ', types:['ice','steel'],
    base:{hp:106,atk:140,def:140,spa:110,spd:124,spe:76}, catch:45, exp:232, growth:'mediumSlow', ability:'icebody',
    from:'kooribane', evoStage:2,
    learn:[[1,'icebeam'],[1,'flashcannon'],[1,'glaciercrash'],[1,'ironstorm'],[1,'hail'],[1,'haze'],[1,'iceveil'],[1,'bulletpunch'],[1,'protect'],[10,'icywind'],[10,'snowburst'],[10,'metalclaw'],[10,'metalspike'],[20,'aurorabeam'],[20,'frostclaw'],[20,'icepunch'],[30,'irontail'],[30,'meteormash'],[34,'irondefense'],[40,'blizzard'],[46,'prismhail'],[52,'railcannon'],[58,'absolutezero'],[64,'titaniumcrash']],
    desc:'ひょうがの はがねを まとった パチモン。その からだは せんねんの こおりで できている。',
  },

  /* ==== 2だんしんか 16: かくとう / フェアリー ==== */
  kobushimaru: {
    id:'kobushimaru', name:'コブシマル', types:['fighting'],
    base:{hp:58,atk:68,def:50,spa:40,spd:46,spe:62}, catch:150, exp:75, growth:'mediumFast', ability:'guts',
    evolve:{ level:40, into:'seikenshi' },
    learn:[[1,'tackle'],[1,'leer'],[5,'karatechop'],[9,'charm'],[13,'machpunch'],[17,'fairywind'],[21,'brickbreak'],[25,'playrough'],[29,'closecombat']],
    desc:'ちいさな こぶしの けんし。なかまを まもる ために つよく なろうと している。',
  },
  seikenshi: {
    id:'seikenshi', name:'セイケンシ', types:['fighting','fairy'],
    base:{hp:108,atk:162,def:100,spa:78,spd:94,spe:148}, catch:42, exp:232, growth:'mediumFast', ability:'guts',
    from:'kobushimaru', evoStage:2,
    learn:[[1,'closecombat'],[1,'playrough'],[1,'meteorfist'],[1,'moonblast'],[1,'machpunch'],[1,'seismictoss'],[1,'bulletpunch'],[1,'bulkup'],[1,'fairywind'],[1,'charm'],[10,'karatechop'],[10,'drainingkiss'],[20,'brickbreak'],[20,'poisonjab'],[20,'extremespeed'],[20,'prismkiss'],[30,'shadowkick'],[30,'meteormash'],[34,'swordsdance'],[40,'finalblow'],[46,'moonpetal'],[52,'dragonuppercut'],[58,'dazzlinggleam'],[64,'battlecry']],
    desc:'せいなる こぶしを もつ けんし。その いちげきは 星の ひかりを まとう。',
  },

  /* ==== 2だんしんか 17: どく / エスパー ==== */
  dokume: {
    id:'dokume', name:'ドクメ', types:['poison'],
    base:{hp:50,atk:42,def:52,spa:64,spd:58,spe:48}, catch:150, exp:74, growth:'mediumSlow', ability:'poisonpoint',
    evolve:{ level:40, into:'psychodoku' },
    learn:[[1,'poisonsting'],[1,'confusion'],[5,'acidveil'],[9,'psybeam'],[13,'venoshock'],[17,'toxic'],[21,'hypnosis'],[25,'sludgebomb'],[29,'psychic']],
    desc:'どくの ひとみを もつ パチモン。みつめられると からだが うごかなく なる。',
  },
  psychodoku: {
    id:'psychodoku', name:'サイコドク', types:['poison','psychic'],
    base:{hp:104,atk:76,def:98,spa:156,spd:148,spe:104}, catch:43, exp:232, growth:'mediumSlow', ability:'infiltrator',
    from:'dokume', evoStage:2,
    learn:[[1,'sludgebomb'],[1,'psychic'],[1,'venomstorm'],[1,'psychowave'],[1,'poisonsting'],[1,'toxic'],[1,'corrode'],[1,'hypnosis'],[1,'calmmind'],[1,'lightscreen'],[10,'confusion'],[20,'poisonjab'],[20,'toxicclaw'],[20,'venoshock'],[20,'sludge'],[20,'psybeam'],[20,'psyshock'],[30,'dreameater'],[34,'acidveil'],[40,'plaguewind'],[46,'futuresight'],[52,'sludgewave'],[58,'astralbeam'],[64,'venomstorm']],
    desc:'どくを エスパーで あやつる パチモン。その ねんりきは あいての いしを とかす。',
  },

  /* ==== 2だんしんか 18: ゴースト / じめん ==== */
  tsuchibou: {
    id:'tsuchibou', name:'ツチボウ', types:['ghost'],
    base:{hp:56,atk:46,def:58,spa:58,spd:54,spe:44}, catch:150, exp:75, growth:'mediumSlow', ability:'owntempo',
    evolve:{ level:40, into:'meidou' },
    learn:[[1,'lick'],[1,'confuseray'],[5,'mudslap'],[9,'shadowclaw'],[13,'bulldoze'],[17,'curse'],[21,'earthpower'],[25,'shadowball'],[29,'earthpillar']],
    desc:'つちの なかに ねむる ゆうれい。あしおとを たてずに あるき、かげを のばす。',
  },
  meidou: {
    id:'meidou', name:'メイドウ', types:['ghost','ground'],
    base:{hp:126,atk:104,def:126,spa:136,spd:120,spe:82}, catch:44, exp:232, growth:'mediumSlow', ability:'filter',
    from:'tsuchibou', evoStage:2,
    learn:[[1,'shadowball'],[1,'earthpower'],[1,'spiritwave'],[1,'earthpillar'],[1,'lick'],[1,'confuseray'],[1,'nightshade'],[1,'willowisp'],[1,'mudslap'],[1,'protect'],[10,'bulldoze'],[20,'hex'],[20,'shadowclaw'],[20,'phantomclaw'],[20,'dig'],[20,'sandclaw'],[30,'mudcannon'],[30,'earthquake'],[34,'curse'],[40,'shadowforce'],[46,'terraquake'],[52,'nightfall'],[58,'earthpillar'],[64,'blackhole']],
    desc:'つちの したの よみじを さまよう パチモン。その あしもとには つめたい かぜが ふく。',
  },

  /* ==== 2だんしんか 19: ノーマル / じめん ==== */
  tsuchimaru: {
    id:'tsuchimaru', name:'ツチマル', types:['normal'],
    base:{hp:62,atk:58,def:54,spa:42,spd:48,spe:56}, catch:160, exp:74, growth:'mediumFast', ability:'owntempo',
    evolve:{ level:40, into:'daichimaru' },
    learn:[[1,'tackle'],[1,'growl'],[5,'mudslap'],[9,'headbutt'],[13,'bulldoze'],[17,'charm'],[21,'dig'],[25,'bodyslam'],[29,'earthquake']],
    desc:'つちを ころがって いきる まるい パチモン。なにが おきても マイペース。',
  },
  daichimaru: {
    id:'daichimaru', name:'ダイチマル', types:['normal','ground'],
    base:{hp:148,atk:158,def:114,spa:66,spd:96,spe:88}, catch:45, exp:230, growth:'mediumFast', ability:'owntempo',
    from:'tsuchimaru', evoStage:2,
    learn:[[1,'bodyslam'],[1,'earthquake'],[1,'doubleedge'],[1,'terraquake'],[1,'tackle'],[1,'quickattack'],[1,'rest'],[1,'protect'],[1,'mudslap'],[1,'counterstance'],[10,'swift'],[10,'bulldoze'],[20,'headbutt'],[20,'extremespeed'],[20,'dig'],[20,'sandclaw'],[20,'rockslide'],[30,'stoneedge'],[34,'bulkup'],[40,'crushgrip'],[46,'earthpillar'],[50,'hyperbeam'],[52,'doubleedge'],[58,'finalblow'],[64,'earthquake']],
    desc:'やまほどの からだを もつ パチモン。ねそべると ちいさな おかが できる。',
  },

  /* ==== 2だんしんか 20: ドラゴン / あく ==== */
  kokuryuu: {
    id:'kokuryuu', name:'コクリュウ', types:['dragon'],
    base:{hp:58,atk:70,def:56,spa:58,spd:50,spe:60}, catch:140, exp:78, growth:'slow', ability:'moxie',
    evolve:{ level:42, into:'ankokuryuu' },
    learn:[[1,'scratch'],[1,'leer'],[5,'dragonbreath'],[9,'bite'],[13,'dragonclaw'],[17,'crunch'],[21,'dragonpulse'],[25,'nightclaw'],[29,'dragonrush']],
    desc:'やみに まぎれて そだつ こりゅう。ひとみは くろく、よるに なると かがやく。',
  },
  ankokuryuu: {
    id:'ankokuryuu', name:'アンコクリュウ', types:['dragon','dark'],
    base:{hp:112,atk:168,def:104,spa:160,spd:96,spe:116}, catch:12, exp:348, growth:'slow', ability:'moxie',
    from:'kokuryuu', evoStage:2,
    learn:[[1,'dragonclaw'],[1,'crunch'],[1,'dragonpulse'],[1,'nightfall'],[1,'scaleburst'],[1,'nastyplot'],[10,'dragonbreath'],[10,'bite'],[20,'dragonfang'],[20,'knockoff'],[20,'suckerpunch'],[20,'nightclaw'],[30,'dragonuppercut'],[30,'skyclaw'],[30,'foulplay'],[30,'voidwave'],[36,'dragondance'],[42,'dragonrush'],[48,'darkpulse'],[54,'dragonstorm'],[60,'blackhole'],[66,'dracometeor']],
    desc:'やみの りゅう。その うろこは すべての ひかりを すいこみ、よるを まとう。',
  },
});

/* 図鑑の ならび順に ついか */
DEX_ORDER.push(
  'soramame','kazewashi','tenpestral','dokunuma','hedoron','venomirage','kugiru','suchiirun','forgegolem',
  'kobushi','kakugou','saikyouzan','hitodama','kagerou','phantomirage','uroko','rindra','miragedragon',
  'mizushizuku','purizumo','prismlevia','himebi','kagaribi','miragequeen','wakagusa','morimira','gen\'eiju',
  'pikami','denkou','lightningmirage','yukimi','koorikage','glacialphantom','mirabae','moufu','illusionmoth',
  'fuwami','fuwamirage','iwami','gansekimirage','tsuchikozou','daichigouzan','shadowinu','yamiookami',
  'dokubane','venomwing','haganehane','steelfeather','kanabou','ghostarmor','ryuuhi','kagenmirage',
  'kooriuo','icerevia','yumemi','dreamirage','hanami','flowermirage','denji','boltmirage',
  'bibiri','denkisou','raikouju','kajiba','kouba','haganeou','tsuchimomo','sabakuri','daichihime',
  'dokukiba','dokuhagane','venomgear','yomibito','kurayami','yominoou','denkimushi','jiraibachi','raijinmoth',
  'kooriryuu','hyourin','hyougaryuu','tsubakaze','sunakaze','arashitaka','ishiden','ganrai','kusabine',
  'haganelea','kooribane','hyougane','kobushimaru','seikenshi','dokume','psychodoku','tsuchibou','meidou',
  'tsuchimaru','daichimaru','kokuryuu','ankokuryuu'
);

/* しんかごも 図鑑に のるよう、DEX_ORDER に もれが ないか かくにん */
for (const id of Object.keys(SPECIES)) {
  if (!DEX_ORDER.includes(id)) DEX_ORDER.push(id);
}

/* ---------- 幻影諸島の ゾーン ---------- */
Object.assign(ENCOUNTERS, {
  /* 草むらは「新規種の しんか前」だけ。
     しんか後や 既存種は ここには 出さない。 */
  mirageport: {
    name:'ミラージュ港', level:[100,106],
    table:{ soramame:10, mizushizuku:10, kooriuo:8, tsubakaze:8, kooribane:6, fuwami:6 },
  },
  prismfields: {
    name:'プリズム草原', level:[104,110],
    table:{ bibiri:10, wakagusa:10, soramame:9, himebi:8, pikami:8, hanami:8, mirabae:7, tsuchimomo:7 },
  },
  glassbay: {
    name:'ガラスの入り江', level:[108,114],
    table:{ mizushizuku:12, tsubakaze:10, kooriuo:9, kooribane:8, uroko:7, yumemi:6, soramame:5 },
  },
  venomwood: {
    name:'ベノム霧林', level:[112,118],
    table:{ dokunuma:12, mirabae:10, dokukiba:9, dokume:8, dokubane:8, kusabine:7 },
  },
  starfall: {
    name:'星降りの丘', level:[116,122],
    table:{ pikami:10, yumemi:9, bibiri:9, denji:8, denkimushi:8, soramame:6 },
  },
  ironworks: {
    name:'錆鉄の工場', level:[120,126],
    table:{ kugiru:10, haganehane:9, ishiden:9, denji:8, kusabine:8, dokukiba:7, kajiba:7 },
  },
  voidmarsh: {
    name:'虚ろの湿原', level:[124,130],
    table:{ hitodama:10, yukimi:9, tsuchibou:8, dokume:8, kanabou:7, kooribane:7, dokunuma:6 },
  },
  colossus: {
    name:'闘技の巨蛋', level:[128,134],
    table:{ kobushi:10, tsuchikozou:9, kobushimaru:9, shadowinu:8, iwami:7, tsuchimaru:7 },
  },
  phantomcity: {
    name:'幻影の都', level:[133,139],
    table:{ hitodama:10, yomibito:9, kanabou:8, tsuchibou:8, yumemi:7, dokume:7 },
  },
  mirrorlake: {
    name:'鏡の湖', level:[138,144],
    table:{ mizushizuku:10, kooriuo:10, kooribane:9, yukimi:8, yumemi:7, kooriryuu:5 },
  },
  dragonpeak: {
    name:'竜骨の霊峰', level:[144,150],
    table:{ uroko:9, kooriryuu:9, kokuryuu:9, tsubakaze:8, ryuuhi:7, kooribane:5 },
  },
  elitegate: {
    name:'四天王の門', level:[152,160],
    table:{ kokuryuu:10, kooriryuu:10, tsubakaze:8, kobushimaru:8, ishiden:8, yomibito:7, tsuchibou:7 },
  },
  elitehall: { name:'四天王の間', level:[180,180], table:{ kokuryuu:1 } },
});

/* タイプミスした キーを けす */
for (const z of Object.keys(ENCOUNTERS)) {
  for (const id of Object.keys(ENCOUNTERS[z].table || {})) {
    if (!SPECIES[id] || ENCOUNTERS[z].table[id] <= 0) delete ENCOUNTERS[z].table[id];
  }
}

Object.assign(WATER_ENCOUNTERS, {
  mirageport: { name:'ミラージュ港の 海', level:[100,106], table:{ kooriuo:18, mizushizuku:18, dokunuma:10, wakagusa:8, tsuchimomo:6, uroko:4 } },
  prismfields: { name:'プリズム草原の 小川', level:[104,110], table:{ mizushizuku:18, kooriuo:14, wakagusa:10, dokunuma:8, tsuchimomo:6 } },
  glassbay: { name:'ガラスの入り江の 海', level:[108,114], table:{ kooriuo:20, mizushizuku:16, kooriryuu:8, uroko:6, kooribane:6 } },
  venomwood: { name:'ベノム霧林の 沼', level:[112,118], table:{ dokunuma:20, kusabine:10, tsuchimomo:8, yukimi:6, mizushizuku:4 } },
  starfall: { name:'星降りの丘の 泉', level:[116,122], table:{ mizushizuku:16, yukimi:10, kooribane:8, tsuchimomo:6, kooriuo:6 } },
  ironworks: { name:'錆鉄の工場の 排水路', level:[120,126], table:{ ishiden:16, dokunuma:12, kooriuo:10, tsuchikozou:8, kusabine:6 } },
  voidmarsh: { name:'虚ろの湿原の 水たまり', level:[124,130], table:{ dokunuma:20, yukimi:12, kusabine:8, tsuchimomo:8, kooribane:4 } },
  colossus: { name:'闘技の巨蛋の 地下水', level:[128,134], table:{ tsuchikozou:16, ishiden:12, dokunuma:10, tsuchimomo:8, mizushizuku:4 } },
  phantomcity: { name:'幻影の都の 水路', level:[133,139], table:{ mizushizuku:16, yukimi:10, dokunuma:10, kooribane:6, uroko:4 } },
  mirrorlake: { name:'鏡の湖の 水面', level:[138,144], table:{ mizushizuku:18, kooriuo:16, yukimi:10, kooriryuu:6, kooribane:6 } },
  dragonpeak: { name:'竜骨の霊峰の 雪解け水', level:[144,150], table:{ kooriryuu:14, uroko:12, kooriuo:12, yukimi:6, kooribane:4, kokuryuu:4 } },
  elitegate: { name:'四天王の門の 滝つぼ', level:[152,160], table:{ uroko:12, kooriryuu:12, kokuryuu:8, mizushizuku:8, kooriuo:8 } },
  elitehall: { name:'四天王の間の 泉', level:[180,180], table:{ uroko:10, kooriryuu:10, mizushizuku:8, kooriuo:8, kokuryuu:4 } },
});

/* ---------- レベル帯 ---------- */
Object.assign(ZONE_LEVELS, {
  mirageport:[100,106], prismfields:[104,110], glassbay:[108,114], venomwood:[112,118],
  starfall:[116,122], ironworks:[120,126], voidmarsh:[124,130], colossus:[128,134],
  phantomcity:[133,139], mirrorlake:[138,144], dragonpeak:[144,150], elitegate:[152,160],
  elitehall:[180,180],
});
for (const [z, lv] of Object.entries(ZONE_LEVELS)) {
  if (ENCOUNTERS[z]) ENCOUNTERS[z].level = lv.slice();
  if (WATER_ENCOUNTERS[z]) WATER_ENCOUNTERS[z].level = lv.slice();
}

/* ---------- バッジ ---------- */
Object.assign(BADGES, {
  sky:     { name:'そらのバッジ',     color:'#9b8cd6', icon:'🪽', desc:'ガラスの入り江の ジムで もらえる。ひこうタイプの パチモンが つよく かんじる。' },
  venom:   { name:'どくのバッジ',     color:'#a05fa8', icon:'☠', desc:'ベノム霧林の ジムで もらえる。どくタイプの パチモンが つよく かんじる。' },
  iron:    { name:'はがねのバッジ',   color:'#8f9fb0', icon:'⚙', desc:'錆鉄の工場の ジムで もらえる。はがねタイプの パチモンが つよく かんじる。' },
  combat:  { name:'かくとうのバッジ', color:'#c0504d', icon:'🥊', desc:'闘技の巨蛋の ジムで もらえる。かくとうタイプの パチモンが つよく かんじる。' },
  phantom: { name:'まぼろしのバッジ', color:'#7b5ea7', icon:'👻', desc:'幻影の都の ジムで もらえる。ゴーストタイプの パチモンが つよく かんじる。' },
  dragon:  { name:'りゅうのバッジ',   color:'#6b4fd8', icon:'🐉', desc:'竜骨の霊峰の ジムで もらえる。ドラゴンタイプの パチモンが つよく かんじる。' },
});

/* ---------- ジムリーダー / 四天王 / しまの トレーナー ---------- */
Object.assign(TRAINERS, {
  gymleader7: {
    name:'ジムリーダー ソラハ', color:'#9b8cd6', team:[['nocturne',112],['venomwing',113],['steelfeather',114],['pijonking',115],['tenpestral',118]],
    reward:15000, badge:'sky',
    pre:'ようこそ 幻影諸島へ。そらの ジムリーダー、ソラハだ。かぜの うたを きいてみせて！',
    lose:'かぜが やんだ…',
    after:'そらの バッジを どうぞ。つぎは ベノム霧林へ。どくの ジムが まっているわ。',
  },
  gymleader8: {
    name:'ジムリーダー ドクガ', color:'#a05fa8', team:[['venomtoad',122],['venomwing',123],['illusionmoth',124],['venomgear',125],['venomirage',128]],
    reward:17000, badge:'venom',
    pre:'ベノム霧林へ ようこそ。どくの ジムリーダー、ドクガだ。ゆっくり ねむって いきな。',
    lose:'おれの どくが きれた…',
    after:'どくの バッジを もっていけ。つぎの 錆鉄の工場は、かたい ヤツら ばかりだ。',
  },
  gymleader9: {
    name:'ジムリーダー テツザン', color:'#8f9fb0', team:[['tetsuoo',132],['steelfeather',133],['boltmirage',134],['giagias',135],['forgegolem',138]],
    reward:19000, badge:'iron',
    pre:'よく きた。錆鉄の ジムリーダー、テツザンだ。おれの はがねは さびない！',
    lose:'はがねが ひび割れた…',
    after:'はがねの バッジを もっていけ。闘技の巨蛋は この さきだ。',
  },
  gymleader10: {
    name:'ジムリーダー ゴウケン', color:'#c0504d', team:[['koorigumaoo',142],['daichigouzan',143],['yamiookami',144],['seikenshi',145],['saikyouzan',148]],
    reward:22000, badge:'combat',
    pre:'闘技の巨蛋へ ようこそ！ かくとうの ジムリーダー、ゴウケンだ。こぶしで かたろう！',
    lose:'おれの こぶしが とどかなかった…',
    after:'かくとうの バッジを もっていけ。幻影の都では、こころの つよさが ためされる。',
  },
  gymleader11: {
    name:'ジムリーダー ファントム', color:'#7b5ea7', team:[['meidou',152],['ghostarmor',153],['dreamirage',154],['zashikiwarashioh',155],['phantomirage',158]],
    reward:25000, badge:'phantom',
    pre:'幻影の都へ ようこそ。ゴーストの ジムリーダー、ファントムだ。ゆめの なかで あそぼう。',
    lose:'ゆめが さめた…',
    after:'まぼろしの バッジを どうぞ。さいごは 竜骨の霊峰。りゅうたちが まっている。',
  },
  gymleader12: {
    name:'ジムリーダー リュウゲン', color:'#6b4fd8', team:[['ankokuryuu',162],['kagenmirage',163],['icerevia',164],['flowermirage',165],['miragedragon',168]],
    reward:30000, badge:'dragon',
    pre:'竜骨の霊峰へ よく きた。ドラゴンの ジムリーダー、リュウゲンだ。おまえの ゆめ、みせてもらう！',
    lose:'りゅうの ゆめが きえた…',
    after:'りゅうの バッジを もっていけ。12この バッジが そろった。四天王の門が ひらく。',
  },

  elite1: {
    name:'四天王 シオン', color:'#7b5ea7', elite:true, eliteNext:'elite2', reward:40000,
    team:[['phantomirage',180],['glacialphantom',180],['ghostarmor',180],['dreamirage',180],['kagenmirage',180],['miragedragon',180]],
    pre:'四天王、シオン。ゆめと かげの あいだに たちなさい。',
    lose:'…いい ゆめを みせて くれた。',
    after:'つぎの 扉が ひらく。いけ。',
  },
  elite2: {
    name:'四天王 ヴァルガ', color:'#8f9fb0', elite:true, eliteNext:'elite3', reward:45000,
    team:[['forgegolem',180],['steelfeather',180],['boltmirage',180],['saikyouzan',180],['gansekimirage',180],['haganeou',180]],
    pre:'四天王、ヴァルガ。おれの はがねは、ゆめも くだく。',
    lose:'…おれの はがねが、おれた。',
    after:'ゆけ。つぎの 相手は もっと やさしい。たぶん、な。',
  },
  elite3: {
    name:'四天王 セラフィナ', color:'#e79ad0', elite:true, eliteNext:'elite4', reward:50000,
    team:[['flowermirage',180],['icerevia',180],['fuwamirage',180],['dreamirage',180],['miragequeen',180],['prismlevia',180]],
    pre:'四天王、セラフィナ。あなたの ゆめ、わたしに みせて。',
    lose:'…なんて きれいな ゆめ。',
    after:'さいごの 扉へ。ミラージュマスターが まっています。',
  },
  elite4: {
    name:'ミラージュマスター ゼノ', color:'#ffd23e', elite:true, eliteFinal:true, reward:80000,
    team:[['miragedragon',180],['tenpestral',180],['lightningmirage',180],['gen\'eiju',180],['illusionmoth',180],['prismlevia',180]],
    pre:'よく ここまで きた。ミラージュマスター、ゼノ。これが さいごの しょうぶだ。',
    lose:'…すばらしい。おまえこそ、ほんとうの マスターだ。',
    after:'幻影諸島の すべてを きみに ゆだねる。',
  },

  mirage_ranger: {
    name:'しまの レンジャー', color:'#4f9e55', team:[['soramame',104],['kazewashi',105],['fuwami',106]], reward:5200,
    pre:'この しまは まだ ふしぎな こと だらけ。きみも きをつけて。', lose:'みちを あけよう。', after:'ミラージュ港の センターで やすんで いって。',
  },
  mirage_diver: {
    name:'うみの ダイバー', color:'#4aa3df', team:[['mizushizuku',108],['kooriuo',109],['dokunuma',110]], reward:5600,
    pre:'この うみの そこには、まだ だれも みた ことの ない パチモンが いるんだ。', lose:'うみの そこは ふかいな…', after:'プリズム草原の さきに ジムが あるよ。',
  },
  mirage_alchemist: {
    name:'ベノムの けんきゅうしゃ', color:'#a05fa8', team:[['dokunuma',114],['hedoron',115],['mirabae',116]], reward:6800,
    pre:'どくの ぬまは あぶない。でも、そこに しか いない パチモンも いるんだ。', lose:'わたしの どくが…', after:'ベノム霧林の ジムは どくの プロ。きをつけて。',
  },
  mirage_engineer: {
    name:'こうじょうの ぎし', color:'#8f9fb0', team:[['kugiru',122],['suchiirun',123],['denji',124]], reward:8200,
    pre:'ここは 錆鉄の 工場。あぶない から はやく とおって。', lose:'きかいが とまった…', after:'ジムリーダーの テツザンは かたい。たたきつぶして やれ！',
  },
  mirage_gladiator: {
    name:'闘技の けんし', color:'#c0504d', team:[['kobushi',130],['kakugou',131],['tsuchikozou',132]], reward:9800,
    pre:'この 巨蛋で まけた ものは、もう いちど きたえなおす。それが ルールだ。', lose:'おれの まけだ。', after:'ゴウケンさんは つよい。でも、きみなら いける。',
  },
  mirage_medium: {
    name:'幻影の れいのう', color:'#7b5ea7', team:[['hitodama',135],['kagerou',136],['yumemi',137]], reward:11200,
    pre:'この 都では、ゆめと うつつが いりまじる。…あなたの うしろに、だれか いるよ。', lose:'ゆめが さめた…', after:'四天王の門は 12この バッジの さき。',
  },
  mirage_dragonrider: {
    name:'りゅうの きし', color:'#6b4fd8', team:[['uroko',146],['rindra',147],['ryuuhi',148]], reward:13000,
    pre:'竜骨の霊峰は、りゅうの ねむる ばしょ。おどかさないで くれよ。', lose:'りゅうが おこった…', after:'リュウゲンは この さき。ゆめを みせて やれ。',
  },
  mirage_eliteguard: {
    name:'四天王の 番人', color:'#ffd23e', team:[['miragedragon',158],['phantomirage',158],['steelfeather',158],['prismlevia',158]], reward:20000,
    pre:'12この バッジを もつ ものだけが、この 門を くぐれる。',
    lose:'…とおれ。四天王が まっている。', after:'四天王は 4人 れんぞく。まけたら また さいしょからだ。',
  },
});

/* ライバルは もう さいごの あいてでは ない */
if (TRAINERS.rival) delete TRAINERS.rival.final;

/* ---------- 最終進化の 追加わざ (秘密の館でも つかう) ---------- */
Object.assign(SPECIES_EXTRA_LEARNS, {
  tenpestral: [[80,'skyfall'],[86,'tempest'],[92,'windveil']],
  venomirage: [[80,'sludgewave'],[86,'plaguewind'],[92,'oceanorb']],
  forgegolem: [[80,'titaniumcrash'],[86,'railcannon'],[92,'earthquake']],
  saikyouzan: [[80,'finalblow'],[86,'closecombat'],[92,'ironstorm']],
  phantomirage: [[80,'shadowforce'],[86,'nightfall'],[92,'blackhole']],
  miragedragon: [[80,'dragonstorm'],[86,'dracometeor'],[92,'skyclaw']],
  prismlevia: [[80,'oceanorb'],[86,'astralbeam'],[92,'futuresight']],
  miragequeen: [[80,'radiance'],[86,'fireblast'],[92,'starlight']],
  "gen'eiju": [[80,'earthpillar'],[86,'petalstorm'],[92,'solarbeam']],
  lightningmirage: [[80,'ioncannon'],[86,'thunderstorm'],[92,'tempest']],
  glacialphantom: [[80,'absolutezero'],[86,'blizzard'],[92,'spiritwave']],
  illusionmoth: [[80,'sludgewave'],[86,'plaguewind'],[92,'bugbuzz']],
  fuwamirage: [[72,'radiance'],[78,'starlight'],[84,'prismtackle']],
  gansekimirage: [[72,'crystalcannon'],[78,'blackhole'],[84,'rockwave']],
  daichigouzan: [[72,'earthpillar'],[78,'rockfall'],[84,'finalblow']],
  yamiookami: [[72,'blackhole'],[78,'finalblow'],[84,'nightfall']],
  venomwing: [[72,'sludgewave'],[78,'tempest'],[84,'plaguewind']],
  steelfeather: [[72,'titaniumcrash'],[78,'railcannon'],[84,'skyfall']],
  ghostarmor: [[72,'shadowforce'],[78,'prismcannon'],[84,'curse']],
  kagenmirage: [[72,'dracometeor'],[78,'infernowave'],[84,'dragonstorm']],
  icerevia: [[72,'absolutezero'],[78,'oceanorb'],[84,'blizzard']],
  dreamirage: [[72,'futuresight'],[78,'radiance'],[84,'astralbeam']],
  flowermirage: [[72,'petalstorm'],[78,'radiance'],[84,'photosynth']],
  boltmirage: [[72,'railcannon'],[78,'thunderstorm'],[84,'ioncannon']],
});

/* ---------- わざの クロスこうじゅ ----------
   幻影諸島の わざを 既存の パチモンにも、既存の わざを
   幻影諸島の パチモンにも おしえる。タイプに あわせて 選ぶ。 */
const BASE_TO_MIRAGE = {
  tenpestral: [[78,'hurricane'],[84,'roost'],[90,'calmmind']],
  venomirage: [[78,'earthquake'],[84,'sludgebomb'],[90,'toxic']],
  forgegolem: [[78,'earthquake'],[84,'flashcannon'],[90,'protect']],
  saikyouzan: [[78,'swordsdance'],[84,'bulkup'],[90,'closecombat']],
  phantomirage: [[78,'nastyplot'],[84,'shadowball'],[90,'calmmind']],
  miragedragon: [[78,'dragonpulse'],[84,'psychic'],[90,'dracometeor']],
  prismlevia: [[78,'hydropump'],[84,'icebeam'],[90,'calmmind']],
  miragequeen: [[78,'flamethrower'],[84,'moonblast'],[90,'calmmind']],
  "gen'eiju": [[78,'earthquake'],[84,'solarbeam'],[90,'swordsdance']],
  lightningmirage: [[78,'thunderbolt'],[84,'roost'],[90,'calmmind']],
  glacialphantom: [[78,'icebeam'],[84,'shadowball'],[90,'nastyplot']],
  illusionmoth: [[78,'bugbuzz'],[84,'sludgebomb'],[90,'nastyplot']],
  fuwamirage: [[72,'moonblast'],[78,'dazzlinggleam'],[84,'calmmind']],
  gansekimirage: [[72,'stoneedge'],[78,'crunch'],[84,'swordsdance']],
  daichigouzan: [[72,'earthquake'],[78,'closecombat'],[84,'bulkup']],
  yamiookami: [[72,'crunch'],[78,'closecombat'],[84,'swordsdance']],
  venomwing: [[72,'sludgebomb'],[78,'bravebird'],[84,'roost']],
  steelfeather: [[72,'flashcannon'],[78,'roost'],[84,'swordsdance']],
  ghostarmor: [[72,'shadowball'],[78,'flashcannon'],[84,'willowisp']],
  kagenmirage: [[72,'flamethrower'],[78,'dragonpulse'],[84,'nastyplot']],
  icerevia: [[72,'icebeam'],[78,'hydropump'],[84,'blizzard']],
  dreamirage: [[72,'psychic'],[78,'moonblast'],[84,'calmmind']],
  flowermirage: [[72,'energyball'],[78,'moonblast'],[84,'calmmind']],
  boltmirage: [[72,'thunderbolt'],[78,'flashcannon'],[84,'thunderwave']],
  kazewashi: [[56,'roost'],[60,'bravebird']],
  hedoron: [[56,'sludgebomb'],[60,'earthquake']],
  suchiirun: [[60,'earthquake'],[64,'flashcannon']],
  kakugou: [[56,'swordsdance'],[60,'closecombat']],
  kagerou: [[56,'shadowball'],[60,'calmmind']],
  rindra: [[60,'dragonpulse'],[64,'psychic']],
  purizumo: [[56,'hydropump'],[60,'icebeam']],
  kagaribi: [[56,'flamethrower'],[60,'moonblast']],
  morimira: [[56,'earthquake'],[60,'energyball']],
  denkou: [[56,'thunderbolt'],[60,'roost']],
  koorikage: [[56,'icebeam'],[60,'shadowball']],
  moufu: [[56,'bugbuzz'],[60,'psychic']],
  iwami: [[44,'crunch'],[48,'stoneedge']],
  tsuchikozou: [[40,'earthquake'],[44,'closecombat']],
  shadowinu: [[40,'crunch'],[44,'closecombat']],
  dokubane: [[40,'sludgebomb'],[44,'bravebird']],
  haganehane: [[44,'flashcannon'],[48,'roost']],
  kanabou: [[44,'shadowball'],[48,'flashcannon']],
  ryuuhi: [[44,'flamethrower'],[48,'dragonpulse']],
  kooriuo: [[44,'icebeam'],[48,'hydropump']],
  yumemi: [[44,'psychic'],[48,'moonblast']],
  hanami: [[44,'energyball'],[48,'moonblast']],
  denji: [[44,'thunderbolt'],[48,'flashcannon']],
};

const MIRAGE_TO_BASE = {
  poppo: [[55,'miragewing'],[60,'featherstorm'],[65,'windveil']],
  pijon: [[56,'miragewing'],[61,'featherstorm'],[66,'skyprism']],
  pijonking: [[58,'skyfall'],[64,'talonstrike'],[70,'tempest'],[72,'hurricane']],
  koratta: [[52,'mirageclaw'],[58,'crushgrip']],
  ratta: [[54,'prismtackle'],[60,'crushgrip']],
  rattaking: [[56,'starfall'],[62,'crushgrip'],[68,'miragehowl'],[72,'miragebeam'],[76,'echoingvoice']],
  mushimushi: [[52,'miragebug'],[58,'silkspray']],
  batafun: [[56,'miragebug'],[62,'prismsting'],[68,'mothveil']],
  bataflone: [[58,'swarmwave'],[64,'illusionscale'],[70,'mothveil']],
  ishitsubute: [[54,'miragestone'],[60,'rockwave']],
  goroon: [[56,'miragestone'],[62,'bouldercrash']],
  goroongar: [[58,'rockwave'],[64,'terraquake'],[70,'stoneveil']],
  ghosu: [[54,'mirageghost'],[60,'curse']],
  genga: [[56,'mirageghost'],[62,'spiritwave'],[68,'shadowveil']],
  gengaoh: [[58,'nightfall'],[64,'hauntingwail'],[70,'soulsteal']],
  yadon: [[54,'mirrorwave'],[60,'psychowave']],
  yadoreos: [[56,'psychowave'],[62,'astralbeam'],[68,'mindveil'],[70,'bubbleveil']],
  purin: [[52,'miragefairy'],[58,'prismkiss']],
  purindeluxe: [[56,'moonpetal'],[62,'starlight'],[68,'fairyveil'],[70,'dreamkiss']],
  kairyuu: [[56,'miragedraco'],[62,'dragonfang']],
  kairyuujin: [[58,'dragonstorm'],[64,'skyclaw'],[70,'wyrmveil'],[72,'scaleburst']],
  dokudoku: [[54,'miragevenom'],[60,'poisonfeather']],
  dokudokusu: [[56,'venomstorm'],[62,'toxicclaw'],[68,'acidveil'],[70,'corrode'],[72,'sludgewave']],
  kazeppo: [[54,'miragewing'],[60,'featherstorm']],
  kazeppone: [[58,'skyfall'],[64,'talonstrike'],[70,'windveil']],
  iwagorou: [[56,'miragestone'],[62,'rockfall']],
  iwagoroud: [[58,'terraquake'],[64,'bouldercrash'],[70,'earthpillar']],
  sandpan: [[54,'mirageearth'],[60,'sandclaw']],
  sandpanic: [[58,'mudcannon'],[64,'earthpillar'],[70,'desertveil'],[72,'dustveil']],
  yukidama: [[54,'mirageice'],[60,'snowburst']],
  yukidaman: [[58,'prismhail'],[64,'absolutezero'],[70,'frozenmirror']],
  kaminarin: [[54,'miragebolt'],[60,'voltfeather']],
  kaminarinbou: [[58,'thunderstorm'],[64,'ioncannon'],[70,'sparkveil'],[72,'chargefield']],
  honoo: [[54,'mirageflame'],[60,'blazeclaw']],
  honooou: [[58,'emberstorm'],[64,'sunburst'],[70,'heatveil']],
  mizugami: [[54,'mirrorwave'],[60,'coralcrush']],
  mizugamikami: [[58,'tidalprism'],[64,'oceanorb'],[70,'aquaveil'],[72,'deepdive']],
  morino: [[54,'mirageleaf'],[60,'thornwhip']],
  morinoking: [[58,'bloomprism'],[64,'petalstorm'],[70,'photosynth'],[72,'forestveil']],
  tsukiyo: [[54,'miragedark'],[60,'nightclaw']],
  tsukimiyoru: [[58,'voidwave'],[64,'blackhole'],[70,'darkveil'],[72,'nightmare'],[74,'shadowfang']],
  hikarin: [[52,'miragefairy'],[58,'prismkiss']],
  hikarintia: [[58,'feywind'],[64,'starlight'],[70,'radiance'],[72,'dreamkiss']],
  tetsuo: [[54,'miragesteel'],[60,'metalspike']],
  tetsuoo: [[58,'ironstorm'],[64,'titaniumcrash'],[70,'steelvow']],
  kooriguma: [[54,'frostclaw'],[60,'glaciercrash']],
  koorigumaoo: [[58,'glaciercrash'],[64,'meteorfist'],[70,'finalblow'],[72,'auraveil']],
  leaflet: [[52,'mirageleaf'],[58,'seedcannon']],
  foliage: [[56,'bloomprism'],[62,'rootgrasp']],
  foliageon: [[58,'petalstorm'],[64,'leafstorm'],[70,'photosynth'],[72,'forestveil']],
  emberpup: [[52,'mirageflame'],[58,'flamewheel']],
  flamehound: [[56,'blazeclaw'],[62,'heatveil']],
  flamehoundra: [[58,'infernowave'],[64,'sunburst'],[70,'blazeclaw'],[72,'firefeather']],
  droplet: [[52,'mirrorwave'],[58,'aquaveil']],
  torrent: [[56,'tidalprism'],[62,'coralcrush']],
  torrentking: [[58,'oceanorb'],[64,'brinejet'],[70,'aquaveil'],[72,'bubbleveil'],[74,'deepdive']],
  sparkit: [[52,'miragebolt'],[58,'voltfeather']],
  voltcat: [[56,'staticclaw'],[62,'lightningwhip']],
  pebblet: [[52,'miragestone'],[58,'sandblast']],
  boulderon: [[56,'bouldercrash'],[62,'rockwave']],
  frostmite: [[52,'mirageice'],[58,'iceveil']],
  glacier: [[58,'glaciercrash'],[64,'crystalcannon'],[70,'absolutezero']],
  batling: [[52,'miragedark'],[58,'poisonfeather']],
  nocturne: [[58,'voidwave'],[64,'nightclaw'],[70,'skyfall']],
  psylet: [[52,'miragemind'],[58,'prismbeam']],
  mindra: [[58,'astralbeam'],[64,'mindveil'],[70,'futuresight']],
  crabbo: [[54,'coralcrush'],[60,'miragebug']],
  clawdius: [[54,'miragesteel'],[60,'prismcannon']],
  sandlet: [[52,'mirageearth'],[58,'sandclaw']],
  duneworm: [[58,'earthpillar'],[64,'mudcannon'],[70,'prismdragon']],
  fluffly: [[54,'miragewing'],[60,'galeburst']],
  cloudram: [[58,'skyprism'],[64,'tempest'],[70,'windveil']],
  toxifrog: [[54,'miragevenom'],[60,'toxicclaw']],
  venomtoad: [[58,'venomstorm'],[64,'dragonuppercut'],[70,'plaguewind'],[74,'auraveil'],[76,'counterstance']],
  puffball: [[52,'mirageleaf'],[58,'miragefairy']],
  sporecap: [[56,'bloomprism'],[62,'miragevenom'],[68,'photosynth']],
  lavae: [[54,'mirageflame'],[60,'miragebug']],
  magmoth: [[58,'emberstorm'],[64,'swarmwave'],[70,'mothveil']],
  snowhare: [[54,'mirageice'],[60,'frostclaw']],
  blizhare: [[58,'glaciercrash'],[64,'prismhail'],[70,'absolutezero']],
  steellix: [[56,'ironstorm'],[62,'titaniumcrash']],
  ironwyrm: [[58,'miragedraco'],[64,'dragonfang'],[70,'miragesteel'],[72,'scaleburst']],
  ghostling: [[52,'mirageghost'],[58,'curse']],
  phantasm: [[56,'spiritwave'],[62,'nightclaw']],
  brawly: [[54,'miragepunch'],[60,'shadowkick'],[64,'counterstance']],
  championfist: [[58,'meteorfist'],[64,'finalblow'],[70,'battlecry'],[72,'auraveil'],[74,'counterstance'],[76,'illusionfist']],
  grimurtle: [[56,'mirageghost'],[62,'soulsteal']],
  phantomcraw: [[58,'nightfall'],[64,'hauntingwail'],[70,'shadowveil']],
  skitter: [[54,'miragebug'],[60,'nightclaw']],
  lynxect: [[58,'prismsting'],[64,'carapacecrush'],[70,'swarmwave']],
  deeptide: [[56,'miragedraco'],[62,'tidalprism']],
  abysseaegis: [[58,'dragonstorm'],[64,'oceanorb'],[70,'prismdragon']],
  glissadee: [[54,'mirageice'],[60,'miragewing']],
  blizzardforge: [[58,'glaciercrash'],[64,'skyfall'],[70,'tempest']],
  caracara: [[54,'miragebolt'],[60,'voltfeather']],
  thunderstorm: [[58,'thunderstorm'],[64,'lightningwhip'],[70,'ioncannon']],
  dawnwing: [[54,'miragemind'],[60,'galeburst']],
  terminusraven: [[58,'skyprism'],[64,'astralbeam'],[70,'tempest'],[72,'hurricane']],
  monsoon: [[54,'mirrorwave'],[60,'mirageleaf']],
  monsoonprime: [[58,'tidalprism'],[64,'petalstorm'],[70,'bloomprism']],
  mitsubachi: [[52,'miragebug'],[58,'prismsting']],
  mitsubachin: [[58,'swarmwave'],[64,'featherstorm'],[70,'silkspray']],
  kabutomushin: [[54,'miragebug'],[60,'meteorfist']],
  kabutomushinoh: [[58,'carapacecrush'],[64,'finalblow'],[70,'miragepunch']],
  kuwagatan: [[54,'miragebug'],[60,'nightclaw']],
  kuwagatanoh: [[58,'carapacecrush'],[64,'shadowkick'],[70,'swarmwave']],
  hotarubi: [[54,'mirageflame'],[60,'miragebug']],
  hotarubicon: [[58,'emberstorm'],[64,'swarmwave'],[70,'feywind']],
  amenbou: [[54,'miragebug'],[60,'mirrorwave']],
  amenbous: [[58,'swarmwave'],[64,'prismbeam'],[70,'illusionscale']],
  kumonosuke: [[54,'miragevenom'],[60,'prismsting']],
  kumonosuken: [[58,'toxicclaw'],[64,'plaguewind'],[70,'silkspray']],
  katatsumurin: [[54,'miragestone'],[60,'miragebug']],
  katatsumurinda: [[58,'bouldercrash'],[64,'carapacecrush'],[70,'stoneveil']],
  suzumeppo: [[52,'miragewing'],[58,'featherstorm']],
  suzumeppone: [[58,'talonstrike'],[64,'skyfall'],[70,'windveil']],
  karasuke: [[54,'miragedark'],[60,'miragewing']],
  karasuken: [[58,'voidwave'],[64,'nightclaw'],[70,'blackhole']],
  fukurouno: [[54,'miragemind'],[60,'galeburst']],
  fukurounooh: [[58,'skyprism'],[64,'astralbeam'],[70,'tempest'],[72,'hurricane']],
  pentarou: [[54,'frostclaw'],[60,'mirrorwave']],
  pentarouga: [[58,'glaciercrash'],[64,'tidalprism'],[70,'absolutezero']],
  kujakun: [[54,'miragefairy'],[60,'miragewing']],
  kujakunoh: [[58,'feywind'],[64,'moonpetal'],[70,'radiance']],
  usagitchi: [[52,'prismtackle'],[58,'miragehowl']],
  usagitchin: [[56,'starfall'],[62,'crushgrip'],[68,'restorelight'],[72,'miragebeam'],[76,'echoingvoice']],
  moguran: [[54,'mirageearth'],[60,'sandclaw']],
  moguranoh: [[58,'terraquake'],[64,'earthpillar'],[70,'desertveil'],[72,'dustveil']],
  risunon: [[54,'mirageleaf'],[60,'rootgrasp']],
  risunond: [[58,'bloomprism'],[64,'petalstorm'],[70,'photosynth'],[72,'forestveil']],
  nekomata: [[54,'mirageghost'],[60,'phantomclaw'],[64,'dreamclaw']],
  nekamatanrou: [[58,'nightfall'],[64,'hauntingwail'],[70,'curse']],
  hitsujiin: [[54,'miragebolt'],[60,'voltfeather']],
  hitsujiinoh: [[58,'thunderstorm'],[64,'lightningwhip'],[70,'sparkveil'],[72,'chargefield']],
  shikanosuke: [[54,'miragepunch'],[60,'thornwhip']],
  shikanosuken: [[58,'meteorfist'],[64,'finalblow'],[70,'battlecry']],
  pandamaru: [[52,'mirageclaw'],[58,'mirageleaf']],
  pandamaruoh: [[56,'starfall'],[62,'crushgrip'],[68,'rootgrasp']],
  hebin: [[54,'miragevenom'],[60,'toxicclaw']],
  hebinaga: [[58,'venomstorm'],[64,'plaguewind'],[70,'acidveil'],[72,'corrode'],[74,'sludgewave']],
  wanigame: [[54,'miragedark'],[60,'dragonfang']],
  wanigameon: [[58,'blackhole'],[64,'skyclaw'],[70,'darkveil'],[72,'shadowfang']],
  kamereon: [[54,'mirageleaf'],[60,'mirrorwave']],
  kamereonking: [[58,'petalstorm'],[64,'bloomprism'],[70,'photosynth']],
  kaerun: [[52,'mirrorwave'],[58,'mudcannon']],
  kaerunoh: [[58,'mudcannon'],[64,'earthpillar'],[70,'aquaveil']],
  imorinu: [[54,'mirageflame'],[60,'mirageearth']],
  imorinudo: [[58,'infernowave'],[64,'earthpillar'],[70,'heatveil']],
  sakanappa: [[52,'mirrorwave'],[58,'brinejet']],
  sakanappar: [[58,'oceanorb'],[64,'tidalprism'],[70,'aquaveil'],[72,'bubbleveil'],[74,'deepdive']],
  kuragen: [[54,'miragemind'],[60,'mirrorwave']],
  kuragenmama: [[58,'astralbeam'],[64,'psychowave'],[70,'mindveil']],
  takoyaki: [[54,'mirageflame'],[60,'mirrorwave']],
  takoyaking: [[58,'infernowave'],[64,'oceanorb'],[70,'heatveil']],
  eirian: [[54,'miragedark'],[60,'nightclaw']],
  eirianoh: [[58,'voidwave'],[64,'blackhole'],[70,'darkveil'],[72,'nightmare'],[74,'shadowfang']],
  hitoden: [[54,'miragestone'],[60,'miragedraco']],
  hitodenja: [[58,'crystalcannon'],[64,'dragonstorm'],[70,'stoneveil']],
  unyoro: [[54,'miragevenom'],[60,'mirrorwave']],
  unyoron: [[58,'venomstorm'],[64,'plaguewind'],[70,'acidveil'],[72,'corrode'],[74,'sludgewave']],
  kinokono: [[54,'mirageleaf'],[60,'miragevenom']],
  kinokonoking: [[58,'petalstorm'],[64,'venomstorm'],[70,'photosynth']],
  takenoko: [[52,'mirageleaf'],[58,'seedcannon']],
  takenokong: [[58,'rootgrasp'],[64,'petalstorm'],[70,'photosynth']],
  barabara: [[54,'mirageleaf'],[60,'miragefairy']],
  barabaraoh: [[58,'petalstorm'],[64,'feywind'],[70,'radiance']],
  saboten: [[54,'mirageearth'],[60,'thornwhip']],
  sabotenger: [[58,'terraquake'],[64,'rootgrasp'],[70,'desertveil'],[72,'dustveil']],
  himawarin: [[54,'mirageleaf'],[60,'mirageflame']],
  himawarinoh: [[58,'petalstorm'],[64,'emberstorm'],[70,'sunburst']],
  tsutankamen: [[54,'mirageleaf'],[60,'mirageghost']],
  tsutankamenoh: [[58,'bloomprism'],[64,'spiritwave'],[70,'photosynth']],
  morinoko: [[52,'mirageleaf'],[58,'miragefairy']],
  morinokong: [[58,'bloomprism'],[64,'feywind'],[70,'photosynth']],
  daiyamon: [[54,'miragestone'],[60,'miragesteel']],
  daiyamondon: [[58,'crystalcannon'],[64,'ironstorm'],[70,'stoneveil']],
  rubin: [[54,'mirageflame'],[60,'miragestone']],
  rubinoh: [[58,'prismrock'],[64,'infernowave'],[70,'heatveil'],[66,'ancientforce']],
  safai: [[54,'mirrorwave'],[60,'miragestone']],
  safaiasu: [[58,'prismrock'],[64,'tidalprism'],[70,'stoneveil'],[66,'ancientforce']],
  kurisuta: [[54,'mirageice'],[60,'miragemind']],
  kurisutara: [[58,'prismhail'],[64,'astralbeam'],[70,'mindveil']],
  maguman: [[54,'mirageflame'],[60,'miragestone']],
  magumanmos: [[58,'emberstorm'],[64,'prismrock'],[70,'heatveil'],[72,'firefeather']],
  denkiunagi: [[54,'miragebolt'],[60,'mirrorwave']],
  denkiunagin: [[58,'thunderstorm'],[64,'tidalprism'],[70,'ioncannon']],
  roboton: [[54,'miragesteel'],[60,'miragebolt']],
  robotonoh: [[58,'railcannon'],[64,'ioncannon'],[70,'magnetveil'],[72,'chargefield']],
  giagia: [[54,'miragesteel'],[60,'metalspike']],
  giagias: [[58,'ironstorm'],[64,'prismcannon'],[70,'steelvow']],
  kagebou: [[54,'mirageghost'],[60,'miragedark']],
  kagebouoh: [[58,'nightfall'],[64,'blackhole'],[70,'shadowveil'],[72,'nightmare'],[74,'shadowfang']],
  yumemiru: [[54,'miragemind'],[60,'miragefairy']],
  yumemirun: [[58,'astralbeam'],[64,'feywind'],[70,'mindveil']],
  zashikiwarashi: [[54,'mirageghost'],[60,'miragefairy']],
  zashikiwarashioh: [[58,'nightfall'],[64,'radiance'],[70,'curse'],[72,'dreamkiss']],
  kodora: [[54,'miragedraco'],[60,'dragonfang'],[62,'scaleburst']],
  ryuujin: [[58,'dragonstorm'],[64,'skyclaw'],[70,'originroar']],
};

(function applyMirageCrossLearns() {
  const apply = (map) => {
    for (const id of Object.keys(map)) {
      const sp = SPECIES[id];
      if (!sp || !Array.isArray(sp.learn)) continue;
      for (const pair of map[id]) {
        const lv = pair[0], mv = pair[1];
        if (!MOVES[mv]) continue;
        if (sp.learn.some(e => e && e[1] === mv)) continue;
        sp.learn.push([lv, mv]);
      }
      sp.learn.sort((a, b) => a[0] - b[0]);
    }
  };
  apply(BASE_TO_MIRAGE);
  apply(MIRAGE_TO_BASE);
})();
