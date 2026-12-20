/* =========================================================================
   日本語の道 — Núcleo: registro de datos, kana/romaji, almacenamiento,
   repetición espaciada, voz y utilidades.
   ========================================================================= */
'use strict';
const JP = window.JP = {
  courses: [], units: {}, lessons: {}, points: {}, kanji: {}, kanjiByCourse: {},
  decks: [], deckById: {}, vocab: {}, syl: [], readings: {}, extra: {}
};

/* ---------- Registro de contenidos ---------- */
JP.addUnit = function (cid, u) { const c = JP.courses.find(x => x.id === cid); c.units.push(u); JP._reg(c); };
JP.reading = function (uid, r) { JP.readings[uid] = r; };
JP.addCourse = function (c) {
  c.units = c.units || [];
  JP.courses.push(c);
  JP.courses.sort((a, b) => a.n - b.n);
  JP._reg(c);
};
JP._reg = function (c) {
  c.units.forEach((u, ui) => {
    u.course = c.id; u.idx = ui; JP.units[u.id] = u;
    u.lessons.forEach((l, li) => {
      l.unit = u.id; l.course = c.id; l.idx = li; JP.lessons[l.id] = l;
      (l.pts || []).forEach((p, pi) => {
        p.id = p.id || (l.id + '-' + pi); p.lesson = l.id; p.course = c.id; JP.points[p.id] = p;
        p.ex = (p.ex || []).map((e, ei) => { const o = Array.isArray(e) ? { jp: e[0], es: e[1], k: e[2] || '' } : e; o.id = p.id + '-' + ei; o.pt = p.id; return o; });
      });
    });
  });
};
/* Kanji: líneas "字|ON|kun|significado|palabra[lectura]=significado" */
JP.addKanji = function (course, txt) {
  const list = JP.kanjiByCourse[course] = [];
  txt.trim().split('\n').forEach(line => {
    const f = line.trim().split('|'); if (f.length < 4) return;
    const [w, wes] = (f[4] || '').split('=');
    const k = { c: f[0], on: f[1], kun: f[2], es: f[3], w: w || '', wes: wes || '', course };
    if (!JP.kanji[k.c]) { JP.kanji[k.c] = k; list.push(k); }
  });
};
/* Vocabulario: líneas "palabra[lectura]|significado|emoji|ejemplo|traducción|o" (o = aparece en el Word) */
JP.addDeck = function (d) {
  d.words = d.txt.trim().split('\n').map((line, i) => {
    const f = line.trim().split('|');
    const id = d.id + '.' + i;
    const v = { id, jp: f[0], es: f[1], em: f[2] || '', ex: f[3] || '', exes: f[4] || '', o: (f[5] || '').trim() === 'o', deck: d.id };
    v.word = plainJP(v.jp); v.read = kanaOf(v.jp);
    JP.vocab[id] = v; return v;
  });
  delete d.txt;
  JP.decks.push(d); JP.deckById[d.id] = d;
};

/* ---------- Kana ---------- */
const KANA_ROWS = [
  ['a', 'あいうえお', 'a i u e o'], ['k', 'かきくけこ', 'ka ki ku ke ko'], ['s', 'さしすせそ', 'sa shi su se so'],
  ['t', 'たちつてと', 'ta chi tsu te to'], ['n', 'なにぬねの', 'na ni nu ne no'], ['h', 'はひふへほ', 'ha hi fu he ho'],
  ['m', 'まみむめも', 'ma mi mu me mo'], ['y', 'や・ゆ・よ', 'ya - yu - yo'], ['r', 'らりるれろ', 'ra ri ru re ro'],
  ['w', 'わ・・・を', 'wa - - - wo'], ['nn', 'ん・・・・', 'n - - - -']
];
const KANA_DAKU = [
  ['g', 'がぎぐげご', 'ga gi gu ge go'], ['z', 'ざじずぜぞ', 'za ji zu ze zo'], ['d', 'だぢづでど', 'da ji zu de do'],
  ['b', 'ばびぶべぼ', 'ba bi bu be bo'], ['p', 'ぱぴぷぺぽ', 'pa pi pu pe po']
];
const KANA_YOON = [
  ['きゃ きゅ きょ', 'kya kyu kyo'], ['しゃ しゅ しょ', 'sha shu sho'], ['ちゃ ちゅ ちょ', 'cha chu cho'],
  ['にゃ にゅ にょ', 'nya nyu nyo'], ['ひゃ ひゅ ひょ', 'hya hyu hyo'], ['みゃ みゅ みょ', 'mya myu myo'],
  ['りゃ りゅ りょ', 'rya ryu ryo'], ['ぎゃ ぎゅ ぎょ', 'gya gyu gyo'], ['じゃ じゅ じょ', 'ja ju jo'],
  ['びゃ びゅ びょ', 'bya byu byo'], ['ぴゃ ぴゅ ぴょ', 'pya pyu pyo']
];
const KANA_EXT = 'ファ:fa フィ:fi フェ:fe フォ:fo ティ:ti ディ:di トゥ:tu ドゥ:du ウィ:wi ウェ:we ウォ:wo ヴ:vu シェ:she ジェ:je チェ:che'.split(' ').map(s => s.split(':'));
const R = {}; // hiragana -> romaji
[...KANA_ROWS, ...KANA_DAKU].forEach(([, k, r]) => { const rs = r.split(' '); [...k].forEach((ch, i) => { if (ch !== '・') R[ch] = rs[i]; }); });
R['を'] = 'o'; R['ん'] = 'n';
KANA_YOON.forEach(([k, r]) => { const ks = k.split(' '), rs = r.split(' '); ks.forEach((x, i) => R[x] = rs[i]); });
KANA_EXT.forEach(([k, r]) => { R[toHira(k)] = r; });
Object.assign(R, { 'ぁ': 'a', 'ぃ': 'i', 'ぅ': 'u', 'ぇ': 'e', 'ぉ': 'o', 'ゃ': 'ya', 'ゅ': 'yu', 'ょ': 'yo', 'ゎ': 'wa', 'ゔぁ': 'va', 'ゔぃ': 'vi', 'ゔぇ': 've', 'ゔぉ': 'vo', 'ぢゃ': 'ja', 'ぢゅ': 'ju', 'ぢょ': 'jo', 'ゐ': 'i', 'ゑ': 'e' });
const KANA_LIST = (() => { // lista para módulos de escritura
  const out = { hira: [], kata: [] };
  const push = (k, r, grp) => { if (k === '・') return; out.hira.push({ k, r, grp }); out.kata.push({ k: toKata(k), r, grp }); };
  KANA_ROWS.forEach(([g, k, r]) => { const rs = r.split(' '); [...k].forEach((ch, i) => push(ch, ch === 'を' ? 'wo' : rs[i], 'basic-' + g)); });
  KANA_DAKU.forEach(([g, k, r]) => { const rs = r.split(' '); [...k].forEach((ch, i) => push(ch, rs[i], 'daku-' + g)); });
  KANA_YOON.forEach(([k, r]) => { const ks = k.split(' '), rs = r.split(' '); ks.forEach((x, i) => push(x, rs[i], 'yoon')); });
  KANA_EXT.forEach(([k, r]) => out.kata.push({ k, r, grp: 'ext' }));
  return out;
})();
function toHira(s) { return s.replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60)); }
function toKata(s) { return s.replace(/[ぁ-ゖ]/g, c => String.fromCharCode(c.charCodeAt(0) + 0x60)); }
const MACRON = { a: 'ā', i: 'ī', u: 'ū', e: 'ē', o: 'ō' };
function kana2romaji(s) {
  s = toHira(s); let out = '', i = 0;
  while (i < s.length) {
    const two = s.substr(i, 2), one = s[i];
    if (one === 'っ') {
      const nxt = R[s.substr(i + 1, 2)] || R[s[i + 1]] || '';
      out += nxt ? (nxt.startsWith('ch') ? 't' : nxt[0]) : "'"; i++; continue;
    }
    if (one === 'ー') { const v = out.slice(-1); out = MACRON[v] ? out.slice(0, -1) + MACRON[v] : out + '-'; i++; continue; }
    if (R[two] && two.length === 2) { out += R[two]; i += 2; continue; }
    if (one === 'ん') { const nx = s[i + 1] && R[s[i + 1]]; out += (nx && /^[aiueoy]/.test(nx)) ? "n'" : 'n'; i++; continue; }
    if (R[one]) { out += R[one]; i++; continue; }
    out += PUNCT_R[one] !== undefined ? PUNCT_R[one] : one; i++;
  }
  return out;
}
const PUNCT_R = { '。': '.', '、': ',', '？': '?', '！': '!', '「': '«', '」': '»', '『': '«', '』': '»', '〜': '~', '～': '~', '・': ' ', '…': '...', '（': '(', '）': ')', '：': ':', '　': ' ', '／': '/' };
/* romaji -> hiragana (para escribir respuestas sin teclado japonés) */
const RK = (() => {
  const m = {};
  Object.entries(R).forEach(([k, r]) => { if (!m[r] || k.length < m[r].length) m[r] = k; });
  Object.assign(m, { a: 'あ', i: 'い', u: 'う', e: 'え', o: 'お', wo: 'を', si: 'し', ti: 'ち', tu: 'つ', hu: 'ふ', zi: 'じ', di: 'ぢ', du: 'づ', dzu: 'づ', ji: 'じ', ju: 'じゅ', ja: 'じゃ', jo: 'じょ', jya: 'じゃ', jyu: 'じゅ', jyo: 'じょ', zya: 'じゃ', zyu: 'じゅ', zyo: 'じょ', sya: 'しゃ', syu: 'しゅ', syo: 'しょ', tya: 'ちゃ', tyu: 'ちゅ', tyo: 'ちょ', cya: 'ちゃ', cyu: 'ちゅ', cyo: 'ちょ', nn: 'ん', "n'": 'ん', xa: 'ぁ', xi: 'ぃ', xu: 'ぅ', xe: 'ぇ', xo: 'ぉ', la: 'ぁ', li: 'ぃ', lu: 'ぅ', le: 'ぇ', lo: 'ぉ', xtu: 'っ', ltu: 'っ', xya: 'ゃ', xyu: 'ゅ', xyo: 'ょ', '-': 'ー', ',': '、', '.': '。', '?': '？', '!': '！', fa: 'ふぁ', fi: 'ふぃ', fe: 'ふぇ', fo: 'ふぉ', she: 'しぇ', che: 'ちぇ', je: 'じぇ', ye: 'いぇ', va: 'ゔぁ', vi: 'ゔぃ', vu: 'ゔ', ve: 'ゔぇ', vo: 'ゔぉ' });
  return m;
})();
function romaji2kana(str, final) {
  let s = str.toLowerCase(), out = '', i = 0;
  while (i < s.length) {
    const c = s[i];
    if (!/[a-z'\-,.?!]/.test(c)) { out += c; i++; continue; }
    if (c === 'n' && s[i + 1] && !/[aiueoyn']/.test(s[i + 1])) { out += 'ん'; i++; continue; }
    if (/[bcdfghjklmpqrstvwxyz]/.test(c) && s[i + 1] === c && c !== 'n') { out += 'っ'; i++; continue; }
    if (c === 't' && s.substr(i + 1, 2) === 'ch') { out += 'っ'; i++; continue; }
    let hit = false;
    for (let L = 4; L >= 1; L--) {
      const seg = s.substr(i, L);
      if (RK[seg]) { out += RK[seg]; i += L; hit = true; break; }
    }
    if (!hit) {
      if (final && c === 'n') { out += 'ん'; i++; continue; }
      out += s.slice(i); break;
    }
  }
  return out;
}

/* ---------- Notación de frases: tokens separados por espacios, 漢字[かな], {foco} ---------- */
const FURI_RE = /([㐀-鿿豈-﫿々〆ヶ]+)\[([^\]]+)\]/g;
function plainJP(s) { return String(s).replace(FURI_RE, '$1').replace(/[{}_]/g, '').replace(/ (?=[^A-Za-z0-9])|(?<=[^A-Za-z0-9]) /g, ''); }
function kanaOf(s) { return String(s).replace(FURI_RE, '$2').replace(/[{}_]/g, '').replace(/ (?=[^A-Za-z0-9])|(?<=[^A-Za-z0-9]) /g, ''); }
function tokensOf(s) { return String(s).trim().split(/\s+/).filter(Boolean); }
const ROMAJI_PART = { 'は': 'wa', 'へ': 'e', 'を': 'o', 'こんにちは': "konnichiwa", 'こんばんは': 'konbanwa', 'では': 'dewa', 'には': 'niwa', 'とは': 'towa', 'へは': 'ewa', 'からは': 'karawa', 'までは': 'madewa', 'では、': 'dewa,', 'それでは': 'soredewa', 'じゃあ': 'jaa', 'ではありません': 'dewa arimasen', 'では_ありません': 'dewa arimasen', 'ことは': 'kotowa', 'のは': 'nowa' };
function romajiOf(s) {
  const toks = tokensOf(s).flatMap(t => t.split('_')).filter(Boolean).map(t => {
    const k = kanaOf(t);
    if (ROMAJI_PART[k]) return ROMAJI_PART[k];
    if (/^[A-Za-z0-9.,%:+\-]+$/.test(k)) return k;
    return kana2romaji(k);
  });
  let out = '';
  toks.forEach(t => {
    if (/^[.,?!»)~:]/.test(t) || out === '' || out.endsWith('«') || out.endsWith('(')) out += t; else out += ' ' + t;
  });
  return out.replace(/_/g, ' ').replace(/\s+/g, ' ').trim();
}
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
/* Renderiza japonés con furigana como <ruby>. mode: 'always' | 'never' | 'hover' */
function rubyHTML(s, opts = {}) {
  const furi = opts.furi || (S.d && S.d.set.furi) || 'always';
  let str = String(s);
  if (opts.tokens !== false) str = str.replace(/ (?=[^A-Za-z0-9])|(?<=[^A-Za-z0-9]) /g, '');
  str = esc(str).replace(/_/g, '');
  str = str.replace(/\{([^}]*)\}/g, opts.blank ? '<span class="blank">＿＿</span>' : '<mark class="focus">$1</mark>');
  return str.replace(FURI_RE, (m, k, r) => furi === 'never' ? `<span class="kj" title="${r}">${k}</span>` : `<ruby>${k}<rt>${r}</rt></ruby>`);
}
/* Texto de explicación: **negrita**, `código`, saltos de línea, japonés con furigana */
function richText(s) {
  if (!s) return '';
  let h = esc(s).replace(FURI_RE, '<ruby>$1<rt>$2</rt></ruby>')
    .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/`([^`]+)`/g, '<code>$1</code>');
  const blocks = h.split(/\n\n+/).map(b => {
    if (/^- /m.test(b)) return '<ul>' + b.split('\n').map(li => li.replace(/^- /, '')).filter(Boolean).map(li => `<li>${li}</li>`).join('') + '</ul>';
    if (/^\|/.test(b)) {
      const rows = b.split('\n').filter(r => r.trim() && !/^\|\s*-/.test(r));
      return '<div class="tbl-wrap"><table class="tbl">' + rows.map((r, ri) => '<tr>' + r.replace(/^\||\|$/g, '').split('|').map(c => ri === 0 ? `<th>${c.trim()}</th>` : `<td>${c.trim()}</td>`).join('') + '</tr>').join('') + '</table></div>';
    }
    return `<p>${b.replace(/\n/g, '<br>')}</p>`;
  });
  return blocks.join('');
}

/* ---------- Utilidades ---------- */
const $ = (sel, el = document) => el.querySelector(sel);
const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function pick(a, n) { return shuffle(a).slice(0, n); }
function uniq(a, key = x => x) { const seen = new Set(); return a.filter(x => { const k = key(x); if (seen.has(k)) return false; seen.add(k); return true; }); }
function today(d = new Date()) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function dayDiff(a, b) { return Math.round((new Date(b + 'T12:00') - new Date(a + 'T12:00')) / 864e5); }
function addDays(d, n) { const x = new Date(d + 'T12:00'); x.setDate(x.getDate() + n); return today(x); }
function fmtTime(sec) { sec = Math.round(sec); const h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60); return h ? `${h} h ${m} min` : `${m} min`; }
function normJP(s) { return toHira(plainJP(s)).replace(/[\s。、？！?!.,「」・〜～ー]/g, ''); }
function normES(s) { return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-zñ0-9 ]/g, '').replace(/\s+/g, ' ').trim(); }
function hashStr(s) { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0; return Math.abs(h); }

/* ---------- Almacenamiento y progreso ---------- */
const STORE_KEY = 'nihongo-michi-v1';
const S = window.S = {
  d: null,
  fresh() {
    return {
      v: 1, created: today(), xp: 0, days: {}, time: 0, last: null,
      lessons: {}, units: {}, exams: {}, srs: {}, pts: {}, badges: {}, kana: {}, err: [],
      set: { theme: 'auto', furi: 'always', romaji: true, goal: 50, rate: 1, voice: '', freeMode: false, showKana: true },
      chal: {}, unlocked: {}
    };
  },
  load() {
    try { const raw = localStorage.getItem(STORE_KEY); this.d = raw ? Object.assign(this.fresh(), JSON.parse(raw)) : this.fresh(); }
    catch (e) { this.d = this.fresh(); }
    this.d.set = Object.assign(this.fresh().set, this.d.set || {});
  },
  _t: null,
  saveLocal() { try { localStorage.setItem(STORE_KEY, JSON.stringify(this.d)); } catch (e) { console.warn(e); } },
  save(now) {
    clearTimeout(this._t); this._t = null; this.d.upd = Date.now();
    const doit = () => { this._t = null; this.saveLocal(); if (window.Sync) Sync.push(); };
    if (now) doit(); else this._t = setTimeout(doit, 400);
  },
  day(d = today()) { return this.d.days[d] || (this.d.days[d] = { xp: 0, ex: 0, ok: 0, sec: 0, cards: 0, les: 0, rev: 0, kana: 0, streakOk: 0, maxRun: 0 }); },
  addXP(n, why) {
    this.d.xp += n; this.day().xp += n; this.save();
    if (window.UI) UI.toastXP(n, why);
  },
  streak() {
    let n = 0, d = today();
    if (!(this.d.days[d] && this.d.days[d].xp > 0)) d = addDays(d, -1);
    while (this.d.days[d] && this.d.days[d].xp > 0) { n++; d = addDays(d, -1); }
    return n;
  },
  bestStreak() {
    const ds = Object.keys(this.d.days).filter(k => this.d.days[k].xp > 0).sort();
    let best = 0, run = 0, prev = null;
    ds.forEach(d => { run = prev && dayDiff(prev, d) === 1 ? run + 1 : 1; best = Math.max(best, run); prev = d; });
    return best;
  },
  /* Registro de una respuesta a un ejercicio */
  answer(ok, meta = {}) {
    const day = this.day(); day.ex++; if (ok) { day.ok++; day.streakOk++; day.maxRun = Math.max(day.maxRun, day.streakOk); } else day.streakOk = 0;
    if (meta.pt) { const p = this.d.pts[meta.pt] || (this.d.pts[meta.pt] = { ok: 0, ko: 0, last: '' }); ok ? p.ok++ : p.ko++; p.last = today(); SRS.grade('g:' + meta.pt, ok ? 4 : 1, true); }
    if (meta.key) SRS.grade(meta.key, ok ? 4 : 1, true);
    if (!ok && meta.q) { this.d.err.unshift({ d: today(), q: meta.q, a: meta.a || '', c: meta.c || '', pt: meta.pt || '', k: meta.key || '' }); this.d.err = this.d.err.slice(0, 300); }
    this.save();
  },
  accuracy(n = 60) { // precisión reciente aproximada (últimos días)
    const ds = Object.keys(this.d.days).sort().slice(-7); let ok = 0, ex = 0;
    ds.forEach(d => { ok += this.d.days[d].ok; ex += this.d.days[d].ex; });
    return ex < 10 ? null : ok / ex;
  }
};

/* ---------- Repetición espaciada (SM-2 simplificado) ----------
   Claves: v:<vocabId>  k:<kanji>  h:<kana>  g:<pointId>
   grade: 0-1 fallo, 3 difícil, 4 bien, 5 fácil.                       */
const SRS = window.SRS = {
  get(key) { return S.d.srs[key]; },
  grade(key, q, implicit) {
    const now = today();
    let it = S.d.srs[key] || { e: 2.5, i: 0, n: 0, l: 0, due: now, st: 'new', seen: now };
    if (implicit && it.due > now && q >= 3) { it.seen = now; S.d.srs[key] = it; return it; } // acierto fuera de plazo: no adelanta
    if (q < 3) { it.n = 0; it.l++; it.i = 0; it.due = now; it.st = 'review'; }
    else {
      it.n++;
      it.i = it.n === 1 ? 1 : it.n === 2 ? 3 : Math.round(it.i * it.e * (q === 3 ? 0.8 : q === 5 ? 1.3 : 1));
      it.e = Math.max(1.3, it.e + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)));
      it.due = addDays(now, it.i);
      it.st = it.i >= 21 ? 'learned' : 'learning';
    }
    it.seen = now; S.d.srs[key] = it; S.save(); return it;
  },
  mark(key, status) { // marcas manuales del alumno
    if (status === 'learned') { const it = this.grade(key, 5); it.st = 'learned'; it.i = Math.max(it.i, 21); it.due = addDays(today(), it.i); }
    else if (status === 'learning') { const it = this.grade(key, 3); it.st = 'learning'; }
    else { this.grade(key, 1); S.d.srs[key].st = 'review'; }
    S.save();
  },
  status(key) { const it = S.d.srs[key]; return it ? it.st : 'new'; },
  isDue(key) { const it = S.d.srs[key]; return it && it.due <= today(); },
  due(prefix) { const t = today(); return Object.keys(S.d.srs).filter(k => (!prefix || k.startsWith(prefix)) && S.d.srs[k].due <= t); },
  count(prefix, st) { return Object.keys(S.d.srs).filter(k => k.startsWith(prefix) && (!st || S.d.srs[k].st === st)).length; }
};

/* ---------- Voz (síntesis y reconocimiento) ---------- */
const TTS = window.TTS = {
  voices: [], ready: false,
  init() {
    if (!('speechSynthesis' in window)) return;
    const load = () => { this.voices = speechSynthesis.getVoices().filter(v => /^ja/i.test(v.lang)); this.ready = true; };
    load(); speechSynthesis.onvoiceschanged = load;
  },
  voice() {
    const pref = S.d.set.voice; let v = this.voices.find(x => x.name === pref);
    if (!v) v = this.voices.find(x => /natural|nanami|keita|online/i.test(x.name)) || this.voices[0];
    return v;
  },
  available() { return 'speechSynthesis' in window && this.voices.length > 0; },
  speak(text, slow, onend) {
    if (!('speechSynthesis' in window)) { UI.toast('Tu navegador no admite síntesis de voz.'); return; }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(plainJP(text).replace(/[〜～＿]/g, ''));
    u.lang = 'ja-JP'; const v = this.voice(); if (v) u.voice = v;
    u.rate = (slow ? 0.6 : 1) * (S.d.set.rate || 1);
    if (onend) u.onend = onend;
    speechSynthesis.speak(u);
    if (!this.voices.length && !this._warned) { this._warned = true; UI.toast('No se encontró una voz japonesa instalada: el audio puede no sonar. Consulta Ajustes › Audio.'); }
  },
  canListen() { return !!(window.SpeechRecognition || window.webkitSpeechRecognition); },
  /* Hay que llamarlo directamente desde un toque del usuario: Safari (iPad/iPhone) no deja usar el micrófono de otra forma. */
  listen(cb) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition; if (!SR) { cb(null, 'no'); return null; }
    /* En iPad la grabación se corta («aborted») si la voz aún suena: se para y se espera un instante.
       Si aun así se corta nada más empezar (p. ej. al aceptar el permiso), se reintenta una vez. */
    let busy = false; try { busy = speechSynthesis.speaking || speechSynthesis.pending; speechSynthesis.cancel(); } catch (e) { }
    let done = false, cancelled = false, r = null, t = null, retried = false, heard = null;
    const fin = (alts, err) => { if (done) return; done = true; clearTimeout(t); cb(alts, err); };
    const go = () => {
      if (done || cancelled) return;
      const startedAt = Date.now(), rec = r = new SR();
      /* Safari (iPad) a menudo solo entrega resultados parciales y termina sin «final»: se guardan y se usan al terminar */
      rec.lang = 'ja-JP'; rec.interimResults = true; rec.maxAlternatives = 3; rec.continuous = false;
      rec.onresult = e => {
        if (rec !== r) return;
        let txt = '', fin_ = false, alts = [];
        for (let i = 0; i < e.results.length; i++) { const res = e.results[i]; txt += (res[0] && res[0].transcript) || ''; if (res.isFinal) fin_ = true; }
        if (e.results.length === 1) alts = [...e.results[0]].map(a => a.transcript).filter(Boolean); else if (txt) alts = [txt];
        if (alts.length) heard = alts;
        if (fin_ && heard) fin(heard, null);
      };
      rec.onerror = e => {
        if (rec !== r) return;
        const err = e.error || 'error';
        if (err === 'aborted' && !cancelled && !retried && Date.now() - startedAt < 2500) { retried = true; r = null; setTimeout(go, 400); return; }
        fin(null, err);
      };
      rec.onend = () => { if (rec === r) fin(heard, heard ? null : 'no-speech'); };
      clearTimeout(t); t = setTimeout(() => { try { rec.stop(); } catch (e) { } }, 8000); // Safari a veces no termina solo
      try { rec.start(); } catch (e) { fin(null, 'not-allowed'); }
    };
    if (busy) setTimeout(go, 350); else go();
    return { abort() { cancelled = true; clearTimeout(t); try { r && r.abort(); } catch (e) { } } };
  },
  /* Explicación en español de cada error del reconocimiento de voz */
  listenError(err) {
    const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const standalone = navigator.standalone || matchMedia('(display-mode: standalone)').matches;
    switch (err) {
      case 'no-speech': return ios ? 'No te he oído. Pulsa «Grabar» y empieza a hablar enseguida, cerca del iPad. Si sigue sin oírte, usa el cuadro de abajo: tócalo y dicta con el 🎤 del teclado japonés.' : 'No te he oído. Pulsa «Grabar», espera un instante y habla cerca del micrófono.';
      case 'audio-capture': return 'No se encuentra ningún micrófono en este dispositivo.';
      case 'aborted': return ios ? 'El iPad ha cortado la grabación. Espera a que termine el audio y pulsa «Grabar» otra vez. Si se repite: cierra otras apps que usen el micrófono (llamadas, grabadora, Siri) y comprueba que «Activar dictado» está encendido en Ajustes → General → Teclado.' : 'Se ha cortado la grabación. Pulsa «Grabar» otra vez.';
      case 'network': return 'El reconocimiento de voz necesita conexión a internet.';
      case 'language-not-supported': return ios ? 'El dictado en japonés no está activado. En el iPad: Ajustes → General → Teclado → Teclados → Añadir teclado → Japonés, y deja activado «Activar dictado».' : 'Este navegador no reconoce voz en japonés.';
      case 'not-allowed': case 'service-not-allowed':
        if (ios) return 'El iPad no permite usar el micrófono aquí. Revisa: 1) Ajustes → General → Teclado → «Activar dictado» encendido; 2) Ajustes → Apps → Safari → Micrófono → «Preguntar» o «Permitir»; 3) cuando Safari pregunte, pulsa «Permitir»' + (standalone ? '; 4) abierta desde la pantalla de inicio puede fallar: prueba desde Safari.' : '.');
        return 'El navegador no tiene permiso para usar el micrófono. Pulsa el icono del candado junto a la dirección y permite el micrófono.';
      case 'no': return 'Este navegador no tiene reconocimiento de voz. Prueba con Safari (iPad) o Chrome (PC y Android).';
      default: return 'No se pudo usar el micrófono (' + err + ').';
    }
  }
};
/* Similitud entre lo dicho y lo esperado (sobre kana) */
function similarity(a, b) {
  a = normJP(a); b = normJP(b); if (!a || !b) return 0;
  const m = a.length, n = b.length, dp = Array.from({ length: m + 1 }, (_, i) => [i]);
  for (let j = 1; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return 1 - dp[m][n] / Math.max(m, n);
}

/* ---------- Partículas: usos para explicar errores ---------- */
const PARTICLES = {
  'は': 'marca el tema de la oración («en cuanto a…») o un contraste',
  'が': 'marca el sujeto gramatical (lo nuevo o lo que se destaca), el objeto de すき／きらい／わかる／ほしい y el sujeto de あります／います',
  'を': 'marca el complemento directo (lo que recibe la acción) o el lugar por el que se pasa o del que se sale',
  'に': 'indica momento concreto, lugar de existencia, destino, receptor o el agente en algunas construcciones',
  'へ': 'indica la dirección de un movimiento («hacia»)',
  'で': 'indica el lugar donde ocurre una acción, el medio o instrumento, una causa o el ámbito',
  'と': 'une sustantivos en una lista completa («y») o indica compañía («con»); también cita lo dicho o pensado',
  'も': 'significa «también» o, con negativo, «tampoco»; sustituye a は／が／を',
  'の': 'une dos sustantivos (posesión, pertenencia, descripción) o sustituye a un sustantivo',
  'か': 'convierte la frase en pregunta o presenta una alternativa («o»)',
  'や': 'enumera de forma incompleta («… y … entre otras cosas»)',
  'から': 'indica el punto de partida («desde») o la causa («porque»)',
  'まで': 'indica el límite («hasta»)',
  'より': 'marca el término con el que se compara («que…»)',
  'ね': 'busca la complicidad o el acuerdo del oyente («¿verdad?»)',
  'よ': 'transmite información nueva o convicción al oyente',
  'でも': 'pone un ejemplo suave («…o algo así») o significa «incluso»',
  'だけ': 'limita («solo»), con verbo afirmativo',
  'しか': 'limita («nada más que») y exige verbo negativo',
  'までに': 'indica el plazo límite («antes de / para»)',
  'ぐらい': 'indica cantidad aproximada', 'くらい': 'indica cantidad aproximada', 'ごろ': 'indica momento aproximado',
  'など': 'cierra una enumeración incompleta («etcétera»)'
};
const PARTICLE_SET = ['は', 'が', 'を', 'に', 'へ', 'で', 'と', 'も', 'の', 'か', 'や', 'から', 'まで', 'より', 'ね', 'よ'];
