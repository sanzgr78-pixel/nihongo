/* =========================================================================
   Generador de ejercicios y motor de sesiones (práctica, evaluación,
   exámenes y repaso). Todos los ejercicios se corrigen al instante con
   explicación del acierto y del error.
   ========================================================================= */
'use strict';
const ATTACH = new Set([...PARTICLE_SET, 'には', 'では', 'でも', 'だけ', 'しか', 'など', 'ぐらい', 'くらい', 'ごろ', 'までに', 'とか', 'し', 'けど', 'けれど', 'ほど', 'さえ', 'こそ', 'って', 'ずつ', 'ばかり', 'のに', 'ので', 'たち', 'へは', 'とも', 'すら', 'ぞ', 'わ', 'な', 'かな', 'かしら', 'っけ', 'よね', 'にも', 'からは', 'までは', 'とは', 'のは', 'への', 'との', 'での', 'からの', 'までの']);
const PUNCT = /^[。、？！…」』）!?,.]+$/;

const G = window.G = {
  /* Grupos de palabras para ordenar */
  chunks(jp) {
    const toks = tokensOf(jp).map(t => t.replace(/[{}]/g, '').replace(/[、。]$/, '')).filter(t => t && !/^[、。]+$/.test(t));
    const out = [];
    toks.forEach(t => {
      const k = kanaOf(t);
      if (out.length && (ATTACH.has(k) || PUNCT.test(k))) out[out.length - 1] += ' ' + t; else out.push(t);
    });
    // Signos de puntuación finales: van pegados
    while (out.length > 7) { // fusionar los grupos más cortos
      let bi = 0, bl = 1e9; for (let i = 0; i < out.length - 1; i++) { const l = kanaOf(out[i]).length + kanaOf(out[i + 1]).length; if (l < bl) { bl = l; bi = i; } }
      out.splice(bi, 2, out[bi] + ' ' + out[bi + 1]);
    }
    return out;
  },
  /* Orden alternativo válido: los grupos que terminan en partícula de caso pueden moverse
     antes del predicado; el resto debe ir seguido de lo mismo que en el original. */
  orderOk(got, want) {
    if (got.length !== want.length) return false;
    if (got.join('|') === want.join('|')) return true;
    const FLEX = /(は|が|を|に|へ|で|から|まで|も|には|では|にも|とも)$/;
    const flex = c => FLEX.test(kanaOf(c)) && !/^(の|と|や|か)$/.test(kanaOf(c));
    let last = -1; want.forEach((c, i) => { if (flex(c)) last = i; });
    const tail = want.slice(last + 1);
    if (got.slice(got.length - tail.length).join('|') !== tail.join('|')) return false;
    if ([...got].sort().join('|') !== [...want].sort().join('|')) return false;
    for (let i = 0; i < got.length - tail.length; i++) {
      if (flex(got[i])) continue;
      const wi = want.indexOf(got[i]); if (got[i + 1] !== want[wi + 1]) return false;
    }
    return true;
  },
  focusOf(jp) { const m = jp.match(/\{([^}]*)\}/); return m ? m[1] : null; },
  ptInfo(pt) { const p = JP.points[pt]; if (!p) return ''; return `<b>${richText(p.t).replace(/<\/?p>/g, '')}</b>${p.why ? ' — ' + richText(p.why).replace(/<\/?p>/g, '') : ''}`; },
  exHTML(e, o = {}) { return `<div class="jp-big">${rubyHTML(e.jp, o)}</div>` + (S.d.set.romaji && !o.noRomaji ? `<div class="romaji">${esc(romajiOf(e.jp))}</div>` : ''); },

  /* Ejercicios a partir de un ejemplo gramatical */
  fromEx(e, type, pool, sec) {
    const p = JP.points[e.pt]; const base = { pt: e.pt, sec: sec || 'Gramática', audio: e.jp, ex: e };
    const others = pool.filter(x => x.es !== e.es && normJP(x.jp) !== normJP(e.jp));
    if (type === 'order') {
      const ch = G.chunks(e.jp); if (ch.length < 3) return null;
      let sh = shuffle(ch); let tries = 0; while (sh.join() === ch.join() && tries++ < 5) sh = shuffle(ch);
      return Object.assign(base, { type: 'order', title: 'Ordena las palabras para formar la frase', prompt: `<div class="es-prompt">«${esc(e.es)}»</div>`, chunks: sh, ans: ch, c: plainJP(e.jp), q: 'Ordenar: ' + e.es,
        expl: `<div class="jp-ans">${rubyHTML(e.jp)}</div><div class="romaji">${esc(romajiOf(e.jp))}</div><p>${G.ptInfo(e.pt)}</p><p class="muted">Recuerda: en japonés el verbo (o です) va al final y cada partícula va detrás de la palabra que marca.</p>` });
    }
    if (type === 'fill') {
      const f = G.focusOf(e.jp); if (!f) return null;
      const fk = kanaOf(f), fp = plainJP(f);
      let dis;
      if (PARTICLES[fk] || PARTICLE_SET.includes(fk)) {
        const conf = { 'は': ['が', 'を', 'も'], 'が': ['は', 'を', 'に'], 'を': ['が', 'に', 'で'], 'に': ['で', 'へ', 'を'], 'で': ['に', 'を', 'へ'], 'へ': ['を', 'で', 'に'], 'と': ['や', 'も', 'の'], 'や': ['と', 'か', 'も'], 'も': ['は', 'が', 'と'], 'の': ['が', 'と', 'に'], 'か': ['ね', 'よ', 'の'], 'ね': ['よ', 'か', 'の'], 'よ': ['ね', 'か', 'の'], 'から': ['まで', 'で', 'に'], 'まで': ['から', 'までに', 'に'], 'より': ['ほど', 'から', 'の'] };
        dis = (conf[fk] || shuffle(PARTICLE_SET.filter(x => x !== fk))).slice(0, 3);
      } else {
        dis = uniq(others.map(x => G.focusOf(x.jp)).filter(Boolean).map(plainJP).filter(x => x !== fp && x.length <= fp.length + 6)).slice(0, 40);
        dis = pick(dis, 3);
        if (dis.length < 2) return null;
      }
      const opts = shuffle([fp, ...dis]).map(v => ({ h: `<span class="jp">${esc(v)}</span>`, v, why: PARTICLES[toHira(v)] ? `«${v}» ${PARTICLES[toHira(v)]}.` : '' }));
      return Object.assign(base, { type: 'mcq', title: PARTICLES[fk] ? 'Elige la partícula correcta' : 'Completa la frase', prompt: `<div class="jp-big">${rubyHTML(e.jp, { blank: true })}</div><div class="es-hint">${esc(e.es)}</div>`, opts, ans: fp, c: plainJP(e.jp), q: plainJP(e.jp.replace(/\{[^}]*\}/, '＿')),
        expl: `<div class="jp-ans">${rubyHTML(e.jp)}</div><div class="romaji">${esc(romajiOf(e.jp))}</div>${PARTICLES[fk] ? `<p>«${fp}» ${PARTICLES[fk]}.</p>` : ''}<p>${G.ptInfo(e.pt)}</p>` });
    }
    if (type === 'jp2es' || type === 'listen') {
      const dis = pick(uniq(others, x => x.es), 3); if (dis.length < 2) return null;
      const opts = shuffle([e, ...dis]).map(x => ({ h: esc(x.es), v: x.es, why: x === e ? '' : `Esta opción traduce otra frase: ${plainJP(x.jp)}` }));
      const listen = type === 'listen';
      return Object.assign(base, { type: 'mcq', listen, sec: listen ? 'Comprensión auditiva' : base.sec, title: listen ? 'Escucha y elige el significado' : '¿Qué significa?', prompt: listen ? `<div class="listen-box"><button class="btn-audio big" data-a="say" data-x="${esc(e.jp)}">🔊</button><button class="btn-audio" data-a="saySlow" data-x="${esc(e.jp)}" title="Lento">🐢</button></div>` : G.exHTML(e), opts, ans: e.es, c: e.es, q: plainJP(e.jp),
        expl: `<div class="jp-ans">${rubyHTML(e.jp)}</div><div class="romaji">${esc(romajiOf(e.jp))}</div><p>«${esc(e.es)}»</p><p>${G.ptInfo(e.pt)}</p>` });
    }
    if (type === 'es2jp') {
      const dis = pick(uniq(others, x => plainJP(x.jp)), 3); if (dis.length < 2) return null;
      const opts = shuffle([e, ...dis]).map(x => ({ h: `<span class="jp">${rubyHTML(x.jp)}</span>`, v: plainJP(x.jp), why: x === e ? '' : `Esa frase significa: «${x.es}».` }));
      return Object.assign(base, { type: 'mcq', title: 'Elige la traducción al japonés', prompt: `<div class="es-prompt">«${esc(e.es)}»</div>`, opts, ans: plainJP(e.jp), c: plainJP(e.jp), q: e.es,
        expl: `<div class="jp-ans">${rubyHTML(e.jp)}</div><div class="romaji">${esc(romajiOf(e.jp))}</div><p>${G.ptInfo(e.pt)}</p>` });
    }
    if (type === 'dictation') {
      const k = kanaOf(e.jp); if (normJP(k).length > 14) return null;
      return Object.assign(base, { type: 'type', sec: 'Comprensión auditiva', title: 'Dictado: escribe en kana lo que oyes', prompt: `<div class="listen-box"><button class="btn-audio big" data-a="say" data-x="${esc(e.jp)}">🔊</button><button class="btn-audio" data-a="saySlow" data-x="${esc(e.jp)}">🐢</button></div><div class="es-hint">${esc(e.es)}</div>`, ans: [k], c: k, q: 'Dictado: ' + e.es,
        expl: `<div class="jp-ans">${rubyHTML(e.jp)}</div><div class="romaji">${esc(romajiOf(e.jp))}</div><p class="muted">La partícula は se escribe は aunque suene «wa»; を suena «o».</p>` });
    }
    return null;
  },

  /* Pregunta redactada a mano en la lección: [enunciado, opciones, índice correcto, explicación, (explicaciones por opción)] */
  fromQuiz(qz, lessonId, sec) {
    const [q, opts, ci, ex, whys] = qz; const l = JP.lessons[lessonId];
    const o = opts.map((t, i) => ({ h: /[぀-ヿ一-鿿]/.test(t) ? `<span class="jp">${rubyHTML(t, { tokens: false })}</span>` : esc(t), v: String(i), why: whys && whys[i] ? whys[i] : '' }));
    return { type: 'mcq', sec: sec || 'Gramática', title: 'Pregunta', prompt: `<div class="q-text">${richText(q)}</div>`, opts: shuffle(o), ans: String(ci), c: plainJP(opts[ci]), q: plainJP(q), pt: l && l.pts && l.pts[0] ? (qz[5] != null ? l.pts[qz[5]].id : null) : null, lesson: lessonId,
      expl: `<p><b>Respuesta:</b> <span class="jp">${rubyHTML(opts[ci], { tokens: false })}</span></p>${richText(ex)}` };
  },

  /* Vocabulario */
  vocab(v, type, pool) {
    const others = pool.filter(x => x.id !== v.id && x.es !== v.es && x.word !== v.word);
    const key = 'v:' + v.id, sec = 'Vocabulario';
    const card = `<div class="jp-big">${rubyHTML(v.jp)}</div>` + (S.d.set.romaji ? `<div class="romaji">${esc(kana2romaji(v.read))}</div>` : '');
    const expl = `<div class="jp-ans">${rubyHTML(v.jp)} <span class="muted">(${esc(v.read)} · ${esc(kana2romaji(v.read))})</span></div><p>= ${esc(v.es)}</p>` + (v.ex ? `<p class="ex-line">${rubyHTML(v.ex)} — <i>${esc(v.exes)}</i></p>` : '');
    if (type === 'meaning') {
      const dis = pick(uniq(others, x => x.es), 3); if (dis.length < 2) return null;
      return { type: 'mcq', sec, key, title: '¿Qué significa?', prompt: card, audio: v.word, opts: shuffle([v, ...dis]).map(x => ({ h: esc(x.es), v: x.es, why: x === v ? '' : `«${x.es}» se dice ${x.word} (${x.read}).` })), ans: v.es, c: v.es, q: v.word, expl };
    }
    if (type === 'reverse') {
      const dis = pick(uniq(others, x => x.word), 3); if (dis.length < 2) return null;
      return { type: 'mcq', sec, key, title: '¿Cómo se dice en japonés?', prompt: `<div class="es-prompt">${v.em ? `<span class="emoji">${v.em}</span> ` : ''}${esc(v.es)}</div>`, audio: v.word, opts: shuffle([v, ...dis]).map(x => ({ h: `<span class="jp">${rubyHTML(x.jp)}</span>`, v: x.word, why: x === v ? '' : `${x.word} significa «${x.es}».` })), ans: v.word, c: v.word, q: v.es, expl };
    }
    if (type === 'image') {
      const withEm = others.filter(x => x.em && x.em !== v.em); if (!v.em || withEm.length < 3) return null;
      const dis = pick(uniq(withEm, x => x.em), 3);
      return { type: 'mcq', sec, key, title: 'Asocia la palabra con su imagen', prompt: card, audio: v.word, grid: true, opts: shuffle([v, ...dis]).map(x => ({ h: `<span class="emoji-opt">${x.em}</span>`, v: x.em, why: x === v ? '' : `Esa imagen es ${x.word} (${x.es}).` })), ans: v.em, c: v.em + ' ' + v.es, q: v.word, expl };
    }
    if (type === 'type') {
      return { type: 'type', sec: 'Escritura', key, title: 'Escribe la lectura en kana (puedes teclear en rōmaji)', prompt: `<div class="es-prompt">${v.em ? `<span class="emoji">${v.em}</span> ` : ''}${esc(v.es)}</div>` + (v.word !== v.read ? `<div class="jp-big">${esc(v.word)}</div>` : ''), audio: v.word, ans: [v.read], c: v.read, q: v.es, expl };
    }
    if (type === 'listen') {
      const dis = pick(uniq(others, x => x.es), 3); if (dis.length < 2) return null;
      return { type: 'mcq', sec: 'Comprensión auditiva', key, listen: true, title: 'Escucha y elige el significado', prompt: `<div class="listen-box"><button class="btn-audio big" data-a="say" data-x="${esc(v.word)}">🔊</button><button class="btn-audio" data-a="saySlow" data-x="${esc(v.word)}">🐢</button></div>`, audio: v.word, opts: shuffle([v, ...dis]).map(x => ({ h: esc(x.es), v: x.es, why: x === v ? '' : `«${x.es}» es ${x.word} (${x.read}).` })), ans: v.es, c: v.es, q: v.word, expl };
    }
    return null;
  },

  /* Kanji */
  kanji(k, type, pool) {
    const key = 'k:' + k.c, sec = 'Kanji';
    const wr = k.w ? kanaOf(k.w) : '';
    const others = pool.filter(x => x.c !== k.c && x.es !== k.es && !(x.w && k.w && kanaOf(x.w) === wr));
    const expl = `<div class="kanji-ans"><span class="kanji-xl">${k.c}</span><div><b>${esc(k.es)}</b><br><span class="muted">On: ${esc(k.on || '—')} · Kun: ${esc(k.kun || '—')}</span>${k.w ? `<br>${rubyHTML(k.w)} = ${esc(k.wes)}` : ''}</div></div>`;
    if (type === 'meaning') {
      const dis = pick(uniq(others, x => x.es), 3);
      return { type: 'mcq', sec, key, title: '¿Qué significa este kanji?', prompt: `<div class="kanji-xl">${k.c}</div>`, opts: shuffle([k, ...dis]).map(x => ({ h: esc(x.es), v: x.c, why: x === k ? '' : `«${x.es}» es ${x.c}.` })), ans: k.c, c: k.es, q: k.c, expl };
    }
    if (type === 'char') {
      const dis = pick(others, 3);
      return { type: 'mcq', sec, key, title: '¿Qué kanji significa…?', prompt: `<div class="es-prompt">${esc(k.es)}</div>`, grid: true, opts: shuffle([k, ...dis]).map(x => ({ h: `<span class="kanji-opt">${x.c}</span>`, v: x.c, why: x === k ? '' : `${x.c} significa «${x.es}».` })), ans: k.c, c: k.c, q: k.es, expl };
    }
    if (type === 'reading' && k.w) {
      const w = plainJP(k.w);
      const dis = pick(uniq(others.filter(x => x.w), x => kanaOf(x.w)), 3).map(x => kanaOf(x.w));
      if (dis.length < 2) return null;
      return { type: 'mcq', sec, key, title: '¿Cómo se lee esta palabra?', prompt: `<div class="jp-big">${esc(w)}</div><div class="es-hint">${esc(k.wes)}</div>`, audio: w, opts: shuffle([wr, ...dis]).map(x => ({ h: `<span class="jp">${esc(x)}</span>`, v: x, why: '' })), ans: wr, c: wr, q: w, expl };
    }
    if (type === 'type' && k.w) {
      const w = plainJP(k.w);
      return { type: 'type', sec: 'Escritura', key, title: 'Escribe la lectura en hiragana', prompt: `<div class="jp-big">${esc(w)}</div><div class="es-hint">${esc(k.wes)}</div>`, audio: w, ans: [wr], c: wr, q: w, expl };
    }
    return null;
  },

  /* Kana */
  kana(it, type, list) {
    const others = list.filter(x => x.k !== it.k);
    const key = 'h:' + it.k, sec = 'Kana';
    if (type === 'read') {
      // distractores parecidos en forma o sonido cuando es posible
      const sim = KANA_CONFUSE[it.k] ? KANA_CONFUSE[it.k].split('').map(c => list.find(x => x.k === c)).filter(Boolean) : [];
      const dis = uniq([...sim, ...pick(others, 6)], x => x.r).filter(x => x.r !== it.r).slice(0, 3);
      return { type: 'mcq', sec, key, title: '¿Cómo se lee?', prompt: `<div class="kana-xl">${it.k}</div>`, audio: it.k, opts: shuffle([it, ...dis]).map(x => ({ h: esc(x.r), v: x.r, why: x === it ? '' : `«${x.r}» se escribe ${x.k}.` })), ans: it.r, c: it.r, q: it.k, expl: `<div class="kana-ans"><span class="kana-xl sm">${it.k}</span> = <b>${it.r}</b></div>` };
    }
    if (type === 'write') {
      const sim = KANA_CONFUSE[it.k] ? KANA_CONFUSE[it.k].split('').map(c => list.find(x => x.k === c)).filter(Boolean) : [];
      const dis = uniq([...sim, ...pick(others, 6)], x => x.k).filter(x => x.r !== it.r).slice(0, 3);
      return { type: 'mcq', sec, key, grid: true, title: '¿Qué carácter es…?', prompt: `<div class="es-prompt big">${esc(it.r)}</div>`, audio: it.k, opts: shuffle([it, ...dis]).map(x => ({ h: `<span class="kana-opt">${x.k}</span>`, v: x.k, why: x === it ? '' : `${x.k} se lee «${x.r}».` })), ans: it.k, c: it.k, q: it.r, expl: `<div class="kana-ans"><span class="kana-xl sm">${it.k}</span> = <b>${it.r}</b></div>` };
    }
    if (type === 'listen') {
      const sim = KANA_CONFUSE[it.k] ? KANA_CONFUSE[it.k].split('').map(c => list.find(x => x.k === c)).filter(Boolean) : [];
      const dis = uniq([...sim, ...pick(others, 6)], x => x.k).filter(x => x.r !== it.r).slice(0, 3);
      return { type: 'mcq', sec: 'Pronunciación', key, listen: true, grid: true, title: 'Escucha: ¿qué sonido es?', prompt: `<div class="listen-box"><button class="btn-audio big" data-a="say" data-x="${esc(it.k)}">🔊</button><button class="btn-audio" data-a="saySlow" data-x="${esc(it.k)}">🐢</button></div>`, audio: it.k, opts: shuffle([it, ...dis]).map(x => ({ h: `<span class="kana-opt">${x.k}</span>`, v: x.k, why: x === it ? '' : `${x.k} se lee «${x.r}».` })), ans: it.k, c: it.k + ' (' + it.r + ')', q: '🔊 ' + it.r, expl: `<div class="kana-ans"><span class="kana-xl sm">${it.k}</span> = <b>${it.r}</b></div>` };
    }
    if (type === 'type') {
      return { type: 'type', sec, key, romajiAnswer: true, title: 'Escribe la lectura en rōmaji', prompt: `<div class="kana-xl">${it.k}</div>`, audio: it.k, ans: [it.r], c: it.r, q: it.k, expl: `<div class="kana-ans"><span class="kana-xl sm">${it.k}</span> = <b>${it.r}</b></div>` };
    }
  },

  /* Ejemplos disponibles para un conjunto de lecciones */
  examplesOf(lessonIds) { const out = []; lessonIds.forEach(id => { const l = JP.lessons[id]; (l.pts || []).forEach(p => p.ex.forEach(e => { if (e.k !== 'v') out.push(e); })); }); return out; },
  vocabOfUnit(uid) { return JP.decks.filter(d => d.unit === uid).flatMap(d => d.words); },
  kanjiOfUnit(uid) {
    const u = JP.units[uid]; const c = JP.courses.find(x => x.id === u.course); const list = JP.kanjiByCourse[u.course] || [];
    const n = c.units.filter(x => !x.noKanji).length; const idx = c.units.filter(x => !x.noKanji).indexOf(u); if (idx < 0) return [];
    const per = Math.ceil(list.length / n); return list.slice(idx * per, idx * per + per);
  },
  /* Nivel de dificultad adaptativo: 0 fácil, 1 normal, 2 difícil */
  level() { const a = S.accuracy(); if (a == null) return 1; return a > 0.85 ? 2 : a < 0.6 ? 0 : 1; },

  /* Práctica de una lección: enseñar → practicar */
  lessonPractice(lid, n = 12) {
    const l = JP.lessons[lid]; const pool = G.examplesOf(JP.courses.find(c => c.id === l.course).units.flatMap(u => u.lessons.map(x => x.id)));
    const exs = G.examplesOf([lid]); const lv = G.level();
    const types = lv === 0 ? ['jp2es', 'fill', 'jp2es', 'es2jp', 'listen', 'order'] : lv === 2 ? ['order', 'fill', 'es2jp', 'order', 'listen', 'jp2es', 'dictation'] : ['fill', 'jp2es', 'order', 'es2jp', 'listen', 'order'];
    const out = []; let i = 0;
    const order = shuffle(exs);
    for (let round = 0; round < 4 && out.length < n; round++) for (const e of order) {
      if (out.length >= n) break;
      const t = types[(i++ + round) % types.length];
      const q = G.fromEx(e, t, pool) || G.fromEx(e, 'jp2es', pool) || G.fromEx(e, 'fill', pool);
      if (q && !out.some(x => x.ex === e && x.type === q.type && x.title === q.title)) out.push(q);
    }
    // vocabulario de la unidad (un par de preguntas)
    const voc = G.vocabOfUnit(l.unit); if (voc.length > 4) pick(voc, 2).forEach(v => { const q = G.vocab(v, pick(['meaning', 'reverse', 'image'], 1)[0], voc) || G.vocab(v, 'meaning', voc); if (q) out.push(q); });
    return shuffle(out);
  },
  /* Evaluación de la lección: preguntas redactadas + producción */
  lessonEval(lid) {
    const l = JP.lessons[lid]; const pool = G.examplesOf(JP.courses.find(c => c.id === l.course).units.flatMap(u => u.lessons.map(x => x.id)));
    const out = (l.quiz || []).map(q => G.fromQuiz(q, lid));
    const exs = shuffle(G.examplesOf([lid]));
    const want = Math.max(6, 12 - out.length); const types = ['order', 'fill', 'es2jp', 'jp2es', 'listen'];
    exs.forEach((e, i) => { if (out.length >= (l.quiz || []).length + want) return; const q = G.fromEx(e, types[i % types.length], pool) || G.fromEx(e, 'jp2es', pool); if (q) out.push(q); });
    return shuffle(out);
  },
  /* Examen de unidad (sobre 100) */
  unitExam(uid) {
    const u = JP.units[uid]; const lids = u.lessons.map(l => l.id); const c = JP.courses.find(x => x.id === u.course);
    const pool = G.examplesOf(c.units.flatMap(x => x.lessons.map(l => l.id)));
    const exs = shuffle(G.examplesOf(lids)); const out = [];
    const quiz = shuffle(u.lessons.flatMap(l => (l.quiz || []).map(q => G.fromQuiz(q, l.id))));
    out.push(...quiz.slice(0, 7));
    const plan = [['jp2es', 3, 'Traducción'], ['es2jp', 3, 'Traducción'], ['order', 3, 'Gramática'], ['fill', 3, 'Gramática'], ['listen', 2, 'Comprensión auditiva']];
    let k = 0;
    plan.forEach(([t, n, sec]) => { let got = 0; for (let j = 0; j < exs.length && got < n; j++) { const e = exs[(k + j) % exs.length]; const q = G.fromEx(e, t, pool, sec); if (q && !out.some(x => x.ex === e && x.type === q.type)) { out.push(q); got++; } } k += n; });
    const voc = G.vocabOfUnit(uid); const vpool = voc.length > 6 ? voc : JP.decks.filter(d => d.course === u.course).flatMap(d => d.words);
    if (vpool.length > 4) { pick(vpool, 3).forEach((v, i) => { const q = G.vocab(v, ['meaning', 'reverse', 'image'][i], vpool) || G.vocab(v, 'meaning', vpool); if (q) out.push(q); }); pick(vpool, 2).forEach(v => { const q = G.vocab(v, 'type', vpool); if (q) out.push(q); }); }
    const kj = G.kanjiOfUnit(uid); const kpool = JP.kanjiByCourse[u.course] || [];
    if (kj.length) pick(kj, 3).forEach((k2, i) => { const q = G.kanji(k2, ['meaning', 'reading', 'type'][i], kpool) || G.kanji(k2, 'meaning', kpool); if (q) out.push(q); });
    const rd = JP.readings[uid]; if (rd) out.push(...G.reading(rd));
    return out;
  },
  /* Comprensión lectora */
  reading(rd) {
    const text = `<div class="reading-text">${rd.jp.map(s => `<p>${rubyHTML(s)}</p>`).join('')}</div>`;
    return rd.q.map(([q, opts, ci, ex]) => ({ type: 'mcq', sec: 'Comprensión lectora', title: rd.t, prompt: text + `<div class="q-text">${richText(q)}</div>`, opts: shuffle(opts.map((t, i) => ({ h: /[぀-ヿ一-鿿]/.test(t) ? `<span class="jp">${rubyHTML(t, { tokens: false })}</span>` : esc(t), v: String(i) }))), ans: String(ci), c: plainJP(opts[ci]), q: rd.t + ': ' + plainJP(q), expl: richText(ex) + `<details><summary>Traducción del texto</summary><p>${esc(rd.es)}</p></details>`, audio: rd.jp.map(plainJP).join('') }));
  },
  courseExam(cid, n = 40) {
    const c = JP.courses.find(x => x.id === cid); let all = [];
    c.units.forEach(u => { if (u.lessons.some(l => l.pts && l.pts.length)) all.push(...shuffle(G.unitExam(u.id)).slice(0, Math.ceil(n / c.units.length) + 2)); });
    return shuffle(all).slice(0, n);
  },
  globalExam(n = 60) {
    const cs = JP.courses.filter(c => c.units.some(u => u.lessons.some(l => l.pts && l.pts.length)));
    let all = []; cs.forEach(c => all.push(...G.courseExam(c.id, Math.ceil(n / cs.length))));
    return shuffle(all).slice(0, n);
  },

  /* Repaso inteligente: prioriza tarjetas vencidas, puntos con más fallos y lecciones con menor nota */
  reviewQueue() {
    const items = [];
    // 1. puntos gramaticales débiles o vencidos
    const pts = Object.keys(S.d.pts).filter(id => JP.points[id]).map(id => { const s = S.d.pts[id]; const tot = s.ok + s.ko; return { id, w: (s.ko + 1) / (tot + 2) + (SRS.isDue('g:' + id) ? 0.4 : 0) }; }).sort((a, b) => b.w - a.w);
    // 2. lecciones con menor nota
    const weakLessons = Object.keys(S.d.lessons).filter(id => JP.lessons[id] && S.d.lessons[id].best != null).sort((a, b) => S.d.lessons[a].best - S.d.lessons[b].best).slice(0, 3);
    const ptIds = uniq([...pts.slice(0, 8).map(x => x.id), ...weakLessons.flatMap(l => (JP.lessons[l].pts || []).map(p => p.id))]);
    const dueV = SRS.due('v:').map(k => JP.vocab[k.slice(2)]).filter(Boolean);
    const dueK = SRS.due('k:').map(k => JP.kanji[k.slice(2)]).filter(Boolean);
    const dueH = SRS.due('h:').map(k => [...KANA_LIST.hira, ...KANA_LIST.kata].find(x => x.k === k.slice(2))).filter(Boolean);
    return { ptIds, dueV, dueK, dueH };
  },
  reviewGenerator() {
    const rq = G.reviewQueue(); const seenV = new Set(); let i = 0;
    const allEx = rq.ptIds.flatMap(id => JP.points[id].ex.filter(e => e.k !== 'v'));
    const coursePool = id => G.examplesOf(JP.courses.find(c => c.id === JP.points[id].course).units.flatMap(u => u.lessons.map(l => l.id)));
    const allV = Object.values(JP.vocab); const allK = Object.values(JP.kanji);
    const tasks = [];
    rq.dueV.forEach(v => tasks.push(() => G.vocab(v, pick(['meaning', 'reverse', 'listen', 'type', 'image'], 1)[0], allV) || G.vocab(v, 'meaning', allV)));
    rq.dueK.forEach(k => tasks.push(() => G.kanji(k, pick(['meaning', 'reading', 'char'], 1)[0], JP.kanjiByCourse[k.course]) || G.kanji(k, 'meaning', allK)));
    rq.dueH.forEach(h => tasks.push(() => G.kana(h, pick(['read', 'write', 'listen'], 1)[0], /[゠-ヿ]/.test(h.k) ? KANA_LIST.kata : KANA_LIST.hira)));
    shuffle(allEx).forEach(e => tasks.push(() => G.fromEx(e, pick(['fill', 'order', 'jp2es', 'es2jp', 'listen'], 1)[0], coursePool(e.pt)) || G.fromEx(e, 'jp2es', coursePool(e.pt))));
    // Intercalar tipos
    const mixed = []; const a = tasks.filter((_, j) => j < rq.dueV.length + rq.dueK.length + rq.dueH.length), b = tasks.slice(a.length);
    while (a.length || b.length) { if (a.length) mixed.push(a.shift()); if (a.length) mixed.push(a.shift()); if (b.length) mixed.push(b.shift()); }
    // Si no hay nada pendiente, repasar lo último estudiado
    if (!mixed.length) {
      const done = Object.keys(S.d.lessons).filter(id => JP.lessons[id]);
      const lids = done.length ? done : JP.courses[0].units[1] ? JP.courses[0].units[1].lessons.map(l => l.id) : [];
      shuffle(G.examplesOf(lids)).forEach(e => mixed.push(() => G.fromEx(e, pick(['fill', 'order', 'jp2es', 'listen'], 1)[0], G.examplesOf(lids)) || G.fromEx(e, 'jp2es', G.examplesOf(lids))));
    }
    return () => { while (i < mixed.length) { const q = mixed[i++](); if (q) return q; } return null; };
  }
};
/* Kana fáciles de confundir (forma o sonido) */
const KANA_CONFUSE = {
  'あ': 'おめぬ', 'お': 'あむ', 'め': 'ぬあ', 'ぬ': 'めね', 'ね': 'れわぬ', 'れ': 'ねわ', 'わ': 'ねれ', 'さ': 'ちき', 'ち': 'さら', 'き': 'さ', 'い': 'り', 'り': 'い', 'は': 'ほけ', 'ほ': 'はま', 'ま': 'ほも', 'る': 'ろ', 'ろ': 'るう', 'う': 'つら', 'つ': 'すう', 'す': 'つむ', 'し': 'ちひ', 'ひ': 'し', 'ふ': 'う', 'こ': 'に', 'に': 'こ', 'ぬ ': 'め', 'じ': 'ぢ', 'ず': 'づ',
  'シ': 'ツソン', 'ツ': 'シンソ', 'ソ': 'ンツ', 'ン': 'ソシ', 'ク': 'ケタワ', 'タ': 'クヌ', 'ワ': 'ウク', 'ウ': 'ワラ', 'ヌ': 'スメ', 'ス': 'ヌ', 'コ': 'ユロ', 'ユ': 'コ', 'チ': 'テ', 'テ': 'チ', 'ア': 'マヤ', 'マ': 'ア', 'ノ': 'メ', 'メ': 'ノヌ', 'ル': 'レ', 'レ': 'ル', 'ナ': 'メ', 'フ': 'ワヲ', 'ヲ': 'ラフ', 'ラ': 'ヲ'
};

/* ======================= Motor de sesiones ======================= */
class Session {
  /* opts: { title, items | gen(), mode:'practice'|'exam'|'review', timeLimit, onFinish(res), back } */
  constructor(opts) {
    this.o = opts; this.items = opts.items ? opts.items.slice() : []; this.i = 0; this.res = []; this.start = Date.now();
    this.requeued = new Set(); this.exam = opts.mode === 'exam';
    if (opts.gen) { const q = opts.gen(); if (q) this.items.push(q); }
  }
  get cur() { return this.items[this.i]; }
  total() { return this.o.gen ? null : this.items.length; }
  render() {
    const q = this.cur; if (!q) return this.finish();
    UI.sessionActive = this;
    const tot = this.total(); const pct = tot ? Math.round(this.i / tot * 100) : Math.min(100, (Date.now() - this.start) / 10 / (this.o.timeLimit || 600));
    const timer = this.o.timeLimit ? `<span class="timer" id="sess-timer"></span>` : '';
    let body = '';
    if (q.type === 'mcq') body = `<div class="opts ${q.grid ? 'grid' : ''}">${q.opts.map((o, j) => `<button class="opt" data-a="ans" data-x="${j}"><span class="key">${j + 1}</span>${o.h}</button>`).join('')}</div>`;
    else if (q.type === 'order') body = `<div class="order-target" id="ot"></div><div class="order-bank" id="ob">${q.chunks.map((c, j) => `<button class="chip" data-a="chip" data-x="${j}">${rubyHTML(c)}</button>`).join('')}</div><div class="sess-actions"><button class="btn ghost" data-a="orderReset">Borrar</button><button class="btn primary" data-a="check">Comprobar</button></div>`;
    else if (q.type === 'type') body = `<div class="type-wrap"><input id="tin" class="type-in" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${q.romajiAnswer ? 'rōmaji…' : 'escribe en rōmaji o kana…'}"><div class="type-preview muted" id="tprev"></div></div><div class="sess-actions"><button class="btn ghost" data-a="skip">No lo sé</button><button class="btn primary" data-a="check">Comprobar</button></div>`;
    UI.main(`<div class="session ${this.exam ? 'exam' : ''}">
      <div class="sess-head"><button class="icon-btn" data-a="quitSession" title="Salir">✕</button><div class="bar"><i style="width:${pct}%"></i></div><span class="count">${tot ? (this.i + 1) + ' / ' + tot : '#' + (this.i + 1)}</span>${timer}</div>
      <div class="q-card fade-in">
        <div class="q-meta"><span class="tag">${esc(q.sec || '')}</span><span class="q-title">${esc(q.title || '')}</span>${q.audio && !q.listen ? `<button class="btn-audio sm" data-a="say" data-x="${esc(q.audio)}" title="Escuchar">🔊</button>` : ''}</div>
        <div class="q-prompt">${q.prompt}</div>${body}
        <div id="fb"></div>
      </div></div>`);
    this.answered = false; this.picked = [];
    if (q.listen) setTimeout(() => TTS.speak(q.audio), 250);
    if (q.type === 'type') { const inp = $('#tin'); inp.focus(); inp.addEventListener('input', () => { if (!q.romajiAnswer) { const v = romaji2kana(inp.value); $('#tprev').textContent = v !== inp.value ? v : ''; } }); inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); this.answered ? this.next() : this.check(); } }); }
    if (this.o.timeLimit) this.tick();
  }
  tick() {
    clearInterval(this._tk); const el = () => $('#sess-timer');
    const up = () => { const left = Math.max(0, this.o.timeLimit - (Date.now() - this.start) / 1000); if (el()) el().textContent = '⏱ ' + Math.floor(left / 60) + ':' + String(Math.floor(left % 60)).padStart(2, '0'); };
    up(); this._tk = setInterval(up, 1000);
  }
  chip(j) {
    if (this.answered) return; const q = this.cur; const btn = $(`#ob [data-x="${j}"]`); if (!btn || btn.disabled) return;
    this.picked.push(j); btn.disabled = true;
    $('#ot').insertAdjacentHTML('beforeend', `<button class="chip in" data-a="unchip" data-x="${j}">${rubyHTML(q.chunks[j])}</button>`);
  }
  unchip(j) { if (this.answered) return; this.picked = this.picked.filter(x => x !== +j); $(`#ot [data-x="${j}"]`).remove(); $(`#ob [data-x="${j}"]`).disabled = false; }
  orderReset() { if (this.answered) return; this.picked = []; $('#ot').innerHTML = ''; $$('#ob .chip').forEach(b => b.disabled = false); }
  answer(j) { // MCQ
    if (this.answered) return; const q = this.cur; const o = q.opts[j]; if (!o) return;
    this.grade(o.v === q.ans, o.v, j);
  }
  check() {
    if (this.answered) return; const q = this.cur;
    if (q.type === 'order') {
      if (!this.picked.length) return UI.toast('Toca las palabras en orden.');
      const gotA = this.picked.map(j => plainJP(q.chunks[j])), wantA = q.ans.map(plainJP);
      const exact = gotA.join('') === wantA.join(''); const ok = exact || G.orderOk(gotA, wantA);
      this.altOrder = ok && !exact;
      this.grade(ok, gotA.join(''));
    } else if (q.type === 'type') {
      const raw = $('#tin').value.trim(); if (!raw) return;
      let ok;
      if (q.romajiAnswer) ok = q.ans.some(a => a === raw.toLowerCase().replace(/\s/g, '') || (a === 'wo' && raw.toLowerCase() === 'o') || (a === 'ji' && raw === 'zi') || (a === 'zu' && raw === 'du'));
      else { const v = normJP(romaji2kana(raw, true)); ok = q.ans.some(a => normJP(a) === v); }
      this.grade(ok, q.romajiAnswer ? raw : romaji2kana(raw, true));
    }
  }
  skip() { if (!this.answered) this.grade(false, '—'); }
  grade(ok, given, j) {
    const q = this.cur; this.answered = true; if (q.type !== 'order') this.altOrder = false;
    const first = !this.requeued.has(this.i);
    this.res.push({ q, ok, given, first });
    S.answer(ok, { pt: q.pt, key: q.key, q: q.q, a: given, c: q.c });
    if (ok && first && !this.exam) S.addXP(2);
    if (this.exam) { return this.next(); } // en examen: sin corrección inmediata
    if (q.type === 'mcq') {
      $$('.opt').forEach((b, k) => { b.disabled = true; if (q.opts[k].v === q.ans) b.classList.add('right'); });
      if (!ok && j != null) $$('.opt')[j].classList.add('wrong');
    }
    if (q.type === 'order') { $('#ot').classList.add(ok ? 'right' : 'wrong'); $$('#ob .chip').forEach(b => b.disabled = true); }
    if (q.type === 'type') { $('#tin').disabled = true; $('#tin').classList.add(ok ? 'right' : 'wrong'); }
    let why = '';
    if (!ok) {
      if (q.type === 'mcq' && j != null && q.opts[j].why) why = `<p class="err-why"><b>Tu error:</b> ${q.opts[j].why}</p>`;
      else if (q.type === 'order') {
        const want = q.ans.map(plainJP), got = this.picked.map(k => plainJP(q.chunks[k]));
        const pos = want.findIndex((w, k) => w !== got[k]);
        why = `<p class="err-why"><b>Tu error:</b> ${got.length < want.length && pos === -1 ? 'te faltaron palabras.' : `a partir de «${esc(got[pos] || '…')}» el orden no es correcto; ahí debía ir «${esc(want[pos])}».`}</p>`;
      } else if (q.type === 'type') why = `<p class="err-why"><b>Escribiste:</b> <span class="jp">${esc(given)}</span> · <b>Correcto:</b> <span class="jp">${esc(q.ans[0])}</span></p>`;
      // en práctica, se vuelve a preguntar al final
      if (this.o.mode !== 'exam' && !this.o.gen && !this.requeued.has(this.i) && this.items.length < 60) { const copy = Object.assign({}, q); if (copy.opts) copy.opts = shuffle(copy.opts); if (copy.chunks) copy.chunks = shuffle(copy.chunks); this.items.push(copy); this.requeued.add(this.items.length - 1); }
    }
    const fb = $('#fb');
    fb.innerHTML = `<div class="feedback ${ok ? 'ok' : 'ko'} slide-up">
      <div class="fb-head">${ok ? '✓ ¡Correcto!' : '✗ Incorrecto'}</div>${ok && this.altOrder ? `<p>Tu orden también es correcto. El orden más habitual es: <span class="jp">${esc(q.c)}</span></p>` : ''}
      ${!ok ? `<p><b>Respuesta correcta:</b> <span class="jp">${esc(q.c)}</span></p>` : ''}
      ${why}<div class="fb-expl">${q.expl || ''}</div>
      <div class="sess-actions">${q.audio ? `<button class="btn ghost" data-a="say" data-x="${esc(q.audio)}">🔊 Escuchar</button><button class="btn ghost" data-a="saySlow" data-x="${esc(q.audio)}">🐢 Lento</button>` : ''}<button class="btn primary" data-a="next" id="btn-next">Continuar ⏎</button></div></div>`;
    UI.sfx(ok);
    setTimeout(() => { const b = $('#btn-next'); if (b) b.focus({ preventScroll: true }); fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }, 50);
  }
  next() {
    this.i++;
    if (this.o.gen && this.i >= this.items.length) {
      const timeUp = this.o.timeLimit && (Date.now() - this.start) / 1000 >= this.o.timeLimit;
      if (!timeUp) { const q = this.o.gen(); if (q) this.items.push(q); }
    }
    if (this.i >= this.items.length) return this.finish();
    this.render(); window.scrollTo(0, 0);
  }
  finish() {
    clearInterval(this._tk); UI.sessionActive = null;
    const firsts = this.res.filter(r => r.first);
    const ok = firsts.filter(r => r.ok).length, n = firsts.length || 1;
    const score = Math.round(ok / n * 100);
    const r = { score, ok, n: firsts.length, errors: firsts.filter(r => !r.ok), secs: (Date.now() - this.start) / 1000 };
    if (this.o.onFinish) this.o.onFinish(r);
    const pass = this.o.pass;
    const errs = r.errors.map(e => `<div class="err-item"><div class="err-q"><span class="tag">${esc(e.q.sec || '')}</span> ${e.q.prompt}</div><p><b>Tu respuesta:</b> <span class="jp">${esc(e.given)}</span> · <b>Correcta:</b> <span class="jp">${esc(e.q.c)}</span></p><div class="fb-expl">${e.q.expl || ''}</div></div>`).join('');
    UI.main(`<div class="session-end fade-in">
      <div class="score-ring ${pass != null ? (score >= pass ? 'pass' : 'fail') : ''}" style="--p:${score}"><span>${score}</span><small>/100</small></div>
      <h2>${esc(this.o.title || 'Sesión terminada')}</h2>
      <p class="lead">${ok} de ${r.n} respuestas correctas · ${fmtTime(r.secs)}</p>
      ${pass != null ? `<p class="${score >= pass ? 'good' : 'bad'}">${score >= pass ? '✓ Superado. ' + (this.o.passMsg || '') : `Necesitas ${pass} puntos para superarlo. Repasa la teoría y vuelve a intentarlo.`}</p>` : ''}
      <div class="row-btns">${this.o.retry ? `<button class="btn" data-a="go" data-x="${this.o.retry}">↻ Repetir</button>` : ''}${r.errors.length ? `<button class="btn" data-a="redoErrors">Practicar mis errores</button>` : ''}<button class="btn primary" data-a="go" data-x="${this.o.back || '#/inicio'}">Continuar</button></div>
      ${r.errors.length ? `<h3 class="sec-title">Revisión de errores</h3><div class="err-list">${errs}</div>` : '<p class="good">¡Sin errores! 見事 (みごと)!</p>'}
    </div>`);
    UI.lastErrors = r.errors.map(e => e.q);
    UI.checkBadges();
  }
}
window.Session = Session;
