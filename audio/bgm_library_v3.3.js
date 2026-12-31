/**
 * 淘金客-遊戲工人｜Web Audio 精品樂譜庫 v3.3 (24 首獨立編曲 + 22 組戰鬥與 3D 恐怖 SFX)
 * ------------------------------------------------------------------------
 * 特色：
 * 1. 完整保留 v3.2 既有 21 首（含 v1.0 經典 3 首、v2.0 7 首、v3.0 6 首、v3.1 2 首、v3.2 3 首）與低通溫厚搖滾合成引擎：
 *    - 所有吉他／主奏合成器低通濾波嚴格鎖定 <= 1080Hz，久聽溫厚不刺耳。
 *    - 悶鈸 (Hi-hat) 採帶通＋低通雙濾波與低音量，杜絕高頻尖銳雜音。
 *    - 主匯流排內建 DynamicsCompressorNode 防爆音與削波。
 *    - 全音符採用平滑 ADSR 包絡（起點 >= 0.0001），杜絕切換喀嚓聲。
 * 2. v3.3 新增 3 首《雷電：蒼穹風暴》與《SITE-19 廊道突圍 3D》專屬配樂（2026-12-31 擴充）：
 *    - #22 bgm_22_raiden_orbital_boss（雷電軌道母艦重裝 Boss 戰，164 BPM）
 *    - #23 bgm_23_raiden_hangar_prep（雷電戰機整裝備戰大廳，116 BPM）
 *    - #24 bgm_24_site19_abyss_rush（SITE-19 深淵十巨獸連戰，166 BPM）
 * 3. 戰鬥與設施 SFX 完整保留 22 組（v2.0 6 組＋v3.0 10 組＋v3.2 6 組 3D 恐怖設施 SFX，全數內建 55ms 節流防爆音）。
 * 4. 零外部依賴、純 Web Audio API，單檔 HTML5 遊戲可直接內嵌或引用。
 */
(function (global) {
  'use strict';

  const NOTE_MAP = {
    C: 0, 'C#': 1, Db: 1, D: 2, 'D#': 3, Eb: 3, E: 4, F: 5,
    'F#': 6, Gb: 6, G: 7, 'G#': 8, Ab: 8, A: 9, 'A#': 10, Bb: 10, B: 11
  };

  function noteToFreq(note) {
    if (!note || note === '-' || note === '.') return 0;
    const m = /^([A-G][#b]?)(-?\d)$/.exec(note.trim());
    if (!m) return 0;
    const semi = NOTE_MAP[m[1]];
    const oct = parseInt(m[2], 10);
    const midi = (oct + 1) * 12 + semi;
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  // 24 首獨立編曲資料（16 步進 / 小節，32 步雙小節無縫循環）
  const TRACKS = [
    {
      id: 'bgm_01_castle_march',
      code: '#01',
      name: '古城遠征',
      tag: 'classic',
      genre: '中世紀奇幻探險（v1.0 經典保留）',
      usage: '魔獸／奇幻關卡推進、地圖探索',
      bpm: 118,
      leadCutoff: 960,
      leadWave: 'triangle',
      bassWave: 'sawtooth',
      bassCutoff: 420,
      swing: 0,
      kick:  [1,0,0,0, 0,0,1,0, 1,0,0,0, 0,0,1,0, 1,0,0,0, 0,0,1,0, 1,0,1,0, 0,0,1,0],
      snare: [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,1, 0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,1,0],
      hat:   [1,0,1,0, 1,0,1,0, 1,0,1,0, 1,0,1,1, 1,0,1,0, 1,0,1,0, 1,0,1,0, 1,1,1,0],
      bass:  ['D2','-','D2','-', 'A1','-','D2','-', 'Bb1','-','Bb1','-', 'C2','-','A1','-',
              'D2','-','D2','-', 'F2','-','E2','-', 'C2','-','A1','-', 'D2','-','A1','-'],
      chord: ['D3','-','-','-', 'D3','-','-','-', 'Bb2','-','-','-', 'C3','-','-','-',
              'D3','-','-','-', 'F3','-','-','-', 'C3','-','-','-', 'A2','-','-','-'],
      lead:  ['D4','-','F4','A4', 'G4','-','F4','E4', 'D4','-','C4','D4', 'E4','-','-','-',
              'F4','-','G4','A4', 'Bb4','-','A4','G4', 'F4','E4','D4','C4', 'D4','-','-','-']
    },
    {
      id: 'bgm_02_abyss_battle',
      code: '#02',
      name: '深淵決戰',
      tag: 'classic',
      genre: '熱血暗黑快節奏（v1.0 經典保留）',
      usage: '割草潮水、菁英波次、地城激戰',
      bpm: 142,
      leadCutoff: 1020,
      leadWave: 'sawtooth',
      bassWave: 'sawtooth',
      bassCutoff: 460,
      swing: 0,
      kick:  [1,0,1,0, 0,0,1,0, 1,0,1,0, 0,1,1,0, 1,0,1,0, 0,0,1,0, 1,1,0,1, 0,0,1,0],
      snare: [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,1,1],
      hat:   [1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1],
      bass:  ['E2','E2','G2','E2', 'A2','E2','G2','E2', 'C2','C2','E2','C2', 'B1','B1','D2','B1',
              'E2','E2','G2','E2', 'B2','A2','G2','E2', 'C2','C2','D2','D2', 'E2','-','B1','-'],
      chord: ['E3','-','E3','-', 'G3','-','E3','-', 'C3','-','C3','-', 'B2','-','B2','-',
              'E3','-','E3','-', 'A3','-','G3','-', 'C3','-','D3','-', 'E3','-','-','-'],
      lead:  ['E4','G4','B4','-', 'A4','G4','E4','D4', 'E4','G4','A4','B4', 'D5','B4','A4','G4',
              'E4','G4','B4','E5', 'D5','B4','A4','G4', 'A4','G4','F#4','D4', 'E4','-','-','-']
    },
    {
      id: 'bgm_03_anomaly_alert',
      code: '#03',
      name: '異常警戒',
      tag: 'classic',
      genre: '陰沉緊張收容警報（v1.0 經典保留）',
      usage: 'SCP 收容失效、恐怖關卡、潛行警戒',
      bpm: 108,
      leadCutoff: 840,
      leadWave: 'triangle',
      bassWave: 'sine',
      bassCutoff: 340,
      swing: 0,
      kick:  [1,0,0,0, 0,0,0,0, 1,0,0,1, 0,0,0,0, 1,0,0,0, 0,0,1,0, 1,0,0,0, 0,0,0,0],
      snare: [0,0,0,0, 0,0,0,0, 0,0,0,0, 1,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0, 1,0,0,1],
      hat:   [0,0,1,0, 0,0,1,0, 0,0,1,0, 0,0,1,0, 0,0,1,0, 0,0,1,0, 0,0,1,0, 0,1,1,0],
      bass:  ['C2','-','-','-', 'C2','-','Eb2','-', 'F#2','-','-','-', 'F2','-','C2','-',
              'C2','-','-','-', 'Db2','-','C2','-', 'G1','-','-','-', 'Ab1','-','G1','-'],
      chord: ['C3','-','-','-', '-','-','-','-', 'F#3','-','-','-', '-','-','-','-',
              'C3','-','-','-', '-','-','-','-', 'G2','-','-','-', 'Db3','-','-','-'],
      lead:  ['G4','-','-','-', 'F#4','-','-','-', 'C4','-','Eb4','-', 'F#4','-','-','-',
              'G4','-','Ab4','-', 'G4','-','Eb4','-', 'D4','-','Db4','-', 'C4','-','-','-']
    },
    {
      id: 'bgm_04_doom_lobby',
      code: '#04',
      name: 'DOOM 戰備選角',
      tag: 'classic',
      genre: '低沉暗黑工業搖滾（v2.0 保留）',
      usage: 'DOOM／光槍主畫面、戰備選角、基地待機',
      bpm: 112,
      leadCutoff: 980,
      leadWave: 'sawtooth',
      bassWave: 'sawtooth',
      bassCutoff: 400,
      swing: 0,
      kick:  [1,0,0,1, 0,0,1,0, 1,0,0,0, 0,1,0,0, 1,0,0,1, 0,0,1,0, 1,0,1,0, 0,0,0,0],
      snare: [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,1],
      hat:   [1,0,1,0, 1,0,1,0, 1,0,1,0, 1,0,1,0, 1,0,1,0, 1,0,1,0, 1,0,1,0, 1,0,1,0],
      bass:  ['E1','E1','-','E1', 'G1','-','E1','-', 'E1','E1','-','E1', 'Bb1','-','A1','-',
              'E1','E1','-','E1', 'G1','-','F1','-', 'E1','-','G1','A1', 'Bb1','-','E1','-'],
      chord: ['E2','E2','-','-', 'G2','-','-','-', 'E2','E2','-','-', 'Bb2','-','A2','-',
              'E2','E2','-','-', 'G2','-','F2','-', 'E2','-','G2','-', 'Bb2','-','-','-'],
      lead:  ['E3','-','-','G3', 'E3','-','-','-', 'Bb3','-','A3','G3', 'E3','-','-','-',
              'E3','-','G3','A3', 'Bb3','-','A3','G3', 'F3','-','E3','-', '-','-','-','-']
    },
    {
      id: 'bgm_05_weapon_prep',
      code: '#05',
      name: '軍火整備選武',
      tag: 'classic',
      genre: '緊湊悶音 Power Chord（v2.0 保留）',
      usage: '整備分頁、武器升級商店、肉鴿三選一',
      bpm: 124,
      leadCutoff: 950,
      leadWave: 'square',
      bassWave: 'sawtooth',
      bassCutoff: 430,
      swing: 0,
      kick:  [1,0,0,0, 1,0,0,0, 1,0,1,0, 0,0,1,0, 1,0,0,0, 1,0,0,0, 1,0,1,0, 1,0,0,0],
      snare: [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,1,0],
      hat:   [1,1,0,1, 1,1,0,1, 1,1,0,1, 1,1,1,0, 1,1,0,1, 1,1,0,1, 1,1,0,1, 1,1,1,1],
      bass:  ['A1','A1','A1','-', 'C2','A1','D2','-', 'A1','A1','A1','-', 'G1','G1','E1','-',
              'A1','A1','A1','-', 'C2','D2','E2','-', 'F2','E2','D2','C2', 'A1','-','E1','-'],
      chord: ['A2','A2','-','A2', 'C3','-','D3','-', 'A2','A2','-','A2', 'G2','-','E2','-',
              'A2','A2','-','A2', 'C3','-','E3','-', 'F3','-','D3','-', 'E3','-','-','-'],
      lead:  ['A3','-','C4','-', 'D4','-','C4','A3', 'G3','-','A3','-', 'E3','-','-','-',
              'A3','-','C4','D4', 'E4','-','D4','C4', 'A3','G3','E3','G3', 'A3','-','-','-']
    },
    {
      id: 'bgm_06_corridor_rush',
      code: '#06',
      name: '廊道突圍激戰',
      tag: 'classic',
      genre: '高速雙軌低頻搖滾（v2.0 保留）',
      usage: 'SITE-19 廊道突圍、2.5D 光槍推進、飛船彈幕',
      bpm: 152,
      leadCutoff: 1060,
      leadWave: 'sawtooth',
      bassWave: 'sawtooth',
      bassCutoff: 480,
      swing: 0,
      kick:  [1,0,1,0, 0,0,1,0, 1,0,1,0, 0,1,0,1, 1,0,1,0, 0,0,1,0, 1,1,0,1, 0,1,1,0],
      snare: [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,1,0],
      hat:   [1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1],
      bass:  ['D2','D2','D2','F2', 'D2','D2','G2','F2', 'D2','D2','D2','A2', 'C2','C2','Bb1','A1',
              'D2','D2','D2','F2', 'G2','G2','A2','G2', 'Bb1','Bb1','C2','C2', 'D2','D2','A1','-'],
      chord: ['D3','-','D3','-', 'F3','-','G3','-', 'D3','-','D3','-', 'C3','-','A2','-',
              'D3','-','D3','-', 'G3','-','A3','-', 'Bb2','-','C3','-', 'D3','-','-','-'],
      lead:  ['D4','D4','F4','A4', 'G4','F4','E4','D4', 'F4','G4','A4','C5', 'A4','G4','F4','E4',
              'D4','F4','A4','D5', 'C5','A4','G4','F4', 'G4','F4','E4','C4', 'D4','-','-','-']
    },
    {
      id: 'bgm_07_doom_boss',
      code: '#07',
      name: '魔王降臨決戰',
      tag: 'classic',
      genre: 'Drop-D 雙踏重金屬（v2.0 保留）',
      usage: '大魔王 Boss 戰、最終波次、狂暴階段',
      bpm: 162,
      leadCutoff: 1080,
      leadWave: 'sawtooth',
      bassWave: 'sawtooth',
      bassCutoff: 500,
      swing: 0,
      kick:  [1,1,1,0, 1,1,1,0, 1,1,0,1, 1,1,1,0, 1,1,1,0, 1,1,1,0, 1,1,1,1, 0,1,1,1],
      snare: [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,1, 0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,1,1],
      hat:   [1,0,1,0, 1,0,1,0, 1,0,1,0, 1,0,1,0, 1,0,1,0, 1,0,1,0, 1,0,1,0, 1,1,1,1],
      bass:  ['D1','D1','D1','Eb1', 'D1','D1','F1','D1', 'D1','D1','Ab1','G1', 'F1','Eb1','D1','C1',
              'D1','D1','D1','Eb1', 'F1','F1','G1','Ab1', 'Bb1','Ab1','G1','F1', 'Eb1','D1','C1','D1'],
      chord: ['D2','D2','-','Eb2', 'D2','-','F2','-', 'D2','D2','-','Ab2', 'G2','-','F2','-',
              'D2','D2','-','Eb2', 'F2','-','G2','-', 'Bb2','-','Ab2','-', 'Eb2','-','D2','-'],
      lead:  ['D4','-','Eb4','D4', 'F4','-','D4','-', 'Ab4','G4','F4','Eb4', 'D4','-','C4','-',
              'D4','F4','Ab4','G4', 'Bb4','Ab4','G4','F4', 'Eb4','D4','C4','Eb4', 'D4','-','-','-']
    },
    {
      id: 'bgm_08_wow_march',
      code: '#08',
      name: '魔獸史詩戰場',
      tag: 'classic',
      genre: '宏大軍鼓銅管行軍（v2.0 保留）',
      usage: '魔獸戰團出征、推塔攻城、陣營大決戰',
      bpm: 106,
      leadCutoff: 920,
      leadWave: 'sawtooth',
      bassWave: 'triangle',
      bassCutoff: 380,
      swing: 0,
      kick:  [1,0,0,1, 1,0,0,0, 1,0,0,1, 1,0,1,0, 1,0,0,1, 1,0,0,0, 1,0,1,0, 1,1,0,0],
      snare: [0,0,1,0, 0,0,1,0, 0,0,1,0, 0,1,1,1, 0,0,1,0, 0,0,1,0, 0,0,1,0, 1,0,1,1],
      hat:   [1,0,0,0, 1,0,0,0, 1,0,0,0, 1,0,1,0, 1,0,0,0, 1,0,0,0, 1,0,0,0, 1,0,1,0],
      bass:  ['C2','-','C2','-', 'G1','-','C2','-', 'Ab1','-','Ab1','-', 'Bb1','-','G1','-',
              'C2','-','Eb2','-', 'F2','-','G2','-', 'Ab1','-','Bb1','-', 'C2','-','G1','-'],
      chord: ['C3','-','-','-', 'G2','-','-','-', 'Ab2','-','-','-', 'Bb2','-','G2','-',
              'C3','-','Eb3','-', 'F3','-','G3','-', 'Ab2','-','Bb2','-', 'C3','-','-','-'],
      lead:  ['C4','-','-','D4', 'Eb4','-','G4','-', 'F4','-','Eb4','D4', 'C4','-','G3','-',
              'C4','-','D4','Eb4', 'G4','-','Ab4','G4', 'F4','-','D4','-', 'C4','-','-','-']
    },
    {
      id: 'bgm_09_icecrown_citadel',
      code: '#09',
      name: '冰封王座',
      tag: 'classic',
      genre: '寒風深沉低音史詩（v2.0 保留）',
      usage: '巫妖王 Boss 戰、雪原堡壘、悲壯高潮關卡',
      bpm: 94,
      leadCutoff: 880,
      leadWave: 'triangle',
      bassWave: 'sawtooth',
      bassCutoff: 350,
      swing: 0,
      kick:  [1,0,0,0, 0,0,1,0, 1,0,0,0, 0,0,0,0, 1,0,0,0, 0,0,1,0, 1,0,1,0, 0,0,0,0],
      snare: [0,0,0,0, 0,0,0,0, 1,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0, 1,0,0,0, 0,0,1,0],
      hat:   [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,1,0],
      bass:  ['D2','-','-','-', 'A1','-','-','-', 'Bb1','-','-','-', 'F1','-','G1','-',
              'A1','-','-','-', 'Bb1','-','C2','-', 'G1','-','A1','-', 'D2','-','-','-'],
      chord: ['D3','-','-','-', 'F3','-','-','-', 'Bb2','-','-','-', 'D3','-','-','-',
              'A2','-','-','-', 'Bb2','-','C3','-', 'G2','-','A2','-', 'D3','-','-','-'],
      lead:  ['A4','-','-','G4', 'F4','-','E4','D4', 'F4','-','-','E4', 'D4','-','C4','-',
              'E4','-','F4','G4', 'A4','-','Bb4','A4', 'G4','-','E4','-', 'D4','-','-','-']
    },
    {
      id: 'bgm_10_re_mansion',
      code: '#10',
      name: '廢棄洋館探索',
      tag: 'classic',
      genre: '陰森低頻懸疑鋼琴與脈動（v2.0 保留）',
      usage: '惡靈古堡洋館、廢棄醫院、暗巷生存探索',
      bpm: 84,
      leadCutoff: 780,
      leadWave: 'sine',
      bassWave: 'sine',
      bassCutoff: 280,
      swing: 0,
      kick:  [1,0,0,0, 0,0,0,0, 0,0,1,0, 0,0,0,0, 1,0,0,0, 0,0,0,0, 0,0,0,0, 1,0,0,0],
      snare: [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0],
      hat:   [0,0,0,0, 0,0,1,0, 0,0,0,0, 0,0,1,0, 0,0,0,0, 0,0,1,0, 0,0,0,0, 0,0,1,0],
      bass:  ['A1','-','-','-', '-','-','-','-', 'F1','-','-','-', '-','-','-','-',
              'E1','-','-','-', '-','-','F1','-', 'E1','-','-','-', '-','-','-','-'],
      chord: ['A2','-','-','-', 'C3','-','-','-', 'F2','-','-','-', 'A2','-','-','-',
              'E2','-','-','-', 'G#2','-','-','-', 'A2','-','-','-', '-','-','-','-'],
      lead:  ['E4','-','A4','-', 'C5','-','B4','-', 'A4','-','F4','-', 'E4','-','-','-',
              'E4','-','G#4','-', 'B4','-','A4','-', 'F4','-','E4','-', 'A3','-','-','-']
    },
    // ================= v3.0 新增 6 首射擊遊戲緊湊高速 BGM (148～168 BPM) =================
    {
      id: 'bgm_11_terran_rock',
      code: '#11',
      name: '星海人族重裝鄉村搖滾',
      tag: 'v3_shooter',
      genre: '星海前線藍調工業搖滾（v3.0 新增）',
      usage: '星海人族機甲推進、太空前哨防守、重裝火力壓制',
      bpm: 148,
      leadCutoff: 1020,
      leadWave: 'sawtooth',
      bassWave: 'sawtooth',
      bassCutoff: 450,
      swing: 0,
      kick:  [1,0,0,1, 0,0,1,0, 1,0,0,0, 0,1,1,0, 1,0,0,1, 0,0,1,0, 1,0,1,0, 0,1,0,1],
      snare: [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,1, 0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,1,0],
      hat:   [1,0,1,1, 1,0,1,0, 1,0,1,1, 1,0,1,0, 1,0,1,1, 1,0,1,0, 1,0,1,1, 1,1,1,0],
      bass:  ['E2','E2','-','G2', 'A2','G2','E2','-', 'E2','E2','-','B1', 'D2','-','E2','-',
              'A1','A1','-','C2', 'D2','C2','A1','-', 'B1','B1','A1','G1', 'E2','-','B1','-'],
      chord: ['E3','-','E3','-', 'G3','-','A3','-', 'E3','-','D3','-', 'E3','-','-','-',
              'A2','-','A2','-', 'C3','-','D3','-', 'B2','-','A2','-', 'E3','-','-','-'],
      lead:  ['E4','-','G4','A4', 'Bb4','A4','G4','E4', 'D4','E4','G4','-', 'E4','-','-','-',
              'A4','-','G4','E4', 'D4','E4','G4','A4', 'B4','A4','G4','D4', 'E4','-','-','-']
    },
    {
      id: 'bgm_12_zerg_swarm',
      code: '#12',
      name: '異蟲潮水高速突圍',
      tag: 'v3_shooter',
      genre: 'Phrygian 暗黑急促蟲潮突圍（v3.0 新增）',
      usage: '異蟲割草潮水、防線告急、高密度光槍掃射',
      bpm: 158,
      leadCutoff: 1050,
      leadWave: 'sawtooth',
      bassWave: 'sawtooth',
      bassCutoff: 470,
      swing: 0,
      kick:  [1,1,0,1, 0,1,1,0, 1,1,0,1, 0,1,0,1, 1,1,0,1, 0,1,1,0, 1,0,1,1, 0,1,1,0],
      snare: [0,0,0,0, 1,0,0,1, 0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,1, 0,0,0,0, 1,0,1,1],
      hat:   [1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1],
      bass:  ['C2','C2','Db2','C2', 'C2','Db2','E2','Db2', 'C2','C2','G1','Ab1', 'G1','F1','E1','G1',
              'C2','C2','Db2','E2', 'F2','E2','Db2','C2', 'Ab1','Ab1','G1','G1', 'Db2','C2','G1','-'],
      chord: ['C3','C3','-','Db3', 'C3','-','E3','-', 'C3','C3','-','Ab2', 'G2','-','-','-',
              'C3','-','Db3','-', 'F3','-','E3','-', 'Ab2','-','G2','-', 'C3','-','-','-'],
      lead:  ['C4','Db4','E4','F4', 'G4','F4','E4','Db4', 'C4','E4','G4','Ab4', 'G4','F4','E4','Db4',
              'C5','Ab4','G4','F4', 'E4','F4','G4','Ab4', 'G4','F4','E4','Db4', 'C4','-','-','-']
    },
    {
      id: 'bgm_13_cyber_chase',
      code: '#13',
      name: '賽博高架高速合成波追擊',
      tag: 'v3_shooter',
      genre: '高速 Synthwave 八度脈衝追擊（v3.0 新增）',
      usage: '賽博高架橋夜戰、機甲飛車追逐、霓虹射擊關卡',
      bpm: 154,
      leadCutoff: 1040,
      leadWave: 'square',
      bassWave: 'sawtooth',
      bassCutoff: 460,
      swing: 0,
      kick:  [1,0,0,0, 1,0,0,0, 1,0,0,0, 1,0,1,0, 1,0,0,0, 1,0,0,0, 1,0,0,1, 1,0,1,0],
      snare: [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,1],
      hat:   [0,1,1,1, 0,1,1,1, 0,1,1,1, 0,1,1,1, 0,1,1,1, 0,1,1,1, 0,1,1,1, 0,1,1,1],
      bass:  ['A1','A2','A1','A2', 'A1','A2','G1','G2', 'F1','F2','F1','F2', 'G1','G2','E1','E2',
              'A1','A2','A1','A2', 'C2','C3','B1','B2', 'F1','F2','G1','G2', 'A1','A2','E1','E2'],
      chord: ['A2','-','-','A2', '-','-','G2','-', 'F2','-','-','F2', '-','-','G2','-',
              'A2','-','-','A2', 'C3','-','B2','-', 'F2','-','G2','-', 'A2','-','-','-'],
      lead:  ['A4','E4','A4','C5', 'B4','G4','E4','G4', 'F4','C4','F4','A4', 'G4','D4','E4','G4',
              'A4','C5','E5','D5', 'C5','B4','A4','G4', 'F4','A4','G4','B4', 'A4','-','-','-']
    },
    {
      id: 'bgm_14_reactor_countdown',
      code: '#14',
      name: '核能反應爐倒數緊急撤離',
      tag: 'v3_shooter',
      genre: '高張力警報脈衝＋工業倒數（v3.0 新增）',
      usage: '反應爐倒數限時撤離、自爆倒數、SITE-19 最終走廊',
      bpm: 162,
      leadCutoff: 1060,
      leadWave: 'square',
      bassWave: 'sawtooth',
      bassCutoff: 490,
      swing: 0,
      kick:  [1,0,1,0, 1,0,0,1, 1,0,1,0, 1,0,1,0, 1,0,1,0, 1,0,0,1, 1,1,0,1, 1,0,1,1],
      snare: [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,1, 0,0,0,0, 1,0,0,0, 0,0,0,0, 1,1,0,1],
      hat:   [1,1,0,1, 1,1,0,1, 1,1,0,1, 1,1,1,1, 1,1,0,1, 1,1,0,1, 1,1,0,1, 1,1,1,1],
      bass:  ['F1','F1','F2','F1', 'Ab1','F1','B1','F1', 'F1','F1','F2','F1', 'C2','B1','Ab1','G1',
              'F1','F1','F2','F1', 'Bb1','B1','C2','B1', 'Ab1','G1','F1','Eb1', 'F1','F1','C1','-'],
      chord: ['F2','F2','-','-', 'B2','-','-','-', 'F2','F2','-','-', 'C3','-','B2','-',
              'F2','F2','-','-', 'Bb2','-','C3','-', 'Ab2','-','G2','-', 'F2','-','-','-'],
      lead:  ['F4','-','B4','-', 'F4','-','C5','B4', 'Ab4','F4','B4','-', 'C5','-','Ab4','G4',
              'F4','Ab4','B4','C5', 'Db5','C5','B4','Ab4', 'G4','F4','E4','G4', 'F4','-','-','-']
    },
    {
      id: 'bgm_15_raiden_mach',
      code: '#15',
      name: '雷電超音速彈幕疾風',
      tag: 'v3_shooter',
      genre: '街機高速彈幕搖滾琶音（v3.0 新增）',
      usage: '雷電直向彈幕射擊、超音速空戰、太空戰機衝鋒',
      bpm: 166,
      leadCutoff: 1070,
      leadWave: 'sawtooth',
      bassWave: 'sawtooth',
      bassCutoff: 490,
      swing: 0,
      kick:  [1,0,1,0, 0,1,1,0, 1,0,1,0, 0,1,1,0, 1,0,1,0, 0,1,1,0, 1,1,0,1, 0,1,1,0],
      snare: [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,1,1],
      hat:   [1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1],
      bass:  ['G2','G2','Bb2','G2', 'D2','D2','F2','D2', 'Eb2','Eb2','G2','Eb2', 'F2','F2','A2','F2',
              'G2','G2','Bb2','C3', 'D3','C3','Bb2','A2', 'Eb2','Eb2','F2','F2', 'G2','G2','D2','-'],
      chord: ['G3','-','G3','-', 'D3','-','D3','-', 'Eb3','-','Eb3','-', 'F3','-','F3','-',
              'G3','-','Bb3','-', 'D3','-','C3','-', 'Eb3','-','F3','-', 'G3','-','-','-'],
      lead:  ['G4','Bb4','D5','G5', 'F5','D5','C5','Bb4', 'Eb5','D5','C5','Bb4', 'C5','A4','F4','A4',
              'G4','Bb4','D5','F5', 'G5','F5','D5','C5', 'Bb4','A4','G4','F4', 'G4','-','-','-']
    },
    {
      id: 'bgm_16_final_overload',
      code: '#16',
      name: '最終魔王極限超載決戰',
      tag: 'v3_shooter',
      genre: '168 BPM 極限雙踏 Drop-C 終局重金屬（v3.0 新增）',
      usage: '最終魔王超載狂暴階段、終極彈幕決戰、全軍總攻',
      bpm: 168,
      leadCutoff: 1080,
      leadWave: 'sawtooth',
      bassWave: 'sawtooth',
      bassCutoff: 510,
      swing: 0,
      kick:  [1,1,1,0, 1,1,1,0, 1,1,1,1, 0,1,1,0, 1,1,1,0, 1,1,1,0, 1,1,1,1, 1,0,1,1],
      snare: [0,0,0,0, 1,0,0,1, 0,0,0,0, 1,0,1,0, 0,0,0,0, 1,0,0,1, 0,0,0,0, 1,1,1,1],
      hat:   [1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1],
      bass:  ['C1','C1','C1','Db1', 'C1','C1','Gb1','F1', 'C1','C1','C1','Ab1', 'G1','Gb1','F1','Eb1',
              'C1','C1','Db1','Eb1', 'F1','Gb1','G1','Ab1', 'Bb1','Ab1','G1','Gb1', 'F1','Eb1','Db1','C1'],
      chord: ['C2','C2','-','Db2', 'C2','-','Gb2','-', 'C2','C2','-','Ab2', 'G2','-','F2','-',
              'C2','C2','-','Eb2', 'F2','-','G2','-', 'Bb2','-','Ab2','-', 'Db2','-','C2','-'],
      lead:  ['C4','Db4','C4','Gb4', 'F4','Eb4','C4','-', 'Ab4','G4','Gb4','F4', 'Eb4','Db4','C4','-',
              'C4','Eb4','Gb4','G4', 'Ab4','Bb4','C5','Bb4', 'Ab4','G4','Gb4','Eb4', 'C4','-','-','-']
    },
    // ================= v3.1 新增 2 首史詩魔王決戰 BGM (2026-12-29 擴充) =================
    {
      id: 'bgm_17_burning_legion_boss',
      code: '#17',
      name: '燃燒軍團邪能史詩 Boss 戰',
      tag: 'v3_shooter',
      genre: '152 BPM 邪能重金屬雙踏＋暗黑史詩銅管（v3.1 新增）',
      usage: '魔獸燃燒軍團團本首領、阿克蒙德／基爾加丹／深淵領主決戰',
      bpm: 152,
      leadCutoff: 1060,
      leadWave: 'sawtooth',
      bassWave: 'sawtooth',
      bassCutoff: 495,
      swing: 0,
      kick:  [1,1,0,1, 1,0,1,0, 1,1,0,1, 0,1,1,0, 1,1,0,1, 1,0,1,0, 1,1,1,0, 1,0,1,1],
      snare: [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,1, 0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,1,0],
      hat:   [1,0,1,1, 1,0,1,1, 1,0,1,1, 1,0,1,1, 1,0,1,1, 1,0,1,1, 1,0,1,1, 1,1,1,1],
      bass:  ['E1','E1','F1','E1', 'G1','E1','Bb1','A1', 'E1','E1','F1','E1', 'D2','C2','Bb1','A1',
              'E1','E1','G1','A1', 'Bb1','A1','G1','F1', 'C2','Bb1','A1','G1', 'F1','E1','B0','E1'],
      chord: ['E2','E2','-','F2', 'G2','-','Bb2','-', 'E2','E2','-','F2', 'D3','-','Bb2','-',
              'E2','E2','-','A2', 'Bb2','-','G2','-', 'C3','-','A2','-', 'F2','-','E2','-'],
      lead:  ['E4','-','F4','G4', 'Bb4','-','A4','G4', 'E4','-','G4','Bb4', 'D5','C5','Bb4','A4',
              'B4','-','C5','B4', 'Bb4','A4','G4','F4', 'G4','F4','E4','D4', 'E4','-','-','-']
    },
    {
      id: 'bgm_18_cyber_pursuit_boss',
      code: '#18',
      name: '賽博暗黑合成波追擊 Boss 戰',
      tag: 'v3_shooter',
      genre: '158 BPM Dark Synthwave＋工業重金屬追擊（v3.1 新增）',
      usage: '賽博龐克義體魔王、電磁蜘蛛機甲、中樞主腦終極決戰',
      bpm: 158,
      leadCutoff: 1070,
      leadWave: 'square',
      bassWave: 'sawtooth',
      bassCutoff: 485,
      swing: 0,
      kick:  [1,0,1,0, 1,0,0,1, 1,0,1,0, 1,0,1,0, 1,0,1,0, 1,0,0,1, 1,1,0,1, 1,0,1,0],
      snare: [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,1, 0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,1,1],
      hat:   [0,1,1,1, 0,1,1,1, 0,1,1,1, 0,1,1,1, 0,1,1,1, 0,1,1,1, 0,1,1,1, 0,1,1,1],
      bass:  ['C2','C3','C2','C3', 'Eb2','Eb3','D2','D3', 'C2','C3','Bb1','Bb2', 'Ab1','Ab2','G1','G2',
              'C2','C3','C2','C3', 'F2','F3','Eb2','Eb3', 'Ab1','Ab2','Bb1','Bb2', 'C2','C3','G1','G2'],
      chord: ['C3','-','-','C3', 'Eb3','-','D3','-', 'C3','-','-','Bb2', 'Ab2','-','G2','-',
              'C3','-','-','C3', 'F3','-','Eb3','-', 'Ab2','-','Bb2','-', 'C3','-','-','-'],
      lead:  ['C5','G4','Eb4','G4', 'C5','D5','Eb5','D5', 'C5','Bb4','Ab4','G4', 'F4','G4','Ab4','B4',
              'C5','Eb5','G5','F5', 'Eb5','D5','C5','Bb4', 'Ab4','G4','F4','D4', 'C4','-','-','-']
    },
    // ================= v3.2 新增 3 首《SITE-19 廊道突圍 3D》專屬高張力配樂 (2026-12-30 擴充) =================
    {
      id: 'bgm_19_site19_breach_3d',
      code: '#19',
      name: '收容失效壓迫工業電子',
      tag: 'v3_site19',
      genre: '136 BPM 暗黑工業脈衝＋收容壓迫電子（v3.2 新增）',
      usage: 'SITE-19 3D 廊道 A/C/F 區推進、收容失效警戒、異變突襲',
      bpm: 136,
      leadCutoff: 990,
      leadWave: 'square',
      bassWave: 'sawtooth',
      bassCutoff: 440,
      swing: 0,
      kick:  [1,0,0,1, 0,0,1,0, 1,0,1,0, 0,1,0,0, 1,0,0,1, 0,0,1,0, 1,0,1,0, 0,1,1,0],
      snare: [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,1, 0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,1,0],
      hat:   [1,0,1,1, 1,0,1,0, 1,0,1,1, 1,0,1,1, 1,0,1,1, 1,0,1,0, 1,0,1,1, 1,1,1,0],
      bass:  ['C#1','C#1','-','C#1', 'D1','-','C#1','-', 'C#1','C#1','G1','F#1', 'E1','-','D1','-',
              'C#1','C#1','-','E1', 'F#1','-','G1','F#1', 'E1','-','D1','C#1', 'B0','-','C#1','-'],
      chord: ['C#2','C#2','-','-', 'D2','-','-','-', 'C#2','-','G2','-', 'F#2','-','D2','-',
              'C#2','C#2','-','-', 'F#2','-','G2','-', 'E2','-','D2','-', 'C#2','-','-','-'],
      lead:  ['C#4','-','D4','-', 'G4','-','F#4','D4', 'C#4','-','E4','F#4', 'G4','-','D4','-',
              'C#4','E4','G4','A4', 'G4','F#4','E4','D4', 'C#4','-','B3','D4', 'C#4','-','-','-']
    },
    {
      id: 'bgm_20_scp682_boss_3d',
      code: '#20',
      name: '不滅孽蜥雙踏重金屬魔王決戰',
      tag: 'v3_site19',
      genre: '164 BPM Drop-B 極限雙踏毀滅重金屬（v3.2 新增）',
      usage: 'SITE-19 3D B/D/E 區巨型魔王（SCP-682／SCP-610／SCP-3000）決戰',
      bpm: 164,
      leadCutoff: 1080,
      leadWave: 'sawtooth',
      bassWave: 'sawtooth',
      bassCutoff: 510,
      swing: 0,
      kick:  [1,1,1,0, 1,1,1,0, 1,1,0,1, 1,1,1,0, 1,1,1,0, 1,1,1,0, 1,1,1,1, 1,0,1,1],
      snare: [0,0,0,0, 1,0,0,1, 0,0,0,0, 1,0,1,0, 0,0,0,0, 1,0,0,1, 0,0,0,0, 1,1,1,1],
      hat:   [1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1],
      bass:  ['B0','B0','B0','C1', 'B0','B0','F1','E1', 'B0','B0','B0','G1', 'F#1','F1','E1','D1',
              'B0','B0','C1','D1', 'E1','F1','F#1','G1', 'A1','G1','F#1','F1', 'E1','D1','C1','B0'],
      chord: ['B1','B1','-','C2', 'B1','-','F2','-', 'B1','B1','-','G2', 'F#2','-','E2','-',
              'B1','B1','-','D2', 'E2','-','F#2','-', 'A2','-','G2','-', 'C2','-','B1','-'],
      lead:  ['B3','C4','B3','F4', 'E4','D4','B3','-', 'G4','F#4','F4','E4', 'D4','C4','B3','-',
              'B3','D4','F4','F#4', 'G4','A4','B4','A4', 'G4','F#4','F4','D4', 'B3','-','-','-']
    },
    {
      id: 'bgm_21_warhead_evac_3d',
      code: '#21',
      name: 'Alpha 核彈頭倒數極速撤離',
      tag: 'v3_site19',
      genre: '170 BPM 核彈倒數警報＋極速工業衝刺（v3.2 新增）',
      usage: 'SITE-19 3D G/H 區 Alpha 核彈倒數撤離、SCP-001 終局突圍',
      bpm: 170,
      leadCutoff: 1080,
      leadWave: 'square',
      bassWave: 'sawtooth',
      bassCutoff: 500,
      swing: 0,
      kick:  [1,0,1,0, 1,1,0,1, 1,0,1,0, 1,1,1,0, 1,0,1,0, 1,1,0,1, 1,1,1,0, 1,0,1,1],
      snare: [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,1, 0,0,0,0, 1,0,0,0, 0,0,0,0, 1,1,1,1],
      hat:   [1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1],
      bass:  ['F#1','F#2','F#1','F#2', 'G1','G2','C2','F#1', 'F#1','F#2','A1','B1', 'C2','B1','A1','G1',
              'F#1','F#2','A1','B1', 'C2','D2','E2','D2', 'C2','B1','A1','G1', 'F#1','F#1','C#1','F#1'],
      chord: ['F#2','F#2','-','-', 'C3','-','-','-', 'F#2','F#2','-','-', 'C3','-','B2','-',
              'F#2','F#2','-','-', 'B2','-','C3','-', 'D3','-','C3','-', 'F#2','-','-','-'],
      lead:  ['F#4','C5','F#4','C5', 'B4','A4','G4','F#4', 'F#4','A4','C5','D5', 'C5','B4','A4','G4',
              'F#4','A4','B4','C5', 'D5','E5','F#5','E5', 'D5','C5','B4','A4', 'F#4','-','-','-']
    },
    // ================= v3.3 新增 3 首雷電與 SITE-19 深淵專屬配樂 (2026-12-31 擴充) =================
    {
      id: 'bgm_22_raiden_orbital_boss',
      code: '#22',
      name: '雷電軌道母艦重裝 Boss 戰',
      tag: 'v3_raiden',
      genre: '164 BPM 軌道重裝電音重金屬＋雙踏空戰 Boss 戰（v3.3 新增）',
      usage: '《雷電：蒼穹風暴》軌道船塢、太空母艦與外星最終核心 Boss 決戰',
      bpm: 164,
      leadCutoff: 1080,
      leadWave: 'sawtooth',
      bassWave: 'sawtooth',
      bassCutoff: 500,
      swing: 0,
      kick:  [1,1,0,1, 1,0,1,0, 1,1,0,1, 1,1,0,1, 1,1,0,1, 1,0,1,0, 1,1,1,0, 1,0,1,1],
      snare: [0,0,0,0, 1,0,0,1, 0,0,0,0, 1,0,1,0, 0,0,0,0, 1,0,0,1, 0,0,0,0, 1,1,0,1],
      hat:   [1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1],
      bass:  ['F#1','F#1','A1','F#1', 'B1','A1','G1','F#1', 'D1','D1','F#1','D1', 'E1','E1','G1','E1',
              'F#1','F#1','A1','B1', 'C#2','B1','A1','G1', 'D1','D1','E1','E1', 'F#1','F#1','C#1','F#1'],
      chord: ['F#2','F#2','-','A2', 'B2','-','G2','-', 'D2','D2','-','F#2', 'E2','-','G2','-',
              'F#2','F#2','-','B2', 'C#3','-','A2','-', 'D2','-','E2','-', 'F#2','-','-','-'],
      lead:  ['F#4','A4','C#5','F#5', 'E5','C#5','B4','A4', 'D5','C#5','B4','A4', 'B4','G4','E4','G4',
              'F#4','A4','C#5','E5', 'F#5','E5','D5','C#5', 'B4','A4','G4','E4', 'F#4','-','-','-']
    },
    {
      id: 'bgm_23_raiden_hangar_prep',
      code: '#23',
      name: '雷電戰機整裝備戰大廳',
      tag: 'v3_raiden',
      genre: '116 BPM 科幻機庫低頻電子搖滾＋整備脈衝（v3.3 新增）',
      usage: '《雷電：蒼穹風暴》三分頁機庫大廳、戰機改裝、契約選取與戰前整備',
      bpm: 116,
      leadCutoff: 960,
      leadWave: 'triangle',
      bassWave: 'sawtooth',
      bassCutoff: 410,
      swing: 0,
      kick:  [1,0,0,0, 1,0,0,1, 1,0,0,0, 1,0,1,0, 1,0,0,0, 1,0,0,1, 1,0,1,0, 0,0,1,0],
      snare: [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,1],
      hat:   [1,0,1,1, 1,0,1,0, 1,0,1,1, 1,0,1,0, 1,0,1,1, 1,0,1,0, 1,0,1,1, 1,1,1,0],
      bass:  ['A1','A1','-','A1', 'C2','-','G1','-', 'F1','F1','-','F1', 'G1','-','E1','-',
              'A1','A1','-','C2', 'D2','-','C2','B1', 'F1','-','G1','-', 'A1','-','E1','-'],
      chord: ['A2','-','-','A2', 'C3','-','G2','-', 'F2','-','-','F2', 'G2','-','E2','-',
              'A2','-','-','C3', 'D3','-','C3','-', 'F2','-','G2','-', 'A2','-','-','-'],
      lead:  ['E4','-','A4','B4', 'C5','-','B4','G4', 'A4','-','F4','G4', 'E4','-','-','-',
              'A4','-','C5','D5', 'E5','-','D5','C5', 'B4','-','G4','B4', 'A4','-','-','-']
    },
    {
      id: 'bgm_24_site19_abyss_rush',
      code: '#24',
      name: 'SITE-19 深淵十巨獸連戰',
      tag: 'v3_site19',
      genre: '166 BPM Drop-A# 工業毀滅雙踏＋深淵連戰交響脈衝（v3.3 新增）',
      usage: '《SITE-19 廊道突圍 3D》深淵十巨獸連戰 Boss Rush、深紅之王終極對決',
      bpm: 166,
      leadCutoff: 1080,
      leadWave: 'sawtooth',
      bassWave: 'sawtooth',
      bassCutoff: 510,
      swing: 0,
      kick:  [1,1,1,0, 1,1,0,1, 1,1,1,0, 1,1,1,0, 1,1,1,0, 1,1,0,1, 1,1,1,1, 1,0,1,1],
      snare: [0,0,0,0, 1,0,0,1, 0,0,0,0, 1,0,1,0, 0,0,0,0, 1,0,0,1, 0,0,0,0, 1,1,1,1],
      hat:   [1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1],
      bass:  ['Bb0','Bb0','Bb0','B0', 'Bb0','Bb0','E1','Eb1', 'Bb0','Bb0','Bb0','Gb1', 'F1','E1','Eb1','Db1',
              'Bb0','Bb0','B0','Db1', 'Eb1','E1','F1','Gb1', 'Ab1','Gb1','F1','E1', 'Eb1','Db1','B0','Bb0'],
      chord: ['Bb1','Bb1','-','B1', 'Bb1','-','E2','-', 'Bb1','Bb1','-','Gb2', 'F2','-','Eb2','-',
              'Bb1','Bb1','-','Db2', 'Eb2','-','F2','-', 'Ab2','-','Gb2','-', 'B1','-','Bb1','-'],
      lead:  ['Bb3','B3','Bb3','E4', 'Eb4','Db4','Bb3','-', 'Gb4','F4','E4','Eb4', 'Db4','B3','Bb3','-',
              'Bb3','Db4','E4','F4', 'Gb4','Ab4','Bb4','Ab4', 'Gb4','F4','E4','Db4', 'Bb3','-','-','-']
    }
  ];

  // 22 組戰鬥與 3D 恐怖設施 SFX 元資料清單
  const SFX_LIST = [
    { id: 'sfx_gunshot', icon: '🔫', name: '步槍單發重擊', tag: 'v2.0' },
    { id: 'sfx_shotgun', icon: '💥', name: '雙管散彈重擊', tag: 'v2.0' },
    { id: 'sfx_railgun', icon: '⚡', name: '磁軌穿甲砲', tag: 'v2.0' },
    { id: 'sfx_explosion', icon: '🔥', name: '重型爆炸衝擊', tag: 'v2.0' },
    { id: 'sfx_crit_slash', icon: '⚔️', name: '符文暴擊斬', tag: 'v2.0' },
    { id: 'sfx_loot_levelup', icon: '🏆', name: '史詩掉寶升級', tag: 'v2.0' },
    { id: 'sfx_minigun_burst', icon: '🔫', name: '機槍連射', tag: 'v3.0 新增' },
    { id: 'sfx_laser_pulse', icon: '🔹', name: '雷射脈衝', tag: 'v3.0 新增' },
    { id: 'sfx_plasma_cannon', icon: '☄️', name: '等離子砲', tag: 'v3.0 新增' },
    { id: 'sfx_sniper_pierce', icon: '🎯', name: '狙擊穿甲', tag: 'v3.0 新增' },
    { id: 'sfx_shield_charge', icon: '🛡️', name: '護盾充能', tag: 'v3.0 新增' },
    { id: 'sfx_shield_break', icon: '💔', name: '護盾破裂', tag: 'v3.0 新增' },
    { id: 'sfx_hit_alarm', icon: '🚨', name: '受擊警報', tag: 'v3.0 新增' },
    { id: 'sfx_reload_mag', icon: '🔄', name: '彈匣裝填', tag: 'v3.0 新增' },
    { id: 'sfx_multikill', icon: '🔥', name: '連殺提示', tag: 'v3.0 新增' },
    { id: 'sfx_boss_horn', icon: '📯', name: '魔王登場號角', tag: 'v3.0 新增' },
    { id: 'sfx_breach_siren', icon: '🚨', name: '收容失效廣播警笛', tag: 'v3.2 SITE-19' },
    { id: 'sfx_blast_door', icon: '🚪', name: '重型氣密門液壓開合', tag: 'v3.2 SITE-19' },
    { id: 'sfx_scp173_scrape', icon: '🗿', name: '混凝土刮擦預警', tag: 'v3.2 SITE-19' },
    { id: 'sfx_scp096_scream', icon: '😱', name: '異常狂暴低吼', tag: 'v3.2 SITE-19' },
    { id: 'sfx_anchor_hum', icon: '🌀', name: '現實穩定錨啟動嗡鳴', tag: 'v3.2 SITE-19' },
    { id: 'sfx_keycard_beep', icon: '💳', name: 'O5門禁卡解鎖嗶聲', tag: 'v3.2 SITE-19' }
  ];

  class WarmRockAudioEngine {
    constructor() {
      this.ctx = null;
      this.masterGain = null;
      this.compressor = null;
      this.noiseBuffer = null;
      this.volume = 0.72;
      this.muted = false;
      this.currentTrackId = null;
      this.isPlaying = false;
      this.stepIndex = 0;
      this.timer = null;
      this.generation = 0;
      this.lastSfxTime = {};
      this.onStepCallback = null;
    }

    init() {
      if (!this.ctx) {
        const AudioCtx = global.AudioContext || global.webkitAudioContext;
        if (!AudioCtx) throw new Error('Web Audio API is not supported');
        this.ctx = new AudioCtx();

        // Master DynamicsCompressorNode 防爆音與削波
        this.compressor = this.ctx.createDynamicsCompressor();
        this.compressor.threshold.value = -14;
        this.compressor.knee.value = 18;
        this.compressor.ratio.value = 6;
        this.compressor.attack.value = 0.004;
        this.compressor.release.value = 0.16;

        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = this.muted ? 0.0001 : this.volume;

        this.compressor.connect(this.masterGain);
        this.masterGain.connect(this.ctx.destination);

        this._buildNoiseBuffer();
      }
      if (this.ctx.state === 'suspended' && typeof this.ctx.resume === 'function') {
        this.ctx.resume();
      }
      return this.ctx;
    }

    _buildNoiseBuffer() {
      const sr = this.ctx.sampleRate || 44100;
      const len = Math.floor(sr * 0.5);
      const buf = this.ctx.createBuffer(1, len, sr);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      this.noiseBuffer = buf;
    }

    setVolume(v) {
      this.volume = Math.max(0, Math.min(1, Number(v)));
      if (this.masterGain && this.ctx) {
        const now = this.ctx.currentTime;
        const target = this.muted ? 0.0001 : Math.max(0.0001, this.volume);
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setTargetAtTime(target, now, 0.02);
      }
    }

    setMuted(flag) {
      this.muted = !!flag;
      this.setVolume(this.volume);
    }

    getTracks() {
      return TRACKS.slice();
    }

    getSfxList() {
      return SFX_LIST.slice();
    }

    getTrackById(id) {
      return TRACKS.find(t => t.id === id) || TRACKS[0];
    }

    stop() {
      this.generation += 1;
      if (this.timer) {
        clearInterval(this.timer);
        this.timer = null;
      }
      this.isPlaying = false;
      this.currentTrackId = null;
      this.stepIndex = 0;
      if (this.ctx && this.masterGain) {
        const now = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setTargetAtTime(0.0001, now, 0.015);
      }
    }

    play(trackId) {
      this.init();
      const track = this.getTrackById(trackId);
      if (this.timer) {
        clearInterval(this.timer);
        this.timer = null;
      }
      this.generation += 1;
      const myGen = this.generation;
      this.currentTrackId = track.id;
      this.isPlaying = true;
      this.stepIndex = 0;

      const now = this.ctx.currentTime;
      const target = this.muted ? 0.0001 : Math.max(0.0001, this.volume);
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value || 0.0001), now);
      this.masterGain.gain.linearRampToValueAtTime(target, now + 0.04);

      const stepMs = (60 / track.bpm / 4) * 1000;
      this._triggerStep(track, 0, myGen);
      this.stepIndex = 1;

      this.timer = setInterval(() => {
        if (myGen !== this.generation || !this.isPlaying) return;
        const idx = this.stepIndex % 32;
        this._triggerStep(track, idx, myGen);
        this.stepIndex = (this.stepIndex + 1) % 32;
      }, stepMs);

      return track;
    }

    _triggerStep(track, idx, gen) {
      if (gen !== this.generation || !this.ctx) return;
      const t = this.ctx.currentTime + 0.015;
      const stepSec = 60 / track.bpm / 4;

      const heavyBoss = (
        track.id === 'bgm_07_doom_boss' ||
        track.id === 'bgm_16_final_overload' ||
        track.id === 'bgm_17_burning_legion_boss' ||
        track.id === 'bgm_20_scp682_boss_3d' ||
        track.id === 'bgm_21_warhead_evac_3d' ||
        track.id === 'bgm_22_raiden_orbital_boss' ||
        track.id === 'bgm_24_site19_abyss_rush'
      );
      if (track.kick[idx]) this._playKick(t, heavyBoss ? 0.42 : 0.34);
      if (track.snare[idx]) this._playSnare(t, 0.22);
      if (track.hat[idx]) this._playMutedHat(t, 0.065);

      const bassF = noteToFreq(track.bass[idx]);
      if (bassF > 0) {
        this._playFilteredVoice(t, bassF, stepSec * 1.45, track.bassWave, Math.min(520, track.bassCutoff), 0.24, 0.008);
      }

      const chordF = noteToFreq(track.chord[idx]);
      if (chordF > 0) {
        const chCut = Math.min(900, track.leadCutoff);
        this._playFilteredVoice(t, chordF, stepSec * 2.1, 'sawtooth', chCut, 0.11, 0.012);
        this._playFilteredVoice(t, chordF * 1.498, stepSec * 2.1, 'sawtooth', chCut, 0.09, 0.012);
      }

      const leadF = noteToFreq(track.lead[idx]);
      if (leadF > 0) {
        // 吉他／主奏低通嚴格鎖定 <= 1080Hz
        const safeCut = Math.min(1080, track.leadCutoff);
        this._playFilteredVoice(t, leadF, stepSec * 1.7, track.leadWave, safeCut, 0.15, 0.01);
      }

      if (typeof this.onStepCallback === 'function') {
        this.onStepCallback(idx, track);
      }
    }

    _playFilteredVoice(startTime, freq, duration, wave, cutoffHz, peakGain, attackSec) {
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();

      osc.type = wave || 'sawtooth';
      osc.frequency.setValueAtTime(freq, startTime);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(Math.min(1080, cutoffHz), startTime);
      filter.Q.value = 1.6;

      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(peakGain, startTime + attackSec);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + Math.max(attackSec + 0.03, duration));

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.compressor);

      osc.start(startTime);
      osc.stop(startTime + duration + 0.04);
    }

    _playKick(startTime, peakGain) {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(125, startTime);
      osc.frequency.exponentialRampToValueAtTime(38, startTime + 0.11);

      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(peakGain, startTime + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.16);

      osc.connect(gain);
      gain.connect(this.compressor);
      osc.start(startTime);
      osc.stop(startTime + 0.18);
    }

    _playSnare(startTime, peakGain) {
      if (!this.noiseBuffer) return;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1200, startTime);
      filter.Q.value = 0.9;

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(peakGain, startTime + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.13);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.compressor);
      src.start(startTime);
      src.stop(startTime + 0.15);
    }

    _playMutedHat(startTime, peakGain) {
      if (!this.noiseBuffer) return;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;

      const lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(1950, startTime);

      const hp = this.ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.setValueAtTime(1200, startTime);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(peakGain, startTime + 0.003);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.045);

      src.connect(hp);
      hp.connect(lp);
      lp.connect(gain);
      gain.connect(this.compressor);
      src.start(startTime);
      src.stop(startTime + 0.06);
    }

    _playNoiseBurst(startTime, duration, lpStartHz, lpEndHz, peakGain) {
      if (!this.noiseBuffer) return;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(Math.min(1080, lpStartHz), startTime);
      if (lpEndHz && lpEndHz !== lpStartHz) {
        lp.frequency.exponentialRampToValueAtTime(Math.max(40, lpEndHz), startTime + duration);
      }
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, startTime);
      g.gain.linearRampToValueAtTime(peakGain, startTime + 0.006);
      g.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
      src.connect(lp); lp.connect(g); g.connect(this.compressor);
      src.start(startTime); src.stop(startTime + duration + 0.02);
    }

    _playSweepOsc(startTime, duration, wave, fStart, fEnd, lpHz, peakGain) {
      const osc = this.ctx.createOscillator();
      const lp = this.ctx.createBiquadFilter();
      const g = this.ctx.createGain();
      osc.type = wave;
      osc.frequency.setValueAtTime(fStart, startTime);
      osc.frequency.exponentialRampToValueAtTime(Math.max(25, fEnd), startTime + duration);
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(Math.min(1080, lpHz), startTime);
      g.gain.setValueAtTime(0.0001, startTime);
      g.gain.linearRampToValueAtTime(peakGain, startTime + 0.006);
      g.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
      osc.connect(lp); lp.connect(g); g.connect(this.compressor);
      osc.start(startTime); osc.stop(startTime + duration + 0.02);
    }

    // 22 組戰鬥與 3D 恐怖設施 SFX（全數內建 55ms 節流防爆音）
    playSfx(sfxId) {
      this.init();
      const nowMs = Date.now();
      if (this.lastSfxTime[sfxId] && nowMs - this.lastSfxTime[sfxId] < 55) return false;
      this.lastSfxTime[sfxId] = nowMs;

      const t = this.ctx.currentTime + 0.005;
      switch (sfxId) {
        case 'sfx_gunshot': {
          this._playKick(t, 0.28);
          this._playSnare(t, 0.18);
          break;
        }
        case 'sfx_shotgun': {
          this._playKick(t, 0.48);
          this._playNoiseBurst(t, 0.24, 980, 320, 0.35);
          break;
        }
        case 'sfx_railgun': {
          this._playSweepOsc(t, 0.28, 'sawtooth', 680, 95, 1050, 0.32);
          break;
        }
        case 'sfx_explosion': {
          this._playKick(t, 0.52);
          this._playNoiseBurst(t, 0.46, 620, 110, 0.45);
          break;
        }
        case 'sfx_crit_slash': {
          this._playSweepOsc(t, 0.16, 'triangle', 520, 170, 1020, 0.30);
          break;
        }
        case 'sfx_loot_levelup': {
          [440, 554.37, 659.25, 880].forEach((f, i) => {
            this._playFilteredVoice(t + i * 0.065, f, 0.22, 'triangle', 1020, 0.18, 0.008);
          });
          break;
        }
        case 'sfx_minigun_burst': {
          for (let i = 0; i < 3; i++) {
            const st = t + i * 0.055;
            this._playKick(st, 0.22);
            this._playNoiseBurst(st, 0.045, 960, 420, 0.18);
          }
          break;
        }
        case 'sfx_laser_pulse': {
          this._playSweepOsc(t, 0.13, 'square', 920, 210, 1040, 0.22);
          this._playSweepOsc(t + 0.01, 0.11, 'triangle', 640, 160, 980, 0.14);
          break;
        }
        case 'sfx_plasma_cannon': {
          this._playKick(t, 0.36);
          this._playSweepOsc(t, 0.26, 'sawtooth', 420, 82, 920, 0.28);
          this._playSweepOsc(t + 0.015, 0.22, 'triangle', 260, 62, 760, 0.22);
          break;
        }
        case 'sfx_sniper_pierce': {
          this._playKick(t, 0.44);
          this._playNoiseBurst(t, 0.18, 1060, 240, 0.32);
          this._playSweepOsc(t + 0.02, 0.24, 'sawtooth', 780, 110, 1020, 0.20);
          break;
        }
        case 'sfx_shield_charge': {
          [261.63, 329.63, 392.0, 523.25].forEach((f, i) => {
            this._playFilteredVoice(t + i * 0.055, f, 0.28, 'sine', 960, 0.16, 0.015);
          });
          this._playSweepOsc(t, 0.32, 'triangle', 220, 560, 920, 0.12);
          break;
        }
        case 'sfx_shield_break': {
          this._playSweepOsc(t, 0.28, 'sawtooth', 580, 90, 980, 0.26);
          this._playNoiseBurst(t, 0.22, 1020, 260, 0.24);
          break;
        }
        case 'sfx_hit_alarm': {
          this._playFilteredVoice(t, 520, 0.09, 'square', 940, 0.18, 0.005);
          this._playFilteredVoice(t + 0.10, 390, 0.11, 'square', 880, 0.18, 0.005);
          break;
        }
        case 'sfx_reload_mag': {
          this._playNoiseBurst(t, 0.055, 860, 420, 0.18);
          this._playSweepOsc(t, 0.05, 'triangle', 320, 180, 820, 0.16);
          this._playNoiseBurst(t + 0.14, 0.06, 980, 520, 0.22);
          this._playSweepOsc(t + 0.14, 0.07, 'square', 240, 460, 900, 0.16);
          break;
        }
        case 'sfx_multikill': {
          [392.0, 493.88, 587.33, 783.99].forEach((f, i) => {
            this._playFilteredVoice(t + i * 0.055, f, 0.24, 'sawtooth', 1020, 0.15, 0.006);
          });
          break;
        }
        case 'sfx_boss_horn': {
          this._playKick(t, 0.42);
          this._playFilteredVoice(t, 98.0, 0.72, 'sawtooth', 540, 0.26, 0.04);
          this._playFilteredVoice(t, 146.83, 0.72, 'sawtooth', 620, 0.20, 0.05);
          this._playFilteredVoice(t + 0.08, 73.42, 0.68, 'triangle', 380, 0.24, 0.05);
          break;
        }
        // ================= v3.2 新增 6 組 SITE-19 3D 廊道恐怖與設施 SFX =================
        case 'sfx_breach_siren': {
          this._playSweepOsc(t, 0.42, 'sawtooth', 320, 620, 960, 0.22);
          this._playSweepOsc(t + 0.44, 0.42, 'sawtooth', 620, 310, 920, 0.20);
          break;
        }
        case 'sfx_blast_door': {
          this._playKick(t, 0.34);
          this._playNoiseBurst(t, 0.38, 740, 220, 0.28);
          this._playSweepOsc(t + 0.04, 0.36, 'sawtooth', 135, 68, 480, 0.22);
          break;
        }
        case 'sfx_scp173_scrape': {
          this._playNoiseBurst(t, 0.26, 920, 360, 0.30);
          this._playSweepOsc(t, 0.24, 'triangle', 260, 115, 680, 0.18);
          break;
        }
        case 'sfx_scp096_scream': {
          this._playSweepOsc(t, 0.56, 'sawtooth', 240, 690, 1020, 0.26);
          this._playNoiseBurst(t + 0.06, 0.48, 980, 420, 0.22);
          this._playFilteredVoice(t, 110, 0.54, 'triangle', 460, 0.20, 0.03);
          break;
        }
        case 'sfx_anchor_hum': {
          this._playFilteredVoice(t, 110.0, 0.65, 'sine', 420, 0.24, 0.06);
          this._playFilteredVoice(t + 0.03, 165.0, 0.62, 'triangle', 580, 0.18, 0.06);
          this._playSweepOsc(t, 0.58, 'sine', 180, 360, 720, 0.14);
          break;
        }
        case 'sfx_keycard_beep': {
          this._playFilteredVoice(t, 784.0, 0.08, 'sine', 1040, 0.18, 0.004);
          this._playFilteredVoice(t + 0.095, 1046.5, 0.11, 'sine', 1080, 0.20, 0.004);
          break;
        }
        default:
          return false;
      }
      return true;
    }
  }

  const api = {
    version: '3.3.0',
    TRACKS: TRACKS,
    SFX_LIST: SFX_LIST,
    WarmRockAudioEngine: WarmRockAudioEngine,
    noteToFreq: noteToFreq,
    createEngine: function () { return new WarmRockAudioEngine(); }
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    global.TJK_BGM_V3 = api;
    global.TJK_BGM_V2 = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
