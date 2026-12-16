/* Sincronización del progreso entre dispositivos. Dos «proveedores»:
   · Claude: si la app se abre como artefacto de Claude (capacidad «db»). Automático, sin configuración.
   · Supabase: si js/config.js tiene la URL y la clave pública de un proyecto Supabase (ver SUPABASE.md).
     El alumno entra con su correo y contraseña en Ajustes; cada fila de la tabla «progress» solo la puede
     leer y escribir su dueño (Row Level Security).
   Abierta sin ninguno de los dos, la app guarda solo en este navegador. */
(function () {
  const BASE_KEY = 'nihongo-michi-sync', CHUNK = 250000;
  const SB_LIB = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.119.2/dist/umd/supabase.js';
  const lsGet = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { } };
  const escH = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const wait = ms => new Promise(r => setTimeout(r, ms));

  /* ---------- Proveedor: artefacto de Claude ---------- */
  const ClaudeDB = {
    name: 'tu cuenta de Claude',
    async connect() {
      const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]);
      if (!db || !user) return false;
      this.db = db; this.uid = await user.id(); return true;
    },
    path(n) { return 'data/users/' + this.uid + '/' + n; },
    async meta() { // null = sin respuesta fiable
      for (let t = 0; t < 3; t++) {
        const s = await this.db.doc(this.path('meta')).get();
        if (s.exists) return { exists: true, upd: s.data().upd, n: s.data().n };
        if (!(s.metadata && s.metadata.fromCache)) return { exists: false };
        await wait(1500);
      }
      return null;
    },
    async data(m) {
      const parts = [];
      for (let i = 0; i < m.n; i++) { const c = await this.db.doc(this.path('chunk' + i)).get(); if (!c.exists) throw new Error('falta un trozo'); parts.push(c.data().t); }
      return parts.join('');
    },
    async put(upd, txt) {
      const n = Math.max(1, Math.ceil(txt.length / CHUNK));
      for (let i = 0; i < n; i++) await this.db.doc(this.path('chunk' + i)).set({ t: txt.slice(i * CHUNK, (i + 1) * CHUNK) });
      await this.db.doc(this.path('meta')).set({ upd, n, v: 1 });
    }
  };

  /* ---------- Proveedor: Supabase ---------- */
  const SupaDB = {
    name: 'tu cuenta (Supabase)',
    configured() { const c = window.SUPABASE_CONFIG || {}; return !!(c.url && c.anonKey); },
    loadLib() {
      if (window.supabase && window.supabase.createClient) return Promise.resolve(true);
      return new Promise(res => { const s = document.createElement('script'); s.src = SB_LIB; s.onload = () => res(true); s.onerror = () => res(false); document.head.appendChild(s); });
    },
    async client() {
      if (this.sb) return this.sb;
      if (!(await this.loadLib())) throw new Error('No se pudo cargar Supabase (¿sin conexión?)');
      const c = window.SUPABASE_CONFIG;
      this.sb = window.supabase.createClient(c.url, c.anonKey, { auth: { persistSession: true, autoRefreshToken: true, storageKey: 'nihongo-michi-auth' } });
      return this.sb;
    },
    async connect() {
      const sb = await this.client();
      const { data } = await sb.auth.getSession();
      this.user = data.session ? data.session.user : null;
      return !!this.user;
    },
    async meta() {
      const { data, error } = await this.sb.from('progress').select('upd').eq('user_id', this.user.id).maybeSingle();
      if (error) throw error;
      return data ? { exists: true, upd: +data.upd } : { exists: false };
    },
    async data() {
      const { data, error } = await this.sb.from('progress').select('data').eq('user_id', this.user.id).single();
      if (error) throw error;
      return data.data;
    },
    async put(upd, txt) {
      const { error } = await this.sb.from('progress').upsert({ user_id: this.user.id, upd, data: txt, updated_at: new Date().toISOString() });
      if (error) throw error;
    }
  };

  const Sync = {
    p: null, ready: false, state: 'off', busy: false, again: false, timer: null, msg: '',
    base() { return +(lsGet(BASE_KEY) || 0); },
    setBase(u) { lsSet(BASE_KEY, String(u)); },
    async init() {
      document.addEventListener('visibilitychange', () => { if (!document.hidden && this.ready) this.pull(false); });
      document.addEventListener('click', e => { const b = e.target.closest('[data-s]'); if (b) { e.preventDefault(); this.act(b.dataset.s); } });
      document.addEventListener('submit', e => { if (e.target.id === 'sb-form') { e.preventDefault(); this.act('login'); } });
      if (window.claude && typeof claude.use === 'function') {
        this.state = 'connecting'; this.info();
        try { if (await ClaudeDB.connect()) { this.p = ClaudeDB; return this.pull(true); } } catch (e) { console.warn('sync', e); }
        this.state = 'off';
      }
      if (SupaDB.configured()) {
        try { if (await SupaDB.connect()) { this.p = SupaDB; return this.pull(true); } this.state = 'login'; }
        catch (e) { console.warn('sync', e); this.state = 'error'; this.msg = e.message || ''; }
      }
      this.info();
    },
    /* Lee la copia de la nube y decide cuál se queda. first = primera lectura de la sesión */
    async pull(first) {
      if (!this.p || this.busy) return;
      try {
        const m = await this.p.meta();
        if (!m) { this.state = 'error'; return this.info(); } // sin respuesta fiable: no se escribe nada
        const local = S.d, base = this.base();
        this.ready = true; this.state = 'ok';
        if (!m.exists) return this.push(true);
        if (m.upd === base) { if ((local.upd || 0) > base) this.push(true); else this.info(); return; }
        // La nube cambió desde la última sincronización (otro dispositivo) o este dispositivo nunca se sincronizó
        const remote = JSON.parse(await this.p.data(m));
        const localChanged = !base ? (local.xp || 0) > 0 : (local.upd || 0) > base;
        const takeRemote = !localChanged || (remote.xp || 0) >= (local.xp || 0);
        if (!takeRemote) return this.push(true);
        if (UI.sessionActive && !first) return this.info(); // no interrumpir una sesión en curso
        S.d = Object.assign(S.fresh(), remote); S.d.set = Object.assign(S.fresh().set, remote.set || {});
        this.setBase(m.upd); S.saveLocal();
        UI.applyTheme(); if (!UI.sessionActive) UI.route();
        if (!first || (local.xp || 0) > 0) UI.toast('Progreso actualizado desde tu otro dispositivo.');
        this.info();
      } catch (e) { console.warn('sync', e); this.state = 'error'; this.msg = e.message || ''; this.info(); }
    },
    /* Llamada en cada guardado; agrupa los cambios y sube una sola escritura cada vez */
    push(now) {
      if (!this.ready) return;
      clearTimeout(this.timer);
      if (!now) { this.timer = setTimeout(() => { this.timer = null; this.push(true); }, 2500); return; }
      if (this.busy) { this.again = true; return; }
      this.write();
    },
    async write() {
      this.busy = true; this.state = 'saving'; this.info();
      try {
        const upd = S.d.upd || Date.now();
        await this.p.put(upd, JSON.stringify(S.d));
        this.setBase(upd); this.state = 'ok';
      } catch (e) { console.warn('sync', e); this.state = 'error'; this.msg = e.message || ''; }
      this.busy = false; this.info();
      if (this.again) { this.again = false; this.push(true); }
    },
    /* Botones del panel de cuenta (Supabase) */
    async act(a) {
      const v = id => (document.getElementById(id) || {}).value || '';
      try {
        const sb = await SupaDB.client();
        if (a === 'login' || a === 'signup') {
          const email = v('sb-email').trim(), password = v('sb-pass');
          if (!email || password.length < 6) return this.note('Escribe tu correo y una contraseña de al menos 6 caracteres.');
          this.note(a === 'login' ? 'Entrando…' : 'Creando la cuenta…');
          const r = a === 'login' ? await sb.auth.signInWithPassword({ email, password }) : await sb.auth.signUp({ email, password });
          if (r.error) return this.note(this.err(r.error));
          if (!r.data.session) return this.note('Cuenta creada. Abre el correo de confirmación que te ha llegado y después pulsa «Entrar».');
          SupaDB.user = r.data.session.user; this.p = SupaDB; this.setBase(0);
          await this.pull(true);
        } else if (a === 'logout') {
          await sb.auth.signOut(); this.p = null; this.ready = false; this.state = 'login'; this.setBase(0); this.info();
          UI.toast('Sesión cerrada. Tu progreso sigue en este navegador.');
        } else if (a === 'now') { if (this.ready) this.push(true); else this.pull(false); }
      } catch (e) { this.note(e.message || 'Error de conexión.'); }
    },
    err(e) {
      const m = (e && e.message) || '';
      if (/Invalid login/i.test(m)) return 'Correo o contraseña incorrectos.';
      if (/not confirmed/i.test(m)) return 'Aún no has confirmado el correo: abre el enlace que te enviamos.';
      if (/already registered/i.test(m)) return 'Ese correo ya tiene cuenta: pulsa «Entrar».';
      return m || 'No se pudo completar.';
    },
    note(t) { const el = document.getElementById('sb-note'); if (el) el.textContent = t; },
    info() {
      const el = document.getElementById('sync-info'), panel = document.getElementById('sync-panel');
      const who = this.p ? this.p.name : 'tu cuenta';
      const t = {
        off: '', login: '', connecting: 'Conectando con tu cuenta…', saving: 'Guardando en ' + who + '…',
        error: 'No se pudo sincronizar ahora' + (this.msg ? ' (' + this.msg + ')' : '') + '; el progreso sigue guardado en este navegador y se reintentará.',
        ok: '✓ Progreso sincronizado con ' + who + ': ábrela en cualquier dispositivo y continuarás donde lo dejaste.'
      }[this.state];
      if (el) el.textContent = t || '';
      if (!panel) return;
      if (this.p === ClaudeDB || !SupaDB.configured()) { panel.innerHTML = ''; return; }
      if (this.p === SupaDB && SupaDB.user) {
        panel.innerHTML = `<p>Conectado como <b>${escH(SupaDB.user.email || '')}</b>.</p><div class="row-btns"><button class="btn sm" data-s="now">Sincronizar ahora</button><button class="btn sm ghost" data-s="logout">Cerrar sesión</button></div>`;
      } else if (!document.getElementById('sb-form')) {
        panel.innerHTML = `<form id="sb-form" class="sb-form"><p>Entra con tu cuenta para guardar el progreso en la nube y continuar en el PC, el móvil o la tableta. La primera vez, pulsa «Crear cuenta».</p>
          <label>Correo <input id="sb-email" type="email" autocomplete="username" inputmode="email"></label>
          <label>Contraseña <input id="sb-pass" type="password" autocomplete="current-password" minlength="6"></label>
          <div class="row-btns"><button class="btn primary" type="submit">Entrar</button><button class="btn" type="button" data-s="signup">Crear cuenta</button></div>
          <p class="muted" id="sb-note"></p></form>`;
      }
    }
  };
  window.Sync = Sync;
})();
