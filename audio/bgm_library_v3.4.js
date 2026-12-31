/**
 * 淘金客-遊戲工人｜Web Audio 精品樂譜庫 v3.4 (26 首獨立編曲 + 26 組戰鬥與 3D 恐怖 SFX)
 * ------------------------------------------------------------------------
 * 1. 完整保留 v3.3 既有 24 首曲目與低通溫厚搖滾合成引擎（<= 1080Hz、DynamicsCompressorNode 防爆音）。
 * 2. v3.4 新增 2 首惡靈古堡恐怖專屬編曲（2026-12-31 擴充）：
 *    - #25 bgm_25_raccoon_siege（138 BPM 警局圍城暗黑工業搖滾）
 *    - #26 bgm_26_umbrella_escape（168 BPM 撤離列車自毀倒數極速恐怖追擊）
 * 3. SFX 擴充至 26 組（保留 v3.3 22 組＋新增 4 組惡靈古堡專屬 SFX，全數內建 55ms 節流防爆音）：
 *    - sfx_re_typewriter / sfx_re_herb_heal / sfx_re_magnum_boom / sfx_re_tyrant_stomp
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

  const BASE_TRACKS = (global.TJK_BGM_V3 && Array.isArray(global.TJK_BGM_V3.TRACKS))
    ? global.TJK_BGM_V3.TRACKS.slice()
    : [];

  const RE_TRACKS = [
    {
      id: 'bgm_25_raccoon_siege',
      code: '#25',
      name: '警局圍城工業搖滾',
      tag: 'v3_re',
      genre: '138 BPM 警局圍城暗黑工業搖滾＋低通脈衝（v3.4 新增）',
      usage: '《生化危機：拉昆深淵 15 關》警局／洋館圍城、菁英突襲',
      bpm: 138,
      leadCutoff: 1010,
      leadWave: 'sawtooth',
      bassWave: 'sawtooth',
      bassCutoff: 450,
      swing: 0,
      kick: [1,0,0,1, 0,0,1,0, 1,0,1,0, 0,1,1,0, 1,0,0,1, 0,0,1,0, 1,0,1,1, 0,1,1,0],
      snare: [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,1, 0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,1,0],
      hat: [1,0,1,1, 1,0,1,0, 1,0,1,1, 1,0,1,1, 1,0,1,1, 1,0,1,0, 1,0,1,1, 1,1,1,0],
      bass: ['D1','D1','-','D1', 'F1','-','Eb1','-', 'D1','D1','A1','G1', 'F1','-','Eb1','-',
             'D1','D1','-','F1', 'G1','-','A1','G1', 'F1','-','Eb1','D1', 'C1','-','D1','-'],
      chord: ['D2','D2','-','-', 'F2','-','-','-', 'D2','-','A2','-', 'G2','-','Eb2','-',
              'D2','D2','-','-', 'G2','-','A2','-', 'F2','-','Eb2','-', 'D2','-','-','-'],
      lead: ['D4','-','Eb4','-', 'A4','-','G4','F4', 'D4','-','F4','G4', 'A4','-','F4','-',
             'D4','F4','A4','Bb4', 'A4','G4','F4','Eb4', 'D4','-','C4','Eb4', 'D4','-','-','-']
    },
    {
      id: 'bgm_26_umbrella_escape',
      code: '#26',
      name: '撤離列車自毀倒數',
      tag: 'v3_re',
      genre: '168 BPM 撤離列車自毀倒數極速恐怖追擊（v3.4 新增）',
      usage: '《生化危機：拉昆深淵 15 關》地下巢穴／撤離列車 90 秒自毀倒數',
      bpm: 168,
      leadCutoff: 1080,
      leadWave: 'square',
      bassWave: 'sawtooth',
      bassCutoff: 510,
      swing: 0,
      kick: [1,1,1,0, 1,1,0,1, 1,1,1,0, 1,1,1,0, 1,1,1,0, 1,1,0,1, 1,1,1,1, 1,0,1,1],
      snare: [0,0,0,0, 1,0,0,1, 0,0,0,0, 1,0,1,0, 0,0,0,0, 1,0,0,1, 0,0,0,0, 1,1,1,1],
      hat: [1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1],
      bass: ['E1','E1','E1','F1', 'E1','E1','Bb1','A1', 'E1','E1','E1','G1', 'F1','E1','Eb1','D1',
             'E1','E1','F1','G1', 'A1','Bb1','B1','C2', 'Bb1','A1','G1','F1', 'E1','E1','B0','E1'],
      chord: ['E2','E2','-','F2', 'E2','-','Bb2','-', 'E2','E2','-','G2', 'F2','-','Eb2','-',
              'E2','E2','-','G2', 'A2','-','Bb2','-', 'G2','-','F2','-', 'E2','-','-','-'],
      lead: ['E4','F4','E4','Bb4', 'A4','G4','E4','-', 'G4','F4','E4','D4', 'C4','B3','A3','-',
             'E4','G4','A4','B4', 'C5','B4','A4','G4', 'F4','E4','D4','B3', 'E4','-','-','-']
    }
  ];

  const TRACKS = BASE_TRACKS.concat(RE_TRACKS);

  const BASE_SFX = (global.TJK_BGM_V3 && Array.isArray(global.TJK_BGM_V3.SFX_LIST))
    ? global.TJK_BGM_V3.SFX_LIST.slice()
    : [];

  const RE_SFX = [
    { id: 'sfx_re_typewriter', icon: '⌨️', name: '打字機存檔清脆聲', tag: 'v3.4 RE' },
    { id: 'sfx_re_herb_heal', icon: '🌿', name: '草藥治癒柔和共鳴', tag: 'v3.4 RE' },
    { id: 'sfx_re_magnum_boom', icon: '🔫', name: '麥格農重砲低頻槍聲', tag: 'v3.4 RE' },
    { id: 'sfx_re_tyrant_stomp', icon: '🦶', name: '暴君重步震地衝擊', tag: 'v3.4 RE' }
  ];

  const SFX_LIST = BASE_SFX.concat(RE_SFX);

  class ReAudioEngine extends (global.TJK_BGM_V3 ? global.TJK_BGM_V3.WarmRockAudioEngine : Object) {
    constructor() {
      super();
      this.lastSfxTime = this.lastSfxTime || {};
    }
    getTracks() { return TRACKS.slice(); }
    getSfxList() { return SFX_LIST.slice(); }
    getTrackById(id) { return TRACKS.find(t => t.id === id) || TRACKS[0]; }
    playSfx(sfxId) {
      if (super.playSfx && super.playSfx(sfxId)) return true;
      this.init();
      const nowMs = Date.now();
      if (this.lastSfxTime[sfxId] && nowMs - this.lastSfxTime[sfxId] < 55) return false;
      this.lastSfxTime[sfxId] = nowMs;
      const t = this.ctx.currentTime + 0.005;
      switch (sfxId) {
        case 'sfx_re_typewriter':
          this._playFilteredVoice(t, 960, 0.05, 'triangle', 1080, 0.20, 0.002);
          this._playNoiseBurst(t + 0.04, 0.03, 1060, 620, 0.14);
          break;
        case 'sfx_re_herb_heal':
          [392.0, 523.25, 659.25].forEach((f, i) => {
            this._playFilteredVoice(t + i * 0.08, f, 0.45, 'sine', 920, 0.18, 0.03);
          });
          break;
        case 'sfx_re_magnum_boom':
          this._playKick(t, 0.56);
          this._playNoiseBurst(t, 0.32, 1040, 180, 0.42);
          this._playSweepOsc(t, 0.22, 'sawtooth', 260, 48, 720, 0.28);
          break;
        case 'sfx_re_tyrant_stomp':
          this._playKick(t, 0.58);
          this._playSweepOsc(t, 0.38, 'sine', 110, 32, 340, 0.40);
          this._playNoiseBurst(t, 0.20, 460, 120, 0.24);
          break;
        default:
          return false;
      }
      return true;
    }
  }

  const api = {
    version: '3.4.0',
    TRACKS: TRACKS,
    SFX_LIST: SFX_LIST,
    WarmRockAudioEngine: ReAudioEngine,
    noteToFreq: noteToFreq,
    createEngine: function () { return new ReAudioEngine(); }
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    global.TJK_BGM_V3 = api;
    global.TJK_BGM_V3_4 = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
