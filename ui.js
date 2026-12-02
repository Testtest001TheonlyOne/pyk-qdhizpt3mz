/* Pyko – Oberflächen-Bausteine: Icons, Maskottchen, Sound, Konfetti, Modals, Code-Darstellung, Editor, Tk-Fenster */
'use strict';
const P = window.P = {};

/* ---------- kleine Helfer ---------- */
P.$ = (s, r = document) => r.querySelector(s);
P.$$ = (s, r = document) => [...r.querySelectorAll(s)];
P.esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
P.shuffle = a => { const r = a.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
P.el = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
P.vibrate = p => { try { if (navigator.vibrate) navigator.vibrate(p); } catch (_) { } };

/* ---------- Icons ---------- */
const I = {
  fire: '<path d="M12.6 1.8c.7 3.4-1.7 5-1.7 7.6 0 1.5 1 2.6 2.4 2.6 1.6 0 2.5-1.3 2.3-3.2 2.6 2 4.2 4.8 4.2 7.7A7.8 7.8 0 0 1 12 23a7.8 7.8 0 0 1-7.8-7.1c-.2-3.6 2.1-6.2 4-8.4 1.9-2.1 3.6-3.6 4.4-5.7z"/><path fill="#ffd04a" d="M12.2 12.6c.3 1.8-1 2.6-1 4 0 .9.6 1.5 1.4 1.5.9 0 1.4-.7 1.3-1.8 1.4 1.1 2.2 2.4 2.2 3.6 0 2-1.8 3.5-4 3.5s-4-1.5-4-3.6c0-2 1.3-3.3 2.4-4.5.8-.9 1.5-1.7 1.7-2.7z"/>',
  gem: '<path d="M6.2 3h11.6l4.2 6.2L12 21.6 2 9.2z"/><path fill="#fff" opacity=".35" d="M6.2 3h11.6l-2.4 6.2H8.6z"/><path fill="#000" opacity=".12" d="M12 21.6l3.4-12.4H22z"/>',
  heart: '<path d="M12 21.2s-7.6-4.6-9.7-9.4C.8 8.4 2.9 4.4 6.7 4.4c2.2 0 3.7 1.2 5.3 3.1 1.6-1.9 3.1-3.1 5.3-3.1 3.8 0 5.9 4 4.4 7.4-2.1 4.8-9.7 9.4-9.7 9.4z"/><path fill="#fff" opacity=".35" d="M6.3 7.2c-1.5.2-2.4 1.4-2.3 2.8.1.6.9.6 1-.1.1-.8.6-1.4 1.4-1.6.7-.1.6-1.2-.1-1.1z"/>',
  star: '<path d="M12 2.3l3 6.2 6.7.9-4.9 4.7 1.3 6.7L12 17.5l-6.1 3.3 1.3-6.7-4.9-4.7 6.7-.9z"/>',
  code: '<path fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" d="M8 6.5L2.8 12 8 17.5M16 6.5l5.2 5.5-5.2 5.5M13.8 4l-3.6 16"/>',
  book: '<path d="M2.5 5.2C5.6 4 8.8 4.2 12 6.3c3.2-2.1 6.4-2.3 9.5-1.1v14c-3.1-1.2-6.3-1-9.5 1.1-3.2-2.1-6.4-2.3-9.5-1.1z"/><path fill="#fff" opacity=".35" d="M11.2 7.4v11.4c-2.3-1.3-4.8-1.7-7.3-1.1V6.2c2.5-.6 5 0 7.3 1.2z"/>',
  lock: '<path d="M7 10V7.5a5 5 0 0 1 10 0V10h.8c.7 0 1.2.5 1.2 1.2v8.6c0 .7-.5 1.2-1.2 1.2H6.2c-.7 0-1.2-.5-1.2-1.2v-8.6c0-.7.5-1.2 1.2-1.2zm2.4 0h5.2V7.5a2.6 2.6 0 0 0-5.2 0z"/>',
  check: '<path fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.5l5 5L19.5 7"/>',
  x: '<path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" d="M6 6l12 12M18 6L6 18"/>',
  play: '<path d="M7 4.6v14.8c0 .8.9 1.3 1.6.8l11.3-7.4c.6-.4.6-1.2 0-1.6L8.6 3.8C7.9 3.3 7 3.8 7 4.6z"/>',
  reset: '<path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3M4.5 4v4.5H9"/>',
  bulb: '<path d="M9 18.2h6v1.3a2.5 2.5 0 0 1-2.5 2.5h-1A2.5 2.5 0 0 1 9 19.5zM12 2a7 7 0 0 0-4 12.8V16.5h8v-1.7A7 7 0 0 0 12 2z"/>',
  home: '<path d="M3 11.2L12 3.5l9 7.7v9.3c0 .8-.6 1.5-1.4 1.5H15v-6.6H9V22H4.4c-.8 0-1.4-.7-1.4-1.5z"/>',
  dumbbell: '<path d="M1.5 10h2V7.5c0-.8.6-1.5 1.4-1.5h1.7c.8 0 1.4.7 1.4 1.5V11h7.9V7.5c0-.8.6-1.5 1.4-1.5h1.6c.8 0 1.5.7 1.5 1.5V10h2v4h-2v2.5c0 .8-.7 1.5-1.5 1.5h-1.6c-.8 0-1.4-.7-1.4-1.5V13H8v3.5c0 .8-.6 1.5-1.4 1.5H4.9c-.8 0-1.4-.7-1.4-1.5V14h-2z"/>',
  list: '<rect x="2.5" y="3" width="19" height="18" rx="3.5"/><path fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M6 8.2l1.4 1.4 2.6-2.8M6 14.6l1.4 1.4 2.6-2.8M12.8 8.8h5M12.8 15.2h5"/>',
  user: '<circle cx="12" cy="7.5" r="5"/><path d="M2.8 21.5c.6-4.6 4.3-7.3 9.2-7.3s8.6 2.7 9.2 7.3z"/>',
  dots: '<circle cx="5" cy="12" r="2.4"/><circle cx="12" cy="12" r="2.4"/><circle cx="19" cy="12" r="2.4"/>',
  download: '<path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M12 3.5v11.5m0 0l-4.6-4.6M12 15l4.6-4.6M4 20.5h16"/>',
  upload: '<path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M12 15V3.5m0 0L7.4 8.1M12 3.5l4.6 4.6M4 20.5h16"/>',
  trophy: '<path d="M7 2.5h10v2.6h3.6c.5 0 .9.4.9.9 0 3.8-2.1 6.2-5.3 6.6A5.3 5.3 0 0 1 13.2 15v2.7h3.3v3.8h-9v-3.8h3.3V15a5.3 5.3 0 0 1-3-2.4C4.6 12.2 2.5 9.8 2.5 6c0-.5.4-.9.9-.9H7zm-2.4 4.4c.2 1.6 1 2.8 2.4 3.3V6.9zm14.8 0H17v3.3c1.4-.5 2.2-1.7 2.4-3.3z"/>',
  bolt: '<path d="M13.5 1.8L4 14h7l-1.4 8.2L20 9.8h-7.2z"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" d="M12 6.5V12l3.8 2.4"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6.3" fill="#fff"/><circle cx="12" cy="12" r="2.8"/>',
  volume: '<path d="M3 9.2h4l5-4.2v14l-5-4.2H3z"/><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>',
  sparkle: '<path d="M12 1.5c.6 4.7 2.8 7.4 9 8.6-6.2 1.2-8.4 3.9-9 8.6-.6-4.7-2.8-7.4-9-8.6 6.2-1.2 8.4-3.9 9-8.6zM19 15.5c.3 2.2 1.3 3.4 3.5 3.9-2.2.5-3.2 1.7-3.5 3.9-.3-2.2-1.3-3.4-3.5-3.9 2.2-.5 3.2-1.7 3.5-3.9z"/>',
  infinity: '<path fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" d="M12 12c-2-2.6-3.7-4-5.6-4a4 4 0 0 0 0 8c1.9 0 3.6-1.4 5.6-4zm0 0c2 2.6 3.7 4 5.6 4a4 4 0 0 0 0-8c-1.9 0-3.6 1.4-5.6 4z"/>',
  ice: '<path d="M12 2l2 3.5h-4zM12 22l-2-3.5h4zM3.3 7l4 .2-2 3.4zM20.7 17l-4-.2 2-3.4zM3.3 17l2-3.4 2 3.2zM20.7 7l-2 3.4-2-3.2z"/><circle cx="12" cy="12" r="5"/>',
};
P.icon = (name, cls = '') => `<svg class="i ${cls}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${I[name] || ''}</svg>`;
P.chestSvg = (open) => `<svg viewBox="0 0 76 70" aria-hidden="true"><ellipse cx="38" cy="64" rx="30" ry="5" fill="rgba(0,0,0,.12)"/>${open
  ? '<path d="M8 30h60v26a6 6 0 0 1-6 6H14a6 6 0 0 1-6-6z" fill="#c98a3b"/><path d="M8 30h60v8H8z" fill="#a86d26"/><path d="M10 10l56 0 2 20H8z" fill="#e0a64f" transform="rotate(-18 10 30)"/><rect x="32" y="34" width="12" height="12" rx="3" fill="#ffd34d"/><circle cx="38" cy="22" r="5" fill="#7ad7ff"/><circle cx="28" cy="25" r="3.5" fill="#ffd34d"/><circle cx="48" cy="25" r="3.5" fill="#ff8fb3"/>'
  : '<path d="M8 28h60v28a6 6 0 0 1-6 6H14a6 6 0 0 1-6-6z" fill="#c98a3b"/><path d="M14 8h48a6 6 0 0 1 6 6v14H8V14a6 6 0 0 1 6-6z" fill="#e0a64f"/><path d="M8 26h60v6H8z" fill="#a86d26"/><rect x="30" y="22" width="16" height="18" rx="4" fill="#ffd34d"/><rect x="35" y="29" width="6" height="7" rx="2" fill="#a86d26"/><path d="M14 12h20v4H14z" fill="#fff" opacity=".25"/>'}</svg>`;

/* ---------- Maskottchen Pyko ---------- */
P.mascot = (mood = '', cls = '') => `<svg class="pyko ${mood ? 'pyko--' + mood : ''} ${cls}" viewBox="0 0 120 120" aria-hidden="true">
  <ellipse class="p-shadow" cx="60" cy="112" rx="38" ry="5"/>
  <g class="p-all">
    <path class="p-dark" d="M16 95c0-10 19-16 44-16s44 6 44 16-19 15-44 15-44-5-44-15z"/>
    <path class="p-main" d="M24 91c0-8 16-12 36-12s36 4 36 12-16 11-36 11-36-3-36-11z"/>
    <path class="p-main" d="M100 95c9 0 13-5 14-10 1.5 7-3 14-14 14z"/>
    <path class="p-main" d="M47 88c-5-17 1-32 14-42l15 6c-11 8-15 19-11 34z"/>
    <ellipse class="p-main" cx="62" cy="40" rx="31" ry="26"/>
    <ellipse class="p-belly" cx="62" cy="53" rx="17" ry="9"/>
    <circle class="p-spot" cx="39" cy="28" r="3.6"/><circle class="p-spot" cx="86" cy="27" r="3"/><circle class="p-spot" cx="37" cy="93" r="3"/><circle class="p-spot" cx="80" cy="97" r="3.6"/><circle class="p-spot" cx="58" cy="85" r="2.4"/>
    <g class="p-eyes"><ellipse fill="#fff" cx="51" cy="37" rx="8.6" ry="9.6"/><ellipse fill="#fff" cx="73" cy="37" rx="8.6" ry="9.6"/>
      <circle class="p-pupil" cx="52.6" cy="39" r="4.7"/><circle class="p-pupil" cx="74.6" cy="39" r="4.7"/>
      <circle fill="#fff" cx="54.2" cy="36.8" r="1.7"/><circle fill="#fff" cx="76.2" cy="36.8" r="1.7"/></g>
    <g class="p-happy-eyes"><path d="M44 39q7-9 14 0"/><path d="M66 39q7-9 14 0"/></g>
    <g class="p-brows"><path d="M43 26l12 4"/><path d="M81 26l-12 4"/></g>
    <ellipse class="p-cheek" cx="41" cy="49" rx="4.2" ry="2.5"/><ellipse class="p-cheek" cx="83" cy="49" rx="4.2" ry="2.5"/>
    <path class="p-mouth" d="M56 53q6 4.5 12 0"/>
    <path class="p-tongue" d="M62 56.5v7l-3 4M62 63.5l3 4"/>
  </g></svg>`;

/* ---------- Sound (WebAudio, keine Dateien) ---------- */
P.sfx = {
  ctx: null, on: true,
  ensure() {
    if (!this.ctx) { try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (_) { return null; } }
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    return this.ctx;
  },
  tone(f, t, d, type = 'sine', g = .16, f2) {
    const c = this.ctx, o = c.createOscillator(), a = c.createGain();
    o.type = type; o.frequency.setValueAtTime(f, c.currentTime + t);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, c.currentTime + t + d);
    a.gain.setValueAtTime(0.0001, c.currentTime + t);
    a.gain.exponentialRampToValueAtTime(g, c.currentTime + t + 0.012);
    a.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + t + d);
    o.connect(a); a.connect(c.destination); o.start(c.currentTime + t); o.stop(c.currentTime + t + d + .05);
  },
  play(name) {
    if (!this.on || !this.ensure()) return;
    const T = (...a) => this.tone(...a);
    switch (name) {
      case 'right': T(880, 0, .12, 'sine', .14); T(1318.5, .085, .32, 'sine', .14); T(2637, .085, .2, 'sine', .025); break;
      case 'wrong': T(240, 0, .16, 'square', .045, 200); T(170, .12, .28, 'square', .05, 140); break;
      case 'tap': T(620, 0, .045, 'triangle', .05); break;
      case 'select': T(520, 0, .06, 'triangle', .06, 700); break;
      case 'done': [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => T(f, i * .11, .28, 'triangle', .12)); T(1318.5, .46, .5, 'sine', .08); T(1046.5, .46, .6, 'triangle', .08); break;
      case 'streak': [392, 523.25, 659.25, 783.99, 1046.5].forEach((f, i) => T(f, i * .08, .25, 'sawtooth', .035)); T(1568, .42, .5, 'sine', .08); break;
      case 'badge': [1046.5, 1318.5, 1568, 2093].forEach((f, i) => T(f, i * .09, .3, 'sine', .08)); break;
      case 'heart': T(330, 0, .2, 'triangle', .1, 220); break;
      case 'chest': [784, 988, 1175, 1568].forEach((f, i) => T(f, i * .06, .25, 'triangle', .09)); break;
      case 'run': T(660, 0, .05, 'triangle', .05); T(990, .05, .08, 'triangle', .05); break;
    }
  },
};

/* ---------- Konfetti ---------- */
P.confetti = (n = 160) => {
  const cv = P.$('#confetti'), ctx = cv.getContext('2d');
  const W = cv.width = innerWidth * devicePixelRatio, H = cv.height = innerHeight * devicePixelRatio;
  const cols = ['#4cc764', '#2f9bff', '#ffc233', '#ff6fb1', '#a974ff', '#ff8a1f', '#1fc2b5'];
  const ps = Array.from({ length: n }, () => ({ x: W / 2 + (Math.random() - .5) * W * .3, y: H * .35, vx: (Math.random() - .5) * 26 * devicePixelRatio, vy: (-Math.random() * 22 - 8) * devicePixelRatio, s: (5 + Math.random() * 6) * devicePixelRatio, r: Math.random() * 6, vr: (Math.random() - .5) * .4, c: cols[(Math.random() * cols.length) | 0], f: Math.random() < .5 }));
  let t = 0;
  (function frame() {
    ctx.clearRect(0, 0, W, H); t++;
    for (const p of ps) {
      p.vy += .55 * devicePixelRatio; p.vx *= .985; p.x += p.vx; p.y += p.vy; p.r += p.vr;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c;
      if (p.f) ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); else { ctx.beginPath(); ctx.arc(0, 0, p.s / 2.6, 0, 7); ctx.fill(); }
      ctx.restore();
    }
    if (t < 160) requestAnimationFrame(frame); else ctx.clearRect(0, 0, W, H);
  })();
};

/* ---------- Toast & Modal ---------- */
P.toast = (html, cls = '') => {
  const t = P.el(`<div class="toast ${cls}">${html}</div>`);
  P.$('#toast').appendChild(t);
  setTimeout(() => { t.style.transition = 'opacity .3s, transform .3s'; t.style.opacity = '0'; t.style.transform = 'translateY(10px)'; }, 2600);
  setTimeout(() => t.remove(), 3000);
};
P.modal = (html, { wide = false, onClose } = {}) => {
  const bg = P.el(`<div class="modal-bg"><div class="modal ${wide ? 'wide' : ''}" role="dialog" aria-modal="true">${html}</div></div>`);
  const close = () => { bg.remove(); document.removeEventListener('keydown', onKey, true); if (onClose) onClose(); };
  const onKey = e => { if (e.key === 'Escape') { e.stopPropagation(); close(); } };
  bg.addEventListener('click', e => { if (e.target === bg) close(); });
  document.addEventListener('keydown', onKey, true);
  P.$('#modals').appendChild(bg);
  const m = bg.firstElementChild;
  m.close = close;
  bg.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', close));
  return m;
};

/* ---------- Code-Hervorhebung ---------- */
const KW = new Set(['and', 'as', 'break', 'continue', 'def', 'elif', 'else', 'for', 'from', 'global', 'if', 'import', 'in', 'is', 'not', 'or', 'pass', 'return', 'while', 'lambda', 'try', 'except', 'with', 'class', 'yield', 'del', 'assert', 'finally', 'raise', 'nonlocal']);
const BI = new Set(['print', 'input', 'int', 'float', 'str', 'bool', 'range', 'round', 'len', 'list', 'abs', 'min', 'max', 'sum', 'type', 'format', 'randint', 'Tk', 'Label', 'Entry', 'Button', 'sorted']);
P.hlLine = (src) => {
  const re = /(#.*$)|((?:[rRfFbB]{1,2})?"(?:[^"\\]|\\.)*"?|(?:[rRfFbB]{1,2})?'(?:[^'\\]|\\.)*'?)|(\b\d+(?:\.\d*)?(?:[eE][+-]?\d+)?\b|\.\d+\b)|([\p{L}_][\p{L}\p{N}_]*)/gu;
  let out = '', last = 0, m, prevWord = '';
  while ((m = re.exec(src))) {
    out += P.esc(src.slice(last, m.index));
    const t = m[0];
    let cls = '';
    if (m[1]) cls = 'tk-com';
    else if (m[2]) cls = 'tk-str';
    else if (m[3]) cls = 'tk-num';
    else if (m[4]) {
      if (t === 'True' || t === 'False' || t === 'None') cls = 'tk-bool';
      else if (KW.has(t)) cls = 'tk-kw';
      else if (prevWord === 'def') cls = 'tk-fn';
      else if (BI.has(t)) cls = 'tk-bi';
      prevWord = t;
    }
    out += cls ? `<span class="${cls}">${P.esc(t)}</span>` : P.esc(t);
    last = re.lastIndex;
    if (m[0] === '') re.lastIndex++;
  }
  return out + P.esc(src.slice(last));
};
P.codeBlock = (code, { tap = false, extraCls = '' } = {}) => {
  const lines = code.split('\n');
  return `<div class="code ${extraCls}">${lines.map((l, i) => `<div class="ln ${tap ? 'tap' : ''}" data-line="${i}"><span class="n">${i + 1}</span><span class="c">${P.hlLine(l) || ' '}</span></div>`).join('')}</div>`;
};
P.nsHtml = d => `<div class="nswrap">${NS.render(d)}</div>`;

/* ---------- Thonny-Editor ---------- */
P.editor = (host, { code = '', fileName = 'aufgabe.py', onChange, onRun, extraButtons = '', minH = 200 } = {}) => {
  host.innerHTML = `<div class="thonny">
    <div class="th-bar">
      <button class="th-btn run" data-a="run" title="Run current script (F5)">${P.icon('play')} Ausführen</button>
      <button class="th-btn stop" data-a="reset" title="Ausgabe leeren">${P.icon('reset')} Neu</button>
      ${extraButtons}
      <span class="th-file">${P.esc(fileName)}</span>
    </div>
    <div class="ed"><div class="ed-g"></div><div class="ed-s"><pre aria-hidden="true"></pre><textarea spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" aria-label="Python-Code"></textarea></div></div>
    <div class="keys">${['⇥', '⇤', ':', '(', ')', '"', '=', '+', '-', '*', '/', '<', '>', ',', '#', '[', ']', '_'].map(k => `<button data-k="${P.esc(k)}">${P.esc(k)}</button>`).join('')}</div>
    <div class="shell"><div class="sh-h"><span>Kommandozeile</span><span class="sh-state"></span></div><div class="sh-b"></div></div>
    <div class="gui-host"></div>
  </div>`;
  const ta = P.$('textarea', host), pre = P.$('pre', host), gut = P.$('.ed-g', host), ed = P.$('.ed', host);
  ta.value = code;
  const render = () => {
    const lines = ta.value.split('\n');
    pre.innerHTML = lines.map(l => `<span class="el">${P.hlLine(l) || ' '}</span>`).join('');
    gut.textContent = lines.map((_, i) => i + 1).join('\n');
    const h = Math.min(Math.max(lines.length * 23.2 + 24, minH), Math.max(260, innerHeight * .5));
    ed.style.height = h + 'px';
    sync();
  };
  const sync = () => { pre.scrollTop = ta.scrollTop; pre.scrollLeft = ta.scrollLeft; gut.scrollTop = ta.scrollTop; };
  const insert = (text) => {
    ta.focus();
    if (!document.execCommand || !document.execCommand('insertText', false, text)) {
      const s = ta.selectionStart; ta.setRangeText(text, s, ta.selectionEnd, 'end');
      ta.dispatchEvent(new Event('input'));
    }
  };
  const lineStart = (v, pos) => v.lastIndexOf('\n', pos - 1) + 1;
  const dedent = () => {
    const v = ta.value, s = ta.selectionStart, e = ta.selectionEnd;
    const a = lineStart(v, s);
    const block = v.slice(a, e);
    const nb = block.split('\n').map(l => l.replace(/^ {1,4}/, '')).join('\n');
    ta.setSelectionRange(a, e); insert(nb);
    ta.setSelectionRange(a, a + nb.length);
  };
  const indentSel = () => {
    const v = ta.value, s = ta.selectionStart, e = ta.selectionEnd;
    if (v.slice(s, e).includes('\n')) {
      const a = lineStart(v, s);
      const nb = v.slice(a, e).split('\n').map(l => '    ' + l).join('\n');
      ta.setSelectionRange(a, e); insert(nb); ta.setSelectionRange(a, a + nb.length);
    } else {
      const col = s - lineStart(v, s);
      insert(' '.repeat(4 - (col % 4)));
    }
  };
  ta.addEventListener('input', () => { render(); if (onChange) onChange(ta.value); });
  ta.addEventListener('scroll', sync);
  ta.addEventListener('keydown', e => {
    if (e.key === 'Tab') { e.preventDefault(); if (e.shiftKey) dedent(); else indentSel(); }
    else if (e.key === 'Enter' && !e.ctrlKey && !e.metaKey && !e.shiftKey) {
      e.preventDefault();
      const v = ta.value, s = ta.selectionStart;
      const line = v.slice(lineStart(v, s), s);
      let ind = (line.match(/^ */) || [''])[0];
      if (/:\s*(#.*)?$/.test(line)) ind += '    ';
      if (/^\s*(return|pass|break|continue)\b/.test(line) && ind.length >= 4) ind = ind.slice(4);
      insert('\n' + ind);
    } else if (e.key === 'Backspace' && ta.selectionStart === ta.selectionEnd) {
      const v = ta.value, s = ta.selectionStart, before = v.slice(lineStart(v, s), s);
      if (before.length && /^ +$/.test(before)) {
        e.preventDefault();
        const n = before.length % 4 || 4;
        ta.setSelectionRange(s - n, s); insert('');
      }
    } else if (e.key === 'F5') { e.preventDefault(); if (onRun) onRun(); }
  });
  P.$('.keys', host).addEventListener('click', e => {
    const b = e.target.closest('[data-k]'); if (!b) return;
    const k = b.dataset.k;
    if (k === '⇥') indentSel(); else if (k === '⇤') dedent(); else insert(k);
  });
  P.$('.keys', host).addEventListener('mousedown', e => e.preventDefault());
  render();
  return {
    ta, host,
    get value() { return ta.value; },
    set value(v) { ta.value = v; render(); if (onChange) onChange(v); },
    markLine(n) { P.$$('.el', pre).forEach((x, i) => x.classList.toggle('err', i === n - 1)); },
    focus() { ta.focus(); },
  };
};

/* ---------- Programm ausführen (Kommandozeile im Thonny-Stil + Tk-Fenster) ---------- */
P.runner = (host, getCode, { fileName = 'aufgabe.py', editor } = {}) => {
  const shellB = P.$('.sh-b', host), state = P.$('.sh-state', host), guiHost = P.$('.gui-host', host);
  let inputs = [], session = null, gui = null, extra = '';
  const segHtml = segs => segs.map(s => s.kind === 'in' ? `<span class="sh-in">${P.esc(s.text)}</span>` : P.esc(s.text)).join('');
  const errHtml = err => `<span class="sh-err">${P.esc(err.text)}</span>${err.hint ? `<span class="sh-hint">💡 ${P.esc(err.hint)}</span>` : ''}`;
  function exec(focusInput) {
    const code = getCode();
    const r = MiniPy.run(code, { inputs, interactive: true, seed: Pruefung.SEED });
    session = r.session; gui = r.gui;
    let html = `<span class="sh-run">&gt;&gt;&gt; %Run ${P.esc(fileName)}</span>\n` + segHtml(r.segments);
    if (editor) editor.markLine(r.error ? r.error.line : -1);
    if (r.error) html += (html.endsWith('\n') ? '' : '\n') + errHtml(r.error);
    if (r.needInput) html += `<input class="sh-inp" aria-label="Eingabe" autocomplete="off">`;
    extra = '';
    shellB.innerHTML = html;
    state.textContent = r.needInput ? 'wartet auf Eingabe …' : r.error ? 'Fehler' : gui ? 'Fenster offen' : 'fertig';
    const inp = P.$('.sh-inp', shellB);
    if (inp) {
      inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); inputs.push(inp.value); exec(true); } });
      if (focusInput !== false) inp.focus({ preventScroll: true });
    }
    shellB.parentElement.scrollTop = 1e6;
    renderGui();
    return r;
  }
  function renderGui() {
    if (!gui || !gui.root && !gui.widgets.length) { guiHost.innerHTML = ''; return; }
    if (gui.closed) { guiHost.innerHTML = '<div class="inputs-note">Das Fenster wurde geschlossen.</div>'; return; }
    guiHost.innerHTML = P.tkWindow(gui);
    P.$$('.tk-e', guiHost).forEach(inp => inp.addEventListener('input', () => { const w = gui.widgets.find(x => x.id == inp.dataset.w); if (w) w.value = inp.value; }));
    P.$$('.tk-b', guiHost).forEach(b => b.addEventListener('click', () => {
      const w = gui.widgets.find(x => x.id == b.dataset.w);
      if (!w || w.props.command === undefined) return;
      P.sfx.play('tap');
      const res = session.call(w.props.command);
      extra += segHtml(res.segments) + (res.error ? errHtml(res.error) + '\n' : '');
      if (extra) { const tail = P.$('.sh-extra', shellB) || shellB.appendChild(P.el('<span class="sh-extra"></span>')); tail.innerHTML = extra; shellB.parentElement.scrollTop = 1e6; }
      if (res.error && editor) editor.markLine(res.error.line);
      renderGui();
    }));
  }
  return {
    run() { P.sfx.play('run'); inputs = []; return exec(); },
    clear() { inputs = []; shellB.innerHTML = ''; guiHost.innerHTML = ''; state.textContent = ''; if (editor) editor.markLine(-1); },
  };
};

P.tkWindow = (gui) => {
  const ws = gui.widgets.filter(w => !w.hidden);
  const gridWs = ws.filter(w => w.grid), packWs = ws.filter(w => !w.grid);
  const txt = v => v === undefined || v === null ? '' : MiniPy.format(v);
  const col = c => { if (c === undefined || c === null) return ''; const s = String(c).trim(); return /^#?[0-9a-z]+$/i.test(s) ? s : ''; };
  const one = w => {
    const p = w.props, st = [];
    const width = p.width !== undefined ? Number(p.width) : null;
    if (p.bg !== undefined || p.background !== undefined) st.push('background:' + col(p.bg !== undefined ? p.bg : p.background));
    if (p.fg !== undefined || p.foreground !== undefined) st.push('color:' + col(p.fg !== undefined ? p.fg : p.foreground));
    if (w.grid) { st.push(`grid-row:${w.grid.row + 1}/span ${w.grid.rowspan || 1}`, `grid-column:${w.grid.column + 1}/span ${w.grid.columnspan || 1}`); }
    const anchor = String(p.anchor || '').toLowerCase();
    if (w.kind === 'Label') {
      if (width) st.push(`width:${width + 1}ch`);
      st.push('text-align:' + (anchor.includes('w') ? 'left' : anchor.includes('e') ? 'right' : 'center'));
      if (w.grid && String(w.grid.sticky).includes('w')) st.push('justify-self:start');
      return `<div class="tk-l ${P.esc(String(p.relief || ''))}" style="${st.join(';')}">${P.esc(txt(p.text)) || '&nbsp;'}</div>`;
    }
    if (w.kind === 'Entry' || w.kind === 'Text') { st.push(`width:${(width || 20) + 1}ch`); return `<input class="tk-e" data-w="${w.id}" value="${P.esc(w.value)}" style="${st.join(';')}" aria-label="Eingabefeld">`; }
    if (w.kind === 'Button') { if (width) st.push(`width:${width + 2}ch`); return `<button class="tk-b" data-w="${w.id}" style="${st.join(';')}">${P.esc(txt(p.text)) || '&nbsp;'}</button>`; }
    return `<div style="${st.join(';')}"></div>`;
  };
  const cols = gridWs.reduce((m, w) => Math.max(m, w.grid.column + (w.grid.columnspan || 1)), 1);
  return `<div class="tkwin"><div class="tk-title"><span style="padding-left:8px">🪶</span><span class="ti">${P.esc(gui.title)}</span><span class="tb">─</span><span class="tb">☐</span><span class="tb x">✕</span></div>
    ${gridWs.length ? `<div class="tk-body" style="grid-template-columns:repeat(${cols},auto)">${gridWs.map(one).join('')}</div>` : ''}
    ${packWs.length ? `<div class="tk-pack">${packWs.sort((a, b) => ((a.pack && a.pack.order) || a.id) - ((b.pack && b.pack.order) || b.id)).map(one).join('')}</div>` : ''}</div>`;
};

/* ---------- Thonny-Modell für die Karte L2_1_1 ---------- */
P.thonnyMock = () => `<div class="thmock" aria-label="Aufbau von Thonny">
  <div class="m1"><span>File</span><span>Edit</span><span>View</span><span>Run</span><span>Tools</span><span>Help</span></div>
  <div class="m2"><span class="ico">＋</span><span class="ico">📂</span><span class="ico">💾</span><span class="ico g" title="Run current script">▶</span><span class="ico">🐞</span><span class="ico r">■</span></div>
  <div class="grid">
    <div class="edz"><span class="tab">L2_1_Textausgabe.py ✕</span><div class="edc"><span class="lab">1 Editor</span>
<span class="tk-bi">print</span>(<span class="tk-str">"Hallo Python-Programmierer!"</span>)</div></div>
    <div class="asz"><span class="lab">3 Views</span><b>Assistant</b><br>The code in L2_1_Textausgabe.py looks good.</div>
    <div class="shz"><span class="lab">2 Shell</span>Shell
&gt;&gt;&gt; %Run L2_1_Textausgabe.py
Hallo Python-Programmierer!</div>
  </div></div>`;
