/* Pyko – zeichnet Struktogramme (Nassi-Shneiderman) als HTML.
   Format: { titel?, bloecke: [...] } oder direkt ein Array von Blöcken.
   Block: "Anweisung" | { wenn, ja: [...], nein: [...] } | { solange, tue: [...] } | { zaehle, tue: [...] } */
(function (root) {
'use strict';
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function bloecke(list) {
  if (!list || !list.length) return '<div class="ns-a ns-leer">∅</div>';
  return list.map(block).join('');
}
function block(b) {
  if (typeof b === 'string') return `<div class="ns-a">${esc(b)}</div>`;
  if (b.wenn !== undefined) {
    return `<div class="ns-if"><div class="ns-if-kopf"><svg class="ns-if-tri" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><line x1="0" y1="0" x2="50" y2="100"/><line x1="100" y1="0" x2="50" y2="100"/></svg>`
      + `<span class="ns-if-bed">${esc(b.wenn)}</span><span class="ns-j">j</span><span class="ns-n">n</span></div>`
      + `<div class="ns-if-zweige"><div class="ns-zweig">${bloecke(b.ja)}</div><div class="ns-zweig">${bloecke(b.nein)}</div></div></div>`;
  }
  if (b.solange !== undefined || b.zaehle !== undefined) {
    const kopf = b.solange !== undefined ? 'solange ' + b.solange : b.zaehle;
    return `<div class="ns-loop"><div class="ns-loop-kopf">${esc(kopf)}</div><div class="ns-loop-body">${bloecke(b.tue)}</div></div>`;
  }
  return '';
}
function render(d) {
  const list = Array.isArray(d) ? d : d.bloecke;
  const titel = Array.isArray(d) ? '' : d.titel;
  return `<div class="ns" role="img" aria-label="Struktogramm${titel ? ' ' + esc(titel) : ''}">${titel ? `<div class="ns-titel">${esc(titel)}</div>` : ''}<div class="ns-body">${bloecke(list)}</div></div>`;
}
root.NS = { render };
})(typeof window !== 'undefined' ? window : globalThis);
