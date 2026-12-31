/* =========================================================================
   Interfaz: navegación, vistas y lógica de progreso / desbloqueo.
   ========================================================================= */
'use strict';
const KIND = { '+': 'Afirmativa', '-': 'Negativa', '?': 'Interrogativa', 'p': 'Pasado', 'pn': 'Pasado negativo', 'n?': 'Interrogativa negativa', 'c': 'Conversación', 'x': 'Comparación', 'f': 'Formal', 'i': 'Informal', 'v': 'Conjugación' };
const NAV = [
  ['inicio', '⌂', 'Inicio'], ['curso', '道', 'Curso'], ['escritura', '書', 'Escritura'], ['vocabulario', '語', 'Vocabulario'],
  ['gramatica', '文', 'Gramática'], ['practica', '練', 'Ejercicios'], ['pronunciacion', '音', 'Pronunciación'],
  ['examenes', '試', 'Exámenes'], ['repaso', '復', 'Repaso'], ['logros', '賞', 'Logros'], ['temario', '目', 'Temario'], ['ajustes', '⚙', 'Ajustes']
];
const LEVEL_NAMES = [[1, '入門', 'Iniciación'], [3, '初級', 'Principiante'], [6, '中級', 'Intermedio'], [10, '上級', 'Avanzado'], [15, '達人', 'Maestría']];
const BADGES = [
  ['primer-paso', '一', 'Primer paso', 'Completa tu primera lección'],
  ['hiragana', 'あ', 'Hiragana', 'Supera la prueba completa de hiragana con 90 o más'],
  ['katakana', 'ア', 'Katakana', 'Supera la prueba completa de katakana con 90 o más'],
  ['racha-3', '三', 'Constancia', 'Estudia 3 días, aunque no sean seguidos'],
  ['racha-7', '七', 'Siete días', 'Estudia 7 días, aunque no sean seguidos'],
  ['racha-30', '月', 'Treinta días', 'Estudia 30 días, aunque no sean seguidos'],
  ['perfecta', '満', 'Lección perfecta', 'Saca 100 en la evaluación de una lección'],
  ['unidad', '関', 'Unidad superada', 'Aprueba tu primer examen de unidad'],
  ['curso', '卒', 'Curso completado', 'Aprueba el examen final de un curso'],
  ['vocab-50', '言', '50 palabras', 'Ten 50 palabras en estudio o aprendidas'],
  ['vocab-200', '辞', '200 palabras', 'Ten 200 palabras en estudio o aprendidas'],
  ['kanji-50', '字', '50 kanji', 'Estudia 50 kanji'],
  ['kanji-200', '漢', '200 kanji', 'Estudia 200 kanji'],
  ['ej-100', '百', '100 ejercicios', 'Responde 100 ejercicios'],
  ['ej-1000', '千', '1000 ejercicios', 'Responde 1000 ejercicios'],
  ['racha-aciertos', '的', 'Diana', 'Encadena 20 aciertos seguidos en un día'],
  ['repaso-10', '復', 'Memoria fuerte', 'Completa 10 sesiones de repaso'],
  ['meta-7', '標', 'Objetivo cumplido', 'Cumple tu objetivo diario 7 días']
];
const CHALLENGES = [
  ['les', 1, 'Completa una lección'], ['ex', 30, 'Responde 30 ejercicios'], ['cards', 20, 'Repasa 20 tarjetas de vocabulario'],
  ['maxRun', 10, 'Consigue 10 aciertos seguidos'], ['kana', 20, 'Practica 20 kana'], ['rev', 1, 'Haz una sesión de repaso inteligente'], ['xp', 80, 'Gana 80 XP hoy']
];

const UI = window.UI = {
  sessionActive: null, lastErrors: [],
  main(html) { $('#main').innerHTML = html; },
  /* Diálogo propio (confirm() no funciona dentro de un artefacto) */
  importText(t) { try { const d = JSON.parse(t); if (!d.v || !d.set) throw 0; S.d = Object.assign(S.fresh(), d); S.save(true); UI.toast('Progreso importado.'); UI.applyTheme(); UI.route(); } catch (err) { UI.toast('El texto o archivo no es válido.'); } },
  ask(msg, ok = 'Aceptar', danger = false) {
    return new Promise(res => {
      const d = document.createElement('div'); d.className = 'modal-back';
      d.innerHTML = `<div class="modal" role="dialog" aria-modal="true"><p>${msg}</p><div class="row-btns"><button class="btn ghost" data-m="0">Cancelar</button><button class="btn ${danger ? 'bad' : 'primary'}" data-m="1">${ok}</button></div></div>`;
      const close = v => { d.remove(); document.removeEventListener('keydown', key, true); res(v); };
      const key = e => { if (e.key === 'Escape') { e.stopPropagation(); close(false); } };
      d.addEventListener('click', e => { const b = e.target.closest('[data-m]'); if (b) close(b.dataset.m === '1'); else if (e.target === d) close(false); });
      document.addEventListener('keydown', key, true); document.body.appendChild(d); d.querySelector('[data-m="1"]').focus();
    });
  },
  toast(msg, ms = 2600) { const t = document.createElement('div'); t.className = 'toast'; t.innerHTML = msg; $('#toasts').appendChild(t); setTimeout(() => t.classList.add('out'), ms); setTimeout(() => t.remove(), ms + 400); },
  toastXP(n, why) { if (n >= 10) UI.toast(`<b>+${n} XP</b>${why ? ' · ' + esc(why) : ''}`); UI.updateChips(); },
  sfx(ok) { try { const a = new (window.AudioContext || window.webkitAudioContext)(); const o = a.createOscillator(), g = a.createGain(); o.connect(g); g.connect(a.destination); o.frequency.value = ok ? 880 : 220; g.gain.setValueAtTime(0.05, a.currentTime); g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + 0.25); o.start(); o.stop(a.currentTime + 0.26); } catch (e) { } },
  level(xp = S.d.xp) { const lv = Math.floor(Math.sqrt(xp / 40)) + 1; const cur = 40 * (lv - 1) ** 2, nxt = 40 * lv ** 2; const nm = [...LEVEL_NAMES].reverse().find(x => lv >= x[0]); return { lv, pct: (xp - cur) / (nxt - cur) * 100, nxt, jp: nm[1], es: nm[2] }; },
  updateChips() {
    const l = UI.level();
    $('#chips').innerHTML = `<span class="chip-s" title="Nivel">${l.jp} ${l.lv}</span><span class="chip-s" title="Experiencia">${S.d.xp} XP</span>`;
  },
  applyTheme() { const t = S.d.set.theme; const dark = t === 'dark' || (t === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches); document.documentElement.dataset.theme = dark ? 'dark' : 'light'; },
  nav() {
    const cur = (location.hash.split('/')[1] || 'inicio');
    $('#nav').innerHTML = NAV.map(([id, ic, t]) => `<a href="#/${id}" class="${cur === id ? 'on' : ''}"><span class="ic">${ic}</span><span>${t}</span></a>`).join('');
  },

  /* ------------ Progreso y desbloqueos ------------ */
  allLessons() { return JP.courses.flatMap(c => c.units.flatMap(u => u.lessons)); },
  allUnits() { return JP.courses.flatMap(c => c.units); },
  ls(id) { return S.d.lessons[id] || (S.d.lessons[id] = {}); },
  lessonDone(id) { const s = S.d.lessons[id]; return !!(s && s.done); },
  unitPassed(uid) { const s = S.d.units[uid]; return !!(s && s.passed); },
  unitUnlocked(uid) {
    if (S.d.set.freeMode || S.d.unlocked[uid]) return true;
    const all = UI.allUnits(); const i = all.findIndex(u => u.id === uid);
    return i <= 0 || UI.unitPassed(all[i - 1].id) || UI.unitPassed(uid);
  },
  lessonUnlocked(id) {
    const l = JP.lessons[id]; if (S.d.set.freeMode || UI.lessonDone(id)) return true;
    if (!UI.unitUnlocked(l.unit)) return false;
    if (l.idx === 0) return true;
    return UI.lessonDone(JP.units[l.unit].lessons[l.idx - 1].id);
  },
  unitExamUnlocked(uid) { return S.d.set.freeMode || JP.units[uid].lessons.every(l => UI.lessonDone(l.id)) || UI.unitPassed(uid); },
  courseDone(cid) { const c = JP.courses.find(x => x.id === cid); return c.units.every(u => UI.unitPassed(u.id)); },
  nextLesson() { return UI.allLessons().find(l => !UI.lessonDone(l.id) && UI.lessonUnlocked(l.id)); },
  progress() {
    const ls = UI.allLessons(); const us = UI.allUnits();
    const done = ls.filter(l => UI.lessonDone(l.id)).length, upass = us.filter(u => UI.unitPassed(u.id)).length;
    const pct = Math.round((done + upass) / (ls.length + us.length) * 100);
    // Temario: apartados cuyas lecciones están todas completadas
    const cov = UI.coverage(); let sylDone = 0;
    JP.syl.forEach(it => { const ls2 = cov[it.id] || []; if (ls2.length && ls2.every(x => x.type !== 'lesson' || UI.lessonDone(x.id)) && ls2.some(x => x.type === 'lesson' ? UI.lessonDone(x.id) : x.done())) sylDone++; });
    return { done, total: ls.length, upass, utotal: us.length, pct, syl: Math.round(sylDone / JP.syl.length * 100), sylDone };
  },
  _cov: null,
  coverage() {
    if (UI._cov) return UI._cov; const cov = {};
    const add = (id, x) => (cov[id] = cov[id] || []).push(x);
    UI.allLessons().forEach(l => (l.tem || []).forEach(t => add(t, { type: 'lesson', id: l.id, t: l.t })));
    JP.decks.forEach(d => (d.tem || []).forEach(t => add(t, { type: 'deck', id: d.id, t: 'Vocabulario: ' + d.title, done: () => d.words.some(w => SRS.status('v:' + w.id) !== 'new') })));
    JP.syl.filter(s => s.s === 'Kanji').forEach(s => add(s.id, { type: 'kanji', id: 'c' + s.c, t: 'Módulo de kanji · Curso ' + s.c, done: () => (JP.kanjiByCourse['c' + s.c] || []).some(k => SRS.status('k:' + k.c) !== 'new') }));
    return (UI._cov = cov);
  },

  /* ------------ Router ------------ */
  route() {
    if (UI.sessionActive && !UI._leaving) { UI.sessionActive = null; }
    if ($("#shadow")) A.shadowClose();
    const h = location.hash.replace(/^#\/?/, '') || 'inicio'; const [p, a, b] = h.split('/').map(decodeURIComponent);
    S.day(); // deja anotado que hoy se ha usado la app (calendario)
    UI.nav(); UI.updateChips(); $('#sidebar').classList.remove('open'); window.scrollTo(0, 0);
    const V = Views;
    const map = { inicio: V.home, curso: () => a ? V.course(a) : V.courses(), leccion: () => V.lesson(a), practicar: () => V.lessonPractice(a), evaluar: () => V.lessonEval(a), examen: () => V.exam(a, b), examenes: V.exams, escritura: V.writing, kana: () => V.kana(a || 'hira', b), kanji: () => b ? V.kanjiDetail(b) : V.kanjiCourse(a || 'c1'), vocabulario: V.vocab, mazo: () => V.deck(a), tarjetas: () => V.cards(a), gramatica: V.grammar, punto: () => V.point(a), particulas: V.particles, practica: V.practice, ejercicio: () => V.freePractice(a, b), pronunciacion: V.pron, repaso: () => a ? V.reviewRun(a) : V.review(), logros: V.badges, temario: V.syllabus, ajustes: V.settings };
    (map[p] || V.home)();
  },
  go(h) { if (location.hash === h) UI.route(); else location.hash = h; },
  /* Mantiene el panel de repetición por encima del teclado del iPad */
  shadowFit() {
    const vv = window.visualViewport; if (!vv || UI._shFit) return; UI._shFit = true;
    const fit = () => { const p = $('#shadow'); if (!p) return; const kb = Math.max(0, innerHeight - vv.height - vv.offsetTop); p.style.bottom = (16 + kb) + 'px'; };
    vv.addEventListener('resize', fit); vv.addEventListener('scroll', fit); fit();
  },
  isIOS() { return /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1); },
  /* Compara lo dicho (o dictado) con la frase modelo y lo muestra en el panel de repetición */
  shadowScore(x, alts) {
    const msg = $('#sh-msg'); if (!msg) return;
    const best = Math.max(...alts.map(a => Math.max(similarity(a, kanaOf(x)), similarity(a, plainJP(x)))));
    msg.className = 'sm ' + (best > 0.8 ? 'good' : best > 0.5 ? '' : 'bad');
    msg.textContent = `He entendido: «${alts[0]}» · parecido ${Math.round(best * 100)} % ${best > 0.8 ? '✓ ¡Muy bien!' : best > 0.5 ? '· casi, otra vez' : '· inténtalo de nuevo'}`;
  },
  checkBadges() {
    const d = S.d, got = d.badges, give = (id) => { if (!got[id]) { got[id] = today(); const b = BADGES.find(x => x[0] === id); UI.toast(`🏅 Insignia: <b>${b[2]}</b>`, 4000); S.addXP(25, 'insignia'); } };
    const st = S.studyDays(); const exTot = Object.values(d.days).reduce((a, x) => a + x.ex, 0);
    if (Object.values(d.lessons).some(x => x.done)) give('primer-paso');
    if ((d.kana.hiraBest || 0) >= 90) give('hiragana'); if ((d.kana.kataBest || 0) >= 90) give('katakana');
    if (st >= 3) give('racha-3'); if (st >= 7) give('racha-7'); if (st >= 30) give('racha-30');
    if (Object.values(d.lessons).some(x => x.best === 100)) give('perfecta');
    if (Object.values(d.units).some(x => x.passed)) give('unidad');
    if (Object.keys(d.exams).some(k => k.startsWith('curso:') && d.exams[k].some(r => r.score >= 70))) give('curso');
    const vc = Object.keys(d.srs).filter(k => k.startsWith('v:') && d.srs[k].st !== 'new').length; if (vc >= 50) give('vocab-50'); if (vc >= 200) give('vocab-200');
    const kc = Object.keys(d.srs).filter(k => k.startsWith('k:')).length; if (kc >= 50) give('kanji-50'); if (kc >= 200) give('kanji-200');
    if (exTot >= 100) give('ej-100'); if (exTot >= 1000) give('ej-1000');
    if (Object.values(d.days).some(x => x.maxRun >= 20)) give('racha-aciertos');
    if (Object.values(d.days).reduce((a, x) => a + (x.rev || 0), 0) >= 10) give('repaso-10');
    if (Object.values(d.days).filter(x => x.xp >= d.set.goal).length >= 7) give('meta-7');
    S.save();
  },
  challenge(day = today()) { const c = CHALLENGES[hashStr(day) % CHALLENGES.length]; const v = S.day(day)[c[0]] || 0; return { t: c[2], v: Math.min(v, c[1]), n: c[1], done: v >= c[1] }; },
  week() {
    const d = new Date(); const dow = (d.getDay() + 6) % 7; const mon = addDays(today(), -dow); let xp = 0, days = 0;
    for (let i = 0; i < 7; i++) { const x = S.d.days[addDays(mon, i)]; if (x) { xp += x.xp; if (x.xp > 0) days++; } }
    return { xp, days, xpGoal: S.d.set.goal * 5, dayGoal: 5 };
  }
};

/* ======================= Componentes ======================= */
const C = {
  ring(p, label, sub, cls = '') { return `<div class="ring ${cls}" style="--p:${Math.max(0, Math.min(100, p))}"><span>${label}</span>${sub ? `<small>${sub}</small>` : ''}</div>`; },
  /* Calendario de uso: un mes cada vez; al tocar un día se ve lo que se hizo */
  calendar() { UI._cal = { ym: today().slice(0, 7), sel: today() }; return `<section class="card" id="cal">${C.calBody()}</section>`; },
  calBody() {
    const { ym, sel } = UI._cal, now = today(), days = S.d.days, [y, m] = ym.split('-').map(Number);
    const first = [now, ...Object.keys(days)].sort()[0].slice(0, 7);
    const pad = (new Date(y, m - 1, 1).getDay() + 6) % 7, len = new Date(y, m, 0).getDate(), long = d => new Date(d + 'T12:00').toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' });
    const title = new Date(y, m - 1, 1).toLocaleDateString('es-ES', { month: 'long', year: 'numeric' }), n = S.usedDays(ym);
    const lvl = x => !x ? 0 : x.xp <= 0 ? 1 : x.xp < S.d.set.goal ? 2 : 3, tx = ['sin uso', 'app abierta', 'con estudio', 'objetivo diario cumplido'];
    let cells = '<span></span>'.repeat(pad);
    for (let i = 1; i <= len; i++) {
      const d = ym + '-' + String(i).padStart(2, '0'), l = lvl(days[d]);
      cells += `<button class="cal-d l${l}${d === now ? ' now' : ''}${d === sel ? ' sel' : ''}" data-a="calDay" data-x="${d}" ${d > now ? 'disabled' : ''} aria-pressed="${d === sel}" aria-label="${long(d)}: ${tx[l]}">${i}</button>`;
    }
    const x = days[sel];
    const info = !x ? '<p class="muted">Ese día no usaste la app.</p>' : `<ul class="cal-info"><li><span>Tiempo de estudio</span><b>${fmtTime(x.sec || 0)}</b></li><li><span>Experiencia</span><b>${x.xp || 0} XP</b></li><li><span>Ejercicios</span><b>${x.ex || 0}${x.ex ? ` (${Math.round((x.ok || 0) / x.ex * 100)} % bien)` : ''}</b></li><li><span>Lecciones</span><b>${x.les || 0}</b></li><li><span>Tarjetas</span><b>${x.cards || 0}</b></li></ul>`;
    return `<h3>Calendario de uso</h3><div class="cal-wrap"><div><div class="cal-h"><button class="icon-btn" data-a="calMove" data-x="-1" aria-label="Mes anterior" ${ym <= first ? 'disabled' : ''}>‹</button><b>${title}</b><button class="icon-btn" data-a="calMove" data-x="1" aria-label="Mes siguiente" ${ym >= now.slice(0, 7) ? 'disabled' : ''}>›</button></div>
      <div class="cal-g">${['L', 'M', 'X', 'J', 'V', 'S', 'D'].map(w => `<span class="cal-w">${w}</span>`).join('')}${cells}</div>
      <p class="cal-k muted sm"><span><i class="l1"></i>App abierta</span><span><i class="l2"></i>Con estudio</span><span><i class="l3"></i>Objetivo diario cumplido</span></p></div>
      <div aria-live="polite"><p>${n === 1 ? '1 día de uso' : n + ' días de uso'} en ${title.split(' ')[0]}</p><h4>${sel === now ? 'Hoy, ' : ''}${long(sel)}</h4>${info}</div></div>`;
  },
  bar(p, cls = '') { return `<div class="bar ${cls}"><i style="width:${Math.max(0, Math.min(100, p))}%"></i></div>`; },
  audio(jp) { return `<span class="audio-btns"><button class="btn-audio sm" data-a="say" data-x="${esc(jp)}" title="Escuchar">🔊</button><button class="btn-audio sm" data-a="saySlow" data-x="${esc(jp)}" title="Escuchar lento">🐢</button>${TTS.canListen() ? `<button class="btn-audio sm" data-a="shadow" data-x="${esc(jp)}" title="Repite en voz alta y compara">🎤</button>` : ''}</span>`; },
  ex(e) {
    return `<div class="ex">${e.k ? `<span class="ex-kind k-${esc(e.k.replace('?', 'q'))}">${KIND[e.k] || esc(e.k)}</span>` : ''}
      <div class="ex-main"><div class="ex-jp">${rubyHTML(e.jp)}</div>${C.audio(e.jp)}</div>
      ${S.d.set.showKana && /[一-鿿]/.test(plainJP(e.jp)) ? `<div class="ex-kana">${esc(kanaOf(e.jp))}</div>` : ''}
      ${S.d.set.romaji ? `<div class="romaji">${esc(romajiOf(e.jp))}</div>` : ''}<div class="ex-es">${esc(e.es)}</div></div>`;
  },
  crumbs(items) { return `<nav class="crumbs">${items.map(([h, t]) => h ? `<a href="${h}">${esc(t)}</a>` : `<span>${esc(t)}</span>`).join('<i>›</i>')}</nav>`; },
  temBox(tem) {
    if (!tem || !tem.length) return '';
    const items = tem.map(id => JP.syl.find(s => s.id === id)).filter(Boolean);
    return `<div class="tem-box"><div class="tem-h"><span class="badge orig">Temario original</span> Apartados del Word que trabaja esta lección</div><ul>${items.map(s => `<li><span class="muted">${esc(s.s)}:</span> ${esc(s.t)}</li>`).join('')}</ul></div>`;
  },
  widget(name) { return (Widgets[name] || (() => ''))(); },
  empty(t) { return `<div class="empty">${t}</div>`; }
};

/* Componentes especiales dentro de lecciones */
const Widgets = {
  genko() {
    const txt = 'わたしはスペインじんです。にほんごをべんきょうしています。';
    const chars = [...txt]; const cols = 10;
    const cells = (vertical) => { const n = Math.ceil(chars.length / cols) * cols; let h = ''; for (let i = 0; i < n; i++) { const c = chars[i] || ''; h += `<span class="${/[。、]/.test(c) ? 'p' : ''}${/[ゃゅょっャュョッ]/.test(c) ? ' sm' : ''}">${c}</span>`; } return h; };
    return `<div class="genko-wrap"><div><div class="genko h" style="--cols:${cols}">${cells(false)}</div><p class="cap">Horizontal (横書き): de izquierda a derecha.</p></div><div><div class="genko v" style="--cols:${cols}">${cells(true)}</div><p class="cap">Vertical (縦書き): columnas de arriba abajo, de derecha a izquierda.</p></div></div>`;
  },
  pitch() {
    const rows = [['はし', '箸', 'palillos', 'HL'], ['はし', '橋', 'puente', 'LH(L)'], ['あめ', '雨', 'lluvia', 'HL'], ['あめ', '飴', 'caramelo', 'LH']];
    return `<div class="pitch-list">${rows.map(([k, j, es, p]) => `<div class="pitch-row"><span class="pitch-w">${[...k].map((c, i) => `<span class="${p[i] === 'H' ? 'hi' : 'lo'}">${c}</span>`).join('')}</span><span class="jp">${j}</span><span>${es}</span><span class="muted">${p}</span><button class="btn-audio sm" data-a="say" data-x="${j}">🔊</button></div>`).join('')}</div><p class="cap">Patrón tonal: H = alto, L = bajo. En la pregunta con か la entonación sube al final: そうですか↗ (pregunta) frente a そうですか↘ (asentimiento: «ah, ya veo»).</p>`;
  },
  hiraTable() { return Views.kanaTableHTML('hira', true); },
  kataTable() { return Views.kanaTableHTML('kata', true); }
};

/* ======================= Vistas ======================= */
const Views = {
  home() {
    const pr = UI.progress(); const nx = UI.nextLesson(); const lv = UI.level(); const day = S.day();
    const goalP = day.xp / S.d.set.goal * 100; const ch = UI.challenge(); const wk = UI.week();
    const last = S.d.last && JP.lessons[S.d.last] ? JP.lessons[S.d.last] : null;
    const rq = G.reviewQueue(); const dueN = rq.dueV.length + rq.dueK.length + rq.dueH.length;
    const weak = Object.keys(S.d.pts).filter(id => JP.points[id] && S.d.pts[id].ko > 0).sort((a, b) => (S.d.pts[b].ko / (S.d.pts[b].ok + S.d.pts[b].ko)) - (S.d.pts[a].ko / (S.d.pts[a].ok + S.d.pts[a].ko))).slice(0, 4);
    const pendU = UI.allUnits().filter(u => !UI.unitPassed(u.id)).length;
    const h = new Date().getHours(); const greet = h < 12 ? 'おはようございます' : h < 19 ? 'こんにちは' : 'こんばんは';
    UI.main(`<div class="page home fade-in">
      <header class="hero"><div><p class="hero-jp">${greet}</p><h1>Tu camino en japonés</h1><p class="lead">${nx ? `Siguiente: <b>${esc(JP.courses.find(c => c.id === nx.course).short)} · ${esc(nx.t)}</b>` : '¡Has completado todas las lecciones disponibles!'}</p>
        <div class="row-btns">${nx ? `<a class="btn primary lg" href="#/leccion/${nx.id}">Continuar estudiando →</a>` : ''}<a class="btn lg" href="#/repaso">Repaso${dueN ? ` (${dueN})` : ''}</a></div></div>
        ${C.ring(goalP, Math.round(day.xp) + '<small>/' + S.d.set.goal + '</small>', 'XP de hoy', goalP >= 100 ? 'done' : '')}</header>
      <section class="stats">
        <div class="stat"><div class="stat-v">${pr.pct}%</div><div class="stat-l">Progreso general</div>${C.bar(pr.pct)}</div>
        <div class="stat"><div class="stat-v">${pr.syl}%</div><div class="stat-l">Temario completado (${pr.sylDone}/${JP.syl.length} apartados)</div>${C.bar(pr.syl, 'alt')}</div>
        <div class="stat"><div class="stat-v">${S.usedDays()}</div><div class="stat-l">Días de uso · ${S.usedDays(today().slice(0, 7))} este mes</div></div>
        <div class="stat"><div class="stat-v">${fmtTime(S.d.time)}</div><div class="stat-l">Tiempo total de estudio · hoy ${fmtTime(day.sec)}</div></div>
        <div class="stat"><div class="stat-v">${pr.done}<small>/${pr.total}</small></div><div class="stat-l">Lecciones completadas · ${pr.total - pr.done} pendientes</div></div>
        <div class="stat"><div class="stat-v">${pr.upass}<small>/${pr.utotal}</small></div><div class="stat-l">Unidades superadas · ${pendU} pendientes</div></div>
        <div class="stat"><div class="stat-v">${lv.jp} ${lv.lv}</div><div class="stat-l">Nivel ${lv.lv} · ${lv.es} · ${S.d.xp} XP</div>${C.bar(lv.pct, 'gold')}</div>
        <div class="stat"><div class="stat-v">${last ? esc(last.t) : '—'}</div><div class="stat-l">Última lección estudiada</div>${last ? `<a href="#/leccion/${last.id}" class="link">Abrir</a>` : ''}</div>
      </section>
      <section class="grid2">
        <div class="card"><h3>Reto diario</h3><p>${esc(ch.t)}</p>${C.bar(ch.v / ch.n * 100, ch.done ? 'gold' : '')}<p class="muted">${ch.v}/${ch.n} ${ch.done ? '· ✓ Conseguido' : ''}</p>
          <h3>Objetivos semanales</h3><p>XP esta semana: ${wk.xp}/${wk.xpGoal}</p>${C.bar(wk.xp / wk.xpGoal * 100)}<p>Días de estudio: ${wk.days}/${wk.dayGoal}</p>${C.bar(wk.days / wk.dayGoal * 100, 'alt')}</div>
        <div class="card"><h3>Repaso inteligente</h3><p class="muted">${dueN} tarjetas pendientes hoy · ${rq.ptIds.length} puntos gramaticales a reforzar</p>
          <div class="row-btns"><a class="btn" href="#/repaso/5">5 min</a><a class="btn" href="#/repaso/10">10 min</a><a class="btn" href="#/repaso/15">15 min</a></div>
          <h3>Conceptos que más fallas</h3>${weak.length ? `<ul class="weak">${weak.map(id => { const s = S.d.pts[id]; return `<li><a href="#/punto/${id}">${richText(JP.points[id].t).replace(/<\/?p>/g, '')}</a> <span class="muted">${s.ko} fallos / ${s.ok + s.ko}</span></li>`; }).join('')}</ul>` : '<p class="muted">Aún no hay datos. Cuando falles ejercicios, aparecerán aquí.</p>'}</div>
      </section>
      ${C.calendar()}
      <section class="card"><h3>Mapa del curso</h3><div class="course-strip">${JP.courses.map(c => { const ls = c.units.flatMap(u => u.lessons); const d = ls.filter(l => UI.lessonDone(l.id)).length; return `<a class="cs-item ${UI.unitUnlocked(c.units[0].id) ? '' : 'locked'}" href="#/curso/${c.id}"><b>${esc(c.short)}</b><span>${esc(c.level)}</span>${C.bar(d / ls.length * 100)}<small>${d}/${ls.length}</small></a>`; }).join('')}</div></section>
    </div>`);
  },

  courses() {
    UI.main(`<div class="page fade-in"><h1>Curso</h1><p class="lead">El temario del Word convertido en 7 cursos, con unidades y lecciones. Cada lección sigue el ciclo <b>aprender → practicar → evaluar</b>. Para desbloquear la siguiente unidad hay que aprobar el examen de la anterior (70/100). Si ya dominas una unidad, puedes hacer su examen de acceso.</p>
      <div class="course-list">${JP.courses.map(c => { const ls = c.units.flatMap(u => u.lessons); const d = ls.filter(l => UI.lessonDone(l.id)).length; return `<a class="course-card ${UI.unitUnlocked(c.units[0].id) ? '' : 'locked'}" href="#/curso/${c.id}"><div class="cc-jp">${esc(c.jp)}</div><div><h3>${esc(c.title)}</h3><p class="muted">${esc(c.sub)}</p><p>${esc(c.desc)}</p>${C.bar(d / ls.length * 100)}<small>${d}/${ls.length} lecciones · ${c.units.length} unidades · ${(JP.kanjiByCourse[c.id] || []).length} kanji</small></div></a>`; }).join('')}</div></div>`);
  },
  course(cid) {
    const c = JP.courses.find(x => x.id === cid); if (!c) return Views.courses();
    const cExam = S.d.exams['curso:' + cid]; const best = cExam ? Math.max(...cExam.map(r => r.score)) : null;
    UI.main(`<div class="page fade-in">${C.crumbs([['#/curso', 'Curso'], [null, c.short]])}
      <h1>${esc(c.title)}</h1><p class="lead">${esc(c.desc)}</p>
      ${c.note ? `<div class="note">${richText(c.note)}</div>` : ''}
      ${c.units.map((u, ui) => {
        const unl = UI.unitUnlocked(u.id); const passed = UI.unitPassed(u.id); const ub = S.d.units[u.id];
        return `<section class="unit ${unl ? '' : 'locked'}"><div class="unit-h"><div><span class="unit-n">Unidad ${ui + 1}</span><h2>${esc(u.title)}</h2><p class="muted">${esc(u.desc || '')}</p></div>
          <div class="unit-st">${passed ? `<span class="badge ok">✓ Superada ${ub && ub.best != null ? ub.best : ''}</span>` : unl ? '' : '<span class="badge">🔒 Bloqueada</span>'}</div></div>
          <div class="lesson-list">${u.lessons.map((l, li) => { const s = S.d.lessons[l.id] || {}; const lu = UI.lessonUnlocked(l.id); return `<a class="lesson-item ${lu ? '' : 'locked'} ${s.done ? 'done' : ''}" href="${lu ? '#/leccion/' + l.id : '#/curso/' + cid}" ${lu ? '' : 'data-a="lockedMsg"'}><span class="li-n">${s.done ? '✓' : lu ? li + 1 : '🔒'}</span><span class="li-t">${esc(l.t)}${l.ext ? ' <span class="badge ext">Ampliación</span>' : ''}</span><span class="li-steps"><i class="${s.read ? 'on' : ''}" title="Teoría"></i><i class="${s.prac ? 'on' : ''}" title="Práctica"></i><i class="${s.done ? 'on' : ''}" title="Evaluación"></i></span>${s.best != null ? `<span class="li-score">${s.best}</span>` : ''}</a>`; }).join('')}</div>
          <div class="unit-foot">${UI.unitExamUnlocked(u.id) ? `<a class="btn primary" href="#/examen/unidad/${u.id}">Examen de la unidad</a>` : `<button class="btn" disabled>Examen de la unidad (completa las lecciones)</button>`}
          ${!unl ? `<a class="btn ghost" href="#/examen/acceso/${u.id}">Examen de acceso (ya lo sé)</a>` : ''}</div></section>`;
      }).join('')}
      <section class="card"><h3>Examen final del ${esc(c.short)}</h3><p class="muted">40 preguntas de todo el curso. ${best != null ? `Mejor nota: <b>${best}</b>.` : ''}</p>${UI.courseDone(cid) || S.d.set.freeMode ? `<a class="btn primary" href="#/examen/curso/${cid}">Hacer el examen final</a>` : '<button class="btn" disabled>Aprueba todas las unidades para desbloquearlo</button>'}</section></div>`);
  },

  lesson(id) {
    const l = JP.lessons[id]; if (!l) return Views.home();
    if (!UI.lessonUnlocked(id)) { UI.toast('Esta lección está bloqueada: completa antes la anterior.'); return UI.go('#/curso/' + l.course); }
    const c = JP.courses.find(x => x.id === l.course), u = JP.units[l.unit]; const s = UI.ls(id);
    S.d.last = id; S.save();
    const pts = l.pts || [];
    const allErr = pts.flatMap(p => p.err || []);
    UI.main(`<div class="page lesson fade-in">${C.crumbs([['#/curso', 'Curso'], ['#/curso/' + c.id, c.short], [null, 'Unidad ' + (u.idx + 1)]])}
      <h1>${esc(l.t)}${l.ext ? ' <span class="badge ext">Ampliación pedagógica</span>' : ''}</h1>
      <div class="steps"><a class="step on">① Aprender</a><a class="step ${s.read ? 'on' : ''}" href="#/practicar/${id}">② Practicar</a><a class="step ${s.prac ? 'on' : ''}" ${s.prac ? `href="#/evaluar/${id}"` : ''}>③ Evaluar${s.best != null ? ' · ' + s.best : ''}</a></div>
      <div class="card obj"><h3>Objetivos de aprendizaje</h3><ul>${(l.obj || []).map(o => `<li>${richText(o).replace(/<\/?p>/g, '')}</li>`).join('')}</ul></div>
      ${C.temBox(l.tem)}
      ${l.intro ? `<div class="intro">${richText(l.intro)}</div>` : ''}
      ${pts.map((p, pi) => `<section class="point card" id="p${pi}"><h2><span class="pn">${pi + 1}</span>${richText(p.t).replace(/<\/?p>/g, '')}${p.ext ? ' <span class="badge ext">Ampliación pedagógica</span>' : ''}</h2>
        <div class="expl">${richText(p.exp)}</div>
        ${p.str ? `<div class="structure"><span class="lbl">Estructura</span>${p.str.split('\n').map(x => `<div>${rubyHTML(x, { tokens: false })}</div>`).join('')}</div>` : ''}
        ${p.widget ? C.widget(p.widget) : ''}
        ${p.ex.length ? `<h4>Ejemplos</h4><div class="ex-list">${p.ex.map(C.ex).join('')}</div>` : ''}
        ${p.pron ? `<div class="pron"><span class="lbl">🗣 Pronunciación</span>${richText(p.pron)}</div>` : ''}
        ${p.cmp ? `<div class="cmp"><span class="lbl">⚖ Comparación</span>${richText(p.cmp)}</div>` : ''}
        ${p.note ? `<div class="ext-box"><span class="badge ext">Ampliación pedagógica</span>${richText(p.note)}</div>` : ''}
        ${p.err && p.err.length ? `<div class="errs"><span class="lbl">⚠ Errores habituales</span><ul>${p.err.map(e => `<li>${richText(e).replace(/<\/?p>/g, '')}</li>`).join('')}</ul></div>` : ''}
        ${p.ex.length >= 2 ? `<a class="link" href="#/punto/${p.id}">Practicar solo este punto →</a>` : ''}</section>`).join('')}
      ${l.dlg ? `<section class="card dlg"><h3>En situación real</h3>${l.dlgT ? `<p class="muted">${esc(l.dlgT)}</p>` : ''}<button class="btn ghost sm" data-a="playDialog" data-x="${id}">▶ Escuchar el diálogo</button>
        ${l.dlg.map(([who, jp, es]) => `<div class="dl"><span class="who">${esc(who)}</span><div><div class="ex-jp">${rubyHTML(jp)}</div>${S.d.set.romaji ? `<div class="romaji">${esc(romajiOf(jp))}</div>` : ''}<div class="ex-es">${esc(es)}</div></div>${C.audio(jp)}</div>`).join('')}</section>` : ''}
      ${JP.readings[l.unit] && l.idx === u.lessons.length - 1 ? `<section class="card"><h3>Lectura de la unidad: ${esc(JP.readings[l.unit].t)}</h3><div class="reading-text">${JP.readings[l.unit].jp.map(x => `<p>${rubyHTML(x)}</p>`).join('')}</div><button class="btn ghost sm" data-a="say" data-x="${esc(JP.readings[l.unit].jp.map(plainJP).join(''))}">🔊 Escuchar</button><details><summary>Traducción</summary><p>${esc(JP.readings[l.unit].es)}</p></details></section>` : ''}
      ${allErr.length ? '' : ''}
      ${l.sum ? `<section class="card summary"><h3>Resumen</h3><ul>${l.sum.map(x => `<li>${richText(x).replace(/<\/?p>/g, '')}</li>`).join('')}</ul></section>` : ''}
      <div class="lesson-foot">${l.link ? `<a class="btn" href="${l.link[0]}">${esc(l.link[1])}</a>` : ''}<button class="btn primary lg" data-a="lessonRead" data-x="${id}">He estudiado la teoría → Practicar</button></div>
    </div>`);
  },
  lessonPractice(id) {
    const l = JP.lessons[id]; if (!l || !UI.lessonUnlocked(id)) return UI.go('#/curso');
    const s = UI.ls(id); if (!s.read) { s.read = true; S.addXP(10, 'teoría'); }
    const items = l.kana ? Views.kanaItems(l.kana, 14) : G.lessonPractice(id);
    if (!items.length) { s.prac = true; S.save(); return UI.go('#/evaluar/' + id); }
    new Session({ title: 'Práctica: ' + l.t, items, mode: 'practice', back: '#/evaluar/' + id, retry: '#/practicar/' + id,
      onFinish: r => { s.prac = true; S.addXP(15, 'práctica'); S.save(); }, passMsg: '' }).render();
  },
  lessonEval(id) {
    const l = JP.lessons[id]; if (!l || !UI.lessonUnlocked(id)) return UI.go('#/curso');
    const s = UI.ls(id); if (!s.prac && !S.d.set.freeMode) { UI.toast('Primero practica: aprender → practicar → evaluar.'); return UI.go('#/practicar/' + id); }
    const items = l.kana ? Views.kanaItems(l.kana, 16, true).concat((l.quiz || []).map(q => G.fromQuiz(q, id))) : G.lessonEval(id);
    const u = JP.units[l.unit]; const nextL = u.lessons[l.idx + 1];
    new Session({ title: 'Evaluación: ' + l.t, items, mode: 'exam', pass: 70, retry: '#/evaluar/' + id, back: nextL ? '#/leccion/' + nextL.id : '#/curso/' + l.course,
      passMsg: nextL ? 'Siguiente lección desbloqueada.' : 'Ya puedes hacer el examen de la unidad.',
      onFinish: r => {
        const wasDone = s.done; s.tries = (s.tries || 0) + 1; s.best = Math.max(s.best || 0, r.score); s.lastScore = r.score;
        if (r.score >= 70) { s.done = true; if (!wasDone) { S.day().les++; S.addXP(30 + (r.score === 100 ? 20 : 0), 'lección superada'); } (l.pts || []).forEach(p => { if (!SRS.get('g:' + p.id)) SRS.grade('g:' + p.id, r.score >= 90 ? 4 : 3); }); }
        S.save(); UI._cov = null;
      } }).render();
  },
  kanaItems(spec, n, exam) {
    const list = KANA_LIST[spec.script].filter(x => spec.groups.some(g => x.grp.startsWith(g)));
    const types = exam ? ['read', 'write', 'type', 'listen'] : ['read', 'write', 'listen', 'read', 'type'];
    return pick(list, Math.min(n, list.length)).map((it, i) => G.kana(it, types[i % types.length], list));
  },

  /* ---------------- Exámenes ---------------- */
  exam(kind, id) {
    let items, title, back = '#/examenes', key, pass = 70;
    if (kind === 'unidad' || kind === 'acceso') {
      const u = JP.units[id]; if (!u) return Views.exams();
      if (kind === 'unidad' && !UI.unitExamUnlocked(id)) { UI.toast('Completa todas las lecciones de la unidad.'); return UI.go('#/curso/' + u.course); }
      items = u.lessons.some(l => l.kana) && !u.lessons.some(l => l.pts && l.pts.some(p => p.ex.length)) ? Views.unitKanaExam(u) : G.unitExam(id);
      if (u.lessons.some(l => l.kana) && u.lessons.some(l => l.pts && l.pts.some(p => p.ex.length))) items = items.concat(Views.unitKanaExam(u).slice(0, 10));
      title = (kind === 'acceso' ? 'Examen de acceso: ' : 'Examen: ') + u.title; key = 'unidad:' + id; back = '#/curso/' + u.course; if (kind === 'acceso') pass = 80;
    } else if (kind === 'curso') { items = G.courseExam(id); const c = JP.courses.find(x => x.id === id); title = 'Examen final: ' + c.title; key = 'curso:' + id; back = '#/curso/' + id; }
    else if (kind === 'global') { items = G.globalExam(60); title = 'Examen global del temario'; key = 'global'; }
    else if (kind === 'acumulativo') {
      const units = UI.allUnits().filter(u => UI.unitUnlocked(u.id) && u.lessons.some(l => UI.lessonDone(l.id)));
      if (!units.length) { UI.toast('Completa al menos una lección.'); return UI.go('#/examenes'); }
      items = shuffle(units.flatMap(u => shuffle(G.unitExam(u.id)).slice(0, 8))).slice(0, 30); title = 'Examen acumulativo'; key = 'acumulativo';
    }
    if (!items || !items.length) { UI.toast('No hay contenido suficiente para este examen.'); return UI.go(back); }
    new Session({ title, items, mode: 'exam', pass, back, retry: location.hash,
      passMsg: kind === 'unidad' || kind === 'acceso' ? 'Siguiente unidad desbloqueada.' : '',
      onFinish: r => {
        (S.d.exams[key] = S.d.exams[key] || []).push({ d: today(), score: r.score, errors: r.errors.map(e => ({ q: e.q.q, a: e.given, c: e.q.c })) });
        if (kind === 'unidad' || kind === 'acceso') {
          const us = S.d.units[id] || (S.d.units[id] = {}); const was = us.passed; us.best = Math.max(us.best || 0, r.score);
          if (r.score >= pass) { us.passed = true; if (kind === 'acceso') { S.d.unlocked[id] = true; JP.units[id].lessons.forEach(l => { const s = UI.ls(l.id); if (!s.done) { s.done = true; s.read = s.prac = true; s.conv = true; } }); } if (!was) S.addXP(100, 'unidad superada'); }
        } else if (r.score >= 70 && kind === 'curso') S.addXP(300, 'curso completado');
        else if (r.score >= 70) S.addXP(60, 'examen');
        S.save(); UI._cov = null;
      } }).render();
  },
  unitKanaExam(u) { const specs = u.lessons.filter(l => l.kana).map(l => l.kana); return shuffle(specs.flatMap(s => Views.kanaItems(s, Math.ceil(24 / specs.length), true))).concat(u.lessons.flatMap(l => (l.quiz || []).map(q => G.fromQuiz(q, l.id)))); },
  exams() {
    const hist = k => { const h = S.d.exams[k]; return h ? `<span class="muted">${h.length} intento(s) · mejor ${Math.max(...h.map(r => r.score))}</span>` : '<span class="muted">sin intentos</span>'; };
    UI.main(`<div class="page fade-in"><h1>Exámenes y evaluaciones</h1><p class="lead">Puntuación sobre 100. Se aprueba con 70 (acceso: 80). Puedes repetirlos todas las veces que quieras y revisar los errores de cada intento.</p>
      <div class="card"><h3>Examen acumulativo</h3><p class="muted">30 preguntas de todas las unidades que has estudiado hasta ahora.</p><a class="btn primary" href="#/examen/acumulativo">Empezar</a> ${hist('acumulativo')}</div>
      <div class="card"><h3>Examen global del temario</h3><p class="muted">60 preguntas de todo el curso (cursos 1 a 7). Se desbloquea al aprobar los exámenes finales de todos los cursos.</p>${JP.courses.every(c => UI.courseDone(c.id)) || S.d.set.freeMode ? '<a class="btn primary" href="#/examen/global">Empezar</a>' : '<button class="btn" disabled>Bloqueado</button>'} ${hist('global')}</div>
      ${JP.courses.map(c => `<section class="card"><h3>${esc(c.title)}</h3><table class="tbl exams-t">${c.units.map((u, i) => `<tr><td>Unidad ${i + 1}. ${esc(u.title)}</td><td>${UI.unitPassed(u.id) ? '<span class="badge ok">Superada</span>' : ''}</td><td>${hist('unidad:' + u.id)}</td><td>${UI.unitExamUnlocked(u.id) ? `<a class="btn sm" href="#/examen/unidad/${u.id}">Hacer</a>` : UI.unitUnlocked(u.id) ? '<span class="muted">completa las lecciones</span>' : `<a class="btn ghost sm" href="#/examen/acceso/${u.id}">Acceso</a>`}</td></tr>`).join('')}
        <tr><td><b>Examen final del curso</b></td><td></td><td>${hist('curso:' + c.id)}</td><td>${UI.courseDone(c.id) || S.d.set.freeMode ? `<a class="btn sm primary" href="#/examen/curso/${c.id}">Hacer</a>` : '<span class="muted">bloqueado</span>'}</td></tr></table></section>`).join('')}
      <section class="card"><h3>Historial de errores en exámenes</h3>${Object.entries(S.d.exams).flatMap(([k, arr]) => arr.slice(-3).map(r => ({ k, ...r }))).filter(r => r.errors.length).slice(-8).reverse().map(r => `<details><summary>${esc(r.k)} · ${r.d} · ${r.score}/100 · ${r.errors.length} errores</summary><ul>${r.errors.map(e => `<li>${esc(e.q)} — <span class="bad">${esc(e.a)}</span> → <span class="good">${esc(e.c)}</span></li>`).join('')}</ul></details>`).join('') || '<p class="muted">Todavía no hay errores registrados.</p>'}</section></div>`);
  },

  /* ---------------- Escritura ---------------- */
  writing() {
    const hb = S.d.kana.hiraBest, kb = S.d.kana.kataBest;
    const lrn = p => Object.keys(S.d.srs).filter(k => k.startsWith('h:') && p.test(k.slice(2)) && S.d.srs[k].st !== 'new' && S.d.srs[k].st !== 'review').length;
    UI.main(`<div class="page fade-in"><h1>Escritura japonesa</h1><p class="lead">Los tres sistemas de escritura: hiragana y katakana (silabarios) y kanji. Aquí tienes las tablas, el orden de trazos animado, una pizarra para practicar y ejercicios de reconocimiento.</p>
      <div class="grid3">
        <a class="big-card" href="#/kana/hira"><div class="bc-jp">あ</div><h3>Hiragana</h3><p>Palabras japonesas, partículas y terminaciones.</p><small>${lrn(/[぀-ゟ]/)} kana en estudio${hb != null ? ' · prueba ' + hb : ''}</small></a>
        <a class="big-card" href="#/kana/kata"><div class="bc-jp">ア</div><h3>Katakana</h3><p>Préstamos extranjeros, nombres y onomatopeyas.</p><small>${lrn(/[゠-ヿ]/)} kana en estudio${kb != null ? ' · prueba ' + kb : ''}</small></a>
        <a class="big-card" href="#/kanji/c1"><div class="bc-jp">字</div><h3>Kanji del temario</h3><p>${Object.keys(JP.kanji).length} kanji por cursos, con lecturas, significado y ejemplo.</p><small>${SRS.count('k:')} kanji estudiados</small></a>
      </div>
      <div class="card"><h3>Cómo se escribe bien</h3>${richText(`- **Orden de trazos**: de arriba abajo y de izquierda a derecha; los trazos horizontales suelen ir antes que los verticales que los cruzan.
- **Terminaciones**: algunos trazos terminan en «parada» (とめ), otros en «gancho» (はね) y otros se «sueltan» (はらい). En las animaciones lo verás en la dirección del trazo.
- **Proporción**: cada carácter ocupa un cuadrado imaginario del mismo tamaño, sea kana o kanji (por eso existe el papel 原稿用紙[げんこうようし]).
- **Kana pequeños** (ゃ ゅ ょ っ): ocupan un cuarto de casilla y se colocan abajo a la izquierda en horizontal.`)}</div></div>`);
  },
  kanaTableHTML(script, compact) {
    const L = KANA_LIST[script]; const st = k => SRS.status('h:' + k);
    const cell = it => it ? `<button class="kcell s-${st(it.k)}" data-a="kanaDetail" data-x="${it.k}"><span class="k">${it.k}</span><span class="r">${it.r}</span></button>` : '<span class="kcell empty"></span>';
    const T = script === 'hira' ? (s => s) : toKata;
    const row = (chars) => chars.map(ch => ch === '・' ? null : L.find(x => x.k === T(ch)));
    const basic = KANA_ROWS.map(([, k]) => row([...k])); const daku = KANA_DAKU.map(([, k]) => row([...k]));
    const yoon = KANA_YOON.map(([k]) => row(k.split(' ')));
    return `<div class="ktable"><h4>Básicos (清音)</h4><div class="kgrid c5">${basic.flat().map(cell).join('')}</div>
      <h4>Con dakuten y handakuten (濁音・半濁音)</h4><div class="kgrid c5">${daku.flat().map(cell).join('')}</div>
      <h4>Combinaciones (拗音)</h4><div class="kgrid c3">${yoon.flat().map(cell).join('')}</div>
      ${script === 'kata' ? `<h4>Combinaciones para préstamos (外来音)</h4><div class="kgrid c5">${L.filter(x => x.grp === 'ext').map(cell).join('')}</div>` : ''}</div>`;
  },
  kana(script, sub) {
    const name = script === 'hira' ? 'Hiragana' : 'Katakana';
    const groups = [['basic', 'Básicos'], ['daku', 'Dakuten/handakuten'], ['yoon', 'Combinaciones'], ...(script === 'kata' ? [['ext', 'Préstamos']] : [])];
    UI.main(`<div class="page fade-in">${C.crumbs([['#/escritura', 'Escritura'], [null, name]])}<h1>${name}</h1>
      <div class="tabs"><a href="#/kana/hira" class="${script === 'hira' ? 'on' : ''}">Hiragana</a><a href="#/kana/kata" class="${script === 'kata' ? 'on' : ''}">Katakana</a></div>
      <p class="muted">Toca un carácter para ver su orden de trazos, escucharlo y practicarlo en la pizarra. Colores: <span class="kdot s-learning"></span> en estudio · <span class="kdot s-learned"></span> aprendido · <span class="kdot s-review"></span> repasar.</p>
      <div class="card"><h3>Practicar</h3><div class="checks">${groups.map(([g, t], i) => `<label><input type="checkbox" class="kgrp" value="${g}" ${i === 0 ? 'checked' : ''}> ${t}</label>`).join('')}</div>
        <div class="row-btns"><button class="btn" data-a="kanaQuiz" data-x="${script}|read">Reconocer (leer)</button><button class="btn" data-a="kanaQuiz" data-x="${script}|write">Elegir el carácter</button><button class="btn" data-a="kanaQuiz" data-x="${script}|listen">Identificar sonidos</button><button class="btn" data-a="kanaQuiz" data-x="${script}|type">Escribir rōmaji</button><button class="btn primary" data-a="kanaTest" data-x="${script}">Prueba completa (${name})</button></div></div>
      ${Views.kanaTableHTML(script)}</div>`);
  },
  strokeBox(ch) {
    return `<div class="stroke-wrap"><div class="stroke-box" id="stroke-box" data-ch="${ch}"><div class="stroke-loading">${ch}</div></div>
      <div class="row-btns center"><button class="btn sm" data-a="strokePlay">▶ Animar trazos</button><button class="btn sm ghost" data-a="strokeNums">Números</button></div></div>
      <div class="pad-wrap"><canvas id="pad" width="300" height="300"></canvas><div class="pad-guide" id="pad-guide">${ch}</div></div>
      <div class="row-btns center"><button class="btn sm" data-a="padClear">Borrar</button><button class="btn sm ghost" data-a="padGuide">Guía on/off</button></div>`;
  },
  modal(html) { $('#modal').innerHTML = `<div class="modal-bg" data-a="closeModal"></div><div class="modal-box fade-in"><button class="icon-btn close" data-a="closeModal">✕</button>${html}</div>`; $('#modal').classList.add('open'); },
  kanaDetail(k) {
    const it = [...KANA_LIST.hira, ...KANA_LIST.kata].find(x => x.k === k); if (!it) return;
    const other = /[゠-ヿ]/.test(k) ? toHira(k) : toKata(k);
    Views.modal(`<div class="detail"><div class="d-left"><div class="kana-xl">${k}</div><p class="big-r">${it.r}</p><p class="muted">Equivalente: <span class="jp">${other}</span></p><div class="row-btns center"><button class="btn-audio" data-a="say" data-x="${k}">🔊</button><button class="btn-audio" data-a="saySlow" data-x="${k}">🐢</button></div>
      ${KANA_NOTES[toHira(k)] ? `<p class="note sm">${KANA_NOTES[toHira(k)]}</p>` : ''}
      <div class="row-btns center"><button class="btn sm" data-a="mark" data-x="h:${k}|review">Repasar</button><button class="btn sm" data-a="mark" data-x="h:${k}|learning">En proceso</button><button class="btn sm primary" data-a="mark" data-x="h:${k}|learned">Aprendido</button></div></div>
      <div class="d-right">${Views.strokeBox(k)}</div></div>`);
    Stroke.load(k); Pad.init();
  },

  kanjiCourse(cid) {
    const list = JP.kanjiByCourse[cid] || []; const c = JP.courses.find(x => x.id === cid);
    const units = c ? c.units.filter(u => !u.noKanji) : [];
    UI.main(`<div class="page fade-in">${C.crumbs([['#/escritura', 'Escritura'], [null, 'Kanji']])}<h1>Kanji del temario</h1>
      <div class="tabs">${JP.courses.map(x => `<a href="#/kanji/${x.id}" class="${x.id === cid ? 'on' : ''}">${esc(x.short)} <small>${(JP.kanjiByCourse[x.id] || []).length}</small></a>`).join('')}</div>
      <p class="muted">Lista oficial del Word para este curso (${list.length} kanji), agrupada por unidades. Lecturas: on'yomi en katakana, kun'yomi en hiragana. Toca un kanji para ver trazos, lecturas y ejemplo.</p>
      ${units.map(u => { const ks = G.kanjiOfUnit(u.id); if (!ks.length) return ''; return `<section class="card"><div class="unit-h"><h3>${esc(u.title)} <small class="muted">${ks.length} kanji</small></h3><div class="row-btns"><button class="btn sm" data-a="kanjiQuiz" data-x="${u.id}">Practicar</button><button class="btn sm ghost" data-a="kanjiCards" data-x="${u.id}">Tarjetas</button></div></div>
        <div class="kj-grid">${ks.map(k => `<a class="kj s-${SRS.status('k:' + k.c)}" href="#/kanji/${cid}/${encodeURIComponent(k.c)}" title="${esc(k.es)}"><span>${k.c}</span><small>${esc(k.es.split(/[;,]/)[0])}</small></a>`).join('')}</div></section>`; }).join('')}</div>`);
  },
  kanjiDetail(ch) {
    const k = JP.kanji[ch]; if (!k) return Views.kanjiCourse('c1');
    const words = Object.values(JP.vocab).filter(v => v.word.includes(ch)).slice(0, 6);
    UI.main(`<div class="page fade-in">${C.crumbs([['#/escritura', 'Escritura'], ['#/kanji/' + k.course, 'Kanji'], [null, ch]])}
      <div class="detail"><div class="d-left"><div class="kanji-xl">${ch}</div><h2>${esc(k.es)}</h2>
        <table class="tbl"><tr><th>On'yomi (音読み)</th><td class="jp">${esc(k.on || '—')}</td></tr><tr><th>Kun'yomi (訓読み)</th><td class="jp">${esc(k.kun || '—')}</td></tr></table>
        ${k.w ? `<div class="ex"><div class="ex-main"><div class="ex-jp">${rubyHTML(k.w)}</div>${C.audio(k.w)}</div><div class="romaji">${esc(romajiOf(k.w))}</div><div class="ex-es">${esc(k.wes)}</div></div>` : ''}
        ${words.length ? `<h4>En tu vocabulario</h4>${words.map(v => `<div class="mini-word">${rubyHTML(v.jp)} — ${esc(v.es)}</div>`).join('')}` : ''}
        <div class="row-btns"><button class="btn sm" data-a="mark" data-x="k:${ch}|review">Repasar</button><button class="btn sm" data-a="mark" data-x="k:${ch}|learning">En proceso</button><button class="btn sm primary" data-a="mark" data-x="k:${ch}|learned">Aprendido</button></div>
        <p class="muted">Estado: ${({ new: 'nuevo', learning: 'en proceso', learned: 'aprendido', review: 'necesita repaso' })[SRS.status('k:' + ch)]}</p></div>
      <div class="d-right">${Views.strokeBox(ch)}</div></div></div>`);
    Stroke.load(ch); Pad.init();
  },

  /* ---------------- Vocabulario ---------------- */
  vocab() {
    const due = SRS.due('v:').length; const all = Object.keys(JP.vocab).length;
    const cnt = st => Object.keys(S.d.srs).filter(k => k.startsWith('v:') && S.d.srs[k].st === st).length;
    UI.main(`<div class="page fade-in"><h1>Vocabulario</h1><p class="lead">Tarjetas con repetición espaciada: el sistema te vuelve a mostrar cada palabra justo antes de que la olvides. Marca cada tarjeta como <b>Aprendida</b>, <b>En proceso</b> o <b>Necesito repasarla</b>.</p>
      <div class="stats"><div class="stat"><div class="stat-v">${all}</div><div class="stat-l">palabras</div></div><div class="stat"><div class="stat-v">${cnt('learned')}</div><div class="stat-l">aprendidas</div></div><div class="stat"><div class="stat-v">${cnt('learning')}</div><div class="stat-l">en proceso</div></div><div class="stat"><div class="stat-v">${cnt('review')}</div><div class="stat-l">por repasar</div></div></div>
      <div class="card"><h3>Repaso de hoy</h3><p>${due} tarjetas vencidas + nuevas de las unidades que has abierto.</p><a class="btn primary" href="#/tarjetas/hoy">Estudiar tarjetas de hoy</a> <a class="btn" href="#/tarjetas/repasar">Solo las marcadas «repasar»</a></div>
      ${JP.courses.map(c => { const ds = JP.decks.filter(d => d.course === c.id); if (!ds.length) return ''; return `<section><h2 class="sec-title">${esc(c.title)}</h2><div class="deck-grid">${ds.map(d => { const l = d.words.filter(w => SRS.status('v:' + w.id) === 'learned').length; const p = d.words.filter(w => SRS.status('v:' + w.id) !== 'new').length; return `<a class="deck" href="#/mazo/${d.id}"><div class="deck-em">${d.words.find(w => w.em) ? d.words.find(w => w.em).em : '語'}</div><div><h4>${esc(d.title)}</h4><small>${d.words.length} palabras · ${p} estudiadas · ${l} aprendidas</small>${C.bar(p / d.words.length * 100)}</div></a>`; }).join('')}</div></section>`; }).join('')}</div>`);
  },
  deck(id) {
    const d = JP.deckById[id]; if (!d) return Views.vocab();
    const stl = { new: 'Nueva', learning: 'En proceso', learned: 'Aprendida', review: 'Repasar' };
    UI.main(`<div class="page fade-in">${C.crumbs([['#/vocabulario', 'Vocabulario'], [null, d.title]])}<h1>${esc(d.title)}</h1>${d.note ? `<p class="muted">${esc(d.note)}</p>` : ''}
      <p class="muted"><span class="badge orig">Word</span> = la palabra aparece en el temario original; el resto son ampliaciones del mismo tema.</p>
      <div class="row-btns"><a class="btn primary" href="#/tarjetas/${id}">Estudiar con tarjetas</a><button class="btn" data-a="deckQuiz" data-x="${id}">Ejercicios</button><button class="btn" data-a="deckQuizImg" data-x="${id}">Asociar con imágenes</button></div>
      <div class="word-list">${d.words.map(w => `<div class="word s-${SRS.status('v:' + w.id)}"><span class="w-em">${w.em || ''}</span><div class="w-jp">${rubyHTML(w.jp)}<div class="romaji">${esc(kana2romaji(w.read))}</div></div><div class="w-es">${esc(w.es)} ${w.o ? '<span class="badge orig">Word</span>' : ''}${w.ex ? `<div class="w-ex">${rubyHTML(w.ex)} — <i>${esc(w.exes)}</i></div>` : ''}</div>
        <div class="w-act"><button class="btn-audio sm" data-a="say" data-x="${esc(w.word)}">🔊</button><select data-a2="markSel" data-x="v:${w.id}"><option value="">${stl[SRS.status('v:' + w.id)]}</option><option value="learned">Aprendida</option><option value="learning">En proceso</option><option value="review">Necesito repasarla</option></select></div></div>`).join('')}</div></div>`);
  },
  cards(id) {
    let words;
    if (id === 'hoy' || id === 'repasar') {
      const due = SRS.due('v:').map(k => JP.vocab[k.slice(2)]).filter(Boolean);
      if (id === 'repasar') words = Object.keys(S.d.srs).filter(k => k.startsWith('v:') && S.d.srs[k].st === 'review').map(k => JP.vocab[k.slice(2)]).filter(Boolean);
      else {
        const openUnits = UI.allUnits().filter(u => u.lessons.some(l => S.d.lessons[l.id] && S.d.lessons[l.id].read)).map(u => u.id);
        const fresh = JP.decks.filter(d => openUnits.includes(d.unit) || (!openUnits.length && d.unit === UI.allUnits()[1].id)).flatMap(d => d.words).filter(w => !SRS.get('v:' + w.id)).slice(0, 10);
        words = uniq([...due, ...fresh], w => w.id);
      }
    } else { const d = JP.deckById[id]; words = d ? shuffle(d.words) : []; }
    if (!words.length) { UI.main(`<div class="page">${C.crumbs([['#/vocabulario', 'Vocabulario'], [null, 'Tarjetas']])}${C.empty('No hay tarjetas pendientes ahora mismo. ¡Buen trabajo! Abre un mazo para estudiar más.')}</div>`); return; }
    Views._cards = { words, i: 0, flipped: false, back: id };
    Views.cardRender();
  },
  cardRender() {
    const st = Views._cards; const w = st.words[st.i];
    if (!w) { S.addXP(10, 'tarjetas'); UI.main(`<div class="page session-end fade-in"><h2>¡Mazo terminado!</h2><p class="lead">Has repasado ${st.words.length} tarjetas.</p><div class="row-btns"><a class="btn" href="#/vocabulario">Volver</a><a class="btn primary" href="#/tarjetas/hoy">Más tarjetas</a></div></div>`); UI.checkBadges(); return; }
    UI.main(`<div class="page cards-page fade-in"><div class="sess-head"><a class="icon-btn" href="#/vocabulario">✕</a>${C.bar(st.i / st.words.length * 100)}<span class="count">${st.i + 1}/${st.words.length}</span></div>
      <div class="flash ${st.flipped ? 'flipped' : ''}" data-a="flip"><div class="flash-in">
        <div class="face front">${w.em ? `<div class="emoji big">${w.em}</div>` : ''}<div class="jp-huge">${esc(w.word)}</div><p class="muted">Toca para ver la respuesta</p></div>
        <div class="face back"><div class="jp-huge sm">${rubyHTML(w.jp)}</div><p class="jp">${esc(w.read)}</p><p class="romaji">${esc(kana2romaji(w.read))}</p><h3>${esc(w.es)}</h3>${w.ex ? `<p class="w-ex">${rubyHTML(w.ex)}<br><i>${esc(w.exes)}</i></p>` : ''}</div></div></div>
      <div class="row-btns center"><button class="btn-audio" data-a="say" data-x="${esc(w.word)}">🔊</button><button class="btn-audio" data-a="saySlow" data-x="${esc(w.word)}">🐢</button>${w.ex ? `<button class="btn ghost sm" data-a="say" data-x="${esc(w.ex)}">🔊 Ejemplo</button>` : ''}</div>
      <div class="card-grade ${st.flipped ? '' : 'hidden'}"><button class="btn bad" data-a="cardGrade" data-x="review">Necesito repasarla</button><button class="btn" data-a="cardGrade" data-x="learning">En proceso</button><button class="btn good" data-a="cardGrade" data-x="learned">Aprendida</button></div>
      <p class="muted center">Atajos: espacio = girar · 1 / 2 / 3 = valorar</p></div>`);
    if (!st.flipped) setTimeout(() => TTS.speak(w.word), 200);
  },

  /* ---------------- Gramática ---------------- */
  grammar() {
    UI.main(`<div class="page fade-in"><h1>Gramática</h1><p class="lead">Todas las estructuras del temario, ordenadas por curso y lección. Cada una tiene explicación, estructura, ejemplos afirmativos, negativos e interrogativos, errores habituales y ejercicios para construir frases.</p>
      <div class="row-btns"><a class="btn" href="#/particulas">Guía de partículas</a></div>
      <input class="search" id="gsearch" placeholder="Buscar estructura (p. ej. ている, permiso, に)…">
      <div id="glist">${Views.grammarList('')}</div></div>`);
    $('#gsearch').addEventListener('input', e => { $('#glist').innerHTML = Views.grammarList(e.target.value); });
  },
  grammarList(q) {
    const nq = normES(q); const nj = toHira(q.trim());
    return JP.courses.map(c => {
      const ls = c.units.flatMap(u => u.lessons).filter(l => l.pts && l.pts.length);
      const rows = ls.flatMap(l => l.pts.map(p => ({ p, l }))).filter(({ p }) => !q || normES(p.t + ' ' + p.exp).includes(nq) || (nj && (plainJP(p.t + p.exp + (p.str || '')).includes(q.trim()) || toHira(kanaOf(p.t + (p.str || ''))).includes(nj))));
      if (!rows.length) return '';
      return `<section><h2 class="sec-title">${esc(c.title)}</h2><div class="g-list">${rows.map(({ p, l }) => { const s = S.d.pts[p.id]; return `<a class="g-item ${UI.lessonUnlocked(l.id) ? '' : 'locked'}" href="#/punto/${p.id}"><span class="g-t">${richText(p.t).replace(/<\/?p>/g, '')}</span><span class="muted">${esc(l.t)}</span>${s ? `<span class="g-acc">${Math.round(s.ok / (s.ok + s.ko) * 100)}%</span>` : ''}</a>`; }).join('')}</div></section>`;
    }).join('') || C.empty('Sin resultados.');
  },
  point(id) {
    const p = JP.points[id]; if (!p) return Views.grammar(); const l = JP.lessons[p.lesson]; const s = S.d.pts[id];
    UI.main(`<div class="page lesson fade-in">${C.crumbs([['#/gramatica', 'Gramática'], ['#/leccion/' + l.id, l.t], [null, 'Punto']])}
      <section class="point card"><h1>${richText(p.t).replace(/<\/?p>/g, '')}${p.ext ? ' <span class="badge ext">Ampliación</span>' : ''}</h1>${s ? `<p class="muted">Tus resultados: ${s.ok} aciertos, ${s.ko} fallos</p>` : ''}
      <div class="expl">${richText(p.exp)}</div>${p.str ? `<div class="structure"><span class="lbl">Estructura</span>${p.str.split('\n').map(x => `<div>${rubyHTML(x, { tokens: false })}</div>`).join('')}</div>` : ''}${p.widget ? C.widget(p.widget) : ''}
      <h4>Ejemplos</h4><div class="ex-list">${p.ex.map(C.ex).join('')}</div>
      ${p.pron ? `<div class="pron"><span class="lbl">🗣 Pronunciación</span>${richText(p.pron)}</div>` : ''}${p.cmp ? `<div class="cmp"><span class="lbl">⚖ Comparación</span>${richText(p.cmp)}</div>` : ''}${p.note ? `<div class="ext-box"><span class="badge ext">Ampliación pedagógica</span>${richText(p.note)}</div>` : ''}
      ${p.err && p.err.length ? `<div class="errs"><span class="lbl">⚠ Errores habituales</span><ul>${p.err.map(e => `<li>${richText(e).replace(/<\/?p>/g, '')}</li>`).join('')}</ul></div>` : ''}</section>
      <div class="row-btns">${p.ex.length >= 2 ? `<button class="btn primary" data-a="pointPractice" data-x="${id}|mix">Practicar este punto</button><button class="btn" data-a="pointPractice" data-x="${id}|order">Construir frases (ordenar)</button>` : ''}<a class="btn ghost" href="#/leccion/${l.id}">Ir a la lección</a></div></div>`);
  },
  particles() {
    const all = Object.values(JP.points).flatMap(p => p.ex);
    UI.main(`<div class="page fade-in">${C.crumbs([['#/gramatica', 'Gramática'], [null, 'Partículas']])}<h1>Guía de partículas (助詞)</h1><p class="lead">Las partículas van <b>detrás</b> de la palabra a la que marcan e indican su función en la frase. Aquí tienes un resumen y ejemplos sacados de las lecciones.</p>
      ${Object.entries(PARTICLES).map(([pt, use]) => { const exs = all.filter(e => kanaOf(G.focusOf(e.jp) || '') === pt).slice(0, 3); return `<section class="card"><h3><span class="jp big-p">${pt}</span> <small class="romaji">${ROMAJI_PART[pt] || kana2romaji(pt)}</small></h3><p>${esc(use[0].toUpperCase() + use.slice(1))}.</p>${exs.length ? `<div class="ex-list">${exs.map(C.ex).join('')}</div>` : ''}</section>`; }).join('')}
      <div class="row-btns"><button class="btn primary" data-a="particleQuiz">Ejercicio: identificar partículas</button></div></div>`);
  },

  /* ---------------- Ejercicios libres ---------------- */
  practice() {
    const opened = UI.allLessons().filter(l => UI.lessonUnlocked(l.id) && l.pts && l.pts.some(p => p.ex.length));
    const types = [['mix', 'Mezcla adaptativa', 'Combina todos los tipos según tu nivel'], ['mcq', 'Tipo test', 'Preguntas de gramática de las lecciones'], ['es2jp', 'Español → japonés', 'Elige la traducción correcta'], ['jp2es', 'Japonés → español', 'Comprende la frase'], ['fill', 'Completar frases', 'Elige la palabra que falta'], ['order', 'Ordenar palabras', 'Construye frases correctas'], ['particles', 'Identificar partículas', 'は、が、を、に、で…'], ['kana', 'Reconocer kana', 'Hiragana y katakana'], ['kanji', 'Reconocer kanji', 'Significado y lectura'], ['image', 'Vocabulario con imágenes', 'Asocia palabra e imagen'], ['reading', 'Comprensión lectora', 'Textos de las unidades'], ['listen', 'Comprensión auditiva', 'Escucha y elige']];
    UI.main(`<div class="page fade-in"><h1>Ejercicios interactivos</h1><p class="lead">Practica con el contenido de las lecciones que tienes desbloqueadas (${opened.length}). La dificultad se adapta a tu precisión reciente: <b>${['básica', 'media', 'alta'][G.level()]}</b>.</p>
      <label class="sel-l">Ámbito: <select id="pscope"><option value="all">Todas las lecciones desbloqueadas</option>${JP.courses.map(c => `<option value="${c.id}">${esc(c.title)}</option>`).join('')}</select></label>
      <div class="type-grid">${types.map(([t, n, d]) => `<button class="type-card" data-a="freeType" data-x="${t}"><h4>${n}</h4><p>${d}</p></button>`).join('')}</div></div>`);
  },
  freePractice(type, scope) {
    let lids = UI.allLessons().filter(l => UI.lessonUnlocked(l.id) && l.pts && l.pts.some(p => p.ex.length) && (!scope || scope === 'all' || l.course === scope)).map(l => l.id);
    if (!lids.length) lids = JP.courses[0].units[1].lessons.map(l => l.id);
    const pool = G.examplesOf(lids); let items = [];
    const mk = (t, n) => shuffle(pool).map(e => G.fromEx(e, t, pool)).filter(Boolean).slice(0, n);
    const voc = JP.decks.filter(d => lids.some(id => JP.lessons[id].unit === d.unit) || d.unit === undefined).flatMap(d => d.words);
    const vocAll = voc.length > 6 ? voc : Object.values(JP.vocab);
    switch (type) {
      case 'mcq': items = shuffle(lids.flatMap(id => (JP.lessons[id].quiz || []).map(q => G.fromQuiz(q, id)))).slice(0, 12); break;
      case 'particles': items = shuffle(pool.filter(e => { const f = G.focusOf(e.jp); return f && PARTICLES[kanaOf(f)]; })).slice(0, 12).map(e => G.fromEx(e, 'fill', pool)).filter(Boolean); break;
      case 'kana': items = pick([...KANA_LIST.hira, ...KANA_LIST.kata], 15).map(it => G.kana(it, pick(['read', 'write', 'listen'], 1)[0], /[゠-ヿ]/.test(it.k) ? KANA_LIST.kata : KANA_LIST.hira)); break;
      case 'kanji': { const ks = lids.flatMap(id => G.kanjiOfUnit(JP.lessons[id].unit)); const kk = uniq(ks.length ? ks : JP.kanjiByCourse.c1, k => k.c); items = pick(kk, 12).map(k => G.kanji(k, pick(['meaning', 'reading', 'char'], 1)[0], kk) || G.kanji(k, 'meaning', kk)).filter(Boolean); break; }
      case 'image': items = pick(vocAll.filter(v => v.em), 12).map(v => G.vocab(v, 'image', vocAll)).filter(Boolean); break;
      case 'reading': { const rds = uniq(lids.map(id => JP.lessons[id].unit)).map(u => JP.readings[u]).filter(Boolean); items = (rds.length ? rds : Object.values(JP.readings).slice(0, 2)).flatMap(G.reading); break; }
      case 'listen': items = [...mk('listen', 8), ...pick(vocAll, 4).map(v => G.vocab(v, 'listen', vocAll)).filter(Boolean), ...mk('dictation', 2)]; break;
      case 'mix': items = G.lessonPractice(pick(lids, 1)[0], 6).concat(mk(pick(['order', 'fill', 'es2jp'], 1)[0], 4), mk('jp2es', 2)); items = shuffle(items); break;
      default: items = mk(type, 12);
    }
    if (!items.length) { UI.toast('No hay ejercicios de ese tipo en el ámbito elegido.'); return UI.go('#/practica'); }
    new Session({ title: 'Ejercicios', items, mode: 'practice', back: '#/practica', retry: location.hash }).render();
  },

  /* ---------------- Pronunciación ---------------- */
  pron() {
    const voices = TTS.voices;
    UI.main(`<div class="page fade-in"><h1>Pronunciación y comprensión auditiva</h1>
      ${voices.length ? `<p class="muted">Voz japonesa: ${esc(TTS.voice().name)}. Puedes cambiarla y ajustar la velocidad en Ajustes.</p>` : `<div class="note">No se ha detectado ninguna voz japonesa en este navegador. En Windows: Configuración › Hora e idioma › Idioma › Agregar idioma › Japonés (con «Texto a voz»). Microsoft Edge incluye voces naturales japonesas.</div>`}
      <div class="grid2">
        <div class="card"><h3>Sonidos que no existen en español</h3><p>つ (tsu), ず (zu), ふ (fu), し (shi) y sus vecinos. Escucha e identifica.</p><button class="btn primary" data-a="soundQuiz">Identificar sonidos</button>
          <div class="sound-row">${['つ', 'す', 'ず', 'じゅ', 'ふ', 'ほ', 'し', 'ひ', 'ち', 'り', 'ら', 'ん'].map(k => `<button class="kcell" data-a="say" data-x="${k}"><span class="k">${k}</span><span class="r">${kana2romaji(k)}</span></button>`).join('')}</div></div>
        <div class="card"><h3>Pares mínimos</h3><p>Vocales largas (長音), consonantes dobles (促音) y diptongos (拗音) cambian el significado.</p><button class="btn primary" data-a="pairQuiz">¿Cuál has oído?</button>
          <div class="pairs">${MIN_PAIRS.map(([a, ae, b, be]) => `<div class="pair"><button class="btn-audio sm" data-a="say" data-x="${a}">🔊</button><span class="jp">${a}</span><small>${ae}</small><span class="vs">·</span><button class="btn-audio sm" data-a="say" data-x="${b}">🔊</button><span class="jp">${b}</span><small>${be}</small></div>`).join('')}</div></div>
        <div class="card"><h3>Comprensión auditiva</h3><p>Frases de las lecciones que has desbloqueado. Escucha (también en lento) y elige el significado.</p><a class="btn primary" href="#/ejercicio/listen/all">Empezar</a></div>
        <div class="card"><h3>Escucha y repite (shadowing)</h3><p>Escucha la frase, repítela en voz alta ${TTS.canListen() ? 'y la app comparará lo que ha entendido con el original' : '(tu navegador no permite reconocimiento de voz: autoevalúate)'}.</p><button class="btn primary" data-a="shadowRun">Empezar</button><div id="shadow-area"></div></div>
      </div></div>`);
  },

  /* ---------------- Repaso ---------------- */
  review() {
    const rq = G.reviewQueue();
    const weakL = Object.keys(S.d.lessons).filter(id => JP.lessons[id] && S.d.lessons[id].best != null).sort((a, b) => S.d.lessons[a].best - S.d.lessons[b].best).slice(0, 5);
    UI.main(`<div class="page fade-in"><h1>Repaso inteligente</h1><p class="lead">Combina repetición espaciada (vocabulario, kanji y kana que tocan hoy) con los puntos gramaticales que más fallas y las lecciones con menor nota.</p>
      <div class="grid3"><a class="big-card" href="#/repaso/5"><div class="bc-jp">5</div><h3>5 minutos</h3><p>Repaso exprés</p></a><a class="big-card" href="#/repaso/10"><div class="bc-jp">10</div><h3>10 minutos</h3><p>Sesión estándar</p></a><a class="big-card" href="#/repaso/15"><div class="bc-jp">15</div><h3>15 minutos</h3><p>Sesión completa</p></a></div>
      <div class="grid2"><div class="card"><h3>Pendiente hoy</h3><ul><li>${rq.dueV.length} palabras</li><li>${rq.dueK.length} kanji</li><li>${rq.dueH.length} kana</li><li>${rq.ptIds.length} puntos gramaticales a reforzar</li></ul></div>
      <div class="card"><h3>Lecciones con menor nota</h3>${weakL.length ? `<ul>${weakL.map(id => `<li><a href="#/leccion/${id}">${esc(JP.lessons[id].t)}</a> — ${S.d.lessons[id].best}</li>`).join('')}</ul>` : '<p class="muted">Aún no hay evaluaciones.</p>'}</div></div>
      <div class="card"><h3>Últimos errores</h3>${S.d.err.length ? `<ul class="err-mini">${S.d.err.slice(0, 12).map(e => `<li><span class="muted">${e.d}</span> ${esc(e.q)} — <span class="bad">${esc(e.a)}</span> → <span class="good">${esc(e.c)}</span></li>`).join('')}</ul><button class="btn" data-a="redoErrors">Practicar mis últimos errores</button>` : '<p class="muted">Sin errores registrados todavía.</p>'}</div></div>`);
  },
  reviewRun(min) {
    const gen = G.reviewGenerator(); const first = gen();
    if (!first) { UI.toast('Completa alguna lección para tener material de repaso.'); return UI.go('#/repaso'); }
    let used = false; const g2 = () => { if (!used) { used = true; return first; } return gen(); };
    new Session({ title: `Repaso de ${min} minutos`, gen: g2, timeLimit: +min * 60, mode: 'review', back: '#/repaso', onFinish: () => { S.day().rev = (S.day().rev || 0) + 1; S.addXP(20, 'repaso'); } }).render();
  },

  /* ---------------- Logros ---------------- */
  badges() {
    const lv = UI.level();
    UI.main(`<div class="page fade-in"><h1>Logros</h1>
      <div class="card level-card"><div class="lv-jp">${lv.jp}</div><div><h2>Nivel ${lv.lv} · ${lv.es}</h2><p>${S.d.xp} XP · siguiente nivel a ${lv.nxt} XP</p>${C.bar(lv.pct, 'gold')}</div></div>
      ${C.calendar()}
      <div class="badge-grid">${BADGES.map(([id, ic, t, d]) => `<div class="bdg ${S.d.badges[id] ? 'got' : ''}"><div class="bdg-ic">${ic}</div><h4>${t}</h4><p>${d}</p>${S.d.badges[id] ? `<small>${S.d.badges[id]}</small>` : ''}</div>`).join('')}</div>
      <div class="card"><h3>Cómo se gana experiencia</h3><ul><li>Acierto en práctica: +2 XP</li><li>Leer la teoría: +10 · completar la práctica: +15 · superar la evaluación: +30 (+20 si sacas 100)</li><li>Examen de unidad superado: +100 · examen final de curso: +300</li><li>Sesión de repaso: +20 · mazo de tarjetas: +10 · insignia: +25</li></ul></div></div>`);
  },

  /* ---------------- Temario (verificación de cobertura) ---------------- */
  syllabus() {
    const cov = UI.coverage(); const miss = JP.syl.filter(s => !cov[s.id]);
    UI.main(`<div class="page fade-in"><h1>Temario del Word</h1><p class="lead">Los ${JP.syl.length} apartados del documento original y dónde se trabaja cada uno en la aplicación. ${miss.length ? `<span class="bad">${miss.length} apartados sin lección asignada.</span>` : '<span class="good">✓ Todos los apartados están representados.</span>'}</p>
      ${JP.courses.map(c => `<section class="card"><h3>${esc(c.title)}</h3><table class="tbl syl">${JP.syl.filter(s => 'c' + s.c === c.id).map(s => { const where = cov[s.id] || []; const ok = where.some(w => w.type === 'lesson' ? UI.lessonDone(w.id) : w.done()); return `<tr class="${ok ? 'done' : ''}"><td class="muted">${esc(s.s)}</td><td>${esc(s.t.length > 220 ? s.t.slice(0, 220) + '…' : s.t)}</td><td>${where.map(w => w.type === 'lesson' ? `<a href="#/leccion/${w.id}">${esc(w.t)}</a>` : w.type === 'deck' ? `<a href="#/mazo/${w.id}">${esc(w.t)}</a>` : `<a href="#/kanji/${w.id}">${esc(w.t)}</a>`).join('<br>') || '<span class="bad">—</span>'}</td><td>${ok ? '✓' : ''}</td></tr>`; }).join('')}</table></section>`).join('')}</div>`);
  },

  /* ---------------- Ajustes ---------------- */
  settings() {
    const s = S.d.set;
    UI.main(`<div class="page fade-in"><h1>Ajustes</h1>
      <div class="card form"><h3>Apariencia</h3>
        <label>Tema <select data-set="theme"><option value="auto">Automático</option><option value="light">Claro</option><option value="dark">Oscuro</option></select></label>
        <label>Furigana sobre los kanji <select data-set="furi"><option value="always">Siempre</option><option value="never">Nunca (pasa el ratón para verlo)</option></select></label>
        <label><input type="checkbox" data-set="romaji" ${s.romaji ? 'checked' : ''}> Mostrar rōmaji</label>
        <label><input type="checkbox" data-set="showKana" ${s.showKana ? 'checked' : ''}> Mostrar la lectura completa en kana bajo los ejemplos</label></div>
      <div class="card form"><h3>Objetivo diario</h3><label>XP al día <select data-set="goal"><option value="30">30 · suave (≈10 min)</option><option value="50">50 · normal (≈15 min)</option><option value="100">100 · intenso (≈30 min)</option><option value="150">150 · muy intenso</option></select></label></div>
      <div class="card form"><h3>Audio</h3>
        <label>Voz <select data-set="voice"><option value="">Automática</option>${TTS.voices.map(v => `<option value="${esc(v.name)}">${esc(v.name)}</option>`).join('')}</select></label>
        <label>Velocidad <input type="range" min="0.5" max="1.3" step="0.1" data-set="rate" value="${s.rate}"></label>
        <button class="btn" data-a="say" data-x="こんにちは。にほんごを べんきょうしましょう。">Probar voz</button>
        ${TTS.voices.length ? '' : '<p class="bad">No hay voces japonesas instaladas en este navegador.</p>'}</div>
      <div class="card form"><h3>Progresión</h3><label><input type="checkbox" data-set="freeMode" ${s.freeMode ? 'checked' : ''}> Modo libre: desbloquear todas las lecciones y exámenes (no recomendado: la app está pensada para avanzar al comprender cada paso)</label></div>
      <div class="card form"><h3>Tus datos</h3><p class="muted">El progreso se guarda automáticamente en este navegador. Abierta desde Claude, o con tu cuenta iniciada aquí abajo, también se guarda en la nube y la puedes seguir en otros dispositivos. Además puedes hacer una copia a mano.</p>
        <p class="good" id="sync-info"></p><div id="sync-panel"></div>
        <div class="row-btns"><button class="btn" data-a="exportData">Exportar progreso</button><label class="btn">Importar archivo<input type="file" id="imp" accept=".json" hidden></label><button class="btn bad" data-a="resetData">Borrar todo el progreso</button></div>
        <details class="paste-box"><summary>Importar pegando el texto de una copia</summary><textarea id="paste-in" rows="4" placeholder="Pega aquí el texto copiado con «Exportar progreso»"></textarea><button class="btn sm" data-a="pasteData">Importar texto</button></details></div></div>`);
    $$('[data-set]').forEach(el => { if (el.type !== 'checkbox' && el.type !== 'range') el.value = String(s[el.dataset.set]); });
    $('#imp').addEventListener('change', e => { const f = e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => UI.importText(r.result); r.readAsText(f); });
    if (window.Sync) Sync.info();
  }
};

/* Notas de pronunciación de kana (ampliación pedagógica) */
const KANA_NOTES = {
  'つ': 'tsu: como la «ts» de «tsé-tsé». No es «tu» ni «su».', 'ふ': 'fu: se sopla con los labios casi juntos, sin tocar los dientes; entre «f» y «j» suave.',
  'し': 'shi: como la «sh» inglesa de «she».', 'ち': 'chi: como «chi» en español.', 'ず': 'zu: «z» sonora (como zumbido de abeja), no la «z» española.',
  'じ': 'ji: como la «j» inglesa de «jeans», no la jota española.', 'ら': 'La r japonesa es un toque suave como la «r» de «pero», nunca vibrante.',
  'ん': 'ん es una sílaba completa: dura un tiempo entero. Ante p, b, m suena «m».', 'を': 'Se pronuncia «o»; solo se usa como partícula de complemento directo.',
  'は': 'Como sílaba: «ha» (h aspirada suave). Como partícula: «wa».', 'へ': 'Como sílaba: «he». Como partícula: «e».', 'ひ': 'hi: «h» suave, casi como la «j» española muy suave.',
  'っ': 'Pequeña: no se pronuncia, es una pausa de un tiempo antes de la consonante siguiente (きって kitte).', 'う': 'u: con los labios poco redondeados.',
  'が': 'En el habla tradicional de Tokio, が en mitad de palabra puede sonar nasal (ŋa, «g» nasal).'
};
const MIN_PAIRS = [['おばさん', 'tía', 'おばあさん', 'abuela'], ['おじさん', 'tío', 'おじいさん', 'abuelo'], ['きて', 'ven', 'きって', 'sello'], ['いて', 'estando', 'いって', 'yendo'], ['さか', 'cuesta', 'さっか', 'escritor'], ['びよういん', 'peluquería', 'びょういん', 'hospital'], ['ゆき', 'nieve', 'ゆうき', 'valor'], ['とり', 'pájaro', 'とおり', 'calle'], ['ここ', 'aquí', 'こうこう', 'bachillerato'], ['いえ', 'casa', 'いいえ', 'no'], ['おと', 'sonido', 'おっと', 'marido'], ['へや', 'habitación', 'へいや', 'llanura'], ['じゆう', 'libertad', 'じゅう', 'diez'], ['きよう', 'hábil', 'きょう', 'hoy']];

/* ======================= Orden de trazos (KanjiVG) ======================= */
const Stroke = {
  cache: {},
  url(ch) { const hex = ch.codePointAt(0).toString(16).padStart(5, '0'); return [`https://cdn.jsdelivr.net/gh/KanjiVG/kanjivg@master/kanji/${hex}.svg`, `https://raw.githubusercontent.com/KanjiVG/kanjivg/master/kanji/${hex}.svg`]; },
  async fetch(ch) {
    if (this.cache[ch]) return this.cache[ch];
    for (const u of this.url(ch)) { try { const r = await fetch(u); if (r.ok) { const t = await r.text(); return (this.cache[ch] = t); } } catch (e) { } }
    return null;
  },
  shards: {},
  /* Datos propios (strokes/sN.json, de KanjiVG); si no se pueden leer (p. ej. abierto con file://), se descarga de la CDN. */
  async local(ch) {
    const i = ch.codePointAt(0) % 8;
    if (!(i in this.shards)) this.shards[i] = fetch('strokes/s' + i + '.json').then(r => r.ok ? r.json() : null).catch(() => null);
    const sh = await this.shards[i]; return sh && sh[ch];
  },
  async load(ch) {
    const box = $('#stroke-box'); if (!box) return;
    let paths, nums;
    const loc = await this.local(ch);
    if (loc) { paths = loc.p; nums = loc.n.map(([xy, t]) => ({ t, tr: 'translate(' + xy + ')' })); }
    else {
      const svgT = await this.fetch(ch);
      if (!svgT) { box.innerHTML = `<div class="stroke-loading">${ch}</div><p class="muted sm">Sin conexión: no se pudo cargar el orden de trazos.</p>`; return; }
      const doc = new DOMParser().parseFromString(svgT, 'image/svg+xml');
      paths = [...doc.querySelectorAll('path')].map(p => p.getAttribute('d'));
      nums = [...doc.querySelectorAll('text')].map(t => ({ t: t.textContent, tr: t.getAttribute('transform') }));
    }
    if (!$('#stroke-box')) return;
    box.innerHTML = `<svg viewBox="0 0 109 109" class="stroke-svg"><g class="ghost">${paths.map(d => `<path d="${d}"/>`).join('')}</g><g class="ink">${paths.map((d, i) => `<path d="${d}" data-i="${i}"/>`).join('')}</g><g class="nums hidden">${nums.map(n => `<text transform="${n.tr}">${n.t}</text>`).join('')}</g></svg>`; box.dataset.n = paths.length + " trazos";
    this.play();
  },
  play() {
    const ps = $$('#stroke-box .ink path'); let delay = 0;
    ps.forEach(p => { const L = p.getTotalLength(); p.style.transition = 'none'; p.style.strokeDasharray = L; p.style.strokeDashoffset = L; });
    requestAnimationFrame(() => ps.forEach(p => { const L = p.getTotalLength(); const dur = Math.max(0.25, L / 90); p.style.transition = `stroke-dashoffset ${dur}s linear ${delay}s`; p.style.strokeDashoffset = 0; delay += dur + 0.15; }));
  }
};
/* Pizarra de práctica */
const Pad = {
  init() {
    const cv = $('#pad'); if (!cv) return; const ctx = cv.getContext('2d'); let drawing = false, last = null;
    const dpr = window.devicePixelRatio || 1; cv.width = 300 * dpr; cv.height = 300 * dpr; ctx.scale(dpr, dpr);
    const col = getComputedStyle(document.documentElement).getPropertyValue('--ink').trim() || '#222';
    ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = col;
    const pos = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * 300 / r.width, (e.clientY - r.top) * 300 / r.height]; };
    cv.onpointerdown = e => { drawing = true; last = pos(e); cv.setPointerCapture(e.pointerId); };
    cv.onpointermove = e => { if (!drawing) return; const p = pos(e); ctx.beginPath(); ctx.moveTo(...last); ctx.lineTo(...p); ctx.stroke(); last = p; };
    cv.onpointerup = cv.onpointercancel = () => { drawing = false; };
  },
  clear() { const cv = $('#pad'); if (cv) cv.getContext('2d').clearRect(0, 0, cv.width, cv.height); }
};

/* ======================= Acciones (delegación de eventos) ======================= */
const A = {
  go: x => UI.go(x), say: x => TTS.speak(x), saySlow: x => TTS.speak(x, true),
  ans: x => UI.sessionActive && UI.sessionActive.answer(+x), chip: x => UI.sessionActive && UI.sessionActive.chip(+x), unchip: x => UI.sessionActive && UI.sessionActive.unchip(+x),
  orderReset: () => UI.sessionActive && UI.sessionActive.orderReset(), check: () => UI.sessionActive && UI.sessionActive.check(), next: () => UI.sessionActive && UI.sessionActive.next(), skip: () => UI.sessionActive && UI.sessionActive.skip(),
  quitSession: async () => { if (await UI.ask('¿Salir de la sesión? Se perderá el progreso de esta sesión.', 'Salir')) { const b = UI.sessionActive && UI.sessionActive.o.back; UI.sessionActive = null; UI.go(b || '#/inicio'); if (location.hash === b) UI.route(); } },
  lockedMsg: () => UI.toast('🔒 Completa la lección anterior (o aprueba la unidad anterior) para desbloquearla.'),
  lessonRead: id => { const s = UI.ls(id); if (!s.read) { s.read = true; S.addXP(10, 'teoría'); } S.save(); UI.go('#/practicar/' + id); },
  playDialog: id => { const l = JP.lessons[id]; let i = 0; const nx = () => { if (i < l.dlg.length) TTS.speak(l.dlg[i++][1], false, () => setTimeout(nx, 400)); }; nx(); },
  /* Repetición en voz alta: 1) escuchas el modelo, 2) pulsas «Grabar» (el toque es obligatorio en iPad), 3) ves el parecido */
  shadow: x => {
    let p = $('#shadow');
    if (!p) { p = document.createElement('div'); p.id = 'shadow'; p.className = 'shadow-panel'; document.body.appendChild(p); }
    p.dataset.x = x;
    /* En iPad el reconocimiento de voz de la web falla: se usa el dictado del teclado (el cuadro se abre ya enfocado) */
    const ios = UI.isIOS();
    p.classList.toggle('ios', ios);
    p.innerHTML = `<div class="sh-head"><b>🎤 Repite en voz alta</b><button class="icon-btn" data-a="shadowClose" aria-label="Cerrar">✕</button></div>
      <div class="sh-jp jp">${rubyHTML(x)}</div>
      <p class="muted sm" id="sh-msg">${ios ? 'Pulsa el 🎤 del teclado y di la frase. Se comprueba sola al terminar.' : 'Escucha el modelo y luego pulsa «Grabar» y repite la frase.'}</p>
      ${ios ? '' : `<div class="row-btns"><button class="btn ghost" data-a="shadowPlay">🔊 Escuchar</button><button class="btn primary" data-a="shadowRec" id="sh-rec">🎙 Grabar</button></div>`}
      <div class="sh-dict"><input id="sh-in" class="type-in" lang="ja" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" placeholder="${ios ? 'Dicta aquí con el 🎤 del teclado' : '…o escribe / dicta aquí'}">${ios ? '<button class="btn ghost" data-a="shadowPlay" aria-label="Escuchar el modelo">🔊</button>' : ''}<button class="btn" data-a="shadowCheck">Comprobar</button></div>`;
    p.classList.add('open');
    const inp = $('#sh-in');
    /* Comprobación automática cuando el dictado deja de escribir; Intro también comprueba */
    inp.addEventListener('input', () => { clearTimeout(UI._shT); if (inp.value.trim()) UI._shT = setTimeout(A.shadowCheck, 1300); });
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); clearTimeout(UI._shT); A.shadowCheck(); } });
    /* Los botones del panel no quitan el foco al cuadro (así el teclado no se cierra) */
    p.querySelectorAll('button:not([data-a="shadowClose"])').forEach(b => b.addEventListener('pointerdown', e => e.preventDefault()));
    if (ios) { inp.focus(); UI.shadowFit(); } else TTS.speak(x);
  },
  shadowCheck: () => { const p = $('#shadow'), v = ($('#sh-in') || {}).value || ''; if (!p) return; if (!v.trim()) { const m = $('#sh-msg'); m.className = 'sm bad'; m.textContent = 'Escribe o dicta la frase en el cuadro.'; return; } UI.shadowScore(p.dataset.x, [v.trim()]); },
  calDay: d => { UI._cal.sel = d; $('#cal').innerHTML = C.calBody(); const b = $('#cal .sel'); if (b) b.focus(); },
  calMove: n => { const [y, m] = UI._cal.ym.split('-').map(Number); UI._cal.ym = today(new Date(y, m - 1 + +n, 1, 12)).slice(0, 7); $('#cal').innerHTML = C.calBody(); const b = $(`#cal [data-a="calMove"][data-x="${n}"]`); if (b && !b.disabled) b.focus(); },
  shadowPlay: () => { const p = $('#shadow'); if (p) TTS.speak(p.dataset.x); },
  shadowClose: () => { const p = $('#shadow'); if (p) { clearTimeout(UI._shT); const i = $('#sh-in'); if (i) i.blur(); p.classList.remove('open'); try { UI._rec && UI._rec.abort(); } catch (e) { } } },
  shadowRec: () => {
    const p = $('#shadow'); if (!p) return; const x = p.dataset.x, msg = $('#sh-msg'), btn = $('#sh-rec');
    btn.disabled = true; btn.textContent = '● Escuchando…'; msg.className = 'sm'; msg.textContent = 'Habla ahora…';
    UI._rec = TTS.listen((alts, err) => {
      btn.disabled = false; btn.textContent = '🎙 Grabar otra vez'; UI._rec = null;
      if (!alts) { msg.className = 'sm bad'; msg.textContent = TTS.listenError(err); return; }
      UI.shadowScore(x, alts);
    });
  },
  kanaDetail: k => Views.kanaDetail(k), closeModal: () => { $('#modal').classList.remove('open'); $('#modal').innerHTML = ''; if (location.hash.startsWith('#/kana')) UI.route(); },
  strokePlay: () => Stroke.play(), strokeNums: () => { const g = $('#stroke-box .nums'); if (g) g.classList.toggle('hidden'); },
  padClear: () => Pad.clear(), padGuide: () => $('#pad-guide').classList.toggle('hidden'),
  mark: x => { const [k, st] = x.split('|'); SRS.mark(k, st); UI.toast('Marcado como: ' + ({ learned: 'aprendido', learning: 'en proceso', review: 'necesita repaso' })[st]); if (k.startsWith('k:') && location.hash.includes('/kanji/')) UI.route(); },
  kanaQuiz: x => {
    const [script, type] = x.split('|'); const grps = $$('.kgrp').filter(c => c.checked).map(c => c.value); if (!grps.length) return UI.toast('Elige al menos un grupo.');
    const list = KANA_LIST[script].filter(it => grps.some(g => it.grp.startsWith(g)));
    const items = pick(list, Math.min(20, list.length)).map(it => G.kana(it, type, list));
    S.day().kana += items.length;
    new Session({ title: 'Práctica de ' + (script === 'hira' ? 'hiragana' : 'katakana'), items, mode: 'practice', back: '#/kana/' + script, retry: '#/kana/' + script }).render();
  },
  kanaTest: script => {
    const list = KANA_LIST[script]; const items = shuffle(list.filter(x => x.grp !== 'ext' || script === 'kata')).slice(0, 40).map((it, i) => G.kana(it, ['read', 'write', 'type', 'listen'][i % 4], list));
    S.day().kana += items.length;
    new Session({ title: 'Prueba completa de ' + (script === 'hira' ? 'hiragana' : 'katakana'), items, mode: 'exam', pass: 90, back: '#/kana/' + script, retry: '#/kana/' + script, onFinish: r => { const k = script + 'Best'; S.d.kana[k] = Math.max(S.d.kana[k] || 0, r.score); S.save(); } }).render();
  },
  kanjiQuiz: uid => { const ks = G.kanjiOfUnit(uid); const pool = JP.kanjiByCourse[JP.units[uid].course]; const items = shuffle(ks).slice(0, 15).map((k, i) => G.kanji(k, ['meaning', 'reading', 'char', 'type'][i % 4], pool) || G.kanji(k, 'meaning', pool)).filter(Boolean); new Session({ title: 'Kanji: ' + JP.units[uid].title, items, mode: 'practice', back: '#/kanji/' + JP.units[uid].course }).render(); },
  kanjiCards: uid => {
    const ks = G.kanjiOfUnit(uid);
    Views._cards = { words: shuffle(ks).map(k => ({ id: '__k' + k.c, kanji: k, word: k.c, jp: k.c, read: (k.on + ' / ' + k.kun), es: k.es, ex: k.w, exes: k.wes, em: '' })), i: 0, flipped: false, back: 'k' };
    Views.cardRender();
  },
  flip: () => { if (!Views._cards) return; Views._cards.flipped = !Views._cards.flipped; $('.flash').classList.toggle('flipped'); $('.card-grade').classList.toggle('hidden', !Views._cards.flipped); },
  cardGrade: st => {
    const c = Views._cards; const w = c.words[c.i]; if (!w) return;
    const key = w.kanji ? 'k:' + w.kanji.c : 'v:' + w.id; SRS.mark(key, st); S.day().cards++; S.addXP(1);
    c.i++; c.flipped = false; Views.cardRender();
  },
  deckQuiz: id => { const d = JP.deckById[id]; const items = shuffle(d.words).slice(0, 15).map((w, i) => G.vocab(w, ['meaning', 'reverse', 'listen', 'type', 'image'][i % 5], d.words) || G.vocab(w, 'meaning', d.words)).filter(Boolean); new Session({ title: 'Vocabulario: ' + d.title, items, mode: 'practice', back: '#/mazo/' + id, retry: '#/mazo/' + id }).render(); },
  deckQuizImg: id => { const d = JP.deckById[id]; const pool = d.words.filter(w => w.em).length >= 4 ? d.words : Object.values(JP.vocab); const items = shuffle(d.words.filter(w => w.em)).slice(0, 12).map(w => G.vocab(w, 'image', pool)).filter(Boolean); if (!items.length) return UI.toast('Este mazo no tiene imágenes.'); new Session({ title: 'Imágenes: ' + d.title, items, mode: 'practice', back: '#/mazo/' + id }).render(); },
  pointPractice: x => {
    const [id, mode] = x.split('|'); const p = JP.points[id]; const pool = G.examplesOf(JP.courses.find(c => c.id === p.course).units.flatMap(u => u.lessons.map(l => l.id)));
    const types = mode === 'order' ? ['order'] : ['fill', 'order', 'es2jp', 'jp2es', 'listen'];
    const items = []; for (let r = 0; r < 3; r++) shuffle(p.ex.filter(e => e.k !== 'v')).forEach((e, i) => { const q = G.fromEx(e, types[(i + r) % types.length], pool); if (q && items.length < 10 && !items.some(z => z.ex === e && z.type === q.type && z.title === q.title)) items.push(q); });
    if (!items.length) return UI.toast('Este punto no tiene ejemplos suficientes para ese ejercicio.');
    new Session({ title: richText(p.t).replace(/<[^>]+>/g, ''), items, mode: 'practice', back: '#/punto/' + id, retry: '#/punto/' + id }).render();
  },
  particleQuiz: () => UI.go('#/ejercicio/particles/all'),
  freeType: t => UI.go('#/ejercicio/' + t + '/' + ($('#pscope') ? $('#pscope').value : 'all')),
  redoErrors: () => {
    let items = UI.lastErrors && UI.lastErrors.length ? UI.lastErrors : [];
    if (!items.length) { // reconstruir a partir del registro de errores
      const pts = uniq(S.d.err.map(e => e.pt).filter(id => JP.points[id])).slice(0, 6);
      items = pts.flatMap(id => { const p = JP.points[id]; const pool = G.examplesOf([p.lesson]); return shuffle(p.ex.filter(e => e.k !== 'v')).slice(0, 2).map(e => G.fromEx(e, pick(['fill', 'order', 'jp2es'], 1)[0], pool) || G.fromEx(e, 'jp2es', pool)); }).filter(Boolean);
      const keys = uniq(S.d.err.map(e => e.k).filter(Boolean)).slice(0, 8);
      keys.forEach(k => { const allV = Object.values(JP.vocab); if (k.startsWith('v:') && JP.vocab[k.slice(2)]) items.push(G.vocab(JP.vocab[k.slice(2)], 'meaning', allV)); if (k.startsWith('k:') && JP.kanji[k.slice(2)]) items.push(G.kanji(JP.kanji[k.slice(2)], 'meaning', Object.values(JP.kanji))); });
      items = items.filter(Boolean);
    }
    if (!items.length) return UI.toast('No hay errores para practicar.');
    new Session({ title: 'Práctica de errores', items: items.map(q => Object.assign({}, q, { opts: q.opts && shuffle(q.opts), chunks: q.chunks && shuffle(q.chunks) })), mode: 'practice', back: '#/repaso' }).render();
  },
  soundQuiz: () => { const sets = 'つすずじゅふほしひちりらん'.split('').concat(['じゅ']); const list = KANA_LIST.hira.filter(x => 'つすずふほしひちりらんきくぎぐじぢづしゅちゅじゅ'.includes(x.k)); const items = pick(list, 15).map(it => G.kana(it, 'listen', list)); new Session({ title: 'Identificar sonidos', items, mode: 'practice', back: '#/pronunciacion' }).render(); },
  pairQuiz: () => {
    const items = shuffle(MIN_PAIRS).slice(0, 10).map(([a, ae, b, be]) => { const [w, we] = Math.random() < 0.5 ? [a, ae] : [b, be]; return { type: 'mcq', sec: 'Pronunciación', listen: true, audio: w, title: '¿Qué palabra has oído?', prompt: `<div class="listen-box"><button class="btn-audio big" data-a="say" data-x="${w}">🔊</button><button class="btn-audio" data-a="saySlow" data-x="${w}">🐢</button></div>`, opts: shuffle([[a, ae], [b, be]]).map(([k, e]) => ({ h: `<span class="jp">${k}</span> <small>${e}</small>`, v: k, why: k === w ? '' : `«${k}» (${kana2romaji(k)}) significa «${e}». Fíjate en la duración de las vocales y en la pausa de っ.` })), ans: w, c: w + ' (' + kana2romaji(w) + ')', q: '🔊 ' + w, expl: `<p><b>${w}</b> = ${kana2romaji(w)} («${we}»). ${a.length !== b.length ? 'La palabra con más moras dura un tiempo más: cada vocal larga y cada っ cuentan como una sílaba completa.' : ''}</p>` }; });
    new Session({ title: 'Pares mínimos', items, mode: 'practice', back: '#/pronunciacion' }).render();
  },
  shadowRun: () => {
    const lids = UI.allLessons().filter(l => UI.lessonUnlocked(l.id)).map(l => l.id); const exs = G.examplesOf(lids.length ? lids : JP.courses[0].units[1].lessons.map(l => l.id)).filter(e => normJP(kanaOf(e.jp)).length < 25);
    const e = pick(exs, 1)[0]; if (!e) return;
    $('#shadow-area').innerHTML = `<div class="ex">${C.ex(e)}</div><div class="row-btns"><button class="btn" data-a="shadowRun">Otra frase</button></div>`;
    TTS.speak(e.jp);
  },
  exportData: async () => {
    const txt = JSON.stringify(S.d);
    try { const b = new Blob([txt], { type: 'application/json' }); const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'progreso-japones-' + today() + '.json'; a.click(); } catch (e) { }
    try { await navigator.clipboard.writeText(txt); UI.toast('Copia del progreso copiada al portapapeles (y descargada si el navegador lo permite).', 4000); } catch (e) { UI.toast('Si no se ha descargado, usa «Copiar progreso».'); }
  },
  pasteData: () => { const t = $('#paste-in').value.trim(); if (!t) return UI.toast('Pega primero el texto del progreso.'); UI.importText(t); },
  resetData: async () => { if (await UI.ask('¿Seguro? Se borrará todo tu progreso de forma permanente.', 'Continuar', true) && await UI.ask('Última confirmación: esta acción no se puede deshacer.', 'Borrar todo', true)) { S.d = S.fresh(); S.save(true); UI.route(); UI.toast('Progreso borrado.'); } }
};

/* ======================= Arranque ======================= */
function boot() {
  S.load(); TTS.init(); UI.applyTheme();
  const flush = () => { if (S._t) S.save(true); if (window.Sync && Sync.timer) Sync.push(true); };
  addEventListener("pagehide", flush); document.addEventListener("visibilitychange", () => { if (document.hidden) flush(); });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', UI.applyTheme);
  document.addEventListener('click', e => {
    const el = e.target.closest('[data-a]'); if (!el) return;
    const fn = A[el.dataset.a]; if (!fn) return;
    if (el.tagName === 'A' && el.dataset.a === 'lockedMsg') e.preventDefault();
    fn(el.dataset.x);
  });
  document.addEventListener('change', e => {
    const el = e.target;
    if (el.dataset.set) { const k = el.dataset.set; S.d.set[k] = el.type === 'checkbox' ? el.checked : el.type === 'range' || k === 'goal' ? +el.value : el.value; S.save(); if (k === 'theme') UI.applyTheme(); if (k === 'rate') TTS.speak('はい'); UI.toast('Ajuste guardado.', 1200); }
    if (el.dataset.a2 === 'markSel' && el.value) { SRS.mark(el.dataset.x, el.value); UI.toast('Palabra marcada.'); UI.route(); }
  });
  document.addEventListener('keydown', e => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT' || e.target.tagName === 'TEXTAREA') return;
    const s = UI.sessionActive;
    if (s) { if (/^[1-6]$/.test(e.key) && s.cur.type === 'mcq' && !s.answered) s.answer(+e.key - 1); else if (e.key === 'Enter') { e.preventDefault(); s.answered ? s.next() : s.check(); } return; }
    if (Views._cards && location.hash.startsWith('#/tarjetas') || ($('.flash') && Views._cards)) { if (e.key === ' ') { e.preventDefault(); A.flip(); } if (Views._cards.flipped && ['1', '2', '3'].includes(e.key)) A.cardGrade(['review', 'learning', 'learned'][+e.key - 1]); }
    if (e.key === 'Escape') A.closeModal();
  });
  window.addEventListener('hashchange', UI.route);
  $('#menu-btn').addEventListener('click', () => $('#sidebar').classList.toggle('open'));
  $('#theme-btn').addEventListener('click', () => { const cur = document.documentElement.dataset.theme; S.d.set.theme = cur === 'dark' ? 'light' : 'dark'; S.save(); UI.applyTheme(); });
  // Tiempo de estudio: cuenta solo con la pestaña visible y actividad reciente
  let lastAct = Date.now(); ['pointerdown', 'keydown', 'scroll'].forEach(ev => addEventListener(ev, () => lastAct = Date.now(), { passive: true }));
  setInterval(() => { if (document.visibilityState === 'visible' && Date.now() - lastAct < 90000) { S.d.time += 10; S.day().sec += 10; S.save(); } }, 10000);
  addEventListener('beforeunload', () => S.save(true));
  UI.route(); UI.checkBadges(); Sync.init();
}
document.addEventListener('DOMContentLoaded', boot);
