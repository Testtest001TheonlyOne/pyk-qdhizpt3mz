/* Pyko – Kursinhalte Lernfortschritt 2 (Python)
   Namen und Reihenfolge wie in „Aktivitätsverfolgung Lernfortschritt 2“ und den Info-/Aufgabenblättern. */
(function () {
'use strict';
const py = (s, ...v) => {
  let t = s.reduce((a, x, i) => a + x + (i < v.length ? v[i] : ''), '').replace(/^\n/, '').replace(/\n[ \t]*$/, '');
  const ind = Math.min(...t.split('\n').filter(l => l.trim()).map(l => l.match(/^ */)[0].length));
  return t.split('\n').map(l => l.slice(ind)).join('\n');
};
window.PY_DEDENT = py;

const KURS_LF2 = {
  id: 'lf2',
  titel: 'Lernfortschritt 2 (Python)',
  kurz: 'LF2',
  grobziele: [
    'Ich kann die Ausgabe von Daten am Bildschirm mit Hilfe der Programmiersprache Python implementieren.',
    'Ich kann die Bedeutung von Variablen in der Programmierung erklären und ihren Einsatz in eigenen Programmen anwenden.',
    'Ich kann Rechenoperationen mit Hilfe der Programmiersprache Python durchführen.',
    'Ich kann Aufforderungen für Benutzereingaben mit Hilfe der Programmiersprache Python implementieren.',
    'Ich kann Python-Programme mit Funktionen implementieren.',
    'Ich kann Benutzereingaben mit Hilfe einer grafischen Benutzeroberfläche steuern.',
  ],
  einheiten: [
  /* ======================================================================= */
  {
    id: 'lf2-e1', code: 'L2_1', titel: 'Ausgabe von Zeichenketten', farbe: 0,
    lektionen: [
      {
        id: 'l2_1_1-i', code: 'L2_1_1', titel: 'Aufbau der Entwicklungsumgebung Thonny', art: 'info',
        quelle: 'L2_1_1 Information_Thonny_Aufbau.docx',
        karten: [
          { titel: 'Thonny', thonny: true, html: '<p><b>Thonny</b> ist eine freie Entwicklungsumgebung für Python – speziell für den Einsatz in Studium und Unterricht entwickelt.</p><p>Der Bildschirm teilt sich in drei Bereiche:</p><ul><li><b>Programmeditorfenster</b> (oben): hier gibst du den Quellcode ein.</li><li><b>Ausgabe-/Eingabefenster</b> (unten): hier erscheinen die Ausgaben und hier machst du Eingaben.</li><li><b>Hilfsfenster (Views)</b>: z. B. der <i>Assistant</i>.</li></ul>' },
          { titel: 'Speichern, starten, Hilfe', html: '<p>Nachdem das Programm <b>gespeichert</b> wurde, startest du es mit dem Symbol <span class="run-sym">▶</span> <b>Run current script</b>. Der Dateiname steht im Reiter über dem Editor.</p><p>Nutze beim Tippen unbedingt die <b>Code-Ergänzung</b> mit <kbd>Strg</kbd> + <kbd>Leertaste</kbd> – so vermeidest du Eingabe- und Schreibfehler.</p><p>Hilfsfenster wählst du über den Befehl <b>View</b>. Der <b>Assistant</b> meldet z. B., ob dein Quellcode korrekt ist, und gibt Hinweise zu Fehlern.</p>' },
        ],
        uebungen: [
          { t: 'mc', f: 'In welchem Bereich von Thonny gibst du den Quellcode ein?', o: ['Im Programmeditorfenster (oben)', 'Im Ausgabe-/Eingabefenster (unten)', 'Im Hilfsfenster Assistant', 'In der Titelleiste'], r: 0 },
          { t: 'mc', f: 'Wo erscheinen die Ausgaben deines Programms?', o: ['Im Ausgabe-/Eingabefenster', 'Im Programmeditorfenster', 'Im View-Menü', 'In der Titelleiste'], r: 0 },
          { t: 'mc', f: 'Was musst du tun, bevor Thonny ein neues Programm ausführen kann?', o: ['Das Programm speichern', 'Thonny neu starten', 'Den Assistant schließen', 'Alle Kommentare löschen'], r: 0 },
          { t: 'mc', f: 'Womit startest du das gespeicherte Programm?', o: ['Mit dem Symbol ▶ „Run current script“', 'Mit Strg + Leertaste', 'Über den Befehl View', 'Mit Doppelklick auf den Dateinamen'], r: 0 },
          { t: 'mc', f: 'Wofür ist die Tastenkombination Strg + Leertaste gut?', o: ['Code-Ergänzung – vermeidet Eingabe- und Schreibfehler', 'Programm speichern', 'Programm beenden', 'Neue Datei anlegen'], r: 0 },
          { t: 'mc', f: 'Über welchen Befehl wählst du die Hilfsfenster aus?', o: ['View', 'Run', 'Edit', 'Tools'], r: 0 },
          { t: 'mc', f: 'Welches Hilfsfenster gibt eine Rückmeldung zur Korrektheit des Quellcodes?', o: ['Assistant', 'Variables', 'Files', 'Outline'], r: 0 },
          { t: 'mc', f: 'Wofür wurde Thonny entwickelt?', o: ['Speziell für den Einsatz in Studium und Unterricht', 'Für Bildbearbeitung', 'Für Tabellenkalkulation', 'Nur für Profi-Spieleentwicklung'], r: 0 },
        ],
      },
      {
        id: 'l2_1_2-i', code: 'L2_1_2', titel: 'Ausgabe von Daten mit print()', art: 'info',
        quelle: 'L2_1_2 Information_Ausgabe_von_Zeichen.docx',
        karten: [
          { titel: 'print()', html: '<p>Oft geben Programme Daten am Bildschirm aus. In Python benutzt du dafür die Funktion <code>print()</code>. Sie gibt das aus, was in ihren Klammern steht.</p>', code: 'print("Hallo Python-Programmierer!")', diagramm: { titel: 'L2_1_ausgabe_mit_print', bloecke: ['Ausgabe: "Hallo Python-Programmierer!"'] } },
          { titel: 'Texte in Anführungszeichen', html: '<p>Texte (<b>Zeichenketten</b>) müssen in <b>Anführungszeichen</b> stehen. Nur so erkennt Python die Zeichen als Text – und nicht als Python- bzw. Programm-Elemente.</p><p>Erlaubt sind <code>"doppelte"</code> und <code>\'einfache\'</code> Anführungszeichen, aber <b>keine</b> typografischen <code>„ “</code> aus Word.</p>' },
        ],
        uebungen: [
          { t: 'ausgabe', f: 'Was erscheint im Ausgabefenster?', code: 'print("Hallo Python-Programmierer!")', o: ['Hallo Python-Programmierer!', '"Hallo Python-Programmierer!"', 'print("Hallo Python-Programmierer!")', 'Hallo Python-Programmierer'] },
          { t: 'luecke', f: 'Ergänze, damit „Guten Morgen!“ ausgegeben wird.', code: '___("Guten Morgen!")', o: ['print', 'input', 'Print', 'ausgabe'], l: ['print'] },
          { t: 'mc', f: 'Warum müssen Texte in print() in Anführungszeichen stehen?', o: ['Damit Python die Zeichen als Text erkennt und nicht als Programm-Elemente', 'Damit der Text fett gedruckt wird', 'Damit der Text schneller erscheint', 'Das ist nur eine Stilregel'], r: 0 },
          { t: 'luecke', f: 'Setze die passenden Anführungszeichen.', code: 'print(___Hallo Welt!___)', o: ['"', '"', '„', '“'], l: ['"', '"'] },
          { t: 'fehler', f: 'Tippe die fehlerhafte Zeile an.', code: 'print("Meine Daten:")\nprint(Nachname: Müller)\nprint("Vorname: Karin")', z: 1, e: 'In Zeile 2 fehlen die Anführungszeichen um den Text.' },
          { t: 'ausgabe', f: 'Was gibt dieses Programm aus?', code: 'print("Python")\nprint("macht Spaß")', o: ['Python\nmacht Spaß', 'Python macht Spaß', 'macht Spaß\nPython', '"Python"\n"macht Spaß"'], e: 'Jedes print() beginnt eine neue Zeile.' },
          { t: 'ausgabe', f: 'Was erscheint hier?', code: "print('Ich lerne Python')", o: ['Ich lerne Python', "'Ich lerne Python'", 'Fehler: falsche Anführungszeichen', 'Ich lerne python'], e: 'Einfache Anführungszeichen sind genauso erlaubt.' },
          { t: 'mc', f: 'Was passiert, wenn du dieses Programm ausführst?', code: 'print(„Hallo“)', o: ['Fehlermeldung (SyntaxError) – „ “ sind keine gültigen Anführungszeichen', 'Hallo', '„Hallo“', 'Es passiert gar nichts'], r: 0, e: 'Python akzeptiert nur gerade Anführungszeichen " oder \'. Die typografischen „ “ entstehen oft beim Kopieren aus Word.' },
          { t: 'ausgabe', f: 'Tippe genau ein, was ausgegeben wird.', code: 'print("Hallo")\nprint("Welt")' },
          { t: 'code', f: 'Schreibe ein Programm, das „Hallo Welt!“ ausgibt.', start: '', loesung: 'print("Hallo Welt!")', p: 'exakt' },
        ],
      },
      {
        id: 'l2_1-a', code: 'L2_1', titel: 'Ausgabe von Zeichenketten', art: 'aufgabe',
        quelle: 'L2_1 Aufgabe Ausgabe von Zeichenketten.docx',
        karten: [
          { titel: '(I) Problemstellung', html: '<p>Schreibe ein Python-Programm, das die persönlichen Daten auf dem Bildschirm ausgibt. Speicher die Lösung unter dem Namen <code>L2_1_Textausgabe.py</code>.</p><p><b>(II) Problemanalyse</b> – so soll die Bildschirmausgabe aussehen:</p>', ausgabe: 'Meine Daten:\nNachname: Müller\nVorname: Karin\nStraße: Karlstr. 17\nStadt: 78199 Donaueschingen' },
        ],
        uebungen: [
          { t: 'ordnen', f: 'Bringe die Anweisungen in die richtige Reihenfolge.', z: ['print("Meine Daten:")', 'print("Nachname: Müller")', 'print("Vorname: Karin")', 'print("Straße: Karlstr. 17")', 'print("Stadt: 78199 Donaueschingen")'] },
          { t: 'strukto', f: '(III) Welches Struktogramm passt zum Programm?', code: 'print("Meine Daten:")\nprint("Nachname: Müller")\nprint("Vorname: Karin")', o: [
            ['Ausgabe: "Meine Daten:"', 'Ausgabe: "Nachname: Müller"', 'Ausgabe: "Vorname: Karin"'],
            ['Eingabe: Nachname', 'Eingabe: Vorname', 'Ausgabe: "Meine Daten:"'],
            ['Ausgabe: "Nachname: Müller"', 'Ausgabe: "Vorname: Karin"', 'Ausgabe: "Meine Daten:"'],
          ], r: 0 },
          { t: 'fehler', f: 'Eine Zeile verursacht einen Fehler. Welche?', code: 'print("Meine Daten:")\nprint("Nachname: Müller")\nprint("Vorname: Karin)\nprint("Straße: Karlstr. 17")', z: 2, e: 'In Zeile 3 fehlt das schließende Anführungszeichen.' },
          { t: 'code', f: '(IV) Schreibe L2_1_Textausgabe.py – das Programm soll genau diese Ausgabe erzeugen.', start: '# L2_1_Textausgabe.py\n', loesung: py`
            print("Meine Daten:")
            print("Nachname: Müller")
            print("Vorname: Karin")
            print("Straße: Karlstr. 17")
            print("Stadt: 78199 Donaueschingen")
          `, p: 'exakt' },
          { t: 'code', f: 'Jetzt mit deinen eigenen (oder erfundenen) Daten: Die erste Zeile lautet „Meine Daten:“, danach mindestens Nachname, Vorname, Straße und Stadt.', start: '', loesung: py`
            print("Meine Daten:")
            print("Nachname: Muster")
            print("Vorname: Alex")
            print("Straße: Hauptstr. 1")
            print("Stadt: 12345 Musterstadt")
          `, p: 'enthaelt', tests: [{ muss: ['Meine Daten:', 'Nachname:', 'Vorname:', 'Straße:', 'Stadt:'] }] },
        ],
      },
    ],
  },
  /* ======================================================================= */
  {
    id: 'lf2-e2', code: 'L2_2', titel: 'Deklaration, Initialisierung, Zuweisung und Ausgabe von Variablen vom Typ Zeichenkette, Zahlenwert und Wahrheitswert', kurzTitel: 'Variablen', farbe: 1,
    lektionen: [
      {
        id: 'l2_2_1-i', code: 'L2_2_1', titel: 'Variable als Zeichenkette', art: 'info',
        quelle: 'L2_2_1 Information_Variablen_Zeichenkette.docx',
        karten: [
          { titel: 'Variablen sind Schubladen', html: '<p>Werte wie Zeichenketten, Zahlen oder Wahrheitswerte werden in <b>Variablen</b> gespeichert. Variablen machen Programme lesbarer und halten Werte für spätere Operationen bereit.</p><p>Stell dir eine Variable wie eine <b>Schublade</b> vor: Der Inhalt ist der Wert, das <b>Schild</b> an der Schublade ist der Name.</p>', code: 'name = "Peter"   # Deklaration und Initialisierung\nprint(name)      # Ausgabe der Variablen "name" auf dem Bildschirm', diagramm: ['name = "Peter"', 'Ausgabe: name'] },
          { titel: 'Darauf musst du achten', html: '<ul><li>Jede Anweisung steht in einer <b>neuen Zeile</b>.</li><li>Eine Zeichenkette steht immer zwischen doppelten (oder einfachen) Anführungszeichen.</li><li>Mit <code>#</code> beginnt ein <b>Kommentar</b>. Kommentare werden nicht als Programmcode ausgeführt.</li><li>Den Datentyp musst du in Python nicht angeben – er wird bei der Wertzuweisung automatisch („implizit“) festgelegt.</li></ul>' },
          { titel: 'Namensregeln für Variablen', html: '<ul><li>Am Anfang steht ein <b>Kleinbuchstabe</b> – keine Ziffer.</li><li>Danach dürfen Groß- und Kleinbuchstaben, Ziffern und Unterstriche folgen.</li><li><b>Nicht erlaubt:</b> Umlaute (ä, ö, ü), ß, Leerzeichen und weitere Sonderzeichen.</li><li>Schlüsselwörter wie <code>for</code> dürfen nicht verwendet werden.</li><li>Der Name sollte etwas über den Inhalt aussagen. Zusammengesetzte Wörter werden mit Unterstrich getrennt: <code>alter_in_jahren</code>, <code>gewicht_in_kg</code>.</li></ul>' },
          { titel: 'Mehrere Variablen ausgeben', html: '<p>Variablen und Texte werden in <code>print()</code> durch <b>Kommas</b> getrennt aufgelistet. Python gibt sie hintereinander aus.</p>', code: 'subjekt = "Ich"\npraedikat = "spiele"\nobjekt = "Fußball"\nprint(subjekt, praedikat, objekt, "auf der Wiese")' },
        ],
        uebungen: [
          { t: 'ausgabe', f: 'Was wird ausgegeben?', code: 'name = "Peter"\nprint(name)', o: ['Peter', 'name', '"Peter"', 'Fehler'] },
          { t: 'ausgabe', f: 'Und jetzt? Achte auf die Anführungszeichen!', code: 'name = "Peter"\nprint("name")', o: ['name', 'Peter', '"name"', 'Fehler'], e: 'Mit Anführungszeichen ist „name“ ein Text – nicht die Variable.' },
          { t: 'mc', f: 'Welcher Variablenname hält alle Namensregeln ein?', o: ['alter_in_jahren', '2te_zahl', 'gewicht in kg', 'for'], r: 0, mono: true },
          { t: 'mc', f: 'Welcher Name verstößt gegen die Namensregeln?', o: ['größe', 'groesse', 'gewicht_in_kg', 'zahl2'], r: 0, mono: true, e: 'Umlaute und ß sind laut Namensregeln nicht erlaubt. Schreibe groesse.' },
          { t: 'mc', f: 'Warum ist „for“ als Variablenname verboten?', o: ['Es ist ein Schlüsselwort von Python', 'Es ist zu kurz', 'Es beginnt mit einem Kleinbuchstaben', 'Es ist erlaubt'], r: 0 },
          { t: 'ausgabe', f: 'Was gibt das Programm aus?', code: 'subjekt = "Ich"\npraedikat = "spiele"\nobjekt = "Fußball"\nprint(subjekt, praedikat, objekt, "auf der Wiese")', o: ['Ich spiele Fußball auf der Wiese', 'IchspieleFußballauf der Wiese', 'subjekt praedikat objekt auf der Wiese', 'Ich, spiele, Fußball, auf der Wiese'], e: 'Zwischen den durch Kommas getrennten Elementen setzt Python automatisch ein Leerzeichen.' },
          { t: 'luecke', f: 'Lege die Variable stadt mit dem Wert Donaueschingen an und gib sie aus.', code: 'stadt ___ ___\nprint(___)', o: ['=', '"Donaueschingen"', 'stadt', '==', '"stadt"', 'Donaueschingen'], l: ['=', '"Donaueschingen"', 'stadt'] },
          { t: 'mc', f: 'Was bewirkt das Zeichen # in Python?', o: ['Es leitet einen Kommentar ein, der nicht ausgeführt wird', 'Es gibt den Text fett aus', 'Es startet das Programm', 'Es erzeugt eine Variable'], r: 0 },
          { t: 'fehler', f: 'Welche Zeile enthält einen Fehler?', code: 'vorname = "Karin"\nnachname = "Müller\nprint(vorname, nachname)', z: 1, e: 'Nach Müller fehlt das schließende Anführungszeichen.' },
          { t: 'code', f: 'Lege die Variable lieblingsfach mit dem Wert "Informatik" an und gib damit aus: Mein Lieblingsfach ist Informatik', start: '', loesung: 'lieblingsfach = "Informatik"\nprint("Mein Lieblingsfach ist", lieblingsfach)', p: 'exakt', v: [['^\\s*lieblingsfach\\s*=', 'Lege eine Variable lieblingsfach an.'], ['print\\s*\\([^\\n]*lieblingsfach', 'Gib die Variable lieblingsfach mit print aus – nicht nur den Text.']] },
        ],
      },
      {
        id: 'l2_2_2-i', code: 'L2_2_2', titel: 'Variable als Zahl', art: 'info',
        quelle: 'L2_2_2 Information_Variablen_Zahlen.docx',
        karten: [
          { titel: 'Zahlen in Variablen', html: '<p>Für Berechnungen brauchst du Zahlen. Du kannst <b>Ganzzahlen</b> und <b>Dezimalzahlen</b> verwenden. Die Nachkommastellen werden nach englischer Schreibweise mit einem <b>Punkt</b> abgetrennt.</p>', code: 'erste_zahl = 3\nzweite_zahl = 3.14\nprint(erste_zahl, zweite_zahl)', diagramm: ['erste_zahl = 3', 'zweite_zahl = 3.14', 'Ausgabe: erste_zahl, zweite_zahl'] },
          { titel: 'Wichtiger Hinweis', html: '<p>Mit <code>print()</code> kannst du mehrere Elemente auf einmal ausgeben – einfach durch Kommas getrennt. Python fügt dann automatisch zwischen jedes Element ein <b>Leerzeichen</b> ein.</p>' },
        ],
        uebungen: [
          { t: 'ausgabe', f: 'Was gibt das Programm aus?', code: 'erste_zahl = 3\nzweite_zahl = 3.14\nprint(erste_zahl, zweite_zahl)', o: ['3 3.14', '33.14', '3, 3.14', 'erste_zahl zweite_zahl'] },
          { t: 'mc', f: 'Wie schreibst du „drei Komma fünf“ in Python?', o: ['3.5', '3,5', '"3,5"', '3_5'], r: 0, mono: true },
          { t: 'mc', f: 'Welcher Datentyp ist 7?', o: ['Ganzzahl (int)', 'Dezimalzahl (float)', 'Zeichenkette (str)', 'Wahrheitswert (bool)'], r: 0 },
          { t: 'mc', f: 'Welcher Datentyp ist 7.0?', o: ['Dezimalzahl (float)', 'Ganzzahl (int)', 'Zeichenkette (str)', 'Wahrheitswert (bool)'], r: 0 },
          { t: 'mc', f: 'Welcher Datentyp ist "7"?', o: ['Zeichenkette (str)', 'Ganzzahl (int)', 'Dezimalzahl (float)', 'Wahrheitswert (bool)'], r: 0, e: 'Alles in Anführungszeichen ist Text – auch Ziffern.' },
          { t: 'ausgabe', f: 'Was erscheint?', code: 'alter = 17\nprint("Alter:", alter)', o: ['Alter: 17', 'Alter:17', 'Alter: alter', '"Alter:" 17'] },
          { t: 'ausgabe', f: 'Was gibt Python aus?', code: 'preis = 2.50\nprint(preis)', o: ['2.5', '2.50', '2,5', '2,50'], e: 'Python lässt die überflüssige 0 am Ende weg.' },
          { t: 'luecke', f: 'Speichere 72,5 kg als Dezimalzahl.', code: 'gewicht_in_kg = ___\nprint(gewicht_in_kg)', o: ['72.5', '72,5', '"72.5"', '72'], l: ['72.5'] },
          { t: 'code', f: 'Lege die Variablen laenge = 12 und breite = 4.5 an und gib beide in einer print-Anweisung aus.', start: '', loesung: 'laenge = 12\nbreite = 4.5\nprint(laenge, breite)', p: 'exakt', v: [['^\\s*laenge\\s*=\\s*12\\s*$', 'Lege laenge = 12 an.'], ['^\\s*breite\\s*=\\s*4\\.5\\s*$', 'Lege breite = 4.5 an (mit Punkt!).']] },
        ],
      },
      {
        id: 'l2_2_3-i', code: 'L2_2_3', titel: 'Variable als Wahrheitswert', art: 'info',
        quelle: 'L2_2_3 Information_Variablen_Wahrheitswert.docx',
        karten: [
          { titel: 'True und False', html: '<p>Neben Zeichenketten und Zahlen kannst du auch <b>Wahrheitswerte</b> vom Typ <i>boolean</i> speichern. Es gibt genau zwei: <code>True</code> und <code>False</code> (wahr / falsch).</p><p><b>Vorsicht:</b> Groß- und Kleinschreibung ist wichtig – es muss genau <code>True</code> und <code>False</code> heißen. <code>true</code> oder <code>false</code> wären falsch!</p>', code: 'welt_ist_schoen = True\nfrieren_ist_schoen = False\nprint("Ist die Welt schön?", welt_ist_schoen)\nprint("Ist Frieren schön?", frieren_ist_schoen)', diagramm: ['welt_ist_schoen = True', 'frieren_ist_schoen = False', 'Ausgabe: "Ist die Welt schön?", welt_ist_schoen', 'Ausgabe: "Ist Frieren schön?", frieren_ist_schoen'] },
        ],
        uebungen: [
          { t: 'mc', f: 'Welche Werte kann ein Wahrheitswert annehmen?', o: ['True und False', 'Ja und Nein', '1 und 2', 'wahr und unwahr'], r: 0 },
          { t: 'mc', f: 'Welche Schreibweise ist korrekt?', o: ['ist_volljaehrig = True', 'ist_volljaehrig = true', 'ist_volljaehrig = "TRUE"', 'ist_volljaehrig = WAHR'], r: 0, mono: true },
          { t: 'ausgabe', f: 'Was erscheint im Ausgabefenster?', code: 'welt_ist_schoen = True\nfrieren_ist_schoen = False\nprint("Ist die Welt schön?", welt_ist_schoen)\nprint("Ist Frieren schön?", frieren_ist_schoen)', o: ['Ist die Welt schön? True\nIst Frieren schön? False', 'Ist die Welt schön? Ja\nIst Frieren schön? Nein', 'Ist die Welt schön? welt_ist_schoen\nIst Frieren schön? frieren_ist_schoen', 'Ist die Welt schön? true\nIst Frieren schön? false'] },
          { t: 'fehler', f: 'Welche Zeile führt zu einem Fehler?', code: 'hat_haustier = True\nmag_musik = false\nprint(hat_haustier, mag_musik)', z: 1, e: 'false muss großgeschrieben werden: False.' },
          { t: 'ausgabe', f: 'Was gibt type() hier aus?', code: 'print(type(True))', o: ["<class 'bool'>", "<class 'str'>", 'True', "<class 'int'>"] },
          { t: 'luecke', f: 'Speichere, dass Karin eine zweite Fremdsprache hat.', code: 'zweite_fremdsprache = ___', o: ['True', 'true', '"Ja"', 'Wahr'], l: ['True'] },
          { t: 'code', f: 'Lege die Variable hat_fuehrerschein mit dem Wert False an und gib aus: Führerschein: False', start: '', loesung: 'hat_fuehrerschein = False\nprint("Führerschein:", hat_fuehrerschein)', p: 'exakt', v: [['^\\s*hat_fuehrerschein\\s*=\\s*False', 'Lege hat_fuehrerschein = False an.'], ['print\\s*\\([^\\n]*hat_fuehrerschein', 'Gib die Variable hat_fuehrerschein aus.']] },
        ],
      },
      {
        id: 'l2_2-a', code: 'L2_2', titel: 'Variablen', art: 'aufgabe',
        quelle: 'L2_2 Aufgabe Variablen.docx',
        karten: [
          { titel: '(I) Problemstellung', html: '<p>Schreibe ein Programm, das die Daten eines Schülers in mehreren Variablen speichert und hinterher ausgibt. Zu speichern sind: <b>Nachname, Vorname, Alter, Notendurchschnitt, zweite Fremdsprache (True/False)</b> und <b>Musik (True/False)</b>.</p><p>Speicher die Lösung unter <code>L2_2_Loesung_Variablen.py</code>.</p>' },
          { titel: '(II) Variablenliste', html: '<table class="vt"><tr><th>Bedeutung</th><th>Inhalt</th><th>Variablenname</th></tr><tr><td>Nachname</td><td>Zeichenkette</td><td><code>nachname</code></td></tr><tr><td>Vorname</td><td>Zeichenkette</td><td><code>vorname</code></td></tr><tr><td>Alter</td><td>Ganzzahl</td><td><code>alter</code></td></tr><tr><td>Notendurchschnitt</td><td>Dezimalzahl</td><td><code>notendurchschnitt</code></td></tr><tr><td>Zweite Fremdsprache</td><td>Wahrheitswert</td><td><code>zweite_fremdsprache</code></td></tr><tr><td>Musik</td><td>Wahrheitswert</td><td><code>musik</code></td></tr></table>' },
        ],
        uebungen: [
          { t: 'mc', f: 'Welcher Datentyp passt zum Notendurchschnitt (z. B. 2,3)?', o: ['Dezimalzahl (float)', 'Ganzzahl (int)', 'Wahrheitswert (bool)', 'Zeichenkette ohne Anführungszeichen'], r: 0 },
          { t: 'mc', f: 'Welcher Datentyp passt zu „Musik: ja oder nein“?', o: ['Wahrheitswert (bool)', 'Zeichenkette (str)', 'Dezimalzahl (float)', 'Ganzzahl (int)'], r: 0 },
          { t: 'luecke', f: 'Fülle die Variablen mit passenden Werten.', code: 'nachname = ___\nalter = ___\nnotendurchschnitt = ___\nmusik = ___', o: ['"Müller"', '17', '2.3', 'True', 'Müller', '"17"', '2,3'], l: ['"Müller"', '17', '2.3', 'True'] },
          { t: 'ordnen', f: 'Bringe das Programm in eine lauffähige Reihenfolge.', z: ['nachname = "Müller"', 'vorname = "Karin"', 'print("Name:", vorname, nachname)'], x: ['print(Name: vorname nachname)'] },
          { t: 'code', f: '(IV) Schreibe L2_2_Loesung_Variablen.py: Speichere die Daten in Variablen und erzeuge genau diese Ausgabe.', start: '# L2_2_Loesung_Variablen.py\n', loesung: py`
            nachname = "Müller"
            vorname = "Karin"
            alter = 17
            notendurchschnitt = 2.3
            zweite_fremdsprache = True
            musik = False
            print("Nachname:", nachname)
            print("Vorname:", vorname)
            print("Alter:", alter)
            print("Notendurchschnitt:", notendurchschnitt)
            print("Zweite Fremdsprache:", zweite_fremdsprache)
            print("Musik:", musik)
          `, p: 'exakt', v: [['^\\s*\\w+\\s*=\\s*True', 'Speichere die zweite Fremdsprache als Wahrheitswert True.'], ['^\\s*\\w+\\s*=\\s*2\\.3', 'Speichere den Notendurchschnitt als Dezimalzahl 2.3 in einer Variablen.'], ['print\\s*\\([^\\n]*,\\s*\\w+\\s*\\)', 'Gib die Variablen mit print aus (Text, Variable).']] },
        ],
      },
    ],
  },
  /* ======================================================================= */
  {
    id: 'lf2-e3', code: 'L2_3', titel: 'Rechenoperatoren mit Variablen', farbe: 2,
    lektionen: [
      {
        id: 'l2_3-i', code: 'L2_3', titel: 'Rechenoperatoren', art: 'info',
        quelle: 'L2_3 Information Rechenoperatoren.docx',
        karten: [
          { titel: 'Die Rechenoperatoren', html: '<table class="vt"><tr><th>Operator</th><th>Zeichen</th><th>Beispiel</th><th>Ergebnis</th></tr><tr><td>Addition</td><td><code>+</code></td><td><code>3 + 4</code></td><td>7</td></tr><tr><td>Subtraktion</td><td><code>-</code></td><td><code>5 - 11</code></td><td>-6</td></tr><tr><td>Multiplikation</td><td><code>*</code></td><td><code>3 * 6</code></td><td>18</td></tr><tr><td>Division</td><td><code>/</code></td><td><code>9 / 2</code></td><td>4.5</td></tr><tr><td>Potenz</td><td><code>**</code></td><td><code>3 ** 4</code></td><td>81</td></tr></table>' },
          { titel: 'Mit Zahlen und Variablen', html: '<p>Du kannst direkt mit Zahlen rechnen, mit Variablen oder gemischt. Es gelten <b>„Punkt vor Strich“</b> und die <b>Klammerregeln</b>.</p>', code: '# Beispiel 1: direkt mit Zahlen\nprint(3 * 8 / 4)\n# Beispiel 2: mit Variablen\na = 13\nb = 7\nprint(a + b)\n# Beispiel 3: gemischt\nprint((a - 3) * 2)' },
          { titel: 'Runden mit round()', html: '<p>Fließkommazahlen rundest du mit <code>round()</code>:</p><ul><li><code>round(1.3)</code> → 1, <code>round(1.7)</code> → 2</li><li><code>round(-1.3)</code> → -1, <code>round(-1.7)</code> → -2</li><li><code>round(5.2357, 2)</code> → 5.24</li></ul>', code: 'zahl = 7.86324\nprint(round(zahl, 3))' },
        ],
        uebungen: [
          { t: 'mc', f: 'Welches Zeichen steht für „hoch“ (Potenz)?', o: ['**', '^', 'x', '//'], r: 0, mono: true },
          { t: 'ausgabe', f: 'Was ist das Ergebnis?', code: 'print(9 / 2)', o: ['4.5', '4', '4,5', '5'] },
          { t: 'ausgabe', f: 'Was ist das Ergebnis?', code: 'print(3 ** 4)', o: ['81', '12', '64', '7'] },
          { t: 'ausgabe', f: 'Was ist das Ergebnis?', code: 'print(5 - 11)', o: ['-6', '6', '16', '-16'] },
          { t: 'ausgabe', f: 'Punkt vor Strich!', code: 'print(3 + 4 * 2)', o: ['11', '14', '24', '10'] },
          { t: 'ausgabe', f: 'Und mit Klammern?', code: 'print((3 + 4) * 2)', o: ['14', '11', '10', '24'] },
          { t: 'ausgabe', f: 'Was wird ausgegeben?', code: 'a = 13\nb = 7\nprint(a * b)', o: ['91', '20', '137', 'a * b'] },
          { t: 'ausgabe', f: 'Gerundet auf 2 Stellen:', code: 'print(round(5.2357, 2))', o: ['5.24', '5.23', '5.2357', '5'] },
          { t: 'ausgabe', f: 'Ohne Stellenangabe:', code: 'print(round(1.7))', o: ['2', '1', '1.7', '2.0'] },
          { t: 'luecke', f: 'Berechne „drei mal acht geteilt durch vier“.', code: 'ergebnis = 3 ___ 8 ___ 4\nprint(ergebnis)', o: ['*', '/', 'x', ':', '+'], l: ['*', '/'] },
          { t: 'ausgabe', f: 'Tippe das Ergebnis ein.', code: 'zahl = 7.86324\nprint(round(zahl, 3))' },
          { t: 'code', f: 'Lass das Programm „drei mal acht geteilt durch 4“ berechnen und das Ergebnis ausgeben.', start: '', loesung: 'print(3 * 8 / 4)', p: 'zahlen', v: [['\\*', 'Benutze * für „mal“.'], ['/', 'Benutze / für „geteilt durch“.']] },
        ],
      },
      {
        id: 'l2_3-a', code: 'L2_3', titel: 'Rechenoperatoren', art: 'aufgabe',
        quelle: 'L2_3 Aufgabe Rechenoperatoren.docx',
        karten: [
          { titel: '(I) Problemstellung', html: '<p>Entwirf ein Programm, das die Rechenoperationen <b>plus, minus, mal, geteilt</b> und <b>hoch</b> durchführt. Definiere dazu <b>zwei Variablen</b>, die für die Berechnungen genutzt werden, und gib die Ergebnisse am Bildschirm aus. Beispielzahlen: <b>13</b> und <b>7</b>.</p><p>Speicher die Lösung unter <code>L2_3_Loesung_Rechenoperatoren.py</code>.</p>' },
        ],
        uebungen: [
          { t: 'luecke', f: 'Ergänze die Operatoren.', code: 'zahl1 = 13\nzahl2 = 7\naddition = zahl1 ___ zahl2\npotenz = zahl1 ___ zahl2\nprint(addition, potenz)', o: ['+', '**', '*', '^', '-'], l: ['+', '**'] },
          { t: 'ausgabe', f: 'Was erscheint?', code: 'zahl1 = 13\nzahl2 = 7\nprint("Division:", zahl1 / zahl2)', o: ['Division: 1.8571428571428572', 'Division: 1', 'Division: 1.86', 'Division: 13 / 7'] },
          { t: 'fehler', f: 'Die Division soll gerundet ausgegeben werden – klappt aber nicht. Welche Zeile hat keine Wirkung?', code: 'zahl1 = 13\nzahl2 = 7\ndivision = zahl1 / zahl2\nround(division, 2)\nprint("Division:", division)', z: 3, e: 'round() liefert einen neuen Wert, verändert division aber nicht. Richtig: division = round(division, 2)' },
          { t: 'ordnen', f: 'Ordne die Zeilen zu einem lauffähigen Programm.', z: ['zahl1 = 13', 'zahl2 = 7', 'summe = zahl1 + zahl2', 'print("Summe:", summe)'], x: ['print("Summe:" summe)'] },
          { t: 'code', f: '(IV) Schreibe L2_3_Loesung_Rechenoperatoren.py: Zwei Variablen (13 und 7), dann Addition, Subtraktion, Multiplikation, Division und Potenz ausgeben – in dieser Reihenfolge.', start: '# L2_3_Loesung_Rechenoperatoren.py\n', loesung: py`
            zahl1 = 13
            zahl2 = 7
            print("Addition:", zahl1 + zahl2)
            print("Subtraktion:", zahl1 - zahl2)
            print("Multiplikation:", zahl1 * zahl2)
            print("Division:", zahl1 / zahl2)
            print("Potenz:", zahl1 ** zahl2)
          `, p: 'zahlen', tests: [{ zahlen: [20, 6, 91, 1.857, 62748517] }], v: [['^\\s*\\w+\\s*=\\s*13\\s*$', 'Speichere 13 in einer Variablen.'], ['^\\s*\\w+\\s*=\\s*7\\s*$', 'Speichere 7 in einer Variablen.'], ['\\*\\*', 'Für die Potenz brauchst du **.']] },
        ],
      },
    ],
  },
  /* ======================================================================= */
  {
    id: 'lf2-e4', code: 'L2_4', titel: 'Eingabe von Zeichenketten und Zahlen', farbe: 3,
    lektionen: [
      {
        id: 'l2_4_1-i', code: 'L2_4_1', titel: 'Ein- und Ausgabe von Zeichenketten', art: 'info',
        quelle: 'L2_4_1 Information_Eingabe_input_string.docx',
        karten: [
          { titel: 'input()', html: '<p>Für eine Benutzereingabe brauchst du zwei Dinge: eine <b>Nachricht</b> an die Benutzer und eine <b>Variable</b>, in der die Eingabe gespeichert wird.</p><p>Die Funktion <code>input()</code> gibt die Nachricht aus und wartet auf Tastatureingaben, die mit <kbd>Enter</kbd> abgeschlossen werden. Die Zeichen werden als <b>Text</b> in der Variablen gespeichert.</p><p>Probier es aus – du kannst unten selbst etwas eingeben:</p>', code: 'vorname = input("Bitte Vornamen eingeben: ")\nprint("Willkommen", vorname)', interaktiv: true, diagramm: ['Eingabe: vorname', 'Ausgabe: "Willkommen", vorname'] },
        ],
        uebungen: [
          { t: 'mc', f: 'Was liefert input() immer zurück?', o: ['Text (Zeichenkette, str)', 'Eine Ganzzahl', 'Eine Dezimalzahl', 'Einen Wahrheitswert'], r: 0 },
          { t: 'ausgabe', f: 'Der Benutzer gibt Karin ein. Was gibt das Programm danach aus?', code: 'vorname = input("Bitte Vornamen eingeben: ")\nprint("Willkommen", vorname)', inputs: ['Karin'], o: ['Willkommen Karin', 'Willkommen vorname', 'WillkommenKarin', 'Willkommen, Karin'] },
          { t: 'luecke', f: 'Frage nach dem Nachnamen und speichere ihn.', code: 'nachname = ___("Bitte Nachnamen eingeben: ")', o: ['input', 'print', 'eingabe', 'read'], l: ['input'], inputs: ['Allgaier'] },
          { t: 'mc', f: 'Welche zwei Elemente braucht man in der Regel für eine Benutzereingabe?', o: ['Eine Nachricht an die Benutzer und eine Variable zum Speichern', 'Eine Schleife und eine Funktion', 'print() und round()', 'Eine Liste und einen Index'], r: 0 },
          { t: 'fehler', f: 'Das Programm stürzt ab. Welche Zeile ist falsch?', code: 'name = input("Name: ")\nprint("Hallo", Name)', z: 1, e: 'Python unterscheidet Groß- und Kleinschreibung: name ist nicht dasselbe wie Name.' },
          { t: 'ordnen', f: 'Ordne die Zeilen.', z: ['stadt = input("Wohnort: ")', 'print("Du wohnst in", stadt)'], x: ['print("Du wohnst in", "stadt")'], inputs: ['Ulm'] },
          { t: 'code', f: '„Test yourself“: Erweitere das Programm, sodass es zusätzlich nach dem Nachnamen fragt und dann „Willkommen vorname nachname“ ausgibt.', start: 'vorname = input("Bitte Vornamen eingeben: ")\nprint("Willkommen", vorname)\n', loesung: 'vorname = input("Bitte Vornamen eingeben: ")\nnachname = input("Bitte Nachnamen eingeben: ")\nprint("Willkommen", vorname, nachname)', tests: [{ inputs: ['Karin', 'Allgaier'] }, { inputs: ['Jonas', 'Lugier'] }], p: 'exakt' },
        ],
      },
      {
        id: 'l2_4_2-i', code: 'L2_4_2', titel: 'Eingabe von Zahlen mit input()', art: 'info',
        quelle: 'L2_4_2 Information_Eingabe_input_zahlen.docx',
        karten: [
          { titel: 'Die Überraschung', html: '<p><code>input()</code> interpretiert <b>alle</b> Eingaben als Zeichen – auch Ziffern. Rechnen geht so nicht:</p>', code: 'zahl = input("Bitte geben Sie eine Zahl ein: ")\nhaelfte = zahl / 2\nprint("Die Hälfte der eingegebenen Zahl ist: ", haelfte)', inputs: ['10'], fehler: true, html2: '<p>Die Division „/“ geht nicht mit den Datentypen <b>str</b> (Zeichenkette) und <b>int</b> (Ganzzahl). Eine Zeichenkette durch 2 zu teilen ergibt ja auch keinen Sinn!</p>' },
          { titel: 'Die Lösung: float() und int()', html: '<p>Wandle die Eingabe mit <code>float()</code> in eine <b>Dezimalzahl</b> um – am besten direkt um das <code>input()</code> herum:</p>', code: 'zahl = float(input("Bitte geben Sie eine Zahl ein: "))\nhaelfte = zahl / 2\nprint("Die Hälfte der eingegebenen Zahl ist:", haelfte)', interaktiv: true, html2: '<p><b>Wichtiger Hinweis:</b> Für eine <b>Ganzzahl</b> nimmst du <code>int()</code>, z. B. <code>anzahl_autos = int(input("Anzahl Autos: "))</code></p>', diagramm: ['Eingabe: zahl (Dezimalzahl)', 'haelfte = zahl / 2', 'Ausgabe: "Die Hälfte der eingegebenen Zahl ist:", haelfte'] },
        ],
        uebungen: [
          { t: 'mc', f: 'Was passiert, wenn der Benutzer 10 eingibt?', code: 'zahl = input("Bitte geben Sie eine Zahl ein: ")\nhaelfte = zahl / 2', o: ["TypeError: unsupported operand type(s) for /: 'str' and 'int'", 'haelfte bekommt den Wert 5.0', 'haelfte bekommt den Wert 5', 'Nichts – das Programm wartet weiter'], r: 0, mono: true },
          { t: 'luecke', f: 'Repariere das Programm.', code: 'zahl = ___(input("Bitte geben Sie eine Zahl ein: "))\nhaelfte = zahl / 2\nprint(haelfte)', o: ['float', 'str', 'print', 'text'], l: ['float'], inputs: ['10'] },
          { t: 'luecke', f: 'Die Anzahl Autos ist immer eine ganze Zahl.', code: 'anzahl_autos = ___(input("Anzahl Autos: "))', o: ['int', 'float', 'str', 'bool'], l: ['int'], inputs: ['3'] },
          { t: 'ausgabe', f: 'Der Benutzer gibt 7 ein. Was erscheint danach?', code: 'zahl = float(input("Zahl: "))\nprint("Die Hälfte ist:", zahl / 2)', inputs: ['7'], o: ['Die Hälfte ist: 3.5', 'Die Hälfte ist: 3', 'Die Hälfte ist: 3,5', 'Die Hälfte ist: 7 / 2'] },
          { t: 'ausgabe', f: 'Eingabe: 7. Was wird ausgegeben?', code: 'zahl = int(input("Zahl: "))\nprint(zahl * 2)', inputs: ['7'], o: ['14', '77', '14.0', '72'] },
          { t: 'ausgabe', f: 'Eingabe: 4. Vorsicht, Falle!', code: 'x = input("Zahl: ")\nprint(x + x)', inputs: ['4'], o: ['44', '8', '8.0', '16'], e: 'x ist Text – mit + werden Texte aneinandergehängt.' },
          { t: 'mc', f: 'Der Benutzer tippt 3,5 ein. Was passiert bei float(input(...))?', o: ['ValueError – Python erwartet einen Punkt: 3.5', 'Es wird 3.5 gespeichert', 'Es wird 3 gespeichert', 'Es wird 35 gespeichert'], r: 0 },
          { t: 'code', f: 'Frage nach einer Zahl und gib das Doppelte aus.', start: '', loesung: 'zahl = float(input("Bitte Zahl eingeben: "))\nprint("Das Doppelte ist", zahl * 2)', tests: [{ inputs: ['21'] }, { inputs: ['2.5'] }], p: 'zahlen', v: [['input', 'Die Zahl soll eingegeben werden (input).']] },
        ],
      },
      {
        id: 'l2_4_1-a', code: 'L2_4_1', titel: 'Eingabe mit input – Kreisberechnung', art: 'aufgabe',
        quelle: 'L2_4_1 Aufgabe Eingabe input Kreis.docx',
        karten: [
          { titel: '(I) Problemstellung', html: '<p>Bisher waren alle Werte fest im Programmcode vorgegeben. Jetzt soll der Benutzer selbst Werte eingeben: Schreibe ein Programm, das den <b>Inhalt einer Kreisfläche</b> berechnet. Der Benutzer gibt den <b>Radius</b> auf Aufforderung ein, das Programm errechnet die Kreisfläche und gibt sie aus.</p><p><b>Formel:</b> Kreisfläche = Radius * Radius * pi</p><p>Speicher die Lösung unter <code>L2_4_1_Loesung_Eingabe_input_Kreis.py</code>.</p>' },
        ],
        uebungen: [
          { t: 'mc', f: 'Welcher Datentyp passt für den Radius?', o: ['Dezimalzahl (float)', 'Wahrheitswert (bool)', 'Zeichenkette (str)', 'Liste'], r: 0 },
          { t: 'strukto', f: '(III) Welches Struktogramm beschreibt die Kreisberechnung richtig?', o: [
            ['Eingabe: radius (Dezimalzahl)', 'kreisflaeche = radius * radius * pi', 'Ausgabe: kreisflaeche'],
            ['kreisflaeche = radius * radius * pi', 'Eingabe: radius (Dezimalzahl)', 'Ausgabe: kreisflaeche'],
            ['Eingabe: radius (Dezimalzahl)', 'kreisflaeche = 2 * radius * pi', 'Ausgabe: kreisflaeche'],
          ], r: 0, e: 'Erst Eingabe, dann Verarbeitung, dann Ausgabe (EVA-Prinzip).' },
          { t: 'ordnen', f: 'Ordne die Zeilen zu einem funktionierenden Programm.', z: ['radius = float(input("Radius: "))', 'pi = 3.14159', 'kreisflaeche = radius * radius * pi', 'print("Kreisfläche:", kreisflaeche)'], inputs: ['2'] },
          { t: 'fehler', f: 'Welche Zeile verursacht einen Fehler?', code: 'radius = input("Radius: ")\nkreisflaeche = radius * radius * 3.14\nprint(kreisflaeche)', z: 0, e: 'input() liefert Text. Richtig: radius = float(input("Radius: ")) – der Fehler zeigt sich dann in Zeile 2.' },
          { t: 'code', f: '(IV) Schreibe L2_4_1_Loesung_Eingabe_input_Kreis.py: Der Benutzer gibt den Radius ein, das Programm berechnet die Kreisfläche und gibt sie aus.', start: '', loesung: 'radius = float(input("Bitte Radius eingeben: "))\npi = 3.14159\nkreisflaeche = radius * radius * pi\nprint("Die Kreisfläche beträgt", kreisflaeche)', tests: [{ inputs: ['5'] }, { inputs: ['2.5'] }], p: 'zahlen', v: [['input', 'Der Radius soll vom Benutzer eingegeben werden (input).'], ['float|int', 'Wandle die Eingabe mit float(...) in eine Zahl um.']] },
        ],
      },
      {
        id: 'l2_4_2-a', code: 'L2_4_2', titel: 'Übung: Eingabe mittels input() – Rechteck', art: 'aufgabe',
        quelle: 'L2_4_2 Uebungsaufgabe Rechteck.docx',
        karten: [
          { titel: '(I) Problemstellung', html: '<p>Schreibe ein Programm, das den <b>Umfang</b> und den <b>Flächeninhalt</b> eines Rechtecks berechnet. Der Benutzer gibt dazu die <b>Länge</b> und die <b>Breite</b> ein. Das Programm berechnet die Ergebnisse und gibt sie aus.</p><p>Speicher die Lösung unter <code>L2_4_2_Loesung_Eingabe_input_Rechteck.py</code>.</p>' },
        ],
        uebungen: [
          { t: 'mc', f: 'Wie berechnet man den Umfang eines Rechtecks?', o: ['2 * laenge + 2 * breite', 'laenge * breite', 'laenge + breite', '2 * laenge * breite'], r: 0, mono: true },
          { t: 'luecke', f: 'Ergänze die Berechnungen.', code: 'laenge = 4.0\nbreite = 3.0\nflaeche = laenge ___ breite\numfang = 2 * laenge ___ 2 * breite\nprint(flaeche, umfang)', o: ['*', '+', '-', '/'], l: ['*', '+'] },
          { t: 'ausgabe', f: 'Eingabe: Länge 4, Breite 3. Was wird ausgegeben?', code: 'laenge = float(input("Länge des Rechtecks: "))\nbreite = float(input("Breite des Rechtecks: "))\nflaeche = laenge * breite\numfang = 2 * laenge + 2 * breite\nprint("Flächeninhalt:", flaeche)\nprint("Umfang:", umfang)', inputs: ['4', '3'], o: ['Flächeninhalt: 12.0\nUmfang: 14.0', 'Flächeninhalt: 12\nUmfang: 14', 'Flächeninhalt: 7.0\nUmfang: 24.0', 'Flächeninhalt: 12.0\nUmfang: 7.0'] },
          { t: 'code', f: '(IV) Schreibe L2_4_2_Loesung_Eingabe_input_Rechteck.py: erst Länge, dann Breite eingeben; Flächeninhalt und Umfang ausgeben.', start: '', loesung: 'laenge = float(input("Länge des Rechtecks: "))\nbreite = float(input("Breite des Rechtecks: "))\nflaeche = laenge * breite\numfang = 2 * laenge + 2 * breite\nprint("Flächeninhalt:", flaeche)\nprint("Umfang:", umfang)', tests: [{ inputs: ['4', '3'] }, { inputs: ['2.5', '10'] }], p: 'zahlen', beliebig: true, v: [['input', 'Länge und Breite sollen eingegeben werden.']] },
        ],
      },
      {
        id: 'l2_4_3-a', code: 'L2_4_3', titel: 'Übungsaufgabe: Berechnung Höhenmeter', art: 'aufgabe',
        quelle: 'L2_4_3 Uebungsaufgabe Hoehenmeter.docx',
        karten: [
          { titel: '(I) Problemstellung', html: '<p>Die Siedetemperatur von Wasser beträgt auf Höhe des Meeresspiegels <b>100 °C</b>. Mit zunehmender Höhe sinkt sie um <b>1 °C pro 300 Höhenmeter</b>.</p><p>Entwirf ein Programm, mit dem man mithilfe der Siedetemperatur die aktuelle Höhe bestimmen kann. Auf welcher Höhe befindet man sich, wenn das Wasser bei <b>89 °C</b> zu kochen beginnt?</p>' },
          { titel: 'Verarbeitung', html: '<p>100 − grad = so viele Grad weniger als am Meer. Jedes Grad weniger sind 300 m:</p><p><code>h = (100 - grad) * 300</code>, also <code>h = 30000 - 300 * grad</code></p><table class="vt"><tr><th>Bedeutung</th><th>Typ</th><th>Variable</th></tr><tr><td>Siedetemperatur</td><td>Dezimalzahl</td><td><code>grad</code></td></tr><tr><td>Höhe</td><td>Dezimalzahl</td><td><code>h</code></td></tr></table>' },
        ],
        uebungen: [
          { t: 'mc', f: 'Um wie viel Grad sinkt die Siedetemperatur pro 300 Höhenmeter?', o: ['1 °C', '3 °C', '10 °C', '0,3 °C'], r: 0 },
          { t: 'mc', f: 'Welche Formel berechnet die Höhe h aus der Siedetemperatur grad?', o: ['h = (100 - grad) * 300', 'h = grad * 300', 'h = (grad - 100) / 300', 'h = 100 - grad / 300'], r: 0, mono: true },
          { t: 'ausgabe', f: 'Auf welcher Höhe kocht Wasser bei 89 °C?', code: 'grad = 89\nh = (100 - grad) * 300\nprint("Die Höhe beträgt", h, "Meter")', o: ['Die Höhe beträgt 3300 Meter', 'Die Höhe beträgt 89 Meter', 'Die Höhe beträgt 26700 Meter', 'Die Höhe beträgt 3300.0 Meter'] },
          { t: 'code', f: 'Schreibe L2_4_3_Loesung_input_Hoehenmeter.py: Siedetemperatur eingeben, Höhe berechnen und ausgeben.', start: 'print("Programm zur Berechnung der Höhe anhand der Siedetemperatur")\n', loesung: 'print("Programm zur Berechnung der Höhe anhand der Siedetemperatur")\ngrad = float(input("Siedetemperatur in Grad Celsius: "))\nh = 30000 - 300 * grad\nprint("Die Höhe beträgt", h, "Meter")', tests: [{ inputs: ['89'] }, { inputs: ['95.5'] }], p: 'zahlen', v: [['input', 'Die Siedetemperatur soll eingegeben werden.']] },
        ],
      },
    ],
  },
  /* ======================================================================= */
  {
    id: 'lf2-e5', code: 'L2_5', titel: 'Entwicklung und Verwendung von Funktionen', farbe: 4,
    lektionen: [
      {
        id: 'l2_5_1_1-i', code: 'L2_5_1_1', titel: 'Funktionen ohne Parameter', art: 'info',
        quelle: 'L2_5_1_1 Information_Funktion_ohne_Parameter.docx',
        karten: [
          { titel: 'Was ist eine Funktion?', html: '<p>Eine <b>Funktion</b> ist ein ausgelagertes Unterprogramm, das beliebig oft im Hauptprogramm aufgerufen werden kann. Das macht Programme übersichtlicher: Vorgänge, die immer wieder gebraucht werden, schreibst du nur einmal.</p>', code: '# Hier ist die Funktion:\ndef hallo():\n    print("Hallo miteinander!")\n\n# Hier beginnt das Hauptprogramm:\nhallo()\nhallo()\nhallo()', diagramme: [{ titel: 'hallo()', bloecke: ['Ausgabe: "Hallo miteinander!"'] }, { titel: 'Hauptprogramm', bloecke: ['hallo()', 'hallo()', 'hallo()'] }] },
          { titel: 'Aufbau', html: '<ul><li>Die Definition beginnt mit dem Schlüsselwort <code>def</code>.</li><li>Dann folgt der <b>Name</b> (gleiche Regeln wie bei Variablen) und runde <b>Klammern</b> – hier leer, weil es keine Parameter gibt.</li><li>Ein <b>Doppelpunkt</b> zeigt: jetzt kommen die Anweisungen der Funktion.</li><li><b>Wichtig:</b> Diese Anweisungen müssen <b>eingerückt</b> sein.</li><li>Der <b>Aufruf</b> besteht aus Name + Klammern. Das Programm springt in die Funktion und danach zurück zur Aufrufstelle.</li></ul>' },
        ],
        uebungen: [
          { t: 'mc', f: 'Mit welchem Schlüsselwort beginnt eine Funktionsdefinition?', o: ['def', 'function', 'func', 'define'], r: 0, mono: true },
          { t: 'ausgabe', f: 'Was erscheint im Ausgabefenster?', code: 'def hallo():\n    print("Hallo miteinander!")\n\nhallo()\nhallo()\nhallo()', o: ['Hallo miteinander!\nHallo miteinander!\nHallo miteinander!', 'Hallo miteinander!', 'hallo()\nhallo()\nhallo()', 'Hallo miteinander! Hallo miteinander! Hallo miteinander!'] },
          { t: 'ausgabe', f: 'Und hier?', code: 'def hallo():\n    print("Hallo!")\n\nprint("Start")', o: ['Start', 'Hallo!\nStart', 'Start\nHallo!', 'hallo()\nStart'], e: 'Die Funktion wird nur definiert, aber nie aufgerufen.' },
          { t: 'fehler', f: 'Welche Zeile enthält den Fehler?', code: 'def hallo()\n    print("Hallo miteinander!")\n\nhallo()', z: 0, e: 'Nach den Klammern fehlt der Doppelpunkt: def hallo():' },
          { t: 'fehler', f: 'Und hier?', code: 'def hallo():\nprint("Hallo miteinander!")\n\nhallo()', z: 1, e: 'Die Anweisungen der Funktion müssen eingerückt sein.' },
          { t: 'mc', f: 'Du benennst hallo() in begruessen() um. Das Programm ruft die Funktion dreimal auf. An wie vielen Stellen musst du ändern?', o: ['4', '1', '3', '2'], r: 0, e: '1× in der Definition und 3× beim Aufruf.' },
          { t: 'code', f: 'Challenge: Ändere das Programm. Der Text soll „Hallo miteinander und willkommen!“ lauten, die Funktion soll begruessen() heißen und der Text soll fünfmal erscheinen.', start: '# Hier ist die Funktion:\ndef hallo():\n    print("Hallo miteinander!")\n\n# Hier beginnt das Hauptprogramm:\nhallo()\nhallo()\nhallo()\n', loesung: 'def begruessen():\n    print("Hallo miteinander und willkommen!")\n\nbegruessen()\nbegruessen()\nbegruessen()\nbegruessen()\nbegruessen()', p: 'exakt', v: [['def\\s+begruessen\\s*\\(\\s*\\)\\s*:', 'Die Funktion soll begruessen() heißen.']] },
          { t: 'code', f: 'Freiwillige Knobel-Challenge: begruessen() bekommt eine Zählvariable, die bei jedem Aufruf um 1 steigt. Ausgabe: „Hallo Nutzer 1“, „Hallo Nutzer 2“ … Rufe die Funktion fünfmal auf.', knobel: true, start: 'def begruessen():\n    print("Hallo Nutzer")\n\nbegruessen()\n', loesung: 'def begruessen():\n    global zaehler\n    zaehler = zaehler + 1\n    print("Hallo Nutzer", zaehler)\n\nzaehler = 0\nbegruessen()\nbegruessen()\nbegruessen()\nbegruessen()\nbegruessen()', p: 'exakt', v: [['def\\s+begruessen', 'Verwende die Funktion begruessen().']] },
        ],
      },
      {
        id: 'l2_5_1_2-i', code: 'L2_5_1_2', titel: 'Funktionen mit Parametern', art: 'info',
        quelle: 'L2_5_1_2 Information_Funktion_mit_Parameter.docx',
        karten: [
          { titel: 'Parameter', html: '<p>Funktionen können <b>Informationen übergeben</b> bekommen, die sie verarbeiten. Diese Informationen heißen <b>Parameter</b>. So liefert die Funktion bei jedem Aufruf ein passendes Ergebnis – z. B. „Herzlich willkommen, Karin Allgaier“.</p>', code: 'def nutzer_gruessen(p_vorname, p_nachname):\n    print("Herzlich willkommen,", p_vorname, p_nachname)\n\nvorname = input("Bitte Vornamen eingeben: ")\nnachname = input("Bitte Nachname eingeben: ")\nnutzer_gruessen(vorname, nachname)', interaktiv: true, diagramme: [{ titel: 'nutzer_gruessen(p_vorname, p_nachname)', bloecke: ['Ausgabe: "Herzlich willkommen,", p_vorname, p_nachname'] }, { titel: 'Hauptprogramm', bloecke: ['Eingabe: vorname', 'Eingabe: nachname', 'nutzer_gruessen(vorname, nachname)'] }] },
          { titel: 'So funktioniert es', html: '<ul><li>Die Parameter stehen in den Klammern der Definition, durch Komma getrennt.</li><li><b>Hinweis:</b> Zur Abgrenzung von Variablen bekommt der Parametername ein <b>p</b> vorangestellt: <code>p_vorname</code>.</li><li>Beim Aufruf gibst du die Werte in den Klammern an – sie werden an die Funktion übergeben.</li></ul>' },
        ],
        uebungen: [
          { t: 'ausgabe', f: 'Was wird ausgegeben?', code: 'def nutzer_gruessen(p_vorname, p_nachname):\n    print("Herzlich willkommen,", p_vorname, p_nachname)\n\nnutzer_gruessen("Karin", "Allgaier")', o: ['Herzlich willkommen, Karin Allgaier', 'Herzlich willkommen, p_vorname p_nachname', 'Herzlich willkommen,Karin Allgaier', 'Herzlich willkommen, Allgaier Karin'] },
          { t: 'mc', f: 'Warum beginnen Parameternamen im Unterricht mit p_?', o: ['Um Parameter von normalen Variablen zu unterscheiden', 'Weil Python das verlangt', 'Damit sie schneller ausgeführt werden', 'p steht für print'], r: 0 },
          { t: 'mc', f: 'Wie nennt man die Informationen, die eine Funktion beim Aufruf erhält?', o: ['Parameter', 'Rückgabewerte', 'Kommentare', 'Module'], r: 0 },
          { t: 'luecke', f: 'Ergänze die Parameter der Funktion berechne_alter.', code: 'def berechne_alter(___, ___):\n    alter = p_aktuelles_jahr - p_geburtsjahr\n    print("Du bist", alter, "Jahre alt")\n\nberechne_alter(2009, 2026)', o: ['p_geburtsjahr', 'p_aktuelles_jahr', 'alter', 'print'], l: ['p_geburtsjahr', 'p_aktuelles_jahr'] },
          { t: 'fehler', f: 'Welche Zeile verursacht einen Fehler?', code: 'def flaeche(p_laenge, p_breite):\n    print(p_laenge * p_breite)\n\nflaeche(4)', z: 3, e: 'Die Funktion erwartet zwei Parameter, beim Aufruf wird nur einer übergeben.' },
          { t: 'ausgabe', f: 'Was erscheint?', code: 'def doppelt(p_zahl):\n    print(p_zahl * 2)\n\ndoppelt(5)\ndoppelt(1.5)', o: ['10\n3.0', '10\n3', '5\n1.5', '10'] },
          { t: 'code', f: 'Challenge: Schreibe eine Funktion berechne_alter(p_geburtsjahr, p_aktuelles_jahr), die das Alter berechnet und ausgibt. Das Hauptprogramm fragt zuerst nach dem Geburtsjahr, dann nach dem aktuellen Kalenderjahr und ruft die Funktion auf.', start: 'def nutzer_gruessen(p_vorname, p_nachname):\n    print("Herzlich willkommen,", p_vorname, p_nachname)\n\n', loesung: 'def berechne_alter(p_geburtsjahr, p_aktuelles_jahr):\n    alter = p_aktuelles_jahr - p_geburtsjahr\n    print("Sie sind", alter, "Jahre alt (bzw. werden dieses Jahr so alt)")\n\ngeburtsjahr = int(input("In welchem Jahr wurden Sie geboren: "))\naktuelles_jahr = int(input("Welches Kalenderjahr ist heute: "))\nberechne_alter(geburtsjahr, aktuelles_jahr)', tests: [{ inputs: ['2008', '2026'], zahlen: [18] }, { inputs: ['1990', '2026'], zahlen: [36] }], p: 'zahlen', v: [['def\\s+berechne_alter\\s*\\(\\s*\\w+\\s*,\\s*\\w+\\s*\\)', 'Lege die Funktion berechne_alter(...) mit zwei Parametern an.']] },
        ],
      },
      {
        id: 'l2_5_1_3-i', code: 'L2_5_1_3', titel: 'Funktionen mit Rückgabewert', art: 'info',
        quelle: 'L2_5_1_3 Information_Funktion_mit_Rueckgabewert.docx',
        karten: [
          { titel: 'return', html: '<p>Funktionen können Ergebnisse an die Aufrufstelle <b>zurückliefern</b>. Diese Ergebnisse heißen <b>Rückgabewerte</b> – das können Zahlen, Zeichenketten oder Wahrheitswerte sein. Die Anweisung dafür heißt <code>return</code>.</p>', code: 'def berechne_quadratzahl(p_zahl):\n    quadratzahl = p_zahl * p_zahl\n    return quadratzahl\n\nzahl = float(input("Geben Sie bitte eine Zahl ein: "))\nergebnis = berechne_quadratzahl(zahl)\nprint("Die Quadratzahl von", zahl, "ist", ergebnis)', interaktiv: true, diagramme: [{ titel: 'berechne_quadratzahl(p_zahl)', bloecke: ['quadratzahl = p_zahl * p_zahl', 'Rückgabe: quadratzahl'] }, { titel: 'Hauptprogramm', bloecke: ['Eingabe: zahl (Dezimalzahl)', 'ergebnis = berechne_quadratzahl(zahl)', 'Ausgabe: "Die Quadratzahl von", zahl, "ist", ergebnis'] }] },
          { titel: 'Was passiert?', html: '<p>Die Funktion empfängt den Parameter <code>p_zahl</code>, multipliziert ihn mit sich selbst und speichert das in <code>quadratzahl</code>. <code>return</code> liefert diesen Wert an die Stelle zurück, von der die Funktion aufgerufen wurde – hier wird er in <code>ergebnis</code> gespeichert.</p>' },
        ],
        uebungen: [
          { t: 'ausgabe', f: 'Der Benutzer gibt 3 ein. Was erscheint danach?', code: 'def berechne_quadratzahl(p_zahl):\n    quadratzahl = p_zahl * p_zahl\n    return quadratzahl\n\nzahl = float(input("Geben Sie bitte eine Zahl ein: "))\nergebnis = berechne_quadratzahl(zahl)\nprint("Die Quadratzahl von", zahl, "ist", ergebnis)', inputs: ['3'], o: ['Die Quadratzahl von 3.0 ist 9.0', 'Die Quadratzahl von 3 ist 9', 'Die Quadratzahl von 3.0 ist 6.0', 'Die Quadratzahl von zahl ist ergebnis'] },
          { t: 'mc', f: 'Mit welchem Schlüsselwort gibt eine Funktion einen Wert zurück?', o: ['return', 'back', 'print', 'result'], r: 0, mono: true },
          { t: 'ausgabe', f: 'Was wird ausgegeben?', code: 'def verdoppeln(p_zahl):\n    ergebnis = p_zahl * 2\n\nwert = verdoppeln(4)\nprint(wert)', o: ['None', '8', '4', 'ergebnis'], e: 'Ohne return liefert eine Funktion den Wert None zurück.' },
          { t: 'mc', f: 'Was ist der Unterschied zwischen print und return?', o: ['print zeigt einen Wert an, return liefert ihn an die Aufrufstelle zurück', 'Es gibt keinen Unterschied', 'return zeigt den Wert fett an', 'print beendet die Funktion'], r: 0 },
          { t: 'luecke', f: 'Ergänze, damit der Umfang zurückgegeben wird.', code: 'def berechne_quadratumfang(p_seitenlaenge):\n    umfang = 4 * p_seitenlaenge\n    ___ umfang\n\nergebnis = berechne_quadratumfang(5)\nprint(ergebnis)', o: ['return', 'print', 'def', 'global'], l: ['return'] },
          { t: 'ordnen', f: 'Ordne die Zeilen.', z: ['def mal_drei(p_x):', '    return p_x * 3', 'ergebnis = mal_drei(4)', 'print(ergebnis)'] },
          { t: 'code', f: 'Challenge: Schreibe eine Funktion berechne_quadratumfang(p_seitenlaenge), die den Umfang eines Quadrats zurückgibt. Das Hauptprogramm fragt die Seitenlänge ab, ruft die Funktion auf und gibt den Rückgabewert aus.', start: '', loesung: 'def berechne_quadratumfang(p_seitenlaenge):\n    umfang = 4 * p_seitenlaenge\n    return umfang\n\nseitenlaenge = float(input("Seitenlänge des Quadrats: "))\nergebnis = berechne_quadratumfang(seitenlaenge)\nprint("Der Umfang des Quadrats ist", ergebnis)', tests: [{ inputs: ['5'] }, { inputs: ['2.5'] }], p: 'zahlen', v: [['def\\s+berechne_quadratumfang\\s*\\(', 'Lege die Funktion berechne_quadratumfang(...) an.'], ['return', 'Die Funktion soll den Umfang mit return zurückgeben.']] },
        ],
      },
      {
        id: 'l2_5_1-a', code: 'L2_5_1', titel: 'Funktion Urlaubsfahrt', art: 'aufgabe',
        quelle: 'L2_5_1 Aufgabe Funktion Urlaubsfahrt.docx',
        karten: [
          { titel: '(I) Problemstellung', html: '<p>Du möchtest in den Ferien mit dem Auto in den Urlaub fahren. Schreibe ein Programm, das die <b>Benzinkosten</b> für die Urlaubsfahrt berechnet.</p><p>Die Berechnung soll in eine eigene <b>Funktion mit Parametern und Rückgabewert</b> ausgelagert werden. Parameter: <b>Benzinpreis</b>, <b>Verbrauch des Autos</b>, <b>Länge der Strecke</b>.</p>' },
          { titel: 'Verarbeitung', html: '<p><code>gesamtverbrauch = strecke * verbrauch_auf_100km / 100</code><br><code>kosten = gesamtverbrauch * benzinpreis</code></p>' },
        ],
        uebungen: [
          { t: 'mc', f: 'Ein Auto braucht 6 l auf 100 km. Wie viel Liter verbraucht es auf 500 km?', o: ['30 Liter', '3000 Liter', '83 Liter', '6 Liter'], r: 0 },
          { t: 'luecke', f: 'Vervollständige die Funktion.', code: 'def berechne_kosten(p_benzinpreis, p_verbrauch, p_strecke):\n    gesamtverbrauch = p_strecke * p_verbrauch / ___\n    kosten = gesamtverbrauch * ___\n    ___ kosten\n\nprint(berechne_kosten(1.8, 6, 500))', o: ['100', 'p_benzinpreis', 'return', '10', 'print', 'p_strecke'], l: ['100', 'p_benzinpreis', 'return'] },
          { t: 'ordnen', f: 'Die Funktion steht schon oben. Ordne das Hauptprogramm.', vor: 'def berechne_kosten(p_benzinpreis, p_verbrauch, p_strecke):\n    gesamtverbrauch = p_strecke * p_verbrauch / 100\n    return gesamtverbrauch * p_benzinpreis', z: ['benzinpreis = float(input("Benzinpreis in Euro: "))', 'verbrauch = float(input("Verbrauch auf 100 km: "))', 'strecke = float(input("Strecke in km: "))', 'kosten = berechne_kosten(benzinpreis, verbrauch, strecke)', 'print("Die Benzinkosten betragen", kosten, "Euro")'], inputs: ['1.80', '6', '500'] },
          { t: 'ausgabe', f: 'Benzinpreis 1.80 €, Verbrauch 6 l, Strecke 500 km. Was wird ausgegeben?', code: 'def berechne_kosten(p_benzinpreis, p_verbrauch, p_strecke):\n    gesamtverbrauch = p_strecke * p_verbrauch / 100\n    kosten = gesamtverbrauch * p_benzinpreis\n    return kosten\n\nprint("Kosten:", round(berechne_kosten(1.80, 6, 500), 2), "Euro")', o: ['Kosten: 54.0 Euro', 'Kosten: 5400.0 Euro', 'Kosten: 30.0 Euro', 'Kosten: 540.0 Euro'] },
          { t: 'code', f: '(IV) Schreibe L2_5_1_Loesung_Funktion_Urlaubsfahrt.py: Eingabe in der Reihenfolge Benzinpreis, Verbrauch auf 100 km, Strecke. Die Funktion berechnet die Kosten und gibt sie mit return zurück; das Hauptprogramm gibt sie aus.', start: '', loesung: py`
            def berechne_kosten(p_benzinpreis, p_verbrauch, p_strecke):
                gesamtverbrauch = p_strecke * p_verbrauch / 100
                kosten = gesamtverbrauch * p_benzinpreis
                return kosten

            benzinpreis = float(input("Benzinpreis in Euro pro Liter: "))
            verbrauch = float(input("Verbrauch auf 100 km in Litern: "))
            strecke = float(input("Länge der Strecke in km: "))
            kosten = berechne_kosten(benzinpreis, verbrauch, strecke)
            print("Die Benzinkosten betragen", round(kosten, 2), "Euro")
          `, tests: [{ inputs: ['1.80', '6', '500'] }, { inputs: ['1.75', '7.5', '1200'] }], p: 'zahlen', v: [['def\\s+\\w+\\s*\\(\\s*\\w+\\s*,\\s*\\w+\\s*,\\s*\\w+\\s*\\)', 'Die Funktion soll drei Parameter haben: Benzinpreis, Verbrauch und Strecke.'], ['return', 'Die Funktion soll die Kosten mit return zurückgeben.']] },
        ],
      },
      {
        id: 'l2_5_2-a', code: 'L2_5_2', titel: 'Übungsaufgabe: Berechnung der Höhenmeter mit einer Funktion', art: 'aufgabe',
        quelle: 'L2_5_2 Uebungsaufgabe Hoehenmeter Funktion.docx',
        karten: [
          { titel: '(I) Problemstellung', html: '<p>Ändere das Höhenmeter-Programm aus L2_4_3 so ab, dass für die Berechnung eine Funktion <code>berechne_hoehe()</code> benutzt wird. Sie empfängt als Parameter die Siedetemperatur, berechnet die Höhe und gibt sie als <b>Rückgabewert</b> zurück.</p><p>Das Hauptprogramm fragt die Siedetemperatur ab, ruft <code>berechne_hoehe()</code> auf, speichert den Rückgabewert in der Variablen <code>hoehe</code> und gibt die Höhe mit einem kleinen Erläuterungstext aus.</p>' },
        ],
        uebungen: [
          { t: 'luecke', f: 'Vervollständige die Funktion.', code: 'def berechne_hoehe(___):\n    hoehe = 30000 - 300 * p_siedetemperatur\n    ___ hoehe\n\nprint(berechne_hoehe(89))', o: ['p_siedetemperatur', 'return', 'print', 'hoehe'], l: ['p_siedetemperatur', 'return'] },
          { t: 'strukto', f: '(II) Welches Struktogramm zeigt das Hauptprogramm richtig?', o: [
            { titel: 'Hauptprogramm', bloecke: ['Ausgabe: "Programm zur Berechnung der Höhe ..."', 'Eingabe: siedetemperatur (Dezimalzahl)', 'hoehe = berechne_hoehe(siedetemperatur)', 'Ausgabe: "Die Höhe beträgt:", hoehe, "Meter"'] },
            { titel: 'Hauptprogramm', bloecke: ['Eingabe: siedetemperatur (Dezimalzahl)', 'Ausgabe: "Die Höhe beträgt:", hoehe, "Meter"', 'hoehe = berechne_hoehe(siedetemperatur)'] },
            { titel: 'Hauptprogramm', bloecke: ['hoehe = 30000 - 300 * p_siedetemperatur', 'Rückgabe: hoehe'] },
          ], r: 0 },
          { t: 'code', f: '(III) Baue die Vorlage um: Funktion berechne_hoehe(p_siedetemperatur) mit return; im Hauptprogramm hoehe = berechne_hoehe(...).', start: 'print("Programm zur Berechnung der Höhe anhand der Siedetemperatur")\nsiedeTemperatur = float(input("Siedetemperatur in Grad Celsius: "))\nhoehe = 30000 - 300 * siedeTemperatur\nprint("Die Höhe beträgt:", hoehe,"Meter")\n', loesung: py`
            def berechne_hoehe(p_siedetemperatur):
                hoehe = 30000 - 300 * p_siedetemperatur
                return hoehe

            print("Programm zur Berechnung der Höhe anhand der Siedetemperatur")
            siedetemperatur = float(input("Siedetemperatur in Grad Celsius: "))
            hoehe = berechne_hoehe(siedetemperatur)
            print("Die Höhe beträgt:", hoehe, "Meter")
          `, tests: [{ inputs: ['89'] }, { inputs: ['100'] }, { inputs: ['93.5'] }], p: 'zahlen', v: [['def\\s+berechne_hoehe\\s*\\(\\s*\\w+\\s*\\)', 'Lege die Funktion berechne_hoehe(...) mit einem Parameter an.'], ['return', 'berechne_hoehe soll die Höhe mit return zurückgeben.'], ['hoehe\\s*=\\s*berechne_hoehe\\s*\\(', 'Speichere den Rückgabewert in der Variablen hoehe.']] },
        ],
      },
    ],
  },
  /* ======================================================================= */
  {
    id: 'lf2-e6', code: 'L2_6', titel: 'Einsatz einer graphischen Benutzeroberfläche', farbe: 5, zusatz: true,
    lektionen: [
      {
        id: 'l2_6-i', code: 'L2_6', titel: 'Erstellen einer grafischen Benutzeroberfläche (GUI)', art: 'info',
        quelle: 'L2_6 Information_Erstellen_einer_GUI.docx',
        karten: [
          { titel: 'Fenster und Bausteine', html: '<p>Viele Programme haben <b>Fenster</b>. Ein Fenster besteht aus Komponenten:</p><ul><li>das eigentliche <b>Fenster</b> (<code>Tk</code>)</li><li><b>Labels</b> / Beschriftungsfelder – für Infos und Ergebnisse</li><li><b>Eingabefelder</b> („Entry“) – hier geben Benutzer Daten ein</li><li><b>Schaltflächen</b> („Button“) – ein Klick startet eine Aktion</li></ul><p>Starte das Programm, gib eine Zahl ein und klicke auf den Button:</p>', code: py`
            from tkinter import *

            # In dieser Funktion wird die eigentliche Berechnung durchgeführt.
            # Aufruf der Funktion durch Klick auf die Schaltfläche
            def berechnen():
                zahl_1 = float(tf_zahl1.get())
                ergebnis = zahl_1 * 2
                lb_ergebnis1_ausgabe.config(text=ergebnis)

            # Hier beginnt das Hauptprogramm mit der Benutzeroberfläche
            fenster = Tk()
            fenster.title("Beispiel-GUI: Rechner")
            # 1. Zeile
            lb_zahl1 = Label(fenster, anchor=W, width=17, text="Zahl eingeben:")
            lb_zahl1.grid(row = 0, column = 0)
            tf_zahl1 = Entry(fenster)
            tf_zahl1.grid(row = 0, column = 1)
            # 2. Zeile
            lb_ergebnis1 = Label(fenster, text="Verdopplung der Zahl:")
            lb_ergebnis1.grid(row = 1, column = 0)
            lb_ergebnis1_ausgabe = Label(fenster, bg="white", relief = SUNKEN,
                                         anchor=W, width = 17)
            lb_ergebnis1_ausgabe.grid(row = 1, column = 1)
            # Umrechnungsschaltfläche wird in 3. Zeile rechts hinzugefügt
            bt_umrechnen = Button(fenster, text="Berechnung starten",
                                  command=berechnen)
            bt_umrechnen.grid(row = 2, column = 1)
          ` },
          { titel: 'Die GUI programmieren', html: '<ul><li><code>from tkinter import *</code> bindet das Modul mit allen GUI-Komponenten ein.</li><li><code>fenster = Tk()</code> erzeugt das Fenster, <code>fenster.title(...)</code> setzt die Titelzeile.</li><li>Die Elemente werden in einer <b>Tabelle</b> angeordnet: <code>.grid(row=…, column=…)</code>. <b>Wichtig:</b> Python zählt Zeilen und Spalten ab <b>0</b>.</li><li><code>anchor=W</code> = linksbündig, <code>width</code> = Breite, <code>bg="white"</code> = weißer Hintergrund, <code>relief=SUNKEN</code> = „vertiefte“ Darstellung mit Rand.</li><li><code>command=berechnen</code> legt fest, welche Funktion beim Klick aufgerufen wird.</li></ul>' },
          { titel: 'Die Berechnung programmieren', html: '<ul><li><code>tf_zahl1.get()</code> liest den Inhalt des Textfeldes aus,</li><li><code>float(...)</code> wandelt ihn in eine Dezimalzahl um,</li><li><code>lb_ergebnis1_ausgabe.config(text=ergebnis)</code> zeigt das Ergebnis im Ausgabe-Label an.</li></ul>' },
        ],
        uebungen: [
          { t: 'mc', f: 'Welche Zeile bindet das GUI-Modul ein?', o: ['from tkinter import *', 'import gui', 'include tkinter', 'from window import *'], r: 0, mono: true },
          { t: 'mc', f: 'Welche Komponente ist ein Eingabefeld?', o: ['Entry', 'Label', 'Button', 'Tk'], r: 0, mono: true },
          { t: 'mc', f: 'Was bedeutet command=berechnen bei einem Button?', o: ['Beim Klick wird die Funktion berechnen aufgerufen', 'Der Button heißt „berechnen“', 'Der Button rechnet selbst', 'Der Button wird grün'], r: 0 },
          { t: 'mc', f: 'Wo liegt ein Element mit .grid(row = 2, column = 1)?', o: ['3. Zeile, 2. Spalte', '2. Zeile, 1. Spalte', '2. Zeile, 3. Spalte', '1. Zeile, 2. Spalte'], r: 0, e: 'Python beginnt bei 0 zu zählen.' },
          { t: 'luecke', f: 'Ergänze die Funktion berechnen().', code: 'def berechnen():\n    zahl_1 = float(tf_zahl1.___())\n    ergebnis = zahl_1 * 2\n    lb_ergebnis1_ausgabe.___(text=ergebnis)', o: ['get', 'config', 'input', 'print', 'set'], l: ['get', 'config'], laeuft: false },
          { t: 'mc', f: 'Was bewirkt relief = SUNKEN?', o: ['Eine „vertiefte“ Darstellung mit Rand', 'Das Label wird ausgeblendet', 'Der Text wird fett', 'Das Fenster wird kleiner'], r: 0 },
          { t: 'code', f: 'Freiwillige Zusatz-Challenge: Erweitere das Programm um eine weitere Zeile, in der der halbierte Wert der eingegebenen Zahl ausgegeben wird.', start: py`
            from tkinter import *

            def berechnen():
                zahl_1 = float(tf_zahl1.get())
                ergebnis = zahl_1 * 2
                lb_ergebnis1_ausgabe.config(text=ergebnis)

            fenster = Tk()
            fenster.title("Beispiel-GUI: Rechner")
            lb_zahl1 = Label(fenster, anchor=W, width=17, text="Zahl eingeben:")
            lb_zahl1.grid(row = 0, column = 0)
            tf_zahl1 = Entry(fenster)
            tf_zahl1.grid(row = 0, column = 1)
            lb_ergebnis1 = Label(fenster, text="Verdopplung der Zahl:")
            lb_ergebnis1.grid(row = 1, column = 0)
            lb_ergebnis1_ausgabe = Label(fenster, bg="white", relief = SUNKEN, anchor=W, width = 17)
            lb_ergebnis1_ausgabe.grid(row = 1, column = 1)
            bt_umrechnen = Button(fenster, text="Berechnung starten", command=berechnen)
            bt_umrechnen.grid(row = 3, column = 1)
          ` + '\n', loesung: py`
            from tkinter import *

            def berechnen():
                zahl_1 = float(tf_zahl1.get())
                ergebnis = zahl_1 * 2
                lb_ergebnis1_ausgabe.config(text=ergebnis)
                lb_ergebnis2_ausgabe.config(text=zahl_1 / 2)

            fenster = Tk()
            fenster.title("Beispiel-GUI: Rechner")
            lb_zahl1 = Label(fenster, anchor=W, width=17, text="Zahl eingeben:")
            lb_zahl1.grid(row = 0, column = 0)
            tf_zahl1 = Entry(fenster)
            tf_zahl1.grid(row = 0, column = 1)
            lb_ergebnis1 = Label(fenster, text="Verdopplung der Zahl:")
            lb_ergebnis1.grid(row = 1, column = 0)
            lb_ergebnis1_ausgabe = Label(fenster, bg="white", relief = SUNKEN, anchor=W, width = 17)
            lb_ergebnis1_ausgabe.grid(row = 1, column = 1)
            lb_ergebnis2 = Label(fenster, text="Halbierung der Zahl:")
            lb_ergebnis2.grid(row = 2, column = 0)
            lb_ergebnis2_ausgabe = Label(fenster, bg="white", relief = SUNKEN, anchor=W, width = 17)
            lb_ergebnis2_ausgabe.grid(row = 2, column = 1)
            bt_umrechnen = Button(fenster, text="Berechnung starten", command=berechnen)
            bt_umrechnen.grid(row = 3, column = 1)
          `, p: 'gui', tests: [{ felder: ['10'] }, { felder: ['3'] }] },
        ],
      },
      {
        id: 'l2_6-a', code: 'L2_6', titel: 'Anwendungsbeispiel: Eine grafische Benutzeroberfläche für einen Temperatur-Rechner', art: 'aufgabe',
        quelle: 'L2_6 Aufgabe Anwendungsbeispiel GUI.docx',
        karten: [
          { titel: '(I) Problemstellung', html: '<p>In den USA werden Temperaturen meist in <b>Fahrenheit</b> angegeben. Gesucht ist ein kleines Programm, das Fahrenheit schnell in <b>Celsius</b> umrechnet.</p><p>Die Oberfläche ist schon fertig (Vorlage <code>L2_6_Vorlage_Anwendungsbeispiel_GUI.py</code>). Du programmierst die Berechnung in der Funktion <code>umrechnen()</code>.</p>' },
        ],
        uebungen: [
          { t: 'mc', f: '„Recherche“: Mit welcher Formel rechnest du Fahrenheit (F) in Celsius um?', o: ['(F - 32) * 5 / 9', 'F * 9 / 5 + 32', '(F + 32) * 5 / 9', 'F - 32 * 5 / 9'], r: 0, mono: true, e: 'Erst 32 abziehen, dann mal 5/9. Die Klammer ist wichtig (Punkt vor Strich!).' },
          { t: 'ausgabe', f: 'Wasser kocht bei 212 °F. Was gibt das Programm aus?', code: 'fahrenheit = 212\ncelsius = (fahrenheit - 32) * 5 / 9\nprint(celsius)', o: ['100.0', '212', '180.0', '100'] },
          { t: 'luecke', f: 'Vervollständige umrechnen().', code: 'def umrechnen():\n    fahrenheit = float(tf_fahrenheit.___())\n    celsius = (fahrenheit - 32) * 5 / 9\n    lb_celsius_ausgabe.___(text=round(celsius, 2))', o: ['get', 'config', 'input', 'print'], l: ['get', 'config'], laeuft: false },
          { t: 'code', f: '(IV) Programmiere die Funktion umrechnen(): Wert aus tf_fahrenheit lesen, in Celsius umrechnen und in lb_celsius_ausgabe anzeigen.', start: py`
            from tkinter import *

            # In dieser Funktion wird die Umrechnung durchgeführt => hier programmieren
            def umrechnen():
                # An dieser Stelle muss der Programmcode für
                # die Umrechnung und die Ausgabe des Ergebnisses
                # eingefügt werden.
                pass

            # Hier beginnt das Hauptprogramm mit der Benutzeroberfläche
            fenster = Tk()
            fenster.title("Temperatur - Rechner")
            # Zeile 1
            lb_fahrenheit = Label(fenster, text="Temperatur in Fahrenheit:")
            lb_fahrenheit.grid(row = 0, column = 0)
            tf_fahrenheit = Entry(fenster)
            tf_fahrenheit.grid(row = 0, column = 1)
            # Zeile 2
            lb_celsius = Label(fenster, text="Temperatur in Celsius:")
            lb_celsius.grid(row = 1, column = 0)
            lb_celsius_ausgabe = Label(fenster, fg="blue", bg="white", relief = SUNKEN,
                                       width = 17)
            lb_celsius_ausgabe.grid(row = 1, column = 1)

            # Umrechnungsschaltfläche wird in 3. Zeile rechts hinzugefügt
            bt_umrechnen = Button(fenster, text="Umrechnen in Celsius",
                                  command=umrechnen)
            bt_umrechnen.grid(row = 2, column = 1)
          ` + '\n', loesung: py`
            from tkinter import *

            def umrechnen():
                fahrenheit = float(tf_fahrenheit.get())
                celsius = (fahrenheit - 32) * 5 / 9
                lb_celsius_ausgabe.config(text=round(celsius, 2))

            fenster = Tk()
            fenster.title("Temperatur - Rechner")
            lb_fahrenheit = Label(fenster, text="Temperatur in Fahrenheit:")
            lb_fahrenheit.grid(row = 0, column = 0)
            tf_fahrenheit = Entry(fenster)
            tf_fahrenheit.grid(row = 0, column = 1)
            lb_celsius = Label(fenster, text="Temperatur in Celsius:")
            lb_celsius.grid(row = 1, column = 0)
            lb_celsius_ausgabe = Label(fenster, fg="blue", bg="white", relief = SUNKEN, width = 17)
            lb_celsius_ausgabe.grid(row = 1, column = 1)
            bt_umrechnen = Button(fenster, text="Umrechnen in Celsius", command=umrechnen)
            bt_umrechnen.grid(row = 2, column = 1)
          `, p: 'gui', tests: [{ felder: ['212'] }, { felder: ['50'] }, { felder: ['0'] }] },
        ],
      },
    ],
  },
  ],
  ichKann: [
    { nr: '1.1', text: 'Ich kann die Benutzeroberfläche der Entwicklungsumgebung Thonny erläutern.', lektionen: ['l2_1_1-i'] },
    { nr: '1.2', text: 'Ich kann Python-Programme mit Thonny anlegen und verwalten.', lektionen: ['l2_1_1-i'] },
    { nr: '1.3', text: 'Ich kann Anweisungen zur Ausgabe von Zeichenketten entwickeln.', lektionen: ['l2_1_2-i', 'l2_1-a'] },
    { nr: '2.1', text: 'Ich kann Variablen zur Speicherung von Zeichenketten verwenden.', lektionen: ['l2_2_1-i'] },
    { nr: '2.2', text: 'Ich kann Namensregeln für Variablen anwenden.', lektionen: ['l2_2_1-i'] },
    { nr: '2.3', text: 'Ich kann Variablen zur Speicherung von Zahlen verwenden.', lektionen: ['l2_2_2-i'] },
    { nr: '2.4', text: 'Ich kann Variablen zur Speicherung von Wahrheitswerten verwenden.', lektionen: ['l2_2_3-i'] },
    { nr: '2.5', text: 'Ich kann Anweisungen zur kombinierten Ausgabe von Variablen und Zeichenketten entwickeln.', lektionen: ['l2_2_1-i', 'l2_2-a'] },
    { nr: '2.6', text: 'Ich kann Programme mit Text- und Variablenausgaben in einem Struktogramm dokumentieren.', lektionen: ['l2_1-a', 'l2_2-a'] },
    { nr: '3.1', text: "Ich kann die Rechenoperatoren 'Addition' und 'Subtraktion' in einem Python-Programm anwenden.", lektionen: ['l2_3-i'] },
    { nr: '3.2', text: "Ich kann die Rechenoperatoren 'Multiplikation' und 'Division' in einem Python-Programm anwenden.", lektionen: ['l2_3-i'] },
    { nr: '3.3', text: "Ich kann den Rechenoperator 'Potenz' in einem Python-Programm anwenden.", lektionen: ['l2_3-i', 'l2_3-a'] },
    { nr: '3.4', text: 'Ich kann Programme mit Rechenoperationen in einem Struktogramm dokumentieren.', lektionen: ['l2_3-a'] },
    { nr: '4.1', text: 'Ich kann Anweisungen zur Benutzereingabe von Daten entwickeln.', lektionen: ['l2_4_1-i'] },
    { nr: '4.2', text: 'Ich kann Variablen vom Typ Text in Variablen vom Typ Zahl umwandeln.', lektionen: ['l2_4_2-i'] },
    { nr: '4.3', text: 'Ich kann Anweisungen zur Benutzereingabe in Variablen vom Typ Zahl entwickeln.', lektionen: ['l2_4_2-i', 'l2_4_1-a', 'l2_4_2-a', 'l2_4_3-a'] },
    { nr: '4.4', text: 'Ich kann Programme mit Benutzereingaben in einem Struktogramm dokumentieren.', lektionen: ['l2_4_1-a'] },
    { nr: '5.1', text: 'Ich kann die Syntax einer Funktion in einem Python-Programm erläutern und anwenden.', lektionen: ['l2_5_1_1-i'] },
    { nr: '5.2', text: 'Ich kann die Bedeutung von Parametern erläutern.', lektionen: ['l2_5_1_2-i'] },
    { nr: '5.3', text: 'Ich kann Funktionen mit Parametern entwickeln.', lektionen: ['l2_5_1_2-i', 'l2_5_1-a'] },
    { nr: '5.4', text: 'Ich kann den Aufruf von Funktionen implementieren.', lektionen: ['l2_5_1_1-i'] },
    { nr: '5.5', text: 'Ich kann Rückgabewerte von Funktionen zur weiteren Bearbeitung in einem Python-Programm verwenden.', lektionen: ['l2_5_1_3-i', 'l2_5_2-a'] },
    { nr: '5.6', text: 'Ich kann Programme mit Funktionen in einem Struktogramm dokumentieren.', lektionen: ['l2_5_2-a'] },
    { nr: '6.1', text: 'Ich kann Python-Module in ein eigenes Programm einbinden.', lektionen: ['l2_6-i'], zusatz: true },
    { nr: '6.2', text: 'Ich kann den Programm-Code für die Erstellung einzelner Benutzerelemente einer GUI erläutern.', lektionen: ['l2_6-i'], zusatz: true },
    { nr: '6.3', text: 'Ich kann Funktionalität zu einem Programm mit grafischer Benutzeroberfläche implementieren.', lektionen: ['l2_6-a'], zusatz: true },
  ],
};

window.KURS = window.KURS || [];
window.KURS.push(KURS_LF2);
})();
