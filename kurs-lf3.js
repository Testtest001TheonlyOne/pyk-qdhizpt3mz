/* Pyko – Kursinhalte Lernfortschritt 3 (Python)
   Namen und Reihenfolge wie in „Aktivitätsverfolgung Lernfortschritt 3“ und den Info-/Aufgabenblättern. */
(function () {
'use strict';
const py = window.PY_DEDENT;

const ALTER_EINSEITIG = 'alter = int(input("Bitte geben Sie Ihr Alter in Jahren an: "))\nif alter > 17:\n    print("Sie sind erwachsen!")\nprint("Programmende!")';
const ALTER_ZWEISEITIG = 'alter = int(input("Bitte geben Sie Ihr Alter in Jahren an: "))\nif alter > 17:\n    print("Sie sind erwachsen!")\nelse:\n    print("Sie sind minderjährig!")\nprint("Programmende!")';
const ALTER_GESCHACHTELT = py`
  alter = int(input("Bitte Alter eingeben: "))
  if alter > 17:
      print("Sie sind ein Erwachsener!")
  else:
      if alter > 12:
          print("Du bist ein Teenager!")
      else:
          if alter >= 0:
              print("Du bist ein Kind!")
          else:
              print("Sie haben einen falschen Wert eingegeben!")
`;
const ALTER_ELIF = py`
  alter = int(input("Alter in Jahren eingeben: "))
  if alter > 17:
      print("Sie sind ein Erwachsener!")
  elif alter > 12:
      print("Du bist ein Teenager!")
  elif alter > 0:
      print("Du bist ein Kind!")
  else:
      print("Du bist ein Säugling!")
`;
const VERKNUEPFT = py`
  alter = 21
  if alter > 12 and alter < 20:
      print("Du bist ein Teenager!")

  if alter < 10 or alter > 20:
      print("Dein Alter liegt unter 10 ODER über 20 Jahren!")

  if not alter < 18:
      print("Dein Alter liegt NICHT unter 18 Jahren => volljährig!")
`;
const ABIBALL = py`
  anzahl = int(input("Anzahl der Karten: "))
  betrag = anzahl * 30.0
  if anzahl >= 3:
      betrag = betrag * 0.8
  print("Zu zahlender Betrag:", betrag, "Euro")
`;
const STRUKT_I = py`
  a = int(input("a: "))
  b = int(input("b: "))
  c = int(input("c: "))
  d = int(input("d: "))
  if a < b:
      m = b
  else:
      m = a
  if m > c:
      m = c + m
  if m > d:
      m = m // 2
  else:
      m = 5 * m
  print(m)
`;

const KURS_LF3 = {
  id: 'lf3',
  titel: 'Lernfortschritt 3 (Python)',
  kurz: 'LF3',
  grobziele: [
    "Ich kann Python-Programme mit der Kontrollstruktur 'Alternative' entwickeln und implementieren.",
    "Ich kann Python-Programme mit der Kontrollstruktur 'Wiederholung' entwickeln und implementieren.",
  ],
  einheiten: [
  /* ======================================================================= */
  {
    id: 'lf3-e1', code: '1', titel: 'Verzweigungsstruktur', untertitel: 'einseitige if-Anweisung · zweiseitige if-Anweisung · geschachtelte if-Anweisung', farbe: 6,
    lektionen: [
      {
        id: 'l3_1_1-i', code: 'L3_1_1', titel: 'Die einseitige if-Anweisung / Verzweigung', art: 'info',
        quelle: 'L3_1_1_Information_Verzweigungen_einseitig.docx',
        karten: [
          { titel: 'Bedingte Anweisung', html: '<p>Bisher liefen Programme einfach von oben nach unten durch. Mit einer <b>if-Anweisung</b> berücksichtigt ein Programm <b>Alternativen</b>.</p><p>Nach <code>if</code> steht die <b>Bedingung</b>, dann ein <b>Doppelpunkt</b>. Alle Anweisungen, die nur ausgeführt werden, wenn die Bedingung erfüllt ist, werden <b>eingerückt</b>. Endet die Einrückung, endet der Block.</p>', code: ALTER_EINSEITIG, interaktiv: true, diagramm: ['Deklaration und Einlesen: alter als Ganzzahl', { wenn: 'alter > 17', ja: ['Ausgabe: "Sie sind erwachsen!"'], nein: [] }, 'Ausgabe: "Programmende!"'] },
          { titel: 'Vergleichsoperatoren', html: '<p>Ein Vergleich liefert immer einen Wahrheitswert (<code>True</code> / <code>False</code>). Auch Texte vergleichst du mit <code>==</code>.</p><table class="vt"><tr><th>Operator</th><th>Beispiel</th><th>Beschreibung</th></tr><tr><td><code>&lt;</code></td><td><code>a &lt; b</code></td><td>a ist kleiner als b</td></tr><tr><td><code>&lt;=</code></td><td><code>a &lt;= b</code></td><td>a ist kleiner oder gleich b</td></tr><tr><td><code>&gt;</code></td><td><code>a &gt; b</code></td><td>a ist größer als b</td></tr><tr><td><code>&gt;=</code></td><td><code>a &gt;= b</code></td><td>a ist größer oder gleich b</td></tr><tr><td><code>==</code></td><td><code>a == b</code></td><td>a ist gleich b</td></tr><tr><td><code>!=</code></td><td><code>a != b</code></td><td>a ist ungleich b</td></tr></table>' },
        ],
        uebungen: [
          { t: 'ausgabe', f: 'Eingabe: 20. Was erscheint danach?', code: ALTER_EINSEITIG, inputs: ['20'], o: ['Sie sind erwachsen!\nProgrammende!', 'Programmende!', 'Sie sind erwachsen!', 'Programmende!\nSie sind erwachsen!'] },
          { t: 'ausgabe', f: 'Eingabe: 15. Was erscheint jetzt?', code: ALTER_EINSEITIG, inputs: ['15'], o: ['Programmende!', 'Sie sind erwachsen!\nProgrammende!', 'Sie sind erwachsen!', 'Sie sind minderjährig!\nProgrammende!'] },
          { t: 'mc', f: 'Was bedeutet a != b?', o: ['a ist ungleich b', 'a ist gleich b', 'a ist nicht kleiner als b', 'a wird der Wert von b zugewiesen'], r: 0 },
          { t: 'mc', f: 'Mit welchem Operator prüfst du auf Gleichheit?', o: ['==', '=', '===', '=>'], r: 0, mono: true, e: 'Ein einzelnes = ist eine Zuweisung.' },
          { t: 'mc', f: 'Was liefert ein Vergleich wie 5 > 3?', o: ['Einen Wahrheitswert (True oder False)', 'Eine Zahl', 'Einen Text', 'Nichts'], r: 0 },
          { t: 'luecke', f: 'Gib „Volljährig!“ aus, wenn alter mindestens 18 ist.', vor: 'alter = 18', code: 'if alter ___ 18___\n    print("Volljährig!")', o: ['>=', ':', '>', '==', ';'], l: ['>=', ':'] },
          { t: 'fehler', f: 'Welche Zeile enthält den Syntaxfehler?', code: 'alter = int(input("Alter: "))\nif alter > 17\n    print("Sie sind erwachsen!")\nprint("Programmende!")', z: 1, e: 'Nach der Bedingung fehlt der Doppelpunkt.' },
          { t: 'fehler', f: 'Und hier?', code: 'alter = 20\nif alter > 17:\nprint("Sie sind erwachsen!")', z: 2, e: 'Die Anweisung im if-Block muss eingerückt sein.' },
          { t: 'mc', f: 'Welche Zeile wird in jedem Fall ausgeführt?', code: ALTER_EINSEITIG, o: ['print("Programmende!")', 'print("Sie sind erwachsen!")', 'Beide nur, wenn alter > 17', 'Keine'], r: 0, mono: true },
          { t: 'ausgabe', f: 'Tippe die Ausgabe ein.', code: 'x = 7\nif x % 2 == 1:\n    print("ungerade")\nprint("fertig")' },
          { t: 'strukto', f: 'Welcher Code passt zum Struktogramm?', diagramm: ['Eingabe: punkte (Ganzzahl)', { wenn: 'punkte >= 50', ja: ['Ausgabe: "bestanden"'], nein: [] }, 'Ausgabe: "Ende"'], o: [
            'punkte = int(input())\nif punkte >= 50:\n    print("bestanden")\nprint("Ende")',
            'punkte = int(input())\nif punkte >= 50:\n    print("bestanden")\n    print("Ende")',
            'punkte = int(input())\nif punkte > 50:\n    print("bestanden")\nprint("Ende")',
          ], r: 0, e: '„Ende“ steht im Struktogramm unter der Verzweigung, also nicht eingerückt.' },
        ],
      },
      {
        id: 'l3_1_1-a', code: 'L3_1_1', titel: 'Einseitige Verzweigung', thema: 'Abiball', art: 'aufgabe',
        quelle: 'L3_1_1 Aufgabe if Abiball.docx',
        karten: [
          { titel: '(I) Problemstellung', html: '<p>Es soll überprüft werden, welcher Betrag zu zahlen ist, wenn eine Karte für den <b>Abiball 30,00 Euro</b> kostet und für Bestellungen von <b>drei oder mehr Karten</b> ein <b>Rabatt von 20 %</b> gewährt wird.</p>' },
        ],
        uebungen: [
          { t: 'mc', f: 'Wie viel kosten 3 Karten mit 20 % Rabatt?', o: ['72,00 €', '90,00 €', '18,00 €', '70,00 €'], r: 0, e: '3 · 30 € = 90 €; 20 % Rabatt → 90 € · 0,8 = 72 €.' },
          { t: 'mc', f: 'Welche Bedingung passt zu „drei oder mehr Karten“?', o: ['anzahl >= 3', 'anzahl > 3', 'anzahl == 3', 'anzahl <= 3'], r: 0, mono: true },
          { t: 'luecke', f: 'Vervollständige das Programm.', code: 'anzahl = int(input("Anzahl der Karten: "))\nbetrag = anzahl * 30.0\nif anzahl ___ 3:\n    betrag = betrag * ___\nprint("Zu zahlender Betrag:", betrag, "Euro")', o: ['>=', '0.8', '>', '0.2', '==', '1.2'], l: ['>=', '0.8'], inputs: ['4'] },
          { t: 'ausgabe', f: 'Eingabe: 2 Karten. Was wird ausgegeben?', code: ABIBALL, inputs: ['2'], o: ['Zu zahlender Betrag: 60.0 Euro', 'Zu zahlender Betrag: 48.0 Euro', 'Zu zahlender Betrag: 60 Euro', 'Zu zahlender Betrag: 12.0 Euro'] },
          { t: 'strukto', f: '(III) Welches Struktogramm passt zur Abiball-Aufgabe?', o: [
            ['Eingabe: anzahl (Ganzzahl)', 'betrag = anzahl * 30', { wenn: 'anzahl >= 3', ja: ['betrag = betrag * 0.8'], nein: [] }, 'Ausgabe: betrag'],
            ['Eingabe: anzahl (Ganzzahl)', 'betrag = anzahl * 30', { wenn: 'anzahl > 3', ja: ['betrag = betrag * 0.8'], nein: [] }, 'Ausgabe: betrag'],
            ['Eingabe: anzahl (Ganzzahl)', 'betrag = anzahl * 30', { wenn: 'anzahl >= 3', ja: [], nein: ['betrag = betrag * 0.8'] }, 'Ausgabe: betrag'],
          ], r: 0 },
          { t: 'code', f: '(IV) Programmiere die Abiball-Aufgabe: Anzahl Karten eingeben, Betrag berechnen (30 € pro Karte, ab 3 Karten 20 % Rabatt) und ausgeben.', start: '', loesung: ABIBALL, tests: [{ inputs: ['2'] }, { inputs: ['3'] }, { inputs: ['10'] }], p: 'zahlen', v: [['^\\s*if\\s', 'Verwende eine if-Anweisung.']] },
        ],
      },
      {
        id: 'l3_1_2-i', code: 'L3_1_2', titel: 'Die zweiseitige if-else-Anweisung / Verzweigung', art: 'info',
        quelle: 'L3_1_2_Information_Verzweigungen_zweiseitig.docx',
        karten: [
          { titel: 'if … else', html: '<p>Bei der einseitigen if-Anweisung gibt es nur den <b>True-Zweig</b>. Mit <code>else</code> gibt es auch Anweisungen für den Fall, dass die Bedingung <b>falsch</b> ist.</p><p>Nach dem True-Block leitet <code>else:</code> den False-Block ein – wieder mit <b>Doppelpunkt</b> und <b>Einrückung</b>.</p>', code: ALTER_ZWEISEITIG, interaktiv: true, diagramm: ['Deklaration und Einlesen: alter als Ganzzahl', { wenn: 'alter > 17', ja: ['Ausgabe: "Sie sind erwachsen!"'], nein: ['Ausgabe: "Sie sind minderjährig!"'] }, 'Ausgabe: "Programmende!"'] },
        ],
        uebungen: [
          { t: 'ausgabe', f: 'Eingabe: 15. Was erscheint?', code: ALTER_ZWEISEITIG, inputs: ['15'], o: ['Sie sind minderjährig!\nProgrammende!', 'Sie sind erwachsen!\nProgrammende!', 'Sie sind minderjährig!', 'Programmende!'] },
          { t: 'ausgabe', f: 'Eingabe: 18. Was erscheint?', code: ALTER_ZWEISEITIG, inputs: ['18'], o: ['Sie sind erwachsen!\nProgrammende!', 'Sie sind minderjährig!\nProgrammende!', 'Sie sind erwachsen!\nSie sind minderjährig!\nProgrammende!', 'Sie sind erwachsen!'] },
          { t: 'mc', f: 'Wann wird der else-Block ausgeführt?', o: ['Wenn die Bedingung nach if falsch ist', 'Immer nach dem if-Block', 'Wenn die Bedingung wahr ist', 'Nie'], r: 0 },
          { t: 'luecke', f: 'Ergänze den zweiten Zweig.', vor: 'zahl = 4', code: 'if zahl % 2 == 0:\n    print("gerade")\n___\n    print("ungerade")', o: ['else:', 'else', 'elif:', 'if not:'], l: ['else:'] },
          { t: 'fehler', f: 'Welche Zeile ist falsch?', code: 'alter = 16\nif alter > 17:\n    print("erwachsen")\nelse\n    print("minderjährig")', z: 3, e: 'Auch nach else steht ein Doppelpunkt.' },
          { t: 'strukto', f: 'Welches Struktogramm passt zum Programm?', code: ALTER_ZWEISEITIG, o: [
            ['Eingabe: alter (Ganzzahl)', { wenn: 'alter > 17', ja: ['Ausgabe: "Sie sind erwachsen!"'], nein: ['Ausgabe: "Sie sind minderjährig!"'] }, 'Ausgabe: "Programmende!"'],
            ['Eingabe: alter (Ganzzahl)', { wenn: 'alter > 17', ja: ['Ausgabe: "Sie sind erwachsen!"'], nein: [] }, 'Ausgabe: "Sie sind minderjährig!"', 'Ausgabe: "Programmende!"'],
            ['Eingabe: alter (Ganzzahl)', { wenn: 'alter > 17', ja: ['Ausgabe: "Sie sind minderjährig!"'], nein: ['Ausgabe: "Sie sind erwachsen!"'] }, 'Ausgabe: "Programmende!"'],
          ], r: 0 },
          { t: 'ausgabe', f: 'Tippe ein, was erscheint.', code: 'temperatur = 25\nif temperatur >= 30:\n    print("Hitzefrei!")\nelse:\n    print("Unterricht")' },
          { t: 'code', f: 'Frage nach einer Zahl. Ist sie größer als 100, gib „groß“ aus, sonst „klein“.', start: '', loesung: 'zahl = float(input("Zahl: "))\nif zahl > 100:\n    print("groß")\nelse:\n    print("klein")', tests: [{ inputs: ['150'], muss: ['groß'], nicht: ['klein'] }, { inputs: ['100'], muss: ['klein'], nicht: ['groß'] }, { inputs: ['3'], muss: ['klein'], nicht: ['groß'] }], p: 'enthaelt', v: [['else\\s*:', 'Verwende if und else.']] },
        ],
      },
      {
        id: 'l3_1_2-a', code: 'L3_1_2', titel: 'Zweiseitige Verzweigung', thema: 'Preisvorschlag', art: 'aufgabe',
        quelle: 'L3_1_2 Aufgabe if else Preisvorschlag.docx',
        karten: [
          { titel: '(I) Problemstellung', html: '<p>Für einen Artikel können <b>Gebote</b> abgegeben werden. Im Programmcode ist der <b>Mindestpreis 24.99</b> hinterlegt.</p><ul><li>Ist das Gebot <b>geringer</b>: „Ihr Angebotspreis liegt unterhalb des Mindestpreises!“</li><li><b>Andernfalls</b>: „Herzlichen Glückwunsch, Sie haben den Artikel erworben!“</li></ul>' },
        ],
        uebungen: [
          { t: 'mc', f: 'Welche Bedingung prüft, ob das Gebot zu niedrig ist?', o: ['angebot < mindestpreis', 'angebot > mindestpreis', 'angebot == mindestpreis', 'angebot >= mindestpreis'], r: 0, mono: true },
          { t: 'ausgabe', f: 'Gebot: genau 24.99. Was erscheint?', code: 'mindestpreis = 24.99\nangebot = float(input("Ihr Angebot in Euro: "))\nif angebot < mindestpreis:\n    print("Ihr Angebotspreis liegt unterhalb des Mindestpreises!")\nelse:\n    print("Herzlichen Glückwunsch, Sie haben den Artikel erworben!")', inputs: ['24.99'], o: ['Herzlichen Glückwunsch, Sie haben den Artikel erworben!', 'Ihr Angebotspreis liegt unterhalb des Mindestpreises!', 'Beide Texte', 'Nichts'] },
          { t: 'ordnen', f: 'Ordne das Programm.', z: ['mindestpreis = 24.99', 'angebot = float(input("Ihr Angebot in Euro: "))', 'if angebot < mindestpreis:', '    print("Ihr Angebotspreis liegt unterhalb des Mindestpreises!")', 'else:', '    print("Herzlichen Glückwunsch, Sie haben den Artikel erworben!")'], inputs: ['20'] },
          { t: 'code', f: '(IV) Programmiere den Preisvorschlag mit if-else und genau den beiden Texten aus der Aufgabe.', start: 'mindestpreis = 24.99\n', loesung: 'mindestpreis = 24.99\nangebot = float(input("Ihr Angebot in Euro: "))\nif angebot < mindestpreis:\n    print("Ihr Angebotspreis liegt unterhalb des Mindestpreises!")\nelse:\n    print("Herzlichen Glückwunsch, Sie haben den Artikel erworben!")', tests: [{ inputs: ['20'], muss: ['unterhalb des Mindestpreises'], nicht: ['Glückwunsch'] }, { inputs: ['24.99'], muss: ['Herzlichen Glückwunsch'], nicht: ['unterhalb'] }, { inputs: ['30'], muss: ['Herzlichen Glückwunsch'], nicht: ['unterhalb'] }], p: 'enthaelt', v: [['else\\s*:', 'Verwende eine zweiseitige Verzweigung (if … else).']] },
        ],
      },
      {
        id: 'l3_1_3-i', code: 'L3_1_3', titel: 'Die geschachtelte if-Anweisung', art: 'info',
        quelle: 'L3_1_3_Information_Verzweigungen_geschachtelt.docx',
        karten: [
          { titel: 'Mehr als zwei Alternativen', html: '<p>Im <b>else-Block</b> kann wieder eine <b>if-Anweisung</b> stehen – daher „geschachtelt“. Sind alle drei Bedingungen falsch, kann nur die Eingabe falsch sein (negativer Wert).</p>', code: ALTER_GESCHACHTELT, interaktiv: true, diagramm: ['Deklaration und Einlesen: alter als Ganzzahl', { wenn: 'alter > 17', ja: ['Ausgabe: "Sie sind ein Erwachsener!"'], nein: [{ wenn: 'alter > 12', ja: ['Ausgabe: "Du bist ein Teenager!"'], nein: [{ wenn: 'alter >= 0', ja: ['Ausgabe: "Du bist ein Kind!"'], nein: ['Ausgabe: "Sie haben einen falschen Wert eingegeben!"'] }] }] }] },
          { titel: 'Kürzer mit elif', html: '<p><code>elif</code> ist eine Zusammensetzung aus <b>else</b> und <b>if</b>. Der Code nach einem <code>elif</code> wird nur ausgeführt, wenn keine Bedingung davor zutraf. Trifft eine Bedingung zu, wird nur ihr Block ausgeführt.</p>', code: ALTER_ELIF, interaktiv: true },
        ],
        uebungen: [
          { t: 'ausgabe', f: 'Eingabe: 13. Was erscheint?', code: ALTER_GESCHACHTELT, inputs: ['13'], o: ['Du bist ein Teenager!', 'Sie sind ein Erwachsener!', 'Du bist ein Kind!', 'Du bist ein Teenager!\nDu bist ein Kind!'] },
          { t: 'ausgabe', f: 'Eingabe: -5. Was erscheint?', code: ALTER_GESCHACHTELT, inputs: ['-5'], o: ['Sie haben einen falschen Wert eingegeben!', 'Du bist ein Kind!', 'Nichts', 'Du bist ein Teenager!'] },
          { t: 'ausgabe', f: 'elif-Version, Eingabe: 0. Was erscheint?', code: ALTER_ELIF, inputs: ['0'], o: ['Du bist ein Säugling!', 'Du bist ein Kind!', 'Sie sind ein Erwachsener!', 'Nichts'] },
          { t: 'ausgabe', f: 'elif-Version, Eingabe: 18. Wie viele Zeilen erscheinen?', code: ALTER_ELIF, inputs: ['18'], o: ['Sie sind ein Erwachsener!', 'Sie sind ein Erwachsener!\nDu bist ein Teenager!\nDu bist ein Kind!', 'Du bist ein Teenager!', 'Sie sind ein Erwachsener!\nDu bist ein Säugling!'], e: 'Sobald eine Bedingung zutrifft, werden die übrigen elif/else übersprungen.' },
          { t: 'mc', f: 'Wofür steht elif?', o: ['Eine Zusammensetzung aus else und if', 'Eine Schleife', 'Das Ende der Verzweigung', 'Einen Fehler'], r: 0 },
          { t: 'fehler', f: 'Welche Zeile ist in Python falsch?', code: 'alter = 15\nif alter > 17:\n    print("erwachsen")\nelse if alter > 12:\n    print("Teenager")', z: 3, e: 'In Python schreibt man elif statt else if.' },
          { t: 'luecke', f: 'Ergänze die Schlüsselwörter.', vor: 'note = 2', code: 'if note == 1:\n    print("sehr gut")\n___ note == 2:\n    print("gut")\n___:\n    print("weiter üben")', o: ['elif', 'else', 'if', 'elseif'], l: ['elif', 'else'] },
          { t: 'ordnen', f: 'Ordne die elif-Kette.', z: ['punkte = int(input("Punkte: "))', 'if punkte >= 90:', '    print("Gold")', 'elif punkte >= 50:', '    print("Silber")', 'else:', '    print("Bronze")'], inputs: ['60'] },
        ],
      },
      {
        id: 'l3_1_3-a', code: 'L3_1_3', titel: 'Geschachtelte Verzweigung', thema: 'Mietzuschuss', art: 'aufgabe',
        quelle: 'L3_1_3 Aufgabe if geschachtelt Mietzuschuss.docx',
        karten: [
          { titel: '(I) Problemstellung', html: '<p>Schreib ein Programm, das den <b>Mietzuschuss</b> in Abhängigkeit vom Mietpreis berechnet:</p><ul><li>Miete <b>unter 500,00 €</b> → <b>2 %</b> Zuschuss</li><li><b>500,00 € bis unter 1000,00 €</b> → <b>5 %</b></li><li><b>ab 1000,00 €</b> → <b>7 %</b></li></ul>' },
        ],
        uebungen: [
          { t: 'mc', f: 'Wie hoch ist der Zuschuss bei genau 500 € Miete?', o: ['25,00 € (5 %)', '10,00 € (2 %)', '35,00 € (7 %)', '0 €'], r: 0 },
          { t: 'mc', f: 'Und bei 1000 € Miete?', o: ['70,00 € (7 %)', '50,00 € (5 %)', '20,00 € (2 %)', '100,00 €'], r: 0 },
          { t: 'luecke', f: 'Setze die Grenzen richtig ein.', vor: 'miete = 750', code: 'if miete < ___:\n    zuschuss = miete * 0.02\nelif miete < ___:\n    zuschuss = miete * 0.05\nelse:\n    zuschuss = miete * 0.07\nprint(zuschuss)', o: ['500', '1000', '499', '999'], l: ['500', '1000'] },
          { t: 'ausgabe', f: 'Miete: 1200 €. Was wird ausgegeben?', code: 'miete = 1200\nif miete < 500:\n    zuschuss = miete * 0.02\nelif miete < 1000:\n    zuschuss = miete * 0.05\nelse:\n    zuschuss = miete * 0.07\nprint("Mietzuschuss:", round(zuschuss, 2), "Euro")', o: ['Mietzuschuss: 84.0 Euro', 'Mietzuschuss: 60.0 Euro', 'Mietzuschuss: 24.0 Euro', 'Mietzuschuss: 840.0 Euro'] },
          { t: 'strukto', f: '(III) Welches Struktogramm ist richtig?', o: [
            ['Eingabe: miete (Dezimalzahl)', { wenn: 'miete < 500', ja: ['zuschuss = miete * 0.02'], nein: [{ wenn: 'miete < 1000', ja: ['zuschuss = miete * 0.05'], nein: ['zuschuss = miete * 0.07'] }] }, 'Ausgabe: zuschuss'],
            ['Eingabe: miete (Dezimalzahl)', { wenn: 'miete < 500', ja: ['zuschuss = miete * 0.02'], nein: ['zuschuss = miete * 0.05'] }, { wenn: 'miete >= 1000', ja: ['zuschuss = miete * 0.05'], nein: [] }, 'Ausgabe: zuschuss'],
            ['Eingabe: miete (Dezimalzahl)', { wenn: 'miete < 1000', ja: ['zuschuss = miete * 0.07'], nein: [{ wenn: 'miete < 500', ja: ['zuschuss = miete * 0.02'], nein: ['zuschuss = miete * 0.05'] }] }, 'Ausgabe: zuschuss'],
          ], r: 0 },
          { t: 'code', f: '(IV) Programmiere den Mietzuschuss: Miete eingeben, Zuschuss berechnen und ausgeben.', start: '', loesung: 'miete = float(input("Miete in Euro: "))\nif miete < 500:\n    zuschuss = miete * 0.02\nelif miete < 1000:\n    zuschuss = miete * 0.05\nelse:\n    zuschuss = miete * 0.07\nprint("Mietzuschuss:", round(zuschuss, 2), "Euro")', tests: [{ inputs: ['400'], zahlen: [8] }, { inputs: ['500'], zahlen: [25] }, { inputs: ['999.99'], zahlen: [50] }, { inputs: ['1000'], zahlen: [70] }, { inputs: ['1500'], zahlen: [105] }], p: 'zahlen', v: [['^\\s*(elif|else)', 'Verwende eine geschachtelte Verzweigung (if … elif/else).']] },
        ],
      },
    ],
  },
  /* ======================================================================= */
  {
    id: 'lf3-e2', code: '2', titel: 'Verwendung logischer Operatoren', untertitel: 'UND-Operator · ODER-Operator · NICHT-Operator', farbe: 7,
    lektionen: [
      {
        id: 'l3_1_4-i', code: 'L3_1_4', titel: 'Verknüpfte Bedingungen (logische Operatoren)', art: 'info',
        quelle: 'L3_1_4_Information_verknuepfte_Bedingungen.docx',
        karten: [
          { titel: 'and, or, not', html: '<ul><li><code>and</code> (logisches UND): <b>alle</b> Teilbedingungen müssen wahr sein.</li><li><code>or</code> (logisches ODER): es reicht, wenn <b>mindestens eine</b> Teilbedingung wahr ist.</li><li><code>not</code> (logisches NICHT): dreht den Wahrheitswert um – <code>False</code> wird <code>True</code> und umgekehrt.</li></ul>', code: VERKNUEPFT },
          { titel: 'Übersicht', html: '<table class="vt"><tr><th>Operator</th><th>Beispiel</th><th>Erläuterung</th></tr><tr><td><code>and</code></td><td><code>alter &gt; 12 and alter &lt; 20</code></td><td>erfüllt, wenn <b>beide</b> Aussagen zutreffen</td></tr><tr><td><code>or</code></td><td><code>alter &lt; 10 or alter &gt; 20</code></td><td>erfüllt, wenn die eine <b>oder</b> die andere (oder beide) zutrifft</td></tr><tr><td><code>not</code></td><td><code>not alter &lt; 18</code></td><td>erfüllt, wenn das Alter <b>nicht</b> &lt; 18 ist</td></tr></table>', diagramm: ['alter = 21', { wenn: 'alter > 12 und alter < 20', ja: ['Ausgabe: "Du bist ein Teenager!"'], nein: [] }, { wenn: 'alter < 10 oder alter > 20', ja: ['Ausgabe: "… ODER über 20 Jahren!"'], nein: [] }, { wenn: 'nicht alter < 18', ja: ['Ausgabe: "… => volljährig!"'], nein: [] }] },
        ],
        uebungen: [
          { t: 'ausgabe', f: 'Was gibt das Programm mit alter = 21 aus?', code: VERKNUEPFT, o: ['Dein Alter liegt unter 10 ODER über 20 Jahren!\nDein Alter liegt NICHT unter 18 Jahren => volljährig!', 'Du bist ein Teenager!\nDein Alter liegt unter 10 ODER über 20 Jahren!', 'Dein Alter liegt NICHT unter 18 Jahren => volljährig!', 'Du bist ein Teenager!'] },
          { t: 'ausgabe', f: 'Denkaufgabe: Was erscheint, wenn alter zu Beginn auf 17 gesetzt wird?', code: VERKNUEPFT.replace('alter = 21', 'alter = 17'), o: ['Du bist ein Teenager!', 'Du bist ein Teenager!\nDein Alter liegt NICHT unter 18 Jahren => volljährig!', 'Dein Alter liegt unter 10 ODER über 20 Jahren!', 'Nichts'] },
          { t: 'ausgabe', f: 'Was ergibt das?', code: 'print(True and False)', o: ['False', 'True', 'TrueFalse', 'Fehler'] },
          { t: 'ausgabe', f: 'Und das?', code: 'print(True or False)', o: ['True', 'False', 'TrueFalse', 'Fehler'] },
          { t: 'ausgabe', f: 'Was gibt Python aus?', code: 'print(5 > 3 and 2 > 4)', o: ['False', 'True', '5', 'Fehler'] },
          { t: 'mc', f: 'Wann ist „A or B“ wahr?', o: ['Wenn A oder B (oder beide) wahr sind', 'Nur wenn beide wahr sind', 'Nur wenn genau eins wahr ist', 'Wenn beide falsch sind'], r: 0 },
          { t: 'mc', f: 'Was bedeutet „not alter < 18“?', o: ['alter ist mindestens 18', 'alter ist kleiner als 18', 'alter ist genau 18', 'alter ist größer als 18'], r: 0 },
          { t: 'luecke', f: 'Teenager: von 13 bis 19 Jahre.', vor: 'alter = 15', code: 'if alter >= 13 ___ alter <= 19:\n    print("Teenager")', o: ['and', 'or', 'not', '&'], l: ['and'] },
          { t: 'luecke', f: 'Wochenende: samstags oder sonntags.', vor: 'tag = "Sonntag"', code: 'if tag == "Samstag" ___ tag == "Sonntag":\n    print("Wochenende!")', o: ['or', 'and', 'not', '+'], l: ['or'] },
        ],
      },
      {
        id: 'l3_1_4_1-a', code: 'L3_1_4_1', titel: 'Verzweigung mit logischen Operatoren (UND)', thema: 'Führerschein', art: 'aufgabe',
        quelle: 'L3_1_4_1 Aufgabe if logische Operatoren Fuehrerschein.docx',
        karten: [
          { titel: '(I) Problemstellung', html: '<p>Es soll überprüft werden, ob eine Anmeldung zur <b>Führerscheinprüfung</b> möglich ist. Bedingung: Der Fahrschüler muss <b>mindestens 17 Jahre</b> alt sein <b>und</b> <b>mindestens 16 Theoriestunden</b> absolviert haben.</p>' },
        ],
        uebungen: [
          { t: 'mc', f: 'Welche Bedingung ist richtig?', o: ['alter >= 17 and stunden >= 16', 'alter >= 17 or stunden >= 16', 'alter > 17 and stunden > 16', 'not alter >= 17 and stunden >= 16'], r: 0, mono: true },
          { t: 'ausgabe', f: 'Eingaben: 17 Jahre, 15 Theoriestunden. Was erscheint?', code: 'alter = int(input("Alter: "))\nstunden = int(input("Theoriestunden: "))\nif alter >= 17 and stunden >= 16:\n    print("Anmeldung zur Prüfung möglich.")\nelse:\n    print("Anmeldung zur Prüfung nicht möglich.")', inputs: ['17', '15'], o: ['Anmeldung zur Prüfung nicht möglich.', 'Anmeldung zur Prüfung möglich.', 'Beide Texte', 'Nichts'] },
          { t: 'strukto', f: '(III) Welches Struktogramm passt?', o: [
            ['Eingabe: alter, stunden (Ganzzahlen)', { wenn: 'alter >= 17 und stunden >= 16', ja: ['Ausgabe: "Anmeldung möglich"'], nein: ['Ausgabe: "Anmeldung nicht möglich"'] }],
            ['Eingabe: alter, stunden (Ganzzahlen)', { wenn: 'alter >= 17 oder stunden >= 16', ja: ['Ausgabe: "Anmeldung möglich"'], nein: ['Ausgabe: "Anmeldung nicht möglich"'] }],
            ['Eingabe: alter, stunden (Ganzzahlen)', { wenn: 'alter >= 17 und stunden >= 16', ja: ['Ausgabe: "Anmeldung nicht möglich"'], nein: ['Ausgabe: "Anmeldung möglich"'] }],
          ], r: 0 },
          { t: 'code', f: '(IV) Programmiere die Prüfung: erst Alter, dann Theoriestunden eingeben. Ausgabe: „Anmeldung zur Prüfung möglich.“ oder „Anmeldung zur Prüfung nicht möglich.“', start: '', loesung: 'alter = int(input("Alter: "))\nstunden = int(input("Theoriestunden: "))\nif alter >= 17 and stunden >= 16:\n    print("Anmeldung zur Prüfung möglich.")\nelse:\n    print("Anmeldung zur Prüfung nicht möglich.")', tests: [{ inputs: ['17', '16'], muss: ['möglich'], nicht: ['nicht'] }, { inputs: ['17', '15'], muss: ['nicht möglich'] }, { inputs: ['16', '20'], muss: ['nicht möglich'] }, { inputs: ['25', '30'], muss: ['möglich'], nicht: ['nicht'] }], p: 'enthaelt', v: [['\\band\\b', 'Verknüpfe die beiden Bedingungen mit and.']] },
        ],
      },
      {
        id: 'l3_1_4_2-a', code: 'L3_1_4_2', titel: 'Verzweigung mit verknüpften Bedingungen (ODER)', thema: 'Eintritt', art: 'aufgabe',
        quelle: 'L3_1_4_2 Aufgabe if logische Operatoren Eintritt.docx',
        karten: [
          { titel: '(I) Problemstellung', html: '<p>Es soll überprüft werden, ob ein Besucher eines <b>Tierparks</b> ein <b>Kind (bis 12 Jahre)</b> oder ein <b>Senior (ab 60 Jahre)</b> ist. Kinder und Senioren zahlen <b>8,00 €</b> Eintritt, alle anderen <b>12,00 €</b>.</p>' },
        ],
        uebungen: [
          { t: 'mc', f: 'Welche Bedingung beschreibt Kinder und Senioren?', o: ['alter <= 12 or alter >= 60', 'alter <= 12 and alter >= 60', 'alter < 12 or alter > 60', 'alter >= 12 or alter <= 60'], r: 0, mono: true },
          { t: 'mc', f: 'Warum funktioniert hier „and“ nicht?', o: ['Niemand ist gleichzeitig höchstens 12 und mindestens 60', 'and gibt es in Python nicht', 'and ist nur für Texte', 'Es würde funktionieren'], r: 0 },
          { t: 'ausgabe', f: 'Eingabe: 60. Was erscheint?', code: 'alter = int(input("Alter: "))\nif alter <= 12 or alter >= 60:\n    preis = 8.0\nelse:\n    preis = 12.0\nprint("Eintrittspreis:", preis, "Euro")', inputs: ['60'], o: ['Eintrittspreis: 8.0 Euro', 'Eintrittspreis: 12.0 Euro', 'Eintrittspreis: 8 Euro', 'Eintrittspreis: 20.0 Euro'] },
          { t: 'code', f: '(IV) Programmiere den Tierpark-Eintritt: Alter eingeben, Preis ausgeben.', start: '', loesung: 'alter = int(input("Alter: "))\nif alter <= 12 or alter >= 60:\n    preis = 8.0\nelse:\n    preis = 12.0\nprint("Eintrittspreis:", preis, "Euro")', tests: [{ inputs: ['12'], zahlen: [8] }, { inputs: ['13'], zahlen: [12] }, { inputs: ['59'], zahlen: [12] }, { inputs: ['60'], zahlen: [8] }, { inputs: ['5'], zahlen: [8] }], p: 'zahlen', v: [['\\bor\\b', 'Verknüpfe die Bedingungen mit or.']] },
        ],
      },
      {
        id: 'l3_1_4_3-a', code: 'L3_1_4_3', titel: 'Verzweigung mit logischen Operatoren (NICHT)', thema: 'Autovermietung', art: 'aufgabe',
        quelle: 'L3_1_4_3 Aufgabe if logische Operatoren Autovermietung.docx',
        karten: [
          { titel: '(I) Problemstellung', html: '<p>Die Firma <b>Rent A Car</b> in Stuttgart vermietet Oldtimer für <b>50,00 € pro Tag</b>. Alle Kunden, die <b>nicht in Stuttgart</b> wohnen, erhalten einen <b>Sonderrabatt von 10 %</b>.</p><p>Nach Eingabe des <b>Wohnorts</b> und der <b>Mietdauer</b> sollen die Mietkosten ermittelt und angezeigt werden.</p>' },
        ],
        uebungen: [
          { t: 'mc', f: 'Welche Bedingung entspricht „wohnt nicht in Stuttgart“?', o: ['not wohnort == "Stuttgart"', 'wohnort == not "Stuttgart"', 'not wohnort', 'wohnort == "Stuttgart"'], r: 0, mono: true },
          { t: 'mc', f: 'Was ist gleichbedeutend mit not wohnort == "Stuttgart"?', o: ['wohnort != "Stuttgart"', 'wohnort = "Stuttgart"', 'wohnort < "Stuttgart"', 'wohnort == "Nicht Stuttgart"'], r: 0, mono: true },
          { t: 'ausgabe', f: 'Eingaben: Ulm, 3 Tage. Was erscheint?', code: 'wohnort = input("Wohnort: ")\ntage = int(input("Mietdauer in Tagen: "))\nkosten = tage * 50.0\nif not wohnort == "Stuttgart":\n    kosten = kosten * 0.9\nprint("Mietkosten:", kosten, "Euro")', inputs: ['Ulm', '3'], o: ['Mietkosten: 135.0 Euro', 'Mietkosten: 150.0 Euro', 'Mietkosten: 15.0 Euro', 'Mietkosten: 165.0 Euro'] },
          { t: 'code', f: '(IV) Programmiere die Autovermietung mit dem NICHT-Operator: erst Wohnort, dann Mietdauer eingeben; Mietkosten ausgeben.', start: '', loesung: 'wohnort = input("Wohnort: ")\ntage = int(input("Mietdauer in Tagen: "))\nkosten = tage * 50.0\nif not wohnort == "Stuttgart":\n    kosten = kosten * 0.9\nprint("Mietkosten:", kosten, "Euro")', tests: [{ inputs: ['Stuttgart', '3'], zahlen: [150] }, { inputs: ['Ulm', '3'], zahlen: [135] }, { inputs: ['Berlin', '1'], zahlen: [45] }], p: 'zahlen', v: [['\\bnot\\b', 'Verwende den NICHT-Operator not.']] },
        ],
      },
    ],
  },
  /* ======================================================================= */
  {
    id: 'lf3-e3', code: '3', titel: 'Wiederholungsstruktur', untertitel: 'for-Schleife · while-Schleife', farbe: 8,
    lektionen: [
      {
        id: 'l3_2_1-i', code: 'L3_2_1', titel: 'Die for-Schleife (Zählerschleife)', thema: 'Teil 1: Vorbereitung', art: 'info',
        quelle: 'L3_2_1_Information_for_Schleife.docx',
        karten: [
          { titel: 'range(endwert)', html: '<p><code>range(endwert)</code> erzeugt eine Zahlenliste, die bei <b>0</b> beginnt und bis <b>endwert − 1</b> reicht.</p>', code: 'zahlenliste = range(10)\n# Ausgabe der Liste mit ihren Zahlenwerten:\nprint(list(zahlenliste))' },
          { titel: 'Startwert und Schrittweite', html: '<p><code>range(anfangswert, endwert)</code> beginnt beim Anfangswert.<br><code>range(anfangswert, endwert, schrittweite)</code> nutzt zusätzlich eine Schrittweite.</p>', code: 'print(list(range(3, 10)))\nprint(list(range(1, 16, 2)))' },
        ],
        uebungen: [
          { t: 'ausgabe', f: 'Was gibt das Programm aus?', code: 'print(list(range(5)))', o: ['[0, 1, 2, 3, 4]', '[1, 2, 3, 4, 5]', '[0, 1, 2, 3, 4, 5]', '[5]'] },
          { t: 'ausgabe', f: 'Mit Startwert:', code: 'print(list(range(3, 10)))', o: ['[3, 4, 5, 6, 7, 8, 9]', '[3, 4, 5, 6, 7, 8, 9, 10]', '[4, 5, 6, 7, 8, 9]', '[3, 10]'] },
          { t: 'ausgabe', f: 'Mit Schrittweite:', code: 'print(list(range(1, 16, 2)))', o: ['[1, 3, 5, 7, 9, 11, 13, 15]', '[1, 3, 5, 7, 9, 11, 13]', '[2, 4, 6, 8, 10, 12, 14, 16]', '[1, 16, 2]'] },
          { t: 'mc', f: 'Bis zu welcher Zahl reicht range(10)?', o: ['9', '10', '11', '1'], r: 0 },
          { t: 'luecke', f: '1.4 a) Erzeuge eine Liste von 0 bis 15.', code: 'print(list(range(___)))', o: ['16', '15', '0, 15', '14'], l: ['16'] },
          { t: 'luecke', f: '1.4 b) Erzeuge eine Liste von 8 bis 19.', code: 'print(list(range(___, ___)))', o: ['8', '20', '19', '7'], l: ['8', '20'] },
          { t: 'code', f: '1.4 c) Erzeuge eine Liste aller geraden Zahlen von 2 bis 20 und gib sie aus.', start: 'zahlenliste = range(10)\nprint(list(zahlenliste))\n', loesung: 'zahlenliste = range(2, 21, 2)\nprint(list(zahlenliste))', p: 'exakt', v: [['range', 'Verwende range(...).']] },
          { t: 'code', f: '1.4 d) Erzeuge eine Liste in absteigender Reihenfolge von 10 bis 1 und gib sie aus.', start: 'zahlenliste = range(10)\nprint(list(zahlenliste))\n', loesung: 'zahlenliste = range(10, 0, -1)\nprint(list(zahlenliste))', p: 'exakt', v: [['range', 'Verwende range(...) mit negativer Schrittweite.']] },
        ],
      },
      {
        id: 'l3_2_1-i2', code: 'L3_2_1', titel: 'Die for-Schleife (Zählerschleife)', thema: 'Teil 2: Die for-Schleife', art: 'info',
        quelle: 'L3_2_1_Information_for_Schleife.docx',
        karten: [
          { titel: 'for … in range(…)', html: '<p>Wenn du schon <b>vorher weißt, wie oft</b> etwas wiederholt werden soll, nimmst du die <b>for-Schleife</b>. Sie besteht aus:</p><ul><li>dem Schlüsselwort <code>for</code>,</li><li>einer <b>Variablen</b> (hier <code>zahl</code>), die der Reihe nach alle Werte der Liste annimmt,</li><li>einer <b>Liste</b> (z. B. <code>range(10)</code>), dann ein <b>Doppelpunkt</b>.</li></ul><p>Die Anweisungen der Schleife sind <b>eingerückt</b>.</p>', code: 'for zahl in range(10):\n    print(zahl)' },
          { titel: 'Anwendungsbeispiel: 5er-Reihe', html: '<p><code>zahl</code> nimmt der Reihe nach die Werte 1 bis 10 an und wird jeweils mit 5 multipliziert:</p>', code: 'produkt = 0\nfor zahl in range(1, 11):\n    produkt = zahl * 5\n    print(zahl, "mal 5 =", produkt)', diagramm: ['produkt = 0', { zaehle: 'Wiederhole für zahl von 1 bis 10', tue: ['produkt = zahl * 5', 'Ausgabe: zahl, "mal 5 =", produkt'] }] },
        ],
        uebungen: [
          { t: 'ausgabe', f: 'Was gibt die Schleife aus?', code: 'for zahl in range(3):\n    print(zahl)', o: ['0\n1\n2', '1\n2\n3', '0\n1\n2\n3', '3'] },
          { t: 'ausgabe', f: 'Und hier?', code: 'for zahl in range(1, 4):\n    print(zahl, "mal 5 =", zahl * 5)', o: ['1 mal 5 = 5\n2 mal 5 = 10\n3 mal 5 = 15', '1 mal 5 = 5\n2 mal 5 = 10\n3 mal 5 = 15\n4 mal 5 = 20', '0 mal 5 = 0\n1 mal 5 = 5\n2 mal 5 = 10', '5\n10\n15'] },
          { t: 'mc', f: 'Wann benutzt man eine for-Schleife?', o: ['Wenn man vorher weiß, wie oft wiederholt werden soll', 'Wenn die Anzahl der Durchläufe unbekannt ist', 'Nur für Texte', 'Für Verzweigungen'], r: 0 },
          { t: 'ausgabe', f: 'Wie oft erscheint „Hallo“?', code: 'for i in range(4):\n    print("Hallo")\nprint("Tschüss")', o: ['Hallo\nHallo\nHallo\nHallo\nTschüss', 'Hallo\nTschüss\nHallo\nTschüss\nHallo\nTschüss\nHallo\nTschüss', 'Hallo\nHallo\nHallo\nTschüss', 'Hallo\nTschüss'] },
          { t: 'fehler', f: 'Welche Zeile ist falsch?', code: 'for zahl in range(1, 11)\n    print(zahl * 5)', z: 0, e: 'Am Ende der for-Zeile fehlt der Doppelpunkt.' },
          { t: 'luecke', f: 'Gib die Zahlen von 1 bis 10 aus.', code: '___ zahl ___ range(1, 11):\n    print(zahl)', o: ['for', 'in', 'while', 'of', 'if'], l: ['for', 'in'] },
          { t: 'ordnen', f: 'Ordne die Zeilen für die 5er-Reihe.', z: ['for zahl in range(1, 11):', '    produkt = zahl * 5', '    print(zahl, "mal 5 =", produkt)'], x: ['print(zahl, "mal 5 =", produkt)'] },
          { t: 'ausgabe', f: 'Summe in der Schleife – was kommt raus?', code: 'summe = 0\nfor zahl in range(1, 5):\n    summe = summe + zahl\nprint(summe)', o: ['10', '15', '4', '1234'] },
          { t: 'code', f: 'Gib die 7er-Reihe von 7 bis 70 aus – im Format „1 mal 7 = 7“.', start: '', loesung: 'for zahl in range(1, 11):\n    print(zahl, "mal 7 =", zahl * 7)', p: 'exakt', v: [['\\bfor\\b', 'Verwende eine for-Schleife.']] },
        ],
      },
      {
        id: 'l3_2_1-a', code: 'L3_2_1', titel: 'Wiederholung mit for-Schleife', thema: 'Taschengeld', art: 'aufgabe',
        quelle: 'L3_2_1 Aufgabe for Taschengeld.docx',
        karten: [
          { titel: '(I) Problemstellung', html: '<p>Schreib ein Programm, das den Betrag des <b>Taschengelds in Abhängigkeit vom Alter</b> ausgibt. Das Taschengeld wird vom <b>6. bis zum 21. Lebensjahr</b> ausgezahlt. Der <b>Anfangsbetrag</b> und die <b>jährliche Erhöhung</b> werden vom Benutzer eingegeben.</p>' },
        ],
        uebungen: [
          { t: 'mc', f: 'Welche range liefert die Alter 6 bis 21 (einschließlich)?', o: ['range(6, 22)', 'range(6, 21)', 'range(21)', 'range(5, 21)'], r: 0, mono: true },
          { t: 'ausgabe', f: 'Anfangsbetrag 10 €, Erhöhung 5 € – die ersten drei Jahre:', code: 'betrag = 10.0\nerhoehung = 5.0\nfor alter in range(6, 9):\n    print("Alter", alter, ":", betrag, "Euro")\n    betrag = betrag + erhoehung', o: ['Alter 6 : 10.0 Euro\nAlter 7 : 15.0 Euro\nAlter 8 : 20.0 Euro', 'Alter 6 : 15.0 Euro\nAlter 7 : 20.0 Euro\nAlter 8 : 25.0 Euro', 'Alter 6 : 10.0 Euro\nAlter 7 : 10.0 Euro\nAlter 8 : 10.0 Euro', 'Alter 6 : 10.0 Euro\nAlter 7 : 15.0 Euro\nAlter 8 : 20.0 Euro\nAlter 9 : 25.0 Euro'] },
          { t: 'strukto', f: '(III) Welches Struktogramm passt?', o: [
            ['Eingabe: betrag, erhoehung (Dezimalzahlen)', { zaehle: 'Wiederhole für alter von 6 bis 21', tue: ['Ausgabe: alter, betrag', 'betrag = betrag + erhoehung'] }],
            ['Eingabe: betrag, erhoehung (Dezimalzahlen)', 'betrag = betrag + erhoehung', { zaehle: 'Wiederhole für alter von 6 bis 21', tue: ['Ausgabe: alter, betrag'] }],
            [{ zaehle: 'Wiederhole für alter von 6 bis 21', tue: ['Eingabe: betrag, erhoehung (Dezimalzahlen)', 'Ausgabe: alter, betrag'] }],
          ], r: 0 },
          { t: 'code', f: '(IV) Programmiere das Taschengeld: erst Anfangsbetrag (mit 6 Jahren), dann jährliche Erhöhung eingeben. Gib für jedes Alter von 6 bis 21 das Alter und den Betrag aus.', start: '', loesung: 'betrag = float(input("Taschengeld mit 6 Jahren in Euro: "))\nerhoehung = float(input("Jährliche Erhöhung in Euro: "))\nfor alter in range(6, 22):\n    print("Alter", alter, ":", betrag, "Euro")\n    betrag = betrag + erhoehung', tests: [{ inputs: ['10', '5'] }, { inputs: ['2.5', '1.5'] }], p: 'zahlen', v: [['\\bfor\\b', 'Verwende eine for-Schleife.']] },
        ],
      },
      {
        id: 'l3_2_2-i', code: 'L3_2_2', titel: 'While-Schleife', art: 'info',
        quelle: 'L3_2_2_Information_while_Schleife.docx',
        karten: [
          { titel: 'Wiederholen, solange …', html: '<p>Ist die Anzahl der Durchläufe vorher <b>nicht bekannt</b>, benutzt man eine <b>while-Schleife</b>. Die Bedingung wird <b>am Anfang</b> geprüft (kopfgesteuert). Die Schleife wird wiederholt, <b>solange</b> die Bedingung erfüllt ist.</p><p>Beispiel: würfeln, bis eine 6 kommt. (<code>from random import *</code> und <code>randint(1, 6)</code> liefern Zufallszahlen – nicht abiturrelevant.)</p>', code: 'from random import *\n\nzufallszahl = 0\nwhile zufallszahl != 6:\n    zufallszahl = randint(1, 6)\n    print("Wurf:", zufallszahl)', diagramm: ['zufallszahl = 0', { solange: 'zufallszahl ≠ 6', tue: ['zufallszahl = Zufallszahl von 1 bis 6', 'Ausgabe: "Wurf:", zufallszahl'] }] },
          { titel: 'for als while', html: '<p>Jede for-Schleife lässt sich als while-Schleife schreiben. Der Unterschied: Bei while musst du den <b>Zähler selbst anlegen</b> und <b>selbst verändern</b>.</p>', code: 'zahl = 1\nwhile zahl < 11:\n    produkt = zahl * 5\n    print(zahl, "mal 5 =", produkt)\n    zahl = zahl + 1', diagramm: ['zahl = 1', { solange: 'zahl < 11', tue: ['produkt = zahl * 5', 'Ausgabe: zahl, "mal 5 =", produkt', 'zahl = zahl + 1'] }] },
        ],
        uebungen: [
          { t: 'mc', f: 'Wann benutzt man eine while-Schleife?', o: ['Wenn die Anzahl der Durchläufe vorher nicht bekannt ist', 'Nur bei Texten', 'Wenn man genau 10 Durchläufe braucht', 'Für if-Anweisungen'], r: 0 },
          { t: 'ausgabe', f: 'Was gibt die Schleife aus?', code: 'zahl = 1\nwhile zahl < 4:\n    print(zahl)\n    zahl = zahl + 1', o: ['1\n2\n3', '1\n2\n3\n4', '0\n1\n2\n3', '1'] },
          { t: 'mc', f: 'Warum endet diese Schleife nie?', code: 'zahl = 1\nwhile zahl < 11:\n    print(zahl * 5)', o: ['zahl wird in der Schleife nie verändert', 'Der Doppelpunkt fehlt', 'print ist falsch geschrieben', 'Sie endet nach 10 Durchläufen'], r: 0, e: 'Es fehlt zahl = zahl + 1 – eine Endlosschleife.' },
          { t: 'luecke', f: 'Würfle, solange keine 6 gefallen ist.', vor: 'from random import *\nzufallszahl = 0', code: 'while zufallszahl ___ 6:\n    zufallszahl = randint(1, 6)', o: ['!=', '==', '<', '='], l: ['!='] },
          { t: 'ordnen', f: 'Ordne die 5er-Reihe als while-Schleife.', z: ['zahl = 1', 'while zahl < 11:', '    print(zahl, "mal 5 =", zahl * 5)', '    zahl = zahl + 1'] },
          { t: 'ausgabe', f: 'Verdoppeln, bis 20 überschritten ist:', code: 'wert = 3\nwhile wert <= 20:\n    wert = wert * 2\nprint(wert)', o: ['24', '20', '12', '48'] },
          { t: 'mc', f: 'Wo wird bei der while-Schleife die Bedingung geprüft?', o: ['Am Anfang, vor jedem Durchlauf (kopfgesteuert)', 'Am Ende jedes Durchlaufs', 'Nur einmal ganz am Ende', 'Gar nicht'], r: 0 },
          { t: 'code', f: 'Schreibe die 5er-Reihe (1 mal 5 = 5 bis 10 mal 5 = 50) mit einer while-Schleife.', start: '', loesung: 'zahl = 1\nwhile zahl < 11:\n    produkt = zahl * 5\n    print(zahl, "mal 5 =", produkt)\n    zahl = zahl + 1', p: 'exakt', v: [['\\bwhile\\b', 'Verwende eine while-Schleife.']] },
        ],
      },
      {
        id: 'l3_2_2-a', code: 'L3_2_2', titel: 'Wiederholung mit while-Schleife', thema: 'Fischteich', art: 'aufgabe',
        quelle: 'L3_2_2 Aufgabe while Fischteich.docx',
        karten: [
          { titel: '(I) Problemstellung', html: '<p>Der Fischbestand eines Teichs beträgt zu Beginn eines Jahres <b>drei Fische</b>. Jedes Jahr <b>verdoppelt</b> sich der Bestand.</p><p>Erstelle ein Programm, das die <b>Dauer in Jahren</b> ermittelt, bis ein vom Anwender eingegebener Fischbestand <b>erreicht bzw. überschritten</b> wird.</p>' },
        ],
        uebungen: [
          { t: 'mc', f: 'Nach wie vielen Jahren gibt es mindestens 20 Fische?', o: ['3 Jahre (24 Fische)', '2 Jahre (12 Fische)', '4 Jahre (48 Fische)', '7 Jahre'], r: 0 },
          { t: 'mc', f: 'Warum passt hier eine while-Schleife besser als for?', o: ['Die Anzahl der Jahre ist vorher nicht bekannt', 'while ist immer schneller', 'for kann nicht verdoppeln', 'Es ist egal'], r: 0 },
          { t: 'luecke', f: 'Vervollständige die Schleife.', vor: 'ziel = 100', code: 'fische = 3\njahre = 0\nwhile fische ___ ziel:\n    fische = fische ___ 2\n    jahre = jahre + 1\nprint(jahre)', o: ['<', '*', '<=', '+', '>'], l: ['<', '*'] },
          { t: 'code', f: '(IV) Programmiere den Fischteich: Zielbestand eingeben, Anzahl der Jahre ausgeben.', start: '', loesung: 'ziel = int(input("Gewünschter Fischbestand: "))\nfische = 3\njahre = 0\nwhile fische < ziel:\n    fische = fische * 2\n    jahre = jahre + 1\nprint("Der Bestand wird nach", jahre, "Jahren erreicht.")', tests: [{ inputs: ['100'], zahlen: [6] }, { inputs: ['48'], zahlen: [4] }, { inputs: ['3'], zahlen: [0] }, { inputs: ['1000'], zahlen: [9] }], p: 'zahlen', v: [['\\bwhile\\b', 'Verwende eine while-Schleife.']] },
        ],
      },
    ],
  },
  /* ======================================================================= */
  {
    id: 'lf3-e4', code: '4', titel: 'Vertiefungsaufgaben', farbe: 9,
    lektionen: [
      {
        id: 'l3_3_1-a', code: 'L3_3_1', titel: 'Vertiefungsaufgabe: for-Schleife – Finanzanlage', art: 'aufgabe',
        quelle: 'L3_3_1 Vertiefung for Finanzanlage.docx',
        karten: [
          { titel: '(I) Problemstellung', html: '<p>Welchen <b>Zielwert</b> erreicht eine Finanzanlage, die zu einem bestimmten <b>Zinssatz</b> für eine bestimmte <b>Anlagedauer (in Jahren)</b> durch Zinseszins wächst? Für jedes Jahr soll der Wert am <b>Ende des Jahres</b> ausgegeben werden.</p><p>Zinseszins: <code>kapital = kapital * (1 + zinssatz / 100)</code></p>' },
        ],
        uebungen: [
          { t: 'ausgabe', f: '1000 € zu 5 % – Wert nach dem 1. Jahr?', code: 'kapital = 1000\nkapital = kapital * (1 + 5 / 100)\nprint(kapital)', o: ['1050.0', '1005.0', '1500.0', '50.0'] },
          { t: 'mc', f: 'Warum passt hier eine for-Schleife?', o: ['Die Anzahl der Jahre (Anlagedauer) ist bekannt', 'Die Anzahl der Jahre ist unbekannt', 'Weil Geld im Spiel ist', 'Sie passt nicht'], r: 0 },
          { t: 'code', f: 'Programmiere die Finanzanlage: Eingabe in der Reihenfolge Kapital, Zinssatz (in %), Anlagedauer (Jahre). Gib für jedes Jahr Jahr und Kapital am Jahresende aus.', start: '', loesung: 'kapital = float(input("Anfangskapital in Euro: "))\nzinssatz = float(input("Zinssatz in Prozent: "))\ndauer = int(input("Anlagedauer in Jahren: "))\nfor jahr in range(1, dauer + 1):\n    kapital = kapital * (1 + zinssatz / 100)\n    print("Jahr", jahr, ":", round(kapital, 2), "Euro")', tests: [{ inputs: ['1000', '5', '3'], zahlen: [1050, 1102.5, 1157.63] }, { inputs: ['2500', '2', '2'], zahlen: [2550, 2601] }], p: 'zahlen', v: [['\\bfor\\b', 'Verwende eine for-Schleife.']] },
        ],
      },
      {
        id: 'l3_3_2-a', code: 'L3_3_2', titel: 'Vertiefungsaufgabe: while-Schleife – Zielwert Verzinsung', art: 'aufgabe',
        quelle: 'L3_3_2 Vertiefung while Zielwert Verzinsung.docx',
        karten: [
          { titel: '(I) Problemstellung', html: '<p>Auf einem Sparbuch wird ein Geldbetrag zu einem bestimmten Zinssatz angelegt. Wie viele Jahre dauert es, bis der Betrag einen <b>Zielwert erreicht oder überschreitet</b>? Die Jahresendwerte sollen jeweils ausgegeben werden. (<b>Zinseszinsen</b> nicht vergessen!)</p>' },
        ],
        uebungen: [
          { t: 'mc', f: 'Welche Schleifenbedingung passt?', o: ['while betrag < zielwert:', 'while betrag > zielwert:', 'while betrag == zielwert:', 'for betrag in zielwert:'], r: 0, mono: true },
          { t: 'ausgabe', f: 'Wie viele Jahre dauert es?', code: 'betrag = 1000\njahre = 0\nwhile betrag < 1100:\n    betrag = betrag * 1.05\n    jahre = jahre + 1\nprint(jahre)', o: ['2', '1', '3', '10'] },
          { t: 'code', f: 'Programmiere den Zielwert: Eingabe in der Reihenfolge Betrag, Zinssatz (in %), Zielwert. Gib jeden Jahresendwert aus.', start: '', loesung: 'betrag = float(input("Anlagebetrag in Euro: "))\nzinssatz = float(input("Zinssatz in Prozent: "))\nzielwert = float(input("Zielwert in Euro: "))\njahre = 0\nwhile betrag < zielwert:\n    betrag = betrag * (1 + zinssatz / 100)\n    jahre = jahre + 1\n    print("Jahr", jahre, ":", round(betrag, 2), "Euro")\nprint("Der Zielwert ist nach", jahre, "Jahren erreicht.")', tests: [{ inputs: ['1000', '5', '1200'], zahlen: [1050, 1102.5, 1157.63, 1215.51] }, { inputs: ['500', '10', '600'], zahlen: [550, 605] }], p: 'zahlen', v: [['\\bwhile\\b', 'Verwende eine while-Schleife.']] },
        ],
      },
      {
        id: 'l3_3_3-a', code: 'L3_3_3', titel: 'Vertiefungsaufgabe: geschachtelte Verzweigung – Anmeldung BG', art: 'aufgabe',
        quelle: 'L3_3_3 Vertiefung if geschachtelt Anmeldung BG.docx',
        karten: [
          { titel: '(I) Problemstellung', html: '<p>Ist eine Anmeldung mit einem <b>mittleren Bildungsabschluss</b> an einem beruflichen Gymnasium in Baden-Württemberg möglich?</p><p>Bedingung: Notendurchschnitt von <b>mindestens 3,0</b> aus <b>Deutsch, Mathematik und Englisch</b> – und <b>kein Fach schlechter als „ausreichend“</b> (Note 4).</p>' },
        ],
        uebungen: [
          { t: 'mc', f: 'Noten 2, 3, 4: Ist die Anmeldung möglich?', o: ['Ja – Schnitt 3,0 und keine Note schlechter als 4', 'Nein – eine 4 ist zu schlecht', 'Nein – der Schnitt ist zu schlecht', 'Nur mit Ausnahme'], r: 0 },
          { t: 'mc', f: 'Noten 1, 1, 5: Ist die Anmeldung möglich?', o: ['Nein – ein Fach ist schlechter als ausreichend', 'Ja – Schnitt 2,33', 'Ja – zwei Einsen gleichen aus', 'Nur in Mathe'], r: 0 },
          { t: 'strukto', f: 'Welches Struktogramm beschreibt die geschachtelte Lösung?', o: [
            ['Eingabe: deutsch, mathe, englisch', 'schnitt = (deutsch + mathe + englisch) / 3', { wenn: 'schnitt <= 3.0', ja: [{ wenn: 'deutsch <= 4 und mathe <= 4 und englisch <= 4', ja: ['Ausgabe: "Anmeldung möglich"'], nein: ['Ausgabe: "nicht möglich"'] }], nein: ['Ausgabe: "nicht möglich"'] }],
            ['Eingabe: deutsch, mathe, englisch', 'schnitt = (deutsch + mathe + englisch) / 3', { wenn: 'schnitt >= 3.0', ja: ['Ausgabe: "Anmeldung möglich"'], nein: ['Ausgabe: "nicht möglich"'] }],
            ['Eingabe: deutsch, mathe, englisch', { wenn: 'deutsch <= 4', ja: ['Ausgabe: "Anmeldung möglich"'], nein: ['Ausgabe: "nicht möglich"'] }],
          ], r: 0, e: 'Kleinere Noten sind besser – „mindestens 3,0“ heißt also schnitt <= 3.0.' },
          { t: 'code', f: 'Programmiere die Anmeldung mit geschachtelten if-Anweisungen. Eingabe: Deutsch, Mathematik, Englisch. Ausgabe: „Anmeldung möglich“ oder „Anmeldung nicht möglich“.', start: '', loesung: py`
            deutsch = int(input("Note Deutsch: "))
            mathe = int(input("Note Mathematik: "))
            englisch = int(input("Note Englisch: "))
            schnitt = (deutsch + mathe + englisch) / 3
            if schnitt <= 3.0:
                if deutsch <= 4:
                    if mathe <= 4:
                        if englisch <= 4:
                            print("Anmeldung möglich")
                        else:
                            print("Anmeldung nicht möglich")
                    else:
                        print("Anmeldung nicht möglich")
                else:
                    print("Anmeldung nicht möglich")
            else:
                print("Anmeldung nicht möglich")
          `, tests: [{ inputs: ['2', '3', '4'], muss: ['möglich'], nicht: ['nicht'] }, { inputs: ['3', '3', '4'], muss: ['nicht'] }, { inputs: ['1', '1', '5'], muss: ['nicht'] }, { inputs: ['4', '4', '1'], muss: ['möglich'], nicht: ['nicht'] }, { inputs: ['5', '2', '1'], muss: ['nicht'] }], p: 'enthaelt', v: [['^[ \\t]+(if|elif)\\s', 'Verwende geschachtelte if-Anweisungen (ein if innerhalb eines if).']] },
        ],
      },
      {
        id: 'l3_3_4-a', code: 'L3_3_4', titel: 'Vertiefungsaufgabe: Verzweigung mit verknüpften Bedingungen (AND) – Anmeldung BG', art: 'aufgabe',
        quelle: 'L3_3_4 Vertiefung if logische Operatoren Anmeldung BG.docx',
        karten: [
          { titel: '(I) Problemstellung', html: '<p>Gleicher Sachverhalt wie in L3_3_3 – hier sollen jedoch <b>logische Operatoren</b> anstelle einer Verschachtelung verwendet werden.</p>' },
        ],
        uebungen: [
          { t: 'mc', f: 'Welche Bedingung ersetzt die Verschachtelung?', o: ['schnitt <= 3.0 and deutsch <= 4 and mathe <= 4 and englisch <= 4', 'schnitt <= 3.0 or deutsch <= 4', 'schnitt >= 3.0 and deutsch >= 4', 'not schnitt <= 3.0'], r: 0, mono: true },
          { t: 'ausgabe', f: 'Noten 3, 3, 4 – was erscheint?', code: 'deutsch, mathe, englisch = 3, 3, 4\nschnitt = (deutsch + mathe + englisch) / 3\nif schnitt <= 3.0 and deutsch <= 4 and mathe <= 4 and englisch <= 4:\n    print("Anmeldung möglich")\nelse:\n    print("Anmeldung nicht möglich")', o: ['Anmeldung nicht möglich', 'Anmeldung möglich', 'Beides', 'Nichts'] },
          { t: 'code', f: 'Programmiere die Anmeldung jetzt mit and (ohne Verschachtelung). Eingabe: Deutsch, Mathematik, Englisch.', start: '', loesung: 'deutsch = int(input("Note Deutsch: "))\nmathe = int(input("Note Mathematik: "))\nenglisch = int(input("Note Englisch: "))\nschnitt = (deutsch + mathe + englisch) / 3\nif schnitt <= 3.0 and deutsch <= 4 and mathe <= 4 and englisch <= 4:\n    print("Anmeldung möglich")\nelse:\n    print("Anmeldung nicht möglich")', tests: [{ inputs: ['2', '3', '4'], muss: ['möglich'], nicht: ['nicht'] }, { inputs: ['3', '3', '4'], muss: ['nicht'] }, { inputs: ['1', '1', '5'], muss: ['nicht'] }, { inputs: ['4', '4', '1'], muss: ['möglich'], nicht: ['nicht'] }], p: 'enthaelt', v: [['\\band\\b', 'Verwende den Operator and.']] },
        ],
      },
      {
        id: 'l3_3_5-a', code: 'L3_3_5', titel: 'Vertiefungsaufgabe: Verzweigungen und graphische Oberfläche – Versetzungsentscheidung', art: 'aufgabe', zusatz: true,
        quelle: 'L3_3_5 Vertiefung_Versetzung.docx',
        karten: [
          { titel: '(I) Problemstellung', html: '<p>Ein Schüler wird versetzt, wenn er in den Hauptfächern <b>Deutsch, Mathematik, Englisch, 2. Fremdsprache</b> und <b>Physik</b> keine Note 5 oder 6 hat.</p><p>Hat er in <b>nur einem Fach eine 5</b>, kann er diese durch ein anderes Hauptfach mit <b>mindestens Note 2</b> ausgleichen. Sonst wird er nicht versetzt.</p><p>Nach Eingabe aller Noten soll der <b>Durchschnitt</b> berechnet und ausgegeben und die <b>Versetzung</b> entschieden und begründet werden.</p>' },
        ],
        uebungen: [
          { t: 'mc', f: 'Noten 3, 3, 3, 5, 3: Wird der Schüler versetzt?', o: ['Nein – eine 5 ohne Ausgleich (es fehlt eine 1 oder 2)', 'Ja – nur eine 5', 'Ja – Schnitt 3,4', 'Nein – Schnitt zu schlecht'], r: 0 },
          { t: 'mc', f: 'Noten 2, 3, 5, 4, 3: Wird der Schüler versetzt?', o: ['Ja – die 5 wird durch die 2 ausgeglichen', 'Nein – eine 5 ist zu viel', 'Nein – eine 4 ist zu schlecht', 'Nur auf Probe'], r: 0 },
          { t: 'mc', f: 'Noten 2, 2, 5, 5, 1: Wird der Schüler versetzt?', o: ['Nein – zwei Fünfen können nicht ausgeglichen werden', 'Ja – genug Einser und Zweier', 'Ja – Schnitt 3,0', 'Nur mit Nachprüfung in Pyko'], r: 0 },
          { t: 'code', f: 'Programmiere die Versetzungsentscheidung (ohne GUI): Noten in der Reihenfolge Deutsch, Mathematik, Englisch, 2. Fremdsprache, Physik eingeben. Ausgabe: Durchschnitt und „Der Schüler wird versetzt“ bzw. „Der Schüler wird nicht versetzt“.', start: '', loesung: py`
            deutsch = int(input("Deutsch: "))
            mathe = int(input("Mathematik: "))
            englisch = int(input("Englisch: "))
            fremdsprache = int(input("2. Fremdsprache: "))
            physik = int(input("Physik: "))
            noten = [deutsch, mathe, englisch, fremdsprache, physik]
            schnitt = sum(noten) / 5
            print("Durchschnitt:", round(schnitt, 1))
            fuenfen = noten.count(5)
            sechsen = noten.count(6)
            gute = noten.count(1) + noten.count(2)
            if fuenfen == 0 and sechsen == 0:
                print("Der Schüler wird versetzt")
                print("Der Schüler hat keine 5 oder 6.")
            elif fuenfen == 1 and sechsen == 0 and gute >= 1:
                print("Der Schüler wird versetzt")
                print("Die 5 wird durch eine 1 oder 2 ausgeglichen.")
            else:
                print("Der Schüler wird nicht versetzt")
                print("Kein Ausgleich möglich.")
          `, tests: [{ inputs: ['1', '2', '3', '4', '3'], muss: ['wird versetzt'], nicht: ['nicht versetzt'], zahlen: [2.6] }, { inputs: ['3', '3', '3', '5', '3'], muss: ['nicht versetzt'], zahlen: [3.4] }, { inputs: ['2', '3', '5', '4', '3'], muss: ['wird versetzt'], nicht: ['nicht versetzt'], zahlen: [3.4] }, { inputs: ['2', '2', '5', '5', '1'], muss: ['nicht versetzt'], zahlen: [3] }, { inputs: ['1', '1', '1', '1', '6'], muss: ['nicht versetzt'], zahlen: [2] }], p: 'zahlen', v: [['^\\s*if\\s', 'Verwende Verzweigungen (if).']] },
          { t: 'code', f: 'Zusatz mit GUI: Baue die Versetzungsentscheidung als Fenster (5 Eingabefelder in der Reihenfolge Deutsch, Mathematik, Englisch, 2. Fremdsprache, Physik; ein Button „Berechnen“; Labels für Durchschnitt und Entscheidung).', start: 'from tkinter import *\n\ndef berechnen():\n    pass\n\nfenster = Tk()\nfenster.title("Versetzungsentscheidung")\n', loesung: py`
            from tkinter import *

            def berechnen():
                noten = [int(tf_deutsch.get()), int(tf_mathe.get()), int(tf_englisch.get()), int(tf_fremd.get()), int(tf_physik.get())]
                schnitt = sum(noten) / 5
                lb_schnitt.config(text="Durchschnitt: " + str(round(schnitt, 1)))
                fuenfen = noten.count(5)
                sechsen = noten.count(6)
                gute = noten.count(1) + noten.count(2)
                if fuenfen == 0 and sechsen == 0:
                    lb_entscheidung.config(text="Der Schüler wird versetzt")
                    lb_grund.config(text="Der Schüler hat keine 5 oder 6.")
                elif fuenfen == 1 and sechsen == 0 and gute >= 1:
                    lb_entscheidung.config(text="Der Schüler wird versetzt")
                    lb_grund.config(text="Die 5 wird ausgeglichen.")
                else:
                    lb_entscheidung.config(text="Der Schüler wird nicht versetzt")
                    lb_grund.config(text="Kein Ausgleich möglich.")

            fenster = Tk()
            fenster.title("Versetzungsentscheidung")
            Label(fenster, text="Deutsch:").grid(row=0, column=0)
            tf_deutsch = Entry(fenster)
            tf_deutsch.grid(row=0, column=1)
            Label(fenster, text="Mathematik:").grid(row=1, column=0)
            tf_mathe = Entry(fenster)
            tf_mathe.grid(row=1, column=1)
            Label(fenster, text="Englisch:").grid(row=2, column=0)
            tf_englisch = Entry(fenster)
            tf_englisch.grid(row=2, column=1)
            Label(fenster, text="Fremdsprache:").grid(row=3, column=0)
            tf_fremd = Entry(fenster)
            tf_fremd.grid(row=3, column=1)
            Label(fenster, text="Physik:").grid(row=4, column=0)
            tf_physik = Entry(fenster)
            tf_physik.grid(row=4, column=1)
            lb_schnitt = Label(fenster, text="Durchschnitt:")
            lb_schnitt.grid(row=0, column=2)
            lb_entscheidung = Label(fenster, text="Entscheidung:")
            lb_entscheidung.grid(row=1, column=2)
            lb_grund = Label(fenster, text="")
            lb_grund.grid(row=2, column=2)
            Button(fenster, text="Berechnen", command=berechnen).grid(row=5, column=0)
          `, p: 'gui', tests: [{ felder: ['1', '2', '3', '4', '3'], muss: ['wird versetzt'], nicht: ['nicht versetzt'], zahlen: [2.6] }, { felder: ['3', '3', '3', '5', '3'], muss: ['nicht versetzt'], zahlen: [3.4] }, { felder: ['2', '3', '5', '4', '3'], muss: ['wird versetzt'], nicht: ['nicht versetzt'] }] },
        ],
      },
    ],
  },
  /* ======================================================================= */
  {
    id: 'lf3-e5', code: 'Zusatz', titel: 'Zusatzaufgaben', untertitel: 'Übung: Lesen von Algorithmen in Struktogrammen', farbe: 10, zusatz: true,
    lektionen: [
      {
        id: 'l3_z_strukt-a', code: 'Übung', titel: 'Übung: Lesen von Algorithmen in Struktogrammen', art: 'aufgabe',
        quelle: 'Übung-Strukt_S.docx',
        karten: [
          { titel: 'Struktogramme lesen', html: '<p>Ermittle die Werte für <b>m</b> nach der Verarbeitung der Eingabewerte. Gehe das Struktogramm Schritt für Schritt durch.</p><p><b>Hinweis:</b> <code>DIV</code> ist die ganzzahlige Division (in Python <code>//</code>), <code>MOD</code> ergibt den Rest bei ganzzahliger Division (in Python <code>%</code>).</p>', diagramm: { titel: '(I)', bloecke: ['Eingabe: a, b, c, d', { wenn: 'a < b', ja: ['m := b'], nein: ['m := a'] }, { wenn: 'm > c', ja: ['m := c + m'], nein: [] }, { wenn: 'm > d', ja: ['m := m div 2'], nein: ['m := 5 * m'] }, 'Ausgabe: m'] } },
        ],
        uebungen: [
          { t: 'mc', f: '(I) mit a = 4, b = 7, c = 3, d = 10: Welchen Wert hat m am Ende?', diagramm: { titel: '(I)', bloecke: ['Eingabe: a, b, c, d', { wenn: 'a < b', ja: ['m := b'], nein: ['m := a'] }, { wenn: 'm > c', ja: ['m := c + m'], nein: [] }, { wenn: 'm > d', ja: ['m := m div 2'], nein: ['m := 5 * m'] }, 'Ausgabe: m'] }, o: ['50', '5', '10', '35'], r: 0, e: 'Schritt 1: m = 7. Schritt 2: 7 > 3 → m = 10. Schritt 3: 10 > 10 ist falsch → m = 5 · 10 = 50.' },
          { t: 'mc', f: '(I) mit a = 8, b = 5, c = 5, d = 2: Welchen Wert hat m am Ende?', diagramm: { titel: '(I)', bloecke: ['Eingabe: a, b, c, d', { wenn: 'a < b', ja: ['m := b'], nein: ['m := a'] }, { wenn: 'm > c', ja: ['m := c + m'], nein: [] }, { wenn: 'm > d', ja: ['m := m div 2'], nein: ['m := 5 * m'] }, 'Ausgabe: m'] }, o: ['6', '6.5', '13', '65'], r: 0, e: 'm = 8 → 8 > 5 → m = 13 → 13 > 2 → m = 13 div 2 = 6 (ganzzahlig!).' },
          { t: 'mc', f: '(II) mit a = 3, b = 6, c = 15, d = 2: Welchen Wert hat m am Ende?', diagramm: { titel: '(II)', bloecke: ['Eingabe: a, b, c, d', { wenn: 'a >= b', ja: ['m := 2 * a'], nein: ['m := a + b'] }, { wenn: 'm < c', ja: ['m := c + 2'], nein: ['m := m mod 2'] }, { wenn: 'm <> d', ja: ['m := d * m'], nein: [] }, 'Ausgabe: m'] }, o: ['34', '17', '9', '18'], r: 0, e: 'm = 3 + 6 = 9 → 9 < 15 → m = 17 → 17 ≠ 2 → m = 2 · 17 = 34.' },
          { t: 'mc', f: '(II) mit a = 4, b = 4, c = 3, d = 10: Welchen Wert hat m am Ende?', diagramm: { titel: '(II)', bloecke: ['Eingabe: a, b, c, d', { wenn: 'a >= b', ja: ['m := 2 * a'], nein: ['m := a + b'] }, { wenn: 'm < c', ja: ['m := c + 2'], nein: ['m := m mod 2'] }, { wenn: 'm <> d', ja: ['m := d * m'], nein: [] }, 'Ausgabe: m'] }, o: ['0', '8', '80', '5'], r: 0, e: 'm = 8 → 8 < 3 falsch → m = 8 mod 2 = 0 → 0 ≠ 10 → m = 10 · 0 = 0.' },
          { t: 'mc', f: 'Was ergibt 13 div 2 bzw. 13 // 2?', o: ['6', '6.5', '7', '1'], r: 0 },
          { t: 'mc', f: 'Was ergibt 17 mod 5 bzw. 17 % 5?', o: ['2', '3', '3.4', '12'], r: 0 },
          { t: 'code', f: 'Erstelle das Programm zu Struktogramm (I). Eingabe a, b, c, d (Ganzzahlen); am Ende m ausgeben.', start: '', loesung: STRUKT_I, tests: [{ inputs: ['4', '7', '3', '10'], zahlen: [50] }, { inputs: ['8', '5', '5', '2'], zahlen: [6] }, { inputs: ['1', '2', '9', '0'], zahlen: [1] }], p: 'zahlen', v: [['//', 'DIV ist in Python //.']] },
        ],
      },
    ],
  },
  ],
  ichKann: [
    { nr: '1.1.1', text: 'Ich kann Programmabläufe mit einseitiger Verzweigung entwickeln und implementieren.', lektionen: ['l3_1_1-i', 'l3_1_1-a'] },
    { nr: '1.1.2', text: 'Ich kann Programme mit einseitiger Verzweigung in einem Struktogramm dokumentieren.', lektionen: ['l3_1_1-i', 'l3_1_1-a'] },
    { nr: '1.2.1', text: 'Ich kann Programmabläufe mit zweiseitiger Verzweigung entwickeln und implementieren.', lektionen: ['l3_1_2-i', 'l3_1_2-a'] },
    { nr: '1.2.2', text: 'Ich kann Programme mit zweiseitiger Verzweigung in einem Struktogramm dokumentieren.', lektionen: ['l3_1_2-i'] },
    { nr: '1.3.1', text: "Ich kann mehrere Bedingungen mit den logischen Operatoren 'and', 'or' bez. 'not' verknüpfen.", lektionen: ['l3_1_4-i', 'l3_1_4_1-a', 'l3_1_4_2-a', 'l3_1_4_3-a'] },
    { nr: '1.3.2', text: 'Ich kann Programmabläufe mit geschachtelter Verzweigung entwickeln und implementieren.', lektionen: ['l3_1_3-i', 'l3_1_3-a'] },
    { nr: '1.3.2', text: 'Ich kann Programme mit geschachtelter Verzweigung in einem Struktogramm dokumentieren.', lektionen: ['l3_1_3-a', 'l3_3_3-a'] },
    { nr: '2.1.1', text: 'Ich kann Anweisungen für Wiederholvorgänge mit Hilfe einer Zählerschleife (for-Schleife) entwickeln und implementieren.', lektionen: ['l3_2_1-i', 'l3_2_1-i2', 'l3_2_1-a'] },
    { nr: '2.1.2', text: 'Ich kann Programme mit Zählerschleifen (for-Schleife) in einem Struktogramm dokumentieren.', lektionen: ['l3_2_1-i2', 'l3_2_1-a'] },
    { nr: '2.2.1', text: 'Ich kann Anweisungen für Wiederholvorgänge mit Hilfe einer kopfgesteuerten Schleife (while-Schleife) entwickeln und implementieren.', lektionen: ['l3_2_2-i', 'l3_2_2-a'] },
    { nr: '2.2.2', text: 'Ich kann Programme mit kopfgesteuerten Schleifen (while-Schleife) in einem Struktogramm dokumentieren.', lektionen: ['l3_2_2-i', 'l3_3_2-a'] },
  ],
};

window.KURS = window.KURS || [];
window.KURS.push(KURS_LF3);
})();
