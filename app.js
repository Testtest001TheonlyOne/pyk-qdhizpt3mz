/* Pyko – App: Speicherstand, Lernpfad, Seiten, Abzeichen, Installation */
'use strict';
(function () {
const { $, $$, esc, icon, mascot } = P;
const KURS = window.KURS;
const FARBEN = [['#4cc764', '#38a64f'], ['#2f9bff', '#1a7bd6'], ['#a974ff', '#8a52e6'], ['#ff9f1a', '#de7f00'], ['#ff6fb1', '#e04d93'], ['#1fc2b5', '#11998e'], ['#f25562', '#c93a47'], ['#6c6cff', '#4b4bdc'], ['#7bc62d', '#5ea31a'], ['#19b5e8', '#0e8fbb'], ['#e8a400', '#bf8600']];
P.farbe = i => FARBEN[i % FARBEN.length];

/* ================= Kursindex ================= */
const FLAT = [];
KURS.forEach(ab => ab.einheiten.forEach(u => u.lektionen.forEach(l => FLAT.push({ ab, unit: u, lesson: l, idx: FLAT.length }))));
const BY_ID = new Map(FLAT.map(f => [f.lesson.id, f]));
P.FLAT = FLAT; P.byId = id => BY_ID.get(id);
P.exByRef = ref => { const [id, i] = ref.split('#'); const f = BY_ID.get(id); return f && f.lesson.uebungen[+i] ? { f, ex: f.lesson.uebungen[+i], ref } : null; };

/* ================= Speicherstand ================= */
const KEY = 'pyko-v1';
const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const addDays = n => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + n); return d; };
P.dayKey = dayKey; P.addDays = addDays;
const DEF = () => ({ v: 1, name: 'Du', since: dayKey(), xp: 0, gems: 50, hearts: 5, heartsAt: 0, streak: 0, lastDay: null, freeze: 0, days: {}, goal: 20, goalDay: null, done: {}, chests: {}, mistakes: [], badges: {}, codeSolved: 0, guiSolved: 0, perfect: 0, practice: 0, ichKann: {}, settings: { sound: true, unlimited: false, theme: 'auto' } });
function load() {
  let s = null;
  try { s = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (_) { s = null; }
  const d = DEF();
  if (!s || typeof s !== 'object') return d;
  const r = Object.assign(d, s);
  r.settings = Object.assign(DEF().settings, s.settings || {});
  for (const k of ['days', 'done', 'chests', 'badges', 'ichKann']) if (!r[k] || typeof r[k] !== 'object' || Array.isArray(r[k])) r[k] = {};
  if (!Array.isArray(r.mistakes)) r.mistakes = [];
  r.mistakes = r.mistakes.filter(m => typeof m === 'string' && P.exByRef(m));
  for (const k of ['xp', 'gems', 'hearts', 'streak', 'freeze', 'codeSolved', 'guiSolved', 'perfect', 'practice', 'goal']) if (typeof r[k] !== 'number' || !isFinite(r[k])) r[k] = d[k];
  r.hearts = Math.max(0, Math.min(5, r.hearts));
  return r;
}
const S = P.S = load();
P.save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (_) { } };
P.sfx.on = S.settings.sound;

P.regenHearts = () => {
  if (S.hearts >= 5) { S.heartsAt = 0; return; }
  const now = Date.now(), STEP = 30 * 60e3;
  if (!S.heartsAt) S.heartsAt = now;
  while (S.hearts < 5 && now - S.heartsAt >= STEP) { S.hearts++; S.heartsAt += STEP; }
  if (S.hearts >= 5) S.heartsAt = 0;
};
P.loseHeart = () => {
  if (S.settings.unlimited) return false;
  if (S.hearts >= 5) S.heartsAt = Date.now();
  S.hearts = Math.max(0, S.hearts - 1); P.save(); return true;
};
P.showStreak = () => {
  const y = dayKey(addDays(-1)), yy = dayKey(addDays(-2));
  if (S.lastDay === dayKey() || S.lastDay === y) return S.streak;
  if (S.lastDay === yy && S.freeze > 0) return S.streak;
  return 0;
};
P.recordDay = (xp) => {
  const t = dayKey();
  S.days[t] = (S.days[t] || 0) + xp;
  S.xp += xp;
  let extended = false, froze = false;
  if (S.lastDay !== t) {
    if (S.lastDay === dayKey(addDays(-1))) S.streak++;
    else if (S.lastDay === dayKey(addDays(-2)) && S.freeze > 0) { S.freeze--; S.streak++; froze = true; }
    else S.streak = 1;
    S.lastDay = t; extended = true;
  }
  let goalReached = false;
  if (S.days[t] >= S.goal && S.goalDay !== t) { S.goalDay = t; S.gems += 10; goalReached = true; }
  P.save();
  return { extended, froze, goalReached };
};
P.currentIdx = () => { const i = FLAT.findIndex(f => !S.done[f.lesson.id]); return i < 0 ? FLAT.length : i; };
P.isDone = id => !!S.done[id];

/* ================= Abzeichen ================= */
const BADGES = [
  { id: 'erste', em: '🐣', n: 'Erste Lektion', d: 'Deine erste Lektion geschafft', ok: () => Object.keys(S.done).length >= 1 },
  { id: 'perfekt', em: '💯', n: 'Fehlerfrei', d: 'Eine Lektion ohne Fehler', ok: () => S.perfect >= 1 },
  { id: 'perfekt10', em: '🎯', n: 'Präzise', d: '10 fehlerfreie Lektionen', ok: () => S.perfect >= 10 },
  { id: 'streak3', em: '🔥', n: 'Am Ball', d: '3 Tage in Folge gelernt', ok: () => S.streak >= 3 },
  { id: 'streak7', em: '📅', n: 'Wochen-Streak', d: '7 Tage in Folge gelernt', ok: () => S.streak >= 7 },
  { id: 'xp100', em: '⚡', n: '100 XP', d: '100 Erfahrungspunkte gesammelt', ok: () => S.xp >= 100 },
  { id: 'xp500', em: '🌟', n: '500 XP', d: '500 Erfahrungspunkte gesammelt', ok: () => S.xp >= 500 },
  { id: 'xp1000', em: '👑', n: '1000 XP', d: '1000 Erfahrungspunkte gesammelt', ok: () => S.xp >= 1000 },
  { id: 'code1', em: '⌨️', n: 'Erster Code', d: 'Erste Code-Aufgabe selbst gelöst', ok: () => S.codeSolved >= 1 },
  { id: 'code10', em: '🧑‍💻', n: 'Code-Profi', d: '10 Code-Aufgaben gelöst', ok: () => S.codeSolved >= 10 },
  { id: 'code30', em: '🚀', n: 'Code-Rakete', d: '30 Code-Aufgaben gelöst', ok: () => S.codeSolved >= 30 },
  { id: 'gui', em: '🪟', n: 'Fensterbauer', d: 'Eine GUI-Aufgabe gelöst', ok: () => S.guiSolved >= 1 },
  { id: 'lf2', em: '🥈', n: 'Lernfortschritt 2', d: 'Alle Pflicht-Lektionen von LF2', ok: () => abDone('lf2') },
  { id: 'lf3', em: '🥇', n: 'Lernfortschritt 3', d: 'Alle Pflicht-Lektionen von LF3', ok: () => abDone('lf3') },
  { id: 'ueben', em: '🏋️', n: 'Trainingsfleißig', d: '5 Übungseinheiten abgeschlossen', ok: () => S.practice >= 5 },
  { id: 'eule', em: '🦉', n: 'Nachteule', d: 'Nach 22 Uhr gelernt', ok: () => false },
  { id: 'frueh', em: '🌅', n: 'Frühaufsteher', d: 'Vor 7 Uhr gelernt', ok: () => false },
];
function abDone(id) { const ab = KURS.find(a => a.id === id); return ab.einheiten.filter(u => !u.zusatz).every(u => u.lektionen.filter(l => !l.zusatz).every(l => S.done[l.id])); }
P.checkBadges = (extra = {}) => {
  const neu = [];
  for (const b of BADGES) {
    if (S.badges[b.id]) continue;
    if (b.ok() || extra[b.id]) { S.badges[b.id] = dayKey(); neu.push(b); }
  }
  if (neu.length) P.save();
  neu.forEach((b, i) => setTimeout(() => { P.sfx.play('badge'); P.toast(`<span style="font-size:24px">${b.em}</span> Abzeichen: ${esc(b.n)}`, 'badge'); }, 700 + i * 900));
  return neu;
};

/* ================= Navigation / Rahmen ================= */
const NAV = [
  { id: 'lernen', t: 'Lernen', i: 'home', c: '#4cc764' },
  { id: 'ueben', t: 'Üben', i: 'dumbbell', c: '#2f9bff' },
  { id: 'werkstatt', t: 'Werkstatt', i: 'code', c: '#1fc2b5', desk: true },
  { id: 'ichkann', t: 'Ich-kann-Liste', i: 'list', c: '#a974ff' },
  { id: 'profil', t: 'Profil', i: 'user', c: '#ff9f1a' },
  { id: 'mehr', t: 'Mehr', i: 'dots', c: '#8ea2ad' },
];
let view = 'lernen';
function renderSide() {
  $('#side').innerHTML = `<div class="logo">${mascot()}<span>pyko</span></div>` + NAV.map(n => `<button class="nav ${n.id === view ? 'on' : ''} ${n.desk ? 'desk' : ''}" data-go="${n.id}" aria-label="${esc(n.t)}"><span class="ni" style="color:${n.c}">${icon(n.i)}</span><span class="nt">${esc(n.t)}</span>${n.id === 'ueben' && S.mistakes.length ? `<span class="badge">${S.mistakes.length}</span>` : ''}</button>`).join('') + '<div class="spacer"></div>';
}
function statsHtml() {
  P.regenHearts();
  const st = P.showStreak();
  return `<button class="stat fire ${st ? '' : 'off'}" data-pop="streak" title="Tage-Streak">${icon('fire')}<span>${st}</span></button>
    <button class="stat gem" data-pop="gems" title="Edelsteine">${icon('gem')}<span>${S.gems}</span></button>
    <button class="stat heart" data-pop="hearts" title="Herzen">${icon('heart')}<span>${S.settings.unlimited ? '∞' : S.hearts}</span></button>`;
}
function renderRail() {
  const t = dayKey(), today = S.days[t] || 0, pct = Math.min(100, Math.round(today / S.goal * 100));
  const ikTotal = KURS.reduce((n, ab) => n + ab.ichKann.length, 0);
  const ikDone = KURS.reduce((n, ab) => n + ab.ichKann.filter(ik => ik.lektionen.every(id => S.done[id])).length, 0);
  const next = BADGES.find(b => !S.badges[b.id] && !['eule', 'frueh'].includes(b.id));
  $('#rail').innerHTML = `<div class="topstats">${statsHtml()}</div>
    ${isStandalone() ? '' : `<button class="box" data-install style="display:flex;gap:14px;align-items:center;text-align:left;width:100%;background:var(--bg)"><span style="color:var(--green);font-size:34px">${icon('download')}</span><span><b style="font-size:17px">Pyko als App installieren</b><br><span class="sub">Am PC und auf dem Handy – auch offline</span></span></button>`}
    <div class="box"><h3>Tagesziel</h3><div style="display:flex;gap:14px;align-items:center">${icon('target', 'tg')}<div style="flex:1"><div style="font-weight:800;margin-bottom:6px">${today} / ${S.goal} XP heute</div><div class="bar gold"><i style="width:${pct}%"></i></div></div></div></div>
    <div class="box"><h3>Ich-kann-Liste</h3><div class="sub" style="margin-bottom:10px">${ikDone} von ${ikTotal} Feinzielen erreicht</div><div class="bar"><i style="width:${ikTotal ? ikDone / ikTotal * 100 : 0}%;background:var(--purple)"></i></div><button class="linkbtn" data-go="ichkann" style="margin-top:8px;padding-left:0">Liste ansehen</button></div>
    ${next ? `<div class="box"><h3>Nächstes Abzeichen</h3><div style="display:flex;gap:12px;align-items:center"><div style="font-size:34px">${next.em}</div><div><div style="font-weight:900">${esc(next.n)}</div><div class="sub">${esc(next.d)}</div></div></div></div>` : ''}
    <div class="sub" style="font-size:13px;padding:0 4px">Inhalte aus „S-Lernfortschritt 2.zip“ · Lernfortschritt 2 & 3 (Python)</div>`;
  $('#rail .tg').style.cssText = 'width:44px;height:44px;color:var(--red)';
}
P.refreshChrome = () => { renderSide(); renderRail(); const mb = $('.mobilebar'); if (mb) mb.innerHTML = mobileBarInner(); };
const mobileBarInner = () => `<span style="display:flex;align-items:center;gap:8px"><span style="font-weight:900;color:var(--green);font-size:20px">pyko</span>${installBtn()}</span><div style="display:flex;gap:2px">${statsHtml()}</div>`;

P.go = (v, opts = {}) => {
  view = v;
  if (location.hash !== '#' + v) history.replaceState(null, '', '#' + v);
  renderSide(); renderRail();
  const main = $('#main');
  main.innerHTML = `<div class="mobilebar">${mobileBarInner()}</div><div id="view"></div>`;
  const host = $('#view');
  ({ lernen: viewPath, ueben: viewUeben, ichkann: viewIchKann, profil: viewProfil, mehr: viewMehr, werkstatt: viewWerkstatt }[v] || viewPath)(host, opts);
  if (!opts.keepScroll && v !== 'lernen') window.scrollTo(0, 0);
};

document.addEventListener('click', e => {
  const g = e.target.closest('[data-go]');
  if (g) { P.sfx.play('tap'); P.go(g.dataset.go); return; }
  const p = e.target.closest('[data-pop]');
  if (p) { P.sfx.play('tap'); statPopup(p.dataset.pop); return; }
  if (e.target.closest('[data-install]')) { P.sfx.play('tap'); P.installHelp(); }
});

function statPopup(kind) {
  if (kind === 'streak') {
    const st = P.showStreak();
    P.modal(`<div class="big-ic" style="color:var(--orange)">${icon('fire', 'big')}</div><h3>${st} ${st === 1 ? 'Tag' : 'Tage'} Streak</h3><p>${st ? 'Lerne heute, damit deine Serie weiterläuft!' : 'Mach heute eine Lektion und starte eine neue Serie.'}</p>${weekHtml()}<p style="margin-top:14px">${icon('ice')} Streak-Schutz: <b>${S.freeze}</b> – rettet deine Serie, wenn du einen Tag verpasst.</p><div class="acts"><button class="btn" data-close>Alles klar</button></div>`);
    $$('.modal .big').forEach(s => s.style.cssText = 'width:72px;height:72px');
  } else if (kind === 'gems') shopModal();
  else heartsModal();
}
function weekHtml() {
  const names = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
  let h = '<div class="week">';
  for (let i = -6; i <= 0; i++) { const d = addDays(i), k = dayKey(d); h += `<div class="d"><span>${names[d.getDay()]}</span><span class="dot ${S.days[k] ? 'on' : ''}">${S.days[k] ? icon('check') : ''}</span></div>`; }
  return h + '</div>';
}
function heartsModal() {
  P.regenHearts();
  const mins = S.hearts < 5 && S.heartsAt ? Math.max(1, Math.ceil((S.heartsAt + 30 * 60e3 - Date.now()) / 60e3)) : 0;
  const m = P.modal(`<div class="big-ic" style="color:var(--red)">${icon('heart')}</div><h3>${S.settings.unlimited ? 'Unbegrenzte Herzen' : `${S.hearts} von 5 Herzen`}</h3>
    <p>${S.settings.unlimited ? 'Herzen sind in den Einstellungen ausgeschaltet.' : S.hearts >= 5 ? 'Du hast alle Herzen. Jeder Fehler in einer Lektion kostet eins.' : `Nächstes Herz in ${mins} Minuten. Über „Üben“ verdienst du Herzen zurück.`}</p>
    <div class="acts">${!S.settings.unlimited && S.hearts < 5 ? `<button class="btn blue" data-a="refill" ${S.gems < 50 ? 'disabled' : ''}>Auffüllen · ${icon('gem')} 50</button><button class="btn ghost" data-a="ueben">Üben, um Herzen zu verdienen</button>` : ''}<button class="btn ghost dark" data-close>Schließen</button></div>`);
  m.querySelector('[data-a="refill"]')?.addEventListener('click', () => { S.gems -= 50; S.hearts = 5; S.heartsAt = 0; P.save(); P.sfx.play('heart'); m.close(); P.refreshChrome(); P.toast('Herzen aufgefüllt ❤️'); });
  m.querySelector('[data-a="ueben"]')?.addEventListener('click', () => { m.close(); P.go('ueben'); });
}
function shopModal() {
  const m = P.modal(`<div class="big-ic" style="color:#1cb0f6">${icon('gem')}</div><h3>${S.gems} Edelsteine</h3><p>Edelsteine bekommst du für Lektionen, Truhen und das Tagesziel.</p>
    <div class="acts" style="text-align:left">
      <button class="pcard" data-a="hearts" ${S.gems < 50 || S.hearts >= 5 || S.settings.unlimited ? 'disabled' : ''}><span class="ic" style="background:var(--red)">${icon('heart')}</span><span><span class="tt">Herzen auffüllen</span><br><span class="ds">${icon('gem')} 50</span></span></button>
      <button class="pcard" data-a="freeze" ${S.gems < 100 || S.freeze >= 2 ? 'disabled' : ''}><span class="ic" style="background:#19b5e8">${icon('ice')}</span><span><span class="tt">Streak-Schutz (${S.freeze}/2)</span><br><span class="ds">${icon('gem')} 100 · rettet einen verpassten Tag</span></span></button>
    </div><div class="acts"><button class="btn ghost dark" data-close>Schließen</button></div>`);
  m.querySelector('[data-a="hearts"]').addEventListener('click', () => { S.gems -= 50; S.hearts = 5; S.heartsAt = 0; P.save(); P.sfx.play('heart'); m.close(); P.refreshChrome(); P.toast('Herzen aufgefüllt ❤️'); });
  m.querySelector('[data-a="freeze"]').addEventListener('click', () => { S.gems -= 100; S.freeze++; P.save(); P.sfx.play('chest'); m.close(); P.refreshChrome(); P.toast('Streak-Schutz gekauft 🧊'); });
}

/* ================= Lernpfad ================= */
const OFFS = [0, -52, -80, -52, 0, 52, 80, 52];
function viewPath(host) {
  const cur = P.currentIdx();
  let h = '<div class="path-wrap">';
  for (const ab of KURS) {
    const req = FLAT.filter(f => f.ab === ab);
    const dn = req.filter(f => S.done[f.lesson.id]).length;
    h += `<div class="lf-head">${mascot()}<div style="flex:1"><div class="t">${esc(ab.titel)}</div><div class="s">${dn} von ${req.length} Lektionen · ${ab.einheiten.length} Einheiten</div><div class="bar"><i style="width:${req.length ? dn / req.length * 100 : 0}%"></i></div></div></div>`;
    ab.einheiten.forEach((u, ui) => {
      const [c, d] = P.farbe(u.farbe);
      h += `<section class="unit" style="--c:${c};--d:${d}" data-unit="${u.id}"><div class="ubanner" style="--c:${c};--d:${d}"><div class="in"><div style="min-width:0"><div class="k">${esc(ab.kurz)} · ${u.code && u.code !== 'Zusatz' ? (/^\d+$/.test(u.code) ? 'Abschnitt ' + u.code : esc(u.code)) : 'Zusatz'}${u.zusatz ? '<span class="za">ZA</span>' : ''}</div><div class="h">${esc(u.titel)}</div>${u.untertitel ? `<div class="u">${esc(u.untertitel)}</div>` : ''}</div><button class="mb" data-merk="${u.id}" title="Merkblatt">${icon('book')}<span>Merkblatt</span></button></div></div><div class="nodes">`;
      const shift = ui % 2 ? 4 : 0;
      u.lektionen.forEach((l, li) => {
        const f = BY_ID.get(l.id);
        const x = OFFS[(li + shift) % OFFS.length];
        const done = !!S.done[l.id], isCur = f.idx === cur, locked = !done && f.idx > cur;
        const side = x > 0 ? 'l' : 'r';
        h += `<div class="nrow"><div class="node-wrap" style="--x:${x}px">
          ${isCur ? `<div class="startbub" style="--c:${c}">${done ? 'Wiederholen' : f.idx === 0 && !Object.keys(S.done).length ? 'Start' : 'Weiter'}</div>` : ''}
          <button class="node ${done ? 'done' : ''} ${isCur ? 'cur' : ''} ${locked ? 'locked' : ''}" data-lesson="${l.id}" aria-label="${esc(l.code + ' ' + l.titel)}">${icon(locked ? 'lock' : l.art === 'aufgabe' ? 'code' : 'star')}</button>
          <div class="nlabel ${side}"><b>${esc(l.code)}<span class="tag">${l.art === 'aufgabe' ? 'Aufgabe' : 'Info'}</span></b>${esc(l.titel)}${l.thema ? ' · ' + esc(l.thema) : ''}</div>
        </div></div>`;
        if (li === Math.floor(u.lektionen.length / 2) - 1 && u.lektionen.length > 2) h += `<div class="deco ${ui % 2 ? 'r' : 'l'}">${mascot()}</div>`;
      });
      const allDone = u.lektionen.every(l => S.done[l.id]);
      const opened = !!S.chests[u.id];
      h += `<div class="nrow"><div class="node-wrap" style="--x:${OFFS[(u.lektionen.length + shift) % OFFS.length]}px"><button class="node chest ${opened ? 'opened' : ''}" data-chest="${u.id}" aria-label="Schatztruhe">${P.chestSvg(opened)}</button></div></div>`;
      h += '</div></section>';
      void allDone;
    });
  }
  h += `<div style="text-align:center;padding:30px 0 10px;color:var(--muted)">${mascot('happy', 'endm')}<div style="font-weight:900;font-size:18px;margin-top:8px">Mehr kommt mit dem nächsten Lernfortschritt!</div></div></div>`;
  host.innerHTML = h;
  $$('.endm', host).forEach(s => s.style.cssText = 'width:90px;height:90px');
  const curNode = $('.node.cur', host);
  if (curNode && !P._scrolledOnce) { P._scrolledOnce = true; setTimeout(() => curNode.scrollIntoView({ block: 'center', behavior: 'instant' in document.documentElement.style ? 'instant' : 'auto' }), 30); }
}
document.addEventListener('click', e => {
  const n = e.target.closest('[data-lesson]');
  const open = $('.pop');
  if (open && !e.target.closest('.pop')) {
    const same = n && open.parentElement === n.parentElement;
    open.remove();
    if (same) return;
  }
  if (n) { P.sfx.play('tap'); lessonPop(n); return; }
  const c = e.target.closest('[data-chest]'); if (c) { openChest(c.dataset.chest); return; }
  const m = e.target.closest('[data-merk]'); if (m) { P.sfx.play('tap'); merkblatt(m.dataset.merk); }
});
function lessonPop(node) {
  const f = BY_ID.get(node.dataset.lesson), l = f.lesson;
  const cur = P.currentIdx(), done = !!S.done[l.id], locked = !done && f.idx > cur;
  const [c] = P.farbe(f.unit.farbe);
  const n = l.uebungen.length;
  const xp = done ? 5 : l.art === 'aufgabe' ? 15 : 10;
  const pop = P.el(`<div class="pop ${locked ? 'locked' : ''}" style="--c:${c};--c2:${c}">
    <div class="pt">${esc(l.code)} · ${esc(l.titel)}</div>
    <div class="ps">${l.thema ? esc(l.thema) + ' · ' : ''}${l.art === 'aufgabe' ? 'Aufgabe' : 'Information'} · ${n} Übungen${done ? ` · ${S.done[l.id].times}× geschafft` : ''}</div>
    ${locked ? `<button class="btn" disabled>${icon('lock')} Gesperrt</button><button class="alt" data-force="1">Trotzdem starten</button>` : `<button class="btn" data-start="1">${done ? 'Wiederholen' : 'Start'} +${xp} XP</button>`}
  </div>`);
  node.parentElement.appendChild(pop);
  pop.addEventListener('click', e => {
    if (e.target.closest('[data-start],[data-force]')) { pop.remove(); P.startLesson(l.id); }
  });
}
function openChest(uid) {
  const u = KURS.flatMap(a => a.einheiten).find(x => x.id === uid);
  if (S.chests[uid]) { P.toast('Diese Truhe ist schon offen.'); return; }
  if (!u.lektionen.every(l => S.done[l.id])) { P.sfx.play('tap'); P.toast(`${icon('lock')} Schließe alle Lektionen dieser Einheit ab, um die Truhe zu öffnen.`); return; }
  const g = 15 + Math.floor(Math.random() * 21);
  S.chests[uid] = g; S.gems += g; P.save();
  P.sfx.play('chest'); P.confetti(90);
  P.modal(`<div style="width:120px;margin:0 auto">${P.chestSvg(true)}</div><h3>Truhe geöffnet!</h3><p>Du bekommst <b style="color:#1cb0f6">${g} Edelsteine</b> für „${esc(u.titel)}“.</p><div class="acts"><button class="btn" data-close>Super!</button></div>`, { onClose: () => P.go('lernen', { keepScroll: true }) });
}
P.kartenHtml = (karten) => karten.map(k => `<div class="karte"><h2>${esc(k.titel)}</h2>${k.thonny ? P.thonnyMock() : ''}${k.html || ''}${k.code ? P.codeBlock(k.code) : ''}${k.html2 || ''}${k.ausgabe ? `<pre class="ausgabe">${esc(k.ausgabe)}</pre>` : ''}${k.diagramm ? P.nsHtml(k.diagramm) : ''}${k.diagramme ? `<div class="nsrow">${k.diagramme.map(P.nsHtml).join('')}</div>` : ''}</div>`).join('');
function merkblatt(uid) {
  const u = KURS.flatMap(a => a.einheiten).find(x => x.id === uid);
  const h = u.lektionen.map(l => `<div style="margin-bottom:8px"><span class="pill">${esc(l.code)}</span> <b>${esc(l.titel)}</b>${l.thema ? ' · ' + esc(l.thema) : ''}</div>${P.kartenHtml(l.karten || [])}`).join('<hr style="border:0;border-top:2px solid var(--line);margin:26px 0">');
  P.modal(`<div style="display:flex;justify-content:space-between;align-items:center;gap:10px"><h3 style="margin:0">${icon('book')} Merkblatt: ${esc(u.titel)}</h3><button class="l-close" data-close aria-label="Schließen">${icon('x')}</button></div><div style="margin-top:16px">${h}</div>`, { wide: true });
}

/* ================= Üben ================= */
function viewUeben(host) {
  const doneIds = Object.keys(S.done);
  host.innerHTML = `<div class="page"><h1>Üben</h1>
    <div class="cards">
      <button class="pcard" data-pr="fehler" ${S.mistakes.length ? '' : 'disabled'}><span class="ic" style="background:var(--red)">${icon('reset')}</span><span><span class="tt">Fehler wiederholen</span><br><span class="ds">${S.mistakes.length ? `${S.mistakes.length} gespeicherte Fehler – übe genau das, was noch hakt.` : 'Keine Fehler gespeichert. Stark! 🎉'}</span></span></button>
      <button class="pcard" data-pr="mix"><span class="ic" style="background:var(--blue)">${icon('dumbbell')}</span><span><span class="tt">Gemischtes Training</span><br><span class="ds">10 Übungen aus ${doneIds.length ? 'deinen abgeschlossenen Lektionen' : 'den ersten Lektionen'} · +1 Herz</span></span></button>
      <button class="pcard" data-pr="code"><span class="ic" style="background:var(--green)">${icon('code')}</span><span><span class="tt">Code-Training</span><br><span class="ds">3 Programmieraufgaben im Thonny-Editor</span></span></button>
      <button class="pcard" data-go="werkstatt"><span class="ic" style="background:#1fc2b5">${icon('play')}</span><span><span class="tt">Code-Werkstatt</span><br><span class="ds">Freier Python-Editor mit allen Beispielprogrammen aus dem Material</span></span></button>
    </div></div>`;
  $$('[data-pr]', host).forEach(b => b.addEventListener('click', () => { P.sfx.play('tap'); P.startPractice(b.dataset.pr); }));
}

/* ================= Ich-kann-Liste ================= */
function ring(p) {
  const r = 14, c = 2 * Math.PI * r;
  return `<svg class="ring" viewBox="0 0 34 34"><circle cx="17" cy="17" r="${r}" fill="none" stroke="var(--line)" stroke-width="5"/><circle cx="17" cy="17" r="${r}" fill="none" stroke="${p >= 1 ? 'var(--green)' : 'var(--purple)'}" stroke-width="5" stroke-linecap="round" stroke-dasharray="${c * p} ${c}" transform="rotate(-90 17 17)"/>${p >= 1 ? '<path d="M11 17.5l4 4 8-8.5" fill="none" stroke="var(--green)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' : ''}</svg>`;
}
function viewIchKann(host) {
  let h = '<div class="page"><h1>Ich-kann-Liste</h1><p class="sub" style="color:var(--muted);margin-top:-8px">Der Ring füllt sich automatisch mit den passenden Lektionen. Das Kästchen hakst du selbst ab – wie auf dem Papier.</p>';
  for (const ab of KURS) {
    h += `<h2>Ich-kann-Liste zu ${esc(ab.titel)}</h2><div class="box" style="margin-bottom:14px"><div style="font-weight:900;margin-bottom:6px">Grobziele</div><ul style="margin:0;padding-left:20px">${ab.grobziele.map(g => `<li style="margin:4px 0">${esc(g)}</li>`).join('')}</ul></div><table class="ik-table">`;
    ab.ichKann.forEach((ik, i) => {
      const p = ik.lektionen.filter(id => S.done[id]).length / ik.lektionen.length;
      const key = ab.id + ':' + i;
      h += `<tr class="ik-row" data-ik="${ik.lektionen[0]}"><td class="nr">${esc(ik.nr)}</td><td>${esc(ik.text)} ${ik.zusatz ? '<span class="pill za">ZA</span>' : '<span class="pill">P</span>'}</td><td class="st">${ring(p)}<button class="chk ${S.ichKann[key] ? 'on' : ''}" data-chk="${key}" aria-label="Selbst abhaken">${S.ichKann[key] ? icon('check') : ''}</button></td></tr>`;
    });
    h += '</table>';
  }
  host.innerHTML = h + '</div>';
  host.addEventListener('click', e => {
    const c = e.target.closest('[data-chk]');
    if (c) { e.stopPropagation(); const k = c.dataset.chk; S.ichKann[k] = !S.ichKann[k]; P.save(); P.sfx.play('select'); c.classList.toggle('on'); c.innerHTML = S.ichKann[k] ? icon('check') : ''; return; }
    const r = e.target.closest('[data-ik]');
    if (r) {
      const ik = KURS.flatMap(a => a.ichKann).find(x => x.lektionen[0] === r.dataset.ik);
      const target = ik.lektionen.find(id => !S.done[id]) || ik.lektionen[0];
      const f = BY_ID.get(target);
      P.modal(`<h3>${esc(f.lesson.code)} · ${esc(f.lesson.titel)}</h3><p>Passende Lektion zu diesem Feinziel.</p><div class="acts"><button class="btn" data-a="go">Lektion starten</button><button class="btn ghost dark" data-close>Abbrechen</button></div>`).querySelector('[data-a="go"]').addEventListener('click', function () { this.closest('.modal').close(); P.startLesson(target); });
    }
  });
}

/* ================= Profil ================= */
function viewProfil(host) {
  const names = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
  const days = []; for (let i = -6; i <= 0; i++) { const d = addDays(i); days.push({ n: names[d.getDay()], v: S.days[dayKey(d)] || 0, today: i === 0 }); }
  const mx = Math.max(S.goal, ...days.map(d => d.v));
  const since = new Date(S.since + 'T12:00:00');
  host.innerHTML = `<div class="page">
    <div style="display:flex;gap:18px;align-items:center;margin:10px 0 10px">${mascot('happy', 'pm')}<div style="flex:1;min-width:0"><input class="field" id="pname" value="${esc(S.name)}" maxlength="30" aria-label="Dein Name" style="font-size:24px;font-weight:900;background:transparent;border-color:transparent;padding:4px 8px;margin-left:-8px"><div style="color:var(--muted)">Dabei seit ${since.toLocaleDateString('de-DE', { month: 'long', year: 'numeric' })}</div></div></div>
    <h2>Statistik</h2>
    <div class="tiles">
      <div class="tile"><span style="color:var(--orange)">${icon('fire')}</span><div><div class="v">${P.showStreak()}</div><div class="l">Tage-Streak</div></div></div>
      <div class="tile"><span style="color:var(--gold)">${icon('bolt')}</span><div><div class="v">${S.xp}</div><div class="l">Gesamt-XP</div></div></div>
      <div class="tile"><span style="color:var(--green)">${icon('star')}</span><div><div class="v">${Object.keys(S.done).length} / ${FLAT.length}</div><div class="l">Lektionen</div></div></div>
      <div class="tile"><span style="color:#1fc2b5">${icon('code')}</span><div><div class="v">${S.codeSolved}</div><div class="l">Code-Aufgaben gelöst</div></div></div>
    </div>
    <h2>XP der letzten 7 Tage</h2>
    <div class="box"><div class="chart">${days.map(d => `<div class="col"><span class="cv">${d.v || ''}</span><div class="colbar ${d.today ? 'today' : ''}" style="height:${Math.max(4, d.v / mx * 100)}%"></div><span class="cl">${d.n}</span></div>`).join('')}</div></div>
    <h2>Abzeichen</h2>
    <div class="badges">${BADGES.map(b => `<div class="badge-c ${S.badges[b.id] ? '' : 'off'}"><div class="hex">${b.em}</div><div class="bn">${esc(b.n)}</div><div class="bd">${esc(b.d)}</div></div>`).join('')}</div>
    <h2>Shop</h2>
    <div class="cards"><button class="pcard" data-pop="gems"><span class="ic" style="background:#1cb0f6">${icon('gem')}</span><span><span class="tt">${S.gems} Edelsteine</span><br><span class="ds">Herzen auffüllen, Streak-Schutz kaufen</span></span></button></div>
  </div>`;
  $('.pm', host).style.cssText = 'width:96px;height:96px;flex:none';
  $('#pname').addEventListener('change', e => { S.name = e.target.value.trim().slice(0, 30) || 'Du'; P.save(); P.toast('Name gespeichert'); });
}

/* ================= Mehr / Einstellungen ================= */
let installEvt = null;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; if (view === 'mehr') P.go('mehr'); });
window.addEventListener('appinstalled', () => { installEvt = null; P.toast('Pyko wurde als App installiert 🎉'); });
const isStandalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const isIOS = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
P.isStandalone = isStandalone;
/* Installations-Hilfe: echter Installieren-Dialog, wenn der Browser ihn anbietet – sonst passende Anleitung */
P.installHelp = async () => {
  if (installEvt) { installEvt.prompt(); try { await installEvt.userChoice; } catch (_) { } installEvt = null; P.refreshChrome(); return; }
  const ua = navigator.userAgent;
  const inApp = /FBAN|FBAV|Instagram|WhatsApp|Line\/|Snapchat|TikTok|musical_ly|; wv\)|GSA\//i.test(ua);
  const android = /Android/i.test(ua), ios = isIOS();
  const link = location.href.split('#')[0];
  let titel, steps;
  if (inApp) {
    titel = 'Erst im richtigen Browser öffnen';
    steps = ios
      ? ['Du bist im eingebauten Browser einer App (z. B. WhatsApp oder Instagram). Dort kann man nichts installieren.', 'Tippe auf <b>⋯</b> oder das <b>Kompass-Symbol</b> und wähle <b>„In Safari öffnen“</b> – oder kopiere den Link unten und füge ihn in Safari ein.', 'Dann: <b>Teilen</b> (Viereck mit Pfeil) → <b>„Zum Home-Bildschirm“</b>.']
      : ['Du bist im eingebauten Browser einer App (z. B. WhatsApp oder Instagram). Dort kann man nichts installieren.', 'Tippe auf <b>⋮</b> und wähle <b>„In Chrome öffnen“</b> bzw. <b>„Im Browser öffnen“</b> – oder kopiere den Link unten und füge ihn in Chrome ein.', 'Dann: <b>⋮</b> → <b>„App installieren“</b> / <b>„Zum Startbildschirm hinzufügen“</b>.'];
  } else if (ios) {
    titel = 'Auf dem iPhone / iPad installieren';
    steps = ['Öffne diese Seite in <b>Safari</b> (bei Chrome/Brave: Teilen-Menü geht ab iOS 16.4 auch).', 'Tippe unten auf <b>Teilen</b> (Viereck mit Pfeil nach oben).', 'Scrolle runter und tippe auf <b>„Zum Home-Bildschirm“</b>, dann <b>„Hinzufügen“</b>.', 'Pyko erscheint mit dem Schlangen-Icon auf deinem Home-Bildschirm.'];
  } else if (android) {
    const samsung = /SamsungBrowser/i.test(ua), firefox = /Firefox/i.test(ua);
    titel = 'Auf dem Android-Handy installieren';
    steps = samsung ? ['Tippe unten auf das Menü <b>≡</b>.', 'Wähle <b>„Seite hinzufügen zu“</b> → <b>„Startbildschirm“</b>.']
      : firefox ? ['Tippe auf <b>⋮</b> (oben oder unten rechts).', 'Wähle <b>„Installieren“</b> bzw. <b>„Zum Startbildschirm hinzufügen“</b>.']
      : ['Tippe oben rechts auf <b>⋮</b>.', 'Wähle <b>„App installieren“</b> – oder, falls es das nicht gibt, <b>„Zum Startbildschirm hinzufügen“</b> → <b>„Installieren“</b>.', 'Falls nichts davon erscheint: Seite einmal neu laden und ein paar Sekunden warten.'];
  } else {
    titel = 'Am PC installieren';
    steps = ['In Chrome, Edge oder Brave: rechts in der Adressleiste auf das <b>Installieren-Symbol</b> klicken – oder Menü <b>⋮</b> → <b>„Pyko installieren“</b>.', 'Fürs Handy: diesen Link aufs Handy schicken und dort öffnen.'];
  }
  const m = P.modal(`<div style="width:96px;margin:0 auto">${mascot('happy')}</div><h3>${titel}</h3>
    <ol style="text-align:left;color:var(--ink);font-size:16px;padding-left:22px;margin:8px 0 14px">${steps.map(s => `<li style="margin:8px 0">${s}</li>`).join('')}</ol>
    <div style="display:flex;gap:8px"><input class="field" readonly value="${esc(link)}" aria-label="Link zu Pyko" style="font-size:13px"><button class="btn blue small" data-a="copy">Kopieren</button></div>
    <div class="acts"><button class="btn" data-close>Alles klar</button></div>`);
  m.querySelector('[data-a="copy"]').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(link); } catch (_) { const i = m.querySelector('input'); i.select(); document.execCommand('copy'); }
    P.toast('Link kopiert 📋');
  });
};
const installBtn = () => isStandalone() ? '' : `<button class="instbtn" data-install title="Pyko als App installieren">${icon('download')}<span>App</span></button>`;
function viewMehr(host) {
  const sw = (k, on) => `<button class="switch ${on ? 'on' : ''}" data-sw="${k}" role="switch" aria-checked="${on}"></button>`;
  host.innerHTML = `<div class="page"><h1>Mehr</h1>
    <h2>App</h2><div class="box">
      ${isStandalone() ? `<div style="display:flex;gap:12px;align-items:center">${icon('check')}<b>Pyko läuft als installierte App.</b></div>`
      : `<div style="display:flex;gap:14px;align-items:center;justify-content:space-between;flex-wrap:wrap"><div><b>Pyko installieren</b><div class="sub">Startet wie ein eigenes Programm – auch offline.</div></div><button class="btn" id="inst">${icon('download')} App installieren</button></div>`}
    </div>
    <h2>Einstellungen</h2><div class="box">
      <div class="setrow"><div><b>Soundeffekte</b><div class="d">Töne bei richtig, falsch und Erfolgen</div></div>${sw('sound', S.settings.sound)}</div>
      <div class="setrow"><div><b>Unbegrenzte Herzen</b><div class="d">Fehler kosten keine Herzen (entspannter Lernmodus)</div></div>${sw('unlimited', S.settings.unlimited)}</div>
      <div class="setrow"><div><b>Tagesziel</b><div class="d">XP pro Tag</div></div><div class="seg" data-seg="goal">${[10, 20, 30, 50].map(g => `<button class="${S.goal === g ? 'on' : ''}" data-v="${g}">${g}</button>`).join('')}</div></div>
      <div class="setrow"><div><b>Design</b></div><div class="seg" data-seg="theme">${[['auto', 'Auto'], ['light', 'Hell'], ['dark', 'Dunkel']].map(([v, t]) => `<button class="${S.settings.theme === v ? 'on' : ''}" data-v="${v}">${t}</button>`).join('')}</div></div>
    </div>
    <h2>Fortschritt übertragen</h2><div class="box">
      <div class="sub" style="margin-bottom:12px">Dein Fortschritt wird auf jedem Gerät einzeln gespeichert. So nimmst du ihn mit (z. B. vom PC aufs Handy): Code kopieren, auf dem anderen Gerät einfügen.</div>
      <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn blue small" id="exp">${icon('upload')} Code erzeugen</button><button class="btn ghost small" id="expf">${icon('download')} Als Datei sichern</button><button class="btn ghost small" id="imp">${icon('download')} Code einfügen</button></div>
      <div id="expbox" style="margin-top:12px"></div>
    </div>
    <h2>Über Pyko</h2><div class="box"><div style="display:flex;gap:14px;align-items:center">${mascot('', 'am')}<div><b>Pyko</b> – Python lernen im Spielstil.<div class="sub">Alle Lektionen, Namen und Aufgaben stammen aus deinem Material „S-Lernfortschritt 2.zip“ (Lernfortschritt 2 und 3, Python). Der eingebaute Mini-Python läuft komplett offline im Browser.</div></div></div></div>
    <h2>Gefahrenzone</h2><div class="box"><div class="setrow" style="border:0;padding:0"><div><b>Fortschritt zurücksetzen</b><div class="d">Löscht XP, Streak, Lektionen und Abzeichen auf diesem Gerät.</div></div><button class="btn red small" id="reset">Zurücksetzen</button></div></div>
  </div>`;
  $('.am', host).style.cssText = 'width:64px;height:64px;flex:none';
  $('#inst')?.addEventListener('click', () => P.installHelp());
  $$('[data-sw]', host).forEach(b => b.addEventListener('click', () => {
    const k = b.dataset.sw; S.settings[k] = !S.settings[k]; P.save();
    if (k === 'sound') { P.sfx.on = S.settings.sound; }
    P.sfx.play('select'); b.classList.toggle('on', S.settings[k]); b.setAttribute('aria-checked', S.settings[k]); P.refreshChrome();
  }));
  $$('[data-seg]', host).forEach(sg => sg.addEventListener('click', e => {
    const b = e.target.closest('[data-v]'); if (!b) return;
    if (sg.dataset.seg === 'goal') S.goal = +b.dataset.v; else { S.settings.theme = b.dataset.v; applyTheme(); }
    P.save(); P.sfx.play('select'); $$('button', sg).forEach(x => x.classList.toggle('on', x === b)); P.refreshChrome();
  }));
  const code = () => 'PYKO1:' + btoa(unescape(encodeURIComponent(JSON.stringify(S))));
  $('#exp').addEventListener('click', () => {
    const c = code();
    $('#expbox').innerHTML = `<textarea class="field" readonly id="expta">${esc(c)}</textarea><button class="btn small" id="copy" style="margin-top:8px">Kopieren</button>`;
    $('#copy').addEventListener('click', async () => { try { await navigator.clipboard.writeText(c); P.toast('Code kopiert 📋'); } catch (_) { $('#expta').select(); document.execCommand('copy'); P.toast('Code kopiert 📋'); } });
  });
  $('#expf').addEventListener('click', () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([code()], { type: 'text/plain' }));
    a.download = `pyko-fortschritt-${dayKey()}.txt`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  });
  $('#imp').addEventListener('click', () => {
    $('#expbox').innerHTML = `<textarea class="field" id="impta" placeholder="PYKO1:…"></textarea><div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap"><button class="btn small" id="impgo">Übernehmen</button><label class="btn ghost small" style="cursor:pointer">Datei wählen<input type="file" accept=".txt,text/plain" id="impfile" hidden></label></div>`;
    $('#impfile').addEventListener('change', async e => { const f = e.target.files[0]; if (f) $('#impta').value = (await f.text()).trim(); });
    $('#impgo').addEventListener('click', () => {
      const v = $('#impta').value.trim();
      try {
        if (!v.startsWith('PYKO1:')) throw new Error('kein Pyko-Code');
        const data = JSON.parse(decodeURIComponent(escape(atob(v.slice(6)))));
        if (!data || typeof data !== 'object' || typeof data.xp !== 'number') throw new Error('ungültig');
        const m = P.modal(`<h3>Fortschritt übernehmen?</h3><p>Dein aktueller Fortschritt auf diesem Gerät wird durch den eingefügten ersetzt (${data.xp} XP, ${Object.keys(data.done || {}).length} Lektionen).</p><div class="acts"><button class="btn" data-a="ok">Übernehmen</button><button class="btn ghost dark" data-close>Abbrechen</button></div>`);
        m.querySelector('[data-a="ok"]').addEventListener('click', () => { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (_) { } location.reload(); });
      } catch (err) { P.sfx.play('wrong'); P.toast('Das ist kein gültiger Pyko-Code.'); }
    });
  });
  $('#reset').addEventListener('click', () => {
    const m = P.modal(`<div class="big-ic">⚠️</div><h3>Wirklich alles zurücksetzen?</h3><p>XP, Streak, Lektionen, Edelsteine und Abzeichen auf diesem Gerät werden gelöscht. Das kann nicht rückgängig gemacht werden.</p><div class="acts"><button class="btn red" data-a="ok">Ja, zurücksetzen</button><button class="btn ghost dark" data-close>Abbrechen</button></div>`);
    m.querySelector('[data-a="ok"]').addEventListener('click', () => { try { localStorage.removeItem(KEY); } catch (_) { } location.reload(); });
  });
}
function applyTheme() {
  const t = S.settings.theme;
  if (t === 'auto') document.documentElement.removeAttribute('data-theme'); else document.documentElement.setAttribute('data-theme', t);
}

/* ================= Werkstatt ================= */
function viewWerkstatt(host) {
  const samples = [['', '– leeres Programm –', '']];
  for (const f of FLAT) (f.lesson.karten || []).forEach(k => { if (k.code) samples.push([f.lesson.id + k.titel, `${f.lesson.code} · ${k.titel}`, k.code]); });
  let saved = ''; try { saved = localStorage.getItem('pyko-werkstatt') || ''; } catch (_) { }
  host.innerHTML = `<div class="page" style="max-width:900px"><h1>Code-Werkstatt</h1><p style="color:var(--muted);margin-top:-8px">Dein freier Python-Spielplatz im Thonny-Stil. Mit <kbd>F5</kbd> oder ▶ ausführen. Eingaben machst du direkt in der Kommandozeile.</p>
    <div class="ws-top"><select id="smp" aria-label="Beispielprogramm laden">${samples.map((s, i) => `<option value="${i}">${esc(s[1])}</option>`).join('')}</select></div><div id="wsed"></div></div>`;
  const ed = P.editor($('#wsed'), { code: saved || 'name = input("Wie heißt du? ")\nprint("Hallo", name, "– willkommen in der Werkstatt!")\n', fileName: 'werkstatt.py', onChange: v => { try { localStorage.setItem('pyko-werkstatt', v); } catch (_) { } }, onRun: () => run.run() });
  const run = P.runner($('#wsed'), () => ed.value, { fileName: 'werkstatt.py', editor: ed });
  $('#wsed [data-a="run"]').addEventListener('click', () => run.run());
  $('#wsed [data-a="reset"]').addEventListener('click', () => run.clear());
  $('#smp').addEventListener('change', e => { const s = samples[+e.target.value]; if (s) { ed.value = s[2]; run.clear(); } });
}

/* ================= Start ================= */
function boot() {
  applyTheme();
  P.regenHearts(); P.save();
  const h = (location.hash || '').slice(1);
  P.go(['lernen', 'ueben', 'ichkann', 'profil', 'mehr', 'werkstatt'].includes(h) ? h : 'lernen');
  setInterval(() => { const before = S.hearts; P.regenHearts(); if (S.hearts !== before) { P.save(); if ($('#lesson').hidden) P.refreshChrome(); } }, 60e3);
  window.addEventListener('hashchange', () => { const v = location.hash.slice(1); if (v && v !== view && $('#lesson').hidden) P.go(v); });
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    const had = !!navigator.serviceWorker.controller; let reloaded = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (had && !reloaded && $('#lesson').hidden) { reloaded = true; location.reload(); } });
    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(r => r.update()).catch(() => {});
  }
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  document.addEventListener('pointerdown', () => P.sfx.on && P.sfx.ensure(), { once: true });
  // Zoomen sperren: Zwei-Finger-Zoom (iOS), Strg + Mausrad / Touchpad, Strg + Plus/Minus/0
  for (const ev of ['gesturestart', 'gesturechange', 'gestureend']) document.addEventListener(ev, e => e.preventDefault(), { passive: false });
  document.addEventListener('touchmove', e => { if (e.touches && e.touches.length > 1) e.preventDefault(); }, { passive: false });
  document.addEventListener('wheel', e => { if (e.ctrlKey) e.preventDefault(); }, { passive: false });
  document.addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && ['+', '-', '=', '0', 'Add', 'Subtract'].includes(e.key)) e.preventDefault(); });
}
P.bootApp = boot;
})();
