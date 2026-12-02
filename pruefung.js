/* Pyko – prüft Antworten (wird von der App und den Selbsttests benutzt) */
(function (root) {
'use strict';
const SEED = 7;
const NUM_RE = /-?\d+(?:\.\d+)?(?:e[+-]?\d+)?/gi;

const zahlenAus = text => (String(text).match(NUM_RE) || []).map(Number);
const nahe = (a, b) => Math.abs(a - b) <= Math.max(0.011, Math.abs(b) * 0.002);
const normText = t => String(t).toLowerCase().replace(/\s+/g, ' ').trim();
function normZeilen(t) {
  const z = String(t).replace(/\r/g, '').split('\n').map(l => l.replace(/[ \t]+/g, ' ').trim());
  while (z.length && z[z.length - 1] === '') z.pop();
  return z.join('\n');
}
function zahlenPassen(soll, ist, beliebig) {
  if (beliebig) {
    const rest = ist.slice();
    return soll.every(z => { const i = rest.findIndex(x => nahe(x, z)); if (i < 0) return false; rest.splice(i, 1); return true; });
  }
  let j = 0;
  for (const z of soll) {
    while (j < ist.length && !nahe(ist[j], z)) j++;
    if (j >= ist.length) return false;
    j++;
  }
  return true;
}
const ohneKommentare = code => code.split('\n').map(l => l.replace(/#.*$/, '')).join('\n');

/* GUI-Programm ausführen: Felder füllen, Knopf drücken, Texte aller Labels einsammeln */
function guiLauf(code, felder, knopf) {
  const r = MiniPy.run(code, { seed: SEED });
  if (r.error) return { fehler: r.error, text: r.stdout };
  if (!r.gui) return { fehler: { type: 'GUI', message: 'Es wurde kein Fenster erzeugt (Tk()).', hint: 'Ein GUI-Programm braucht fenster = Tk().', text: 'Es wurde kein Fenster erzeugt.' }, text: r.stdout };
  const entries = r.gui.widgets.filter(w => w.kind === 'Entry' && !w.hidden);
  (felder || []).forEach((v, i) => { if (entries[i]) entries[i].value = String(v); });
  const buttons = r.gui.widgets.filter(w => w.kind === 'Button' && !w.hidden);
  const b = buttons[knopf || 0];
  if (!b || b.props.command === undefined) return { fehler: { type: 'GUI', message: 'Kein Button mit command=... gefunden.', hint: 'Der Button braucht command=funktionsname (ohne Klammern).', text: 'Kein Button mit command gefunden.' }, text: r.stdout };
  const res = r.session.call(b.props.command);
  if (res.error) return { fehler: res.error, text: r.stdout };
  const pos = w => w.grid ? w.grid.row * 100 + w.grid.column : 10000 + w.id;
  const labels = r.gui.widgets.filter(w => w.kind === 'Label' && !w.hidden).sort((a, c) => pos(a) - pos(c) || a.id - c.id);
  const text = labels.map(l => l.props.text === undefined ? '' : MiniPy.format(l.props.text)).join('\n') + '\n' + r.stdout + res.segments.filter(s => s.kind === 'out').map(s => s.text).join('');
  return { fehler: null, text };
}

function vergleiche(modus, sollText, istText, t, ex) {
  if (modus === 'exakt') return normZeilen(sollText) === normZeilen(istText);
  if (t.muss && !t.muss.every(m => normText(istText).includes(normText(m)))) return false;
  if (t.nicht && t.nicht.some(m => normText(istText).includes(normText(m)))) return false;
  if (modus === 'enthaelt') return true;
  const soll = t.zahlen || zahlenAus(sollText);
  if (!soll.length) return normText(istText) !== '';
  return zahlenPassen(soll, zahlenAus(istText), ex.beliebig);
}

/* Code-Aufgabe prüfen. Ergebnis: { ok, grund, meldung?, fehler?, faelle: [...] } */
function codeAufgabe(ex, code) {
  const syntax = MiniPy.syntaxCheck(code);
  if (syntax) return { ok: false, grund: 'fehler', fehler: syntax, faelle: [] };
  const rein = ohneKommentare(code);
  for (const [re, text] of ex.v || []) {
    if (!new RegExp(re, 'm').test(rein)) return { ok: false, grund: 'verlangt', meldung: text, faelle: [] };
  }
  const modus = ex.p || 'zahlen';
  const tests = ex.tests && ex.tests.length ? ex.tests : [{}];
  const faelle = [];
  for (const t of tests) {
    let soll, ist;
    if (modus === 'gui') {
      soll = guiLauf(ex.loesung, t.felder, t.knopf);
      ist = guiLauf(code, t.felder, t.knopf);
    } else {
      const s = MiniPy.run(ex.loesung, { inputs: t.inputs || [], seed: SEED });
      const i = MiniPy.run(code, { inputs: t.inputs || [], seed: SEED });
      soll = { fehler: s.error, text: s.stdout };
      ist = { fehler: i.error, text: i.stdout, transcript: i.transcript };
    }
    const fall = { eingaben: t.inputs || t.felder || [], erwartet: soll.text, bekommen: ist.text, fehler: ist.fehler, ok: false, test: t };
    if (!ist.fehler) fall.ok = vergleiche(modus === 'gui' ? (t.muss || t.nicht ? 'enthaelt+zahlen' : 'zahlen') : modus, soll.text, ist.text, t, ex);
    faelle.push(fall);
  }
  return { ok: faelle.every(f => f.ok), grund: 'test', faelle };
}

/* Code-Zeilen ordnen: richtig, wenn die Reihenfolge stimmt oder das Programm gleich arbeitet */
function ordnen(ex, reihenfolge) {
  const richtig = ex.z;
  if (reihenfolge.length === richtig.length && reihenfolge.every((z, i) => z === richtig[i])) return { ok: true };
  if ((ex.x || []).some(x => reihenfolge.includes(x))) return { ok: false };
  if (reihenfolge.length !== richtig.length) return { ok: false };
  const sortiert = a => a.slice().sort().join('\n');
  if (sortiert(reihenfolge) !== sortiert(richtig)) return { ok: false };
  const vor = ex.vor ? ex.vor + '\n' : '', nach = ex.nach ? '\n' + ex.nach : '';
  const s = MiniPy.run(vor + richtig.join('\n') + nach, { inputs: ex.inputs || [], seed: SEED });
  const i = MiniPy.run(vor + reihenfolge.join('\n') + nach, { inputs: ex.inputs || [], seed: SEED });
  if (i.error || s.error) return { ok: false };
  const guiText = r => r.gui ? r.gui.widgets.map(w => w.kind + JSON.stringify(w.grid) + MiniPy.format(w.props.text === undefined ? '' : w.props.text)).join('|') : '';
  return { ok: s.stdout === i.stdout && guiText(s) === guiText(i) && s.stdout + guiText(s) !== '' };
}

function lueckeOk(ex, gefuellt) {
  const norm = a => a.map(x => String(x).trim());
  const passt = l => norm(l).join('\u0001') === norm(gefuellt).join('\u0001');
  return passt(ex.l) || (ex.alt || []).some(passt);
}

function ausgabeErwartet(ex) {
  const r = MiniPy.run(ex.code, { inputs: ex.inputs || [], seed: SEED });
  return { text: r.stdout, fehler: r.error };
}
const ausgabeGleich = (soll, ist) => normZeilen(soll) === normZeilen(ist);

root.Pruefung = { codeAufgabe, ordnen, lueckeOk, ausgabeErwartet, ausgabeGleich, guiLauf, zahlenAus, normZeilen, SEED };
})(typeof window !== 'undefined' ? window : globalThis);
