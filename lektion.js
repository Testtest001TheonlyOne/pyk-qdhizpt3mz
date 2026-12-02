/* Pyko – Lektionen: Ablauf, Übungsarten, Rückmeldung, Abschluss */
'use strict';
(function () {
const { $, $$, esc, icon, mascot } = P;
const LOB = ['Super!', 'Klasse!', 'Genau richtig!', 'Stark!', 'Ausgezeichnet!', 'Richtig!', 'Perfekt!', 'Weiter so!'];
let L = null;

/* ================= Start ================= */
P.startLesson = (id) => {
  const S = P.S, f = P.byId(id);
  P.regenHearts();
  if (!S.settings.unlimited && S.hearts <= 0) { noHearts(false); return; }
  const repeat = !!S.done[id];
  const items = [];
  if (!repeat) (f.lesson.karten || []).forEach(k => items.push({ kind: 'karte', k }));
  f.lesson.uebungen.forEach((ex, i) => items.push({ kind: 'ex', ex, ref: id + '#' + i }));
  open({ mode: 'lesson', f, items, repeat });
};
P.startPractice = (kind) => {
  const S = P.S;
  let pool = P.FLAT.filter(f => S.done[f.lesson.id]);
  if (!pool.length) pool = P.FLAT.slice(0, 3);
  const all = pool.flatMap(f => f.lesson.uebungen.map((ex, i) => ({ kind: 'ex', ex, ref: f.lesson.id + '#' + i })));
  let items;
  if (kind === 'fehler') items = S.mistakes.slice(-12).map(r => P.exByRef(r)).filter(Boolean).map(x => ({ kind: 'ex', ex: x.ex, ref: x.ref }));
  else if (kind === 'code') { items = P.shuffle(all.filter(i => i.ex.t === 'code')).slice(0, 3); if (!items.length) items = P.shuffle(P.FLAT.slice(0, 6).flatMap(f => f.lesson.uebungen.map((ex, i) => ({ kind: 'ex', ex, ref: f.lesson.id + '#' + i }))).filter(i => i.ex.t === 'code')).slice(0, 3); }
  else items = P.shuffle(all.filter(i => i.ex.t !== 'code')).slice(0, 10);
  if (!items.length) { P.toast('Hier gibt es gerade nichts zu üben.'); return; }
  open({ mode: 'practice', kind, items });
};

function open(o) {
  L = Object.assign(o, {
    queue: o.items.slice(), pos: 0, total: o.items.length, progress: 0, wrong: new Set(), requeue: new Map(),
    combo: 0, maxCombo: 0, start: Date.now(), state: 'answer', R: null, codeSolved: 0, guiSolved: 0, exCount: o.items.filter(i => i.kind === 'ex').length,
  });
  const box = $('#lesson');
  box.hidden = false;
  document.body.style.overflow = 'hidden';
  box.innerHTML = `<div class="l-head"><button class="l-close" data-l="quit" aria-label="Lektion beenden">${icon('x')}</button><div class="bar" id="lbar"><i style="width:0%"></i></div>${L.f ? `<button class="l-book" data-l="book" title="Merkblatt der Lektion">${icon('book')}</button>` : ''}<div class="l-hearts" id="lhearts"></div></div>
    <div class="l-body"><div class="l-inner" id="linner"></div></div>
    <div class="l-foot" id="lfoot"><div class="in"></div></div>`;
  box.onclick = e => {
    const b = e.target.closest('[data-l]'); if (!b) return;
    const a = b.dataset.l;
    if (a === 'quit') quit();
    else if (a === 'book') P.modal(`<div style="display:flex;justify-content:space-between;align-items:center"><h3 style="margin:0">${icon('book')} ${esc(L.f.lesson.code)} · ${esc(L.f.lesson.titel)}</h3><button class="l-close" data-close>${icon('x')}</button></div><div style="margin-top:14px">${P.kartenHtml(L.f.lesson.karten || [])}</div>`, { wide: true });
  };
  drawHearts();
  next();
}
function drawHearts(hit) {
  const S = P.S, h = $('#lhearts');
  if (!h) return;
  const inf = S.settings.unlimited || L.mode === 'practice';
  h.className = 'l-hearts' + (hit ? ' hit' : '');
  h.innerHTML = `${icon('heart')}<span>${inf ? icon('infinity') : S.hearts}</span>`;
  if (hit) { const fl = P.el('<span class="floater" style="right:0;top:-6px;color:var(--red)">−1</span>'); h.appendChild(fl); setTimeout(() => fl.remove(), 1000); }
}
function setBar() {
  const bar = $('#lbar'); if (!bar) return;
  bar.firstElementChild.style.width = Math.max(3, L.progress / L.total * 100) + '%';
  bar.classList.toggle('combo', L.combo >= 3);
  if (L.combo < 3) $('.combo-pill', bar)?.remove();
}
function showCombo() {
  if (![3, 5, 8, 10, 15].includes(L.combo)) return;
  const bar = $('#lbar'); $('.combo-pill', bar)?.remove();
  bar.appendChild(P.el(`<span class="combo-pill">🔥 ${L.combo} in Folge!</span>`));
}

/* ================= Ablauf ================= */
function next() {
  setBar();
  const it = L.queue[L.pos];
  if (!it) { finish(); return; }
  L.it = it; L.state = 'answer';
  const inner = $('#linner');
  inner.className = 'l-inner' + (it.kind === 'ex' && it.ex.t === 'code' ? ' wide' : '');
  inner.innerHTML = '';
  $('.l-body').scrollTop = 0;
  L.R = it.kind === 'karte' ? rKarte(it.k) : (RENDER[it.ex.t] || rMc)(it.ex, it);
  inner.appendChild(L.R.el);
  if (L.R.after) L.R.after();
  foot();
}
function foot(kind) {
  const f = $('#lfoot'), it = L.it;
  f.className = 'l-foot';
  const isCard = it.kind === 'karte', isCode = !isCard && it.ex.t === 'code';
  f.firstElementChild.innerHTML = isCard
    ? `<span></span><button class="btn" id="lprim">Weiter</button>`
    : `${isCode ? `<button class="btn ghost dark small" id="lsol" ${L.R.tries ? '' : 'hidden'}>${icon('bulb')} Lösung zeigen</button>` : `<button class="btn ghost dark" id="lskip">Überspringen</button>`}<button class="btn" id="lprim" ${L.R.ready() ? '' : 'disabled'}>Überprüfen</button>`;
  $('#lprim').onclick = () => isCard ? cont(true) : check();
  $('#lskip') && ($('#lskip').onclick = () => { if (L.state === 'answer') feedback({ ok: false, skipped: true, ...L.R.solution() }); });
  $('#lsol') && ($('#lsol').onclick = () => L.R.reveal());
  void kind;
}
P.lessonReady = () => { const b = $('#lprim'); if (b && L && L.state === 'answer') b.disabled = !L.R.ready(); };

function check() {
  if (L.state !== 'answer' || !L.R.ready()) return;
  const res = L.R.evaluate();
  if (L.it.ex.t === 'code') return codeFeedback(res);
  feedback(res);
}
function feedback(res) {
  const S = P.S, it = L.it;
  L.state = 'feedback';
  if (L.R.mark) L.R.mark(res.ok);
  const f = $('#lfoot');
  let lost = false;
  if (res.ok) {
    P.sfx.play('right'); P.vibrate(12);
    L.combo++; L.maxCombo = Math.max(L.maxCombo, L.combo); L.progress++;
    if (L.mode === 'practice') { const i = S.mistakes.indexOf(it.ref); if (i >= 0) { S.mistakes.splice(i, 1); P.save(); } }
    showCombo();
  } else {
    P.sfx.play('wrong'); P.vibrate([40, 30, 40]);
    L.combo = 0; L.wrong.add(it.ref);
    if (!S.mistakes.includes(it.ref)) { S.mistakes.push(it.ref); if (S.mistakes.length > 60) S.mistakes.shift(); }
    if (L.mode !== 'practice') lost = P.loseHeart();
    P.save();
    const n = L.requeue.get(it.ref) || 0;
    if (n < 2) { L.requeue.set(it.ref, n + 1); L.queue.push({ ...it, again: true }); }
    else L.progress++;
    $('#linner').classList.add('shake'); setTimeout(() => $('#linner')?.classList.remove('shake'), 450);
  }
  drawHearts(lost);
  setBar();
  const titel = res.ok ? LOB[Math.floor(Math.random() * LOB.length)] : res.skipped ? 'Übersprungen' : 'Leider falsch';
  let desc = '';
  if (!res.ok && res.solution) desc += `<div class="lbl">Richtige Lösung:</div>${res.solution}`;
  if (res.erkl) desc += `<div style="margin-top:6px">${esc(res.erkl)}</div>`;
  f.className = 'l-foot ' + (res.ok ? 'ok' : 'bad');
  f.firstElementChild.innerHTML = `<div class="fb"><div class="fi">${icon(res.ok ? 'check' : 'x')}</div><div style="min-width:0"><div class="ft">${titel}</div><div class="fd">${desc}</div></div></div><button class="btn ${res.ok ? '' : 'red'}" id="lprim">Weiter</button>`;
  $('#lprim').onclick = () => cont(false);
  $('#lprim').focus({ preventScroll: true });
}
function codeFeedback(res) {
  const S = P.S, it = L.it, f = $('#lfoot');
  L.state = 'feedback';
  if (res.ok) {
    P.sfx.play('right'); P.vibrate(12);
    const first = !L.R.tries && !L.R.revealed;
    if (!L.R.revealed) { L.codeSolved++; if (it.ex.p === 'gui') L.guiSolved++; }
    if (first) { L.combo++; L.maxCombo = Math.max(L.maxCombo, L.combo); showCombo(); } else L.wrong.add(it.ref);
    if (L.mode === 'practice' && !L.R.revealed) { const i = S.mistakes.indexOf(it.ref); if (i >= 0) { S.mistakes.splice(i, 1); P.save(); } }
    L.progress++; setBar();
    f.className = 'l-foot ok';
    f.firstElementChild.innerHTML = `<div class="fb"><div class="fi">${icon('check')}</div><div><div class="ft">${L.R.revealed ? 'Läuft!' : first ? 'Dein Programm läuft – ' + LOB[Math.floor(Math.random() * 5)] : 'Geschafft!'}</div><div class="fd">${L.R.revealed ? 'Schau dir die Lösung genau an – beim nächsten Mal schaffst du es selbst.' : 'Alle Tests bestanden.'}</div></div></div><button class="btn" id="lprim">Weiter</button>`;
    $('#lprim').onclick = () => cont(false);
    return;
  }
  P.sfx.play('wrong'); P.vibrate([40, 30, 40]);
  L.combo = 0; setBar();
  let lost = false;
  if (!L.R.tries) {
    L.wrong.add(it.ref);
    if (!S.mistakes.includes(it.ref)) S.mistakes.push(it.ref);
    if (L.mode !== 'practice') lost = P.loseHeart();
    P.save();
  }
  L.R.tries++;
  drawHearts(lost);
  f.className = 'l-foot bad';
  f.firstElementChild.innerHTML = `<div class="fb"><div class="fi">${icon('x')}</div><div style="min-width:0"><div class="ft">Noch nicht ganz</div><div class="fd">${codeDetail(res, it.ex)}</div></div></div><div class="foot-actions"><button class="btn red" id="lprim">Nochmal</button><button class="btn ghost dark small" id="lsol2">${icon('bulb')} Lösung zeigen</button></div>`;
  $('#lprim').onclick = () => {
    if (!S.settings.unlimited && L.mode !== 'practice' && S.hearts <= 0) { noHearts(true); return; }
    L.state = 'answer'; foot(); L.R.editor && L.R.editor.focus();
  };
  $('#lsol2').onclick = () => { L.state = 'answer'; foot(); L.R.reveal(); };
}
function codeDetail(res, ex) {
  const pre = t => `<pre>${esc(t)}</pre>`;
  if (res.grund === 'fehler') return `Python meldet einen Fehler:${pre(res.fehler.text)}${res.fehler.hint ? `<div style="margin-top:6px">💡 ${esc(res.fehler.hint)}</div>` : ''}`;
  if (res.grund === 'verlangt') return esc(res.meldung);
  const fall = res.faelle.find(x => !x.ok);
  if (!fall) return 'Noch nicht richtig.';
  const ein = fall.eingaben && fall.eingaben.length ? `Mit ${ex.p === 'gui' ? 'den Feldern' : 'der Eingabe'} <b>${esc(fall.eingaben.join(', '))}</b>` : 'Beim Ausführen';
  if (fall.fehler) return `${ein} stürzt dein Programm ab:${pre(fall.fehler.text)}${fall.fehler.hint ? `<div style="margin-top:6px">💡 ${esc(fall.fehler.hint)}</div>` : ''}`;
  const t = fall.test || {};
  const parts = [`${ein} stimmt die ${ex.p === 'gui' ? 'Anzeige im Fenster' : 'Ausgabe'} noch nicht.`];
  if (t.muss) { const fehlt = t.muss.filter(m => !fall.bekommen.toLowerCase().replace(/\s+/g, ' ').includes(m.toLowerCase())); if (fehlt.length) parts.push(`Es fehlt: <b>„${esc(fehlt[0])}“</b>`); }
  if (t.nicht) { const zuviel = t.nicht.filter(m => fall.bekommen.toLowerCase().includes(m.toLowerCase())); if (zuviel.length) parts.push(`Hier darf <b>„${esc(zuviel[0])}“</b> nicht erscheinen.`); }
  if (t.zahlen) parts.push(`Erwartete Werte: <b>${t.zahlen.join(' · ')}</b>`);
  if (ex.p !== 'enthaelt' || !(t.muss || t.nicht)) parts.push(`<div class="lbl">Erwartet</div>${pre(fall.erwartet || '(keine Ausgabe)')}<div class="lbl">Dein Programm</div>${pre(fall.bekommen || '(keine Ausgabe)')}`);
  return parts.join('<br>');
}
function cont(isCard) {
  const S = P.S;
  if (isCard) { P.sfx.play('tap'); L.progress++; }
  if (!isCard && !S.settings.unlimited && L.mode !== 'practice' && S.hearts <= 0) { noHearts(true); return; }
  L.pos++;
  next();
}

/* ================= Übungsarten ================= */
const kindLabel = (it, txt, cls = '') => `<div class="ex-kind ${it && it.again ? 'again' : cls}">${it && it.again ? '↻ Früherer Fehler' : txt}</div>`;
const optKey = i => `<span class="key">${i + 1}</span>`;

function rKarte(k) {
  const el = P.el(`<div class="karte">${kindLabel(null, '✦ Neues Wissen', 'new')}<h2 class="ex-title">${esc(k.titel)}</h2>${k.thonny ? P.thonnyMock() : ''}${k.html || ''}<div class="try"></div>${k.html2 || ''}${k.ausgabe ? `<pre class="ausgabe">${esc(k.ausgabe)}</pre>` : ''}${k.diagramm ? `<div class="inputs-note" style="margin:4px 0 6px">Struktogramm:</div>${P.nsHtml(k.diagramm)}` : ''}${k.diagramme ? `<div class="inputs-note" style="margin:4px 0 6px">Struktogramme:</div><div class="nsrow">${k.diagramme.map(P.nsHtml).join('')}</div>` : ''}</div>`);
  const R = { el, ready: () => true };
  if (k.code) {
    R.after = () => {
      const host = $('.try', el);
      const lines = k.code.split('\n').length;
      const ed = P.editor(host, { code: k.code, fileName: 'beispiel.py', minH: Math.min(200, lines * 23.2 + 24), onRun: () => run.run() });
      const run = P.runner(host, () => ed.value, { fileName: 'beispiel.py', editor: ed });
      $('[data-a="run"]', host).addEventListener('click', () => run.run());
      $('[data-a="reset"]', host).addEventListener('click', () => { ed.value = k.code; run.clear(); });
      if (k.fehler) setTimeout(() => run.run(), 150);
      $('.sh-b', host).innerHTML = k.fehler ? '' : '<span class="sh-run">Klicke auf ▶ Ausführen, um das Beispiel zu starten.</span>';
    };
  }
  return R;
}

function optionHtml(o, mono) {
  if (typeof o !== 'string') return `<span class="ns">${NS.render(o)}</span>`;
  if (o.includes('\n') || mono) return `<pre>${esc(o)}</pre>`;
  return `<span>${esc(o)}</span>`;
}
function rMc(ex, it) {
  const order = P.shuffle(ex.o.map((o, i) => i));
  const isCodeOpts = ex.o.every(o => typeof o === 'string') && (ex.mono || ex.o.some(o => o.includes('\n')));
  const ctx = `${ex.code ? P.codeBlock(ex.code) : ''}${ex.diagramm ? P.nsHtml(ex.diagramm) : ''}`;
  const el = P.el(`<div>${kindLabel(it, ex.t === 'strukto' ? '▦ Struktogramm' : '✓ Wähle die richtige Antwort')}<h2 class="ex-title ${ctx ? 'sm' : ''}">${esc(ex.f)}</h2>${ctx}<div class="opts ${!isCodeOpts && ex.o.every(o => typeof o === 'string' && o.length < 24) && ex.o.length === 4 ? 'grid2' : ''}">${order.map((oi, i) => `<button class="opt ${isCodeOpts ? 'mono' : ''}" data-o="${oi}">${optKey(i)}${optionHtml(ex.o[oi], isCodeOpts)}</button>`).join('')}</div></div>`);
  let sel = null;
  const pick = b => { if (L.state !== 'answer') return; sel = +b.dataset.o; $$('.opt', el).forEach(x => x.classList.toggle('sel', x === b)); P.sfx.play('select'); P.lessonReady(); };
  el.addEventListener('click', e => { const b = e.target.closest('.opt'); if (b) pick(b); });
  return {
    el, ready: () => sel !== null,
    evaluate: () => ({ ok: sel === ex.r, solution: `<div style="margin-top:4px">${typeof ex.o[ex.r] === 'string' ? (isCodeOpts ? `<pre>${esc(ex.o[ex.r])}</pre>` : `<b>${esc(ex.o[ex.r])}</b>`) : NS.render(ex.o[ex.r])}</div>`, erkl: ex.e }),
    solution: () => ({ solution: typeof ex.o[ex.r] === 'string' ? `<b>${esc(ex.o[ex.r])}</b>` : NS.render(ex.o[ex.r]), erkl: ex.e }),
    mark: ok => { $$('.opt', el).forEach(x => { if (+x.dataset.o === ex.r) x.classList.add('right', 'pop-in'); else if (x.classList.contains('sel') && !ok) x.classList.add('wrong'); x.classList.remove('sel'); }); },
    key: n => { const b = $$('.opt', el)[n]; if (b) pick(b); },
  };
}

function inputsNote(inputs) {
  return inputs && inputs.length ? `<div class="inputs-note">Eingabe${inputs.length > 1 ? 'n' : ''}: ${inputs.map(v => `<code>${esc(v)}</code>`).join(' · ')}</div>` : '';
}
function rAusgabe(ex, it) {
  const soll = Pruefung.ausgabeErwartet(ex).text;
  const order = ex.o ? P.shuffle(ex.o.map((o, i) => i)) : null;
  const el = P.el(`<div>${kindLabel(it, '▶ Was gibt das Programm aus?')}<h2 class="ex-title sm">${esc(ex.f)}</h2>${P.codeBlock(ex.code)}${inputsNote(ex.inputs)}
    ${order ? `<div class="opts">${order.map((oi, i) => `<button class="opt mono" data-o="${oi}">${optKey(i)}<pre>${esc(ex.o[oi])}</pre></button>`).join('')}</div>` : `<textarea class="answer-in" placeholder="Ausgabe hier eintippen …" spellcheck="false" autocapitalize="off" aria-label="Ausgabe eintippen"></textarea><div class="inputs-note" style="margin-top:8px">Jede Ausgabezeile in eine eigene Zeile.</div>`}</div>`);
  let sel = null;
  const ta = $('textarea', el);
  const pick = b => { if (L.state !== 'answer') return; sel = +b.dataset.o; $$('.opt', el).forEach(x => x.classList.toggle('sel', x === b)); P.sfx.play('select'); P.lessonReady(); };
  el.addEventListener('click', e => { const b = e.target.closest('.opt'); if (b) pick(b); });
  if (ta) { ta.addEventListener('input', P.lessonReady); ta.addEventListener('keydown', e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); check(); } }); }
  const sol = () => ({ solution: `<pre>${esc(soll.replace(/\n$/, '') || '(keine Ausgabe)')}</pre>`, erkl: ex.e });
  return {
    el, ready: () => ta ? ta.value.trim() !== '' : sel !== null,
    evaluate: () => ({ ok: Pruefung.ausgabeGleich(soll, ta ? ta.value : ex.o[sel]), ...sol() }),
    solution: sol,
    mark: ok => { if (!ta) $$('.opt', el).forEach(x => { if (Pruefung.ausgabeGleich(soll, ex.o[+x.dataset.o])) x.classList.add('right'); else if (x.classList.contains('sel') && !ok) x.classList.add('wrong'); x.classList.remove('sel'); }); else ta.disabled = true; },
    key: n => { const b = $$('.opt', el)[n]; if (b) pick(b); },
    after: () => ta && setTimeout(() => ta.focus(), 50),
  };
}

function rLuecke(ex, it) {
  const vorLines = ex.vor ? ex.vor.split('\n') : [];
  let g = 0;
  const codeLines = ex.code.split('\n').map(line => line.split('___').map((part, i, arr) => P.hlLine(part) + (i < arr.length - 1 ? `<span class="gap" data-g="${g++}"></span>` : '')).join(''));
  const all = vorLines.map(l => P.hlLine(l)).concat(codeLines);
  const chips = P.shuffle(ex.o.map((o, i) => ({ o, i })));
  const el = P.el(`<div>${kindLabel(it, '✎ Fülle die Lücken')}<h2 class="ex-title sm">${esc(ex.f)}</h2>
    <div class="code gapcode">${all.map((h, i) => `<div class="ln"><span class="n">${i + 1}</span><span class="c">${h || ' '}</span></div>`).join('')}</div>
    <div class="chips">${chips.map((c, k) => `<button class="chip" data-c="${c.i}" data-k="${k}">${esc(c.o)}</button>`).join('')}</div></div>`);
  const fill = new Array(g).fill(null);
  const gaps = $$('.gap', el);
  const draw = () => {
    gaps.forEach((gp, i) => {
      gp.innerHTML = fill[i] === null ? '' : `<button class="chip" data-back="${i}">${esc(ex.o[fill[i]])}</button>`;
      gp.classList.toggle('act', i === fill.indexOf(null));
    });
    $$('.chips .chip', el).forEach(c => c.classList.toggle('used', fill.includes(+c.dataset.c)));
    P.lessonReady();
  };
  el.addEventListener('click', e => {
    if (L.state !== 'answer') return;
    const back = e.target.closest('[data-back]');
    if (back) { fill[+back.dataset.back] = null; P.sfx.play('tap'); draw(); return; }
    const c = e.target.closest('.chips .chip');
    if (c && !c.classList.contains('used')) { const i = fill.indexOf(null); if (i >= 0) { fill[i] = +c.dataset.c; P.sfx.play('select'); draw(); } }
  });
  draw();
  const solCode = () => { let i = 0; return ex.code.replace(/___/g, () => ex.l[i++]); };
  const sol = () => ({ solution: P.codeBlock((ex.vor ? ex.vor + '\n' : '') + solCode()), erkl: ex.e });
  return {
    el, ready: () => fill.every(x => x !== null),
    evaluate: () => ({ ok: Pruefung.lueckeOk(ex, fill.map(i => ex.o[i])), ...sol() }),
    solution: sol,
    mark: () => gaps.forEach((gp, i) => { const c = $('.chip', gp); if (c) c.classList.add(String(ex.o[fill[i]]).trim() === String(ex.l[i]).trim() ? 'right' : 'wrong'); }),
    key: n => { const c = $$('.chips .chip', el).filter(x => !x.classList.contains('used'))[n]; if (c) c.click(); },
  };
}

function rOrdnen(ex, it) {
  const tiles = P.shuffle(ex.z.concat(ex.x || []).map((t, i) => ({ t, i })));
  const placed = [];
  const el = P.el(`<div>${kindLabel(it, '⇅ Bring die Zeilen in die richtige Reihenfolge')}<h2 class="ex-title sm">${esc(ex.f)}</h2>
    ${ex.vor ? `<div class="inputs-note" style="margin:0 0 6px">Schon vorhanden:</div>${P.codeBlock(ex.vor, { extraCls: 'order-pre' })}` : ''}
    <div class="order-area" aria-label="Dein Programm"></div>${inputsNote(ex.inputs)}<div class="order-bank"></div></div>`);
  const area = $('.order-area', el), bank = $('.order-bank', el);
  const chip = (t, attr) => `<button class="chip" ${attr}>${P.hlLine(t.t) || ' '}</button>`;
  const draw = () => {
    area.innerHTML = placed.length ? placed.map((t, k) => chip(t, `data-p="${k}"`)).join('') : '<div class="ph">Tippe unten auf die Zeilen, um dein Programm zusammenzubauen.</div>';
    bank.innerHTML = tiles.map(t => placed.includes(t) ? `<button class="chip used">${P.esc(t.t)}</button>` : chip(t, `data-b="${t.i}"`)).join('');
    P.lessonReady();
  };
  el.addEventListener('click', e => {
    if (L.state !== 'answer') return;
    const p = e.target.closest('[data-p]'); if (p) { placed.splice(+p.dataset.p, 1); P.sfx.play('tap'); draw(); return; }
    const b = e.target.closest('[data-b]'); if (b) { placed.push(tiles.find(t => t.i === +b.dataset.b)); P.sfx.play('select'); draw(); }
  });
  draw();
  const sol = () => ({ solution: P.codeBlock(ex.z.join('\n')), erkl: ex.e });
  return {
    el, ready: () => placed.length > 0,
    evaluate: () => ({ ok: Pruefung.ordnen(ex, placed.map(t => t.t)).ok, ...sol() }),
    solution: sol,
    mark: ok => $$('.chip', area).forEach(c => c.classList.add(ok ? 'right' : 'wrong')),
    key: n => { const b = $$('[data-b]', bank)[n]; if (b) b.click(); },
  };
}

function rFehler(ex, it) {
  const el = P.el(`<div>${kindLabel(it, '🐞 Finde den Fehler')}<h2 class="ex-title sm">${esc(ex.f)}</h2>${P.codeBlock(ex.code, { tap: true })}<div class="inputs-note">Tippe auf die Zeile mit dem Fehler.</div></div>`);
  let sel = null;
  const pick = ln => { if (L.state !== 'answer') return; sel = +ln.dataset.line; $$('.ln', el).forEach(x => x.classList.toggle('sel', x === ln)); P.sfx.play('select'); P.lessonReady(); };
  el.addEventListener('click', e => { const ln = e.target.closest('.ln'); if (ln) pick(ln); });
  const lines = ex.code.split('\n');
  const sol = () => ({ solution: `Zeile ${ex.z + 1}: <code>${esc(lines[ex.z].trim())}</code>`, erkl: ex.e });
  return {
    el, ready: () => sel !== null,
    evaluate: () => ({ ok: sel === ex.z, ...sol() }),
    solution: sol,
    mark: ok => $$('.ln', el).forEach(x => { const i = +x.dataset.line; x.classList.remove('sel'); if (i === ex.z) x.classList.add('right'); else if (i === sel && !ok) x.classList.add('wrong'); }),
    key: n => { const ln = $$('.ln', el)[n]; if (ln) pick(ln); },
  };
}

function rCode(ex, it) {
  const t0 = (ex.tests && ex.tests[0]) || {};
  let goal = '';
  if (ex.p === 'gui') goal = `<div class="goal"><div class="gh">So wird getestet</div><div style="margin-top:4px;font-size:15px">Pyko füllt die Eingabefelder (z. B. mit <code>${esc((t0.felder || []).join(', '))}</code>), klickt auf den ${ex.tests && ex.tests[0] && ex.tests[0].knopf ? (ex.tests[0].knopf + 1) + '.' : 'ersten'} Button und liest die Labels aus. Probier dein Fenster mit ▶ aus!</div></div>`;
  else {
    const r = MiniPy.run(ex.loesung, { inputs: t0.inputs || [], seed: Pruefung.SEED });
    const lbl = ex.p === 'exakt' ? 'So soll die Ausgabe genau aussehen' : ex.p === 'enthaelt' ? 'Beispiel-Ablauf (deine Texte dürfen leicht abweichen)' : 'Beispiel-Ablauf (Werte müssen stimmen, Texte dürfen abweichen)';
    goal = `<div class="goal"><div class="gh">${lbl}${t0.inputs && t0.inputs.length ? ' · mit Eingabe ' + esc(t0.inputs.join(', ')) : ''}</div><pre>${esc(r.transcript.replace(/\n$/, ''))}</pre></div>`;
  }
  const el = P.el(`<div class="code-task">${kindLabel(it, '⌨ Programmieren')}${ex.knobel ? '<div><span class="knobel">Freiwillige Knobel-Challenge</span></div>' : ''}<h2 class="ex-title sm" style="margin:0">${esc(ex.f)}</h2>${goal}<div class="edhost"></div></div>`);
  const R = { el, tries: 0, revealed: false, ready: () => true };
  R.after = () => {
    const host = $('.edhost', el);
    const ed = P.editor(host, { code: ex.start || '', fileName: (L.f ? L.f.lesson.code : 'uebung') + '.py', onRun: () => run.run(), extraButtons: `<button class="th-btn" data-a="tip">${icon('bulb')} Tipp</button>` });
    const run = P.runner(host, () => ed.value, { fileName: (L.f ? L.f.lesson.code : 'uebung') + '.py', editor: ed });
    R.editor = ed;
    $('[data-a="run"]', host).addEventListener('click', () => run.run());
    $('[data-a="reset"]', host).addEventListener('click', () => run.clear());
    $('[data-a="tip"]', host).addEventListener('click', () => {
      const tips = (ex.v || []).map(v => v[1]);
      if (ex.p === 'exakt') tips.push('Die Ausgabe muss Zeichen für Zeichen stimmen – vergleiche mit dem Kasten oben.');
      if (ex.p === 'zahlen') tips.push('Geprüft wird, ob die richtigen Zahlen in der richtigen Reihenfolge ausgegeben werden.');
      if (/input/.test(ex.loesung)) tips.push('Die Eingaben kommen in der Reihenfolge, die in der Aufgabe steht.');
      P.modal(`<div class="big-ic">💡</div><h3>Tipps</h3><ul style="text-align:left;color:var(--ink);font-size:16px">${tips.map(t => `<li style="margin:6px 0">${esc(t)}</li>`).join('') || '<li>Lies die Aufgabe nochmal genau und teste dein Programm mit ▶.</li>'}</ul><div class="acts"><button class="btn" data-close>Danke!</button></div>`);
    });
    if (!ex.start) setTimeout(() => ed.focus(), 60);
  };
  R.evaluate = () => Pruefung.codeAufgabe(ex, R.editor.value);
  R.reveal = () => { R.revealed = true; R.editor.value = ex.loesung; P.toast('Lösung eingefügt – probier sie mit ▶ aus und prüfe dann.'); };
  R.solution = () => ({});
  return R;
}
const RENDER = { mc: rMc, strukto: rMc, ausgabe: rAusgabe, luecke: rLuecke, ordnen: rOrdnen, fehler: rFehler, code: rCode };

/* Selbsttest: alle Karten und Übungen einmal aufbauen (für test-ui) */
P._smoke = () => {
  const errs = [], saved = L;
  L = { state: 'answer', f: P.FLAT[0] };
  const host = document.createElement('div'); host.style.cssText = 'position:absolute;left:-9999px;width:800px'; document.body.appendChild(host);
  for (const f of P.FLAT) {
    (f.lesson.karten || []).forEach((k, i) => { try { const R = rKarte(k); host.appendChild(R.el); if (R.after) R.after(); } catch (e) { errs.push(`${f.lesson.id} Karte ${i}: ${e.message}`); } });
    f.lesson.uebungen.forEach((ex, i) => {
      try {
        const R = RENDER[ex.t](ex, {}); host.appendChild(R.el); if (R.after) R.after(); R.ready();
        if (ex.t !== 'code') { const s = R.solution(); if (!s.solution) throw new Error('keine Lösungsanzeige'); }
        else { const r = R.evaluate(); if (r.ok) throw new Error('leerer Startcode gilt als richtig'); }
      } catch (e) { errs.push(`${f.lesson.id}#${i} (${ex.t}): ${e.message}`); }
    });
  }
  host.remove(); L = saved;
  return errs;
};

/* ================= Tastatur ================= */
document.addEventListener('keydown', e => {
  if (!L || $('#lesson').hidden || $('.modal-bg')) return;
  const inEditor = e.target.closest && e.target.closest('.ed, .sh-inp, textarea, input');
  if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); $('#lprim')?.click(); return; }
  if (inEditor) return;
  if (e.key === 'Enter') { const b = $('#lprim'); if (b && !b.disabled) { e.preventDefault(); b.click(); } return; }
  if (e.key === 'Escape') { quit(); return; }
  if (/^[1-9]$/.test(e.key) && L.state === 'answer' && L.R && L.R.key) { L.R.key(+e.key - 1); }
});

/* ================= Herzen leer / Beenden ================= */
function noHearts(inLesson) {
  const S = P.S;
  P.sfx.play('wrong');
  const m = P.modal(`<div style="width:120px;margin:0 auto">${mascot('sad')}</div><h3>Keine Herzen mehr!</h3><p>Herzen füllen sich mit der Zeit wieder auf (1 alle 30 Minuten). Du kannst sie auch mit Edelsteinen auffüllen oder durch Üben zurückverdienen.</p>
    <div class="acts"><button class="btn blue" data-a="refill" ${S.gems < 50 ? 'disabled' : ''}>Auffüllen · ${icon('gem')} 50 (du hast ${S.gems})</button><button class="btn ghost" data-a="ueben">Üben, um Herzen zu verdienen</button><button class="btn ghost dark" data-a="end">${inLesson ? 'Lektion beenden' : 'Schließen'}</button></div>`);
  m.querySelector('[data-a="refill"]').addEventListener('click', () => { S.gems -= 50; S.hearts = 5; S.heartsAt = 0; P.save(); P.sfx.play('heart'); m.close(); if (inLesson) { drawHearts(); if (L.state === 'feedback' && L.it.ex && L.it.ex.t !== 'code') cont(false); else { L.state = 'answer'; foot(); } } P.refreshChrome(); });
  m.querySelector('[data-a="ueben"]').addEventListener('click', () => { m.close(); if (inLesson) close('ueben'); else P.go('ueben'); });
  m.querySelector('[data-a="end"]').addEventListener('click', () => { m.close(); if (inLesson) close(); });
}
function quit() {
  if (L.mode === 'lesson' && L.progress > 0) {
    const m = P.modal(`<div style="width:110px;margin:0 auto">${mascot('sad')}</div><h3>Warte, geh nicht!</h3><p>Wenn du jetzt aufhörst, verlierst du deinen Fortschritt in dieser Lektion.</p><div class="acts"><button class="btn blue" data-close>Weiterlernen</button><button class="btn ghost dark" data-a="end">Lektion beenden</button></div>`);
    m.querySelector('[data-a="end"]').addEventListener('click', () => { m.close(); close(); });
  } else close();
}
function close(to) {
  $('#lesson').hidden = true; $('#lesson').innerHTML = '';
  document.body.style.overflow = '';
  const back = to || (L && L.mode === 'practice' ? 'ueben' : 'lernen');
  L = null;
  P._scrolledOnce = false;
  P.go(back);
}

/* ================= Abschluss ================= */
function finish() {
  const S = P.S;
  const secs = Math.round((Date.now() - L.start) / 1000);
  const acc = L.exCount ? Math.round((L.exCount - L.wrong.size) / L.exCount * 100) : 100;
  const perfect = L.wrong.size === 0 && L.exCount > 0;
  let xp;
  if (L.mode === 'lesson') {
    const l = L.f.lesson, prev = S.done[l.id];
    xp = L.repeat ? 5 : l.art === 'aufgabe' ? 15 : 10;
    if (perfect) { xp += 5; S.perfect++; }
    S.done[l.id] = { times: (prev ? prev.times : 0) + 1, best: Math.max(prev ? prev.best : 0, acc), last: P.dayKey() };
    S.gems += 5 + (perfect ? 5 : 0);
  } else {
    xp = 10; S.practice++;
    if (S.hearts < 5) { S.hearts++; if (S.hearts >= 5) S.heartsAt = 0; }
  }
  S.codeSolved += L.codeSolved; S.guiSolved += L.guiSolved;
  const res = P.recordDay(xp);
  const h = new Date().getHours();
  P.checkBadges({ eule: h >= 22, frueh: h < 7 && h >= 4 });
  P.save();
  P.sfx.play('done'); P.confetti();
  const inner = $('#linner');
  inner.className = 'l-inner';
  const titel = L.mode === 'practice' ? 'Training geschafft!' : perfect ? 'Perfekte Lektion!' : 'Lektion geschafft!';
  inner.innerHTML = `<div class="done-screen">${mascot('happy')}<h2>${titel}</h2><div class="sub">${L.mode === 'practice' ? '+1 Herz fürs Üben ❤️' : perfect ? 'Kein einziger Fehler – Bonus-XP!' : L.f ? esc(L.f.lesson.code + ' · ' + L.f.lesson.titel) : ''}</div>
    <div class="statrow"><div class="sc o"><div class="sh">XP gesamt</div><div class="sv">${icon('bolt')}<span data-count="${xp}">0</span></div></div><div class="sc g"><div class="sh">${acc >= 90 ? 'Stark' : 'Genauigkeit'}</div><div class="sv">${icon('target')}<span data-count="${acc}" data-suf="%">0</span></div></div><div class="sc b"><div class="sh">${secs < 120 ? 'Blitzschnell' : 'Zeit'}</div><div class="sv">${icon('clock')}${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}</div></div></div></div>`;
  $$('[data-count]', inner).forEach(s => { const target = +s.dataset.count, suf = s.dataset.suf || ''; let v = 0; const st = Math.max(1, Math.ceil(target / 25)); const t = setInterval(() => { v = Math.min(target, v + st); s.textContent = v + suf; if (v >= target) clearInterval(t); }, 28); });
  $('#lbar').firstElementChild.style.width = '100%';
  const f = $('#lfoot'); f.className = 'l-foot';
  f.firstElementChild.innerHTML = `<span></span><button class="btn" id="lprim">Weiter</button>`;
  L.state = 'done';
  $('#lprim').onclick = () => {
    if (res.goalReached) P.toast(`🎯 Tagesziel erreicht! +10 ${icon('gem')}`);
    if (res.extended) streakScreen(res); else close();
  };
}
function streakScreen(res) {
  const S = P.S;
  P.sfx.play('streak');
  const names = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
  let week = '<div class="week">';
  for (let i = -6; i <= 0; i++) { const d = P.addDays(i), k = P.dayKey(d); week += `<div class="d"><span>${names[d.getDay()]}</span><span class="dot ${S.days[k] ? 'on' : ''}">${S.days[k] ? icon('check') : ''}</span></div>`; }
  week += '</div>';
  $('#linner').innerHTML = `<div class="done-screen streak-screen">${icon('fire', 'flame')}<div class="big">${S.streak}</div><div class="lbl">${S.streak === 1 ? 'Tag Streak' : 'Tage Streak'}</div>${week}<div class="sub">${res.froze ? 'Dein Streak-Schutz hat deine Serie gerettet! 🧊' : S.streak === 1 ? 'Super Start! Lerne morgen wieder, damit deine Serie wächst.' : 'Klasse – bleib dran und lerne jeden Tag!'}</div></div>`;
  $('#lprim').onclick = () => close();
}
})();
