---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

Explainer „Pubertät, Sexualität und Fortpflanzung“ (Strang `biologie/mensch`, Issue lernapps/apps#413). Welle 1 baut Stufe 5-6 (Kapitel 1-3); Welle 2 (Stufe 7-8, Kapitel 4-5) kommt als Inkrement `increment/7-8`. Gemeinsame Regeln des Epics: `.epic/regeln.md` (gehen dem Issue vor); Auftrag: `.epic/auftrag.md`.

## Curriculum

Biologie, Klasse 5-6 (Welle 1). Orientierung: Lernlandkarte Biologie (`https://lernapps.net/apps/map/biologie.json`, Strang `mensch`) und KMK-Bildungsstandards Biologie 2024; kein Landeslehrplan nötig (die Karte gibt die Reihenfolge). Inhalte stammen aus der Karte und den Quellen unter „Sources“, nicht aus eigenem Material.

## Competencies

Alle 8 liegen in Stufe 5-6; Ids wie in der Karte.

| Kapitel | Baustein (id) | Seite (`src/<kapitel>/<seite>.yaml`) |
|---|---|---|
| 1 `werden-erwachsen` | `pubertaet` | `veraenderungen` |
| 1 | `hygiene` | `koerperpflege` |
| 1 | `sexuelle-selbstbestimmung` | `nein-sagen` |
| 2 `geschlechtsorgane` | `geschlechtsorgane` | `maennlich`, `weiblich` (zwei Seiten, ein Baustein, alphabetisch) |
| 2 | `menstruationszyklus` | `zyklus` (`src/geschlechtsorgane/zyklus.yaml`) |
| 3 `kind-entsteht` | `befruchtung` | `befruchtung` |
| 3 | `schwangerschaft-und-geburt` | `schwangerschaft`, `geburt-schutz` |
| 3 | `verhuetung` | `verhuetung` |

Stand: Welle 1 gebaut, 10 Seiten, 48 Übungen (Runde 4: tief umgeschrieben). Ändert sich eine Seite, ändert sich diese Tabelle im selben Commit. Jede Seite beginnt mit der Frage aus der Fragenbox (`ziel`), endet mit `ausblick` auf die nächste Seite (mit Seitentitel, nie dieselbe Frage zweimal).

## Content structure

- Geschichte: Klasse 6b mit **Fragenbox**. Jede Seite beantwortet eine Frage aus der Box und endet mit der nächsten (`ausblick`). Figuren: **Jona** (12, kurze dunkle Haare), **Selin** (11, lange Haare mit Haarband), **Mia** (12, Zöpfe), **Tarek** (11, Brille), **Frau Berg** (Lehrerin, graue Haare). Immer dieselben Namen und dasselbe Aussehen. Übungen nennen Figuren, nie „du“ mit dem eigenen Körper.
- Seitenaufbau (nach der Musterseite von #410), Abschnitts-ids überall gleich: `ziel` (Frage der Box), `einstieg` (etwas zum Beobachten), `erklaerung` (Bild mit Legende, `definition`, `table`), `merke` (Kasten `note`, nennt die häufige Fehlvorstellung), `uebung` (4 bis 6 Übungen, die letzte ein Fall der Figuren), `ausblick`. Höchstens 350 Wörter Lesetext. Bilder höchstens 70vh hoch, auch in Aufgaben.
- Seiten `maennlich` und `weiblich` (alphabetisch): gleicher Aufbau, gleiche Bildart und Legendenkategorien (Keimdrüsen, Wege, Drüsen, äußere Organe). Die zweite Seite (`weiblich`) endet in einem Abschnitt `vergleich` mit der Vergleichstabelle (Spalten Männlich | Weiblich, höchstens 3 Spalten).
- Pro Kapitel ein Rückblick in `summary` von `chapter.yaml`.

## Terminology

- „du“ für Lernende, einfache Sprache (ISO 24495), kurze Sätze. Fachwörter beim ersten Vorkommen jeder Seite erklären und als `definition` ins Glossar.
- Begriffe wie KMK 2024: Eizelle, Spermienzelle (Spermium), Eierstock, Eileiter, Gebärmutter, Gebärmutterhals, Scheide, Vulva (äußere Organe, nicht „Scheide“), Hoden, Nebenhoden, Samenleiter, Prostata, Bläschendrüse, Harn-Samen-Röhre, Penis; Menstruation, Eisprung, Gebärmutterschleimhaut; Befruchtung, Einnistung, Embryo, Fötus, Plazenta, Nabelschnur, Fruchtwasser. „Hormone“ nur einmal als „Botenstoffe im Blut“, ohne Kurven (Hormone als System: #412 / Welle 2). Versuch-Wörter: Vermutung, Variable, Kontrolle, Ergebnis.
- Zahlen: Pubertät nur als Spanne, nie ein Alter als Norm (Mädchen meist 9-14, Jungen meist 10-14, früh oder spät ist normal). Zyklus: „meist etwa 4 Wochen, oft 25 bis 35 Tage; in der Pubertät oft unregelmäßig, das ist normal“. Kein Median 28. Tampon: alle 4 bis 6 Stunden, spätestens nach 8. Einheiten mit Leerzeichen (0,1 mm), Dezimalkomma.
- Verhütung: nur „sehr sicher“ / „weniger sicher“, nur das Kondom schützt auch vor Infektionen; keine Pearl-Index-Zahlen, keine Rezept- oder Altersregeln, nur „Beratung mit Schweigepflicht“; kein Sexting.
- Nie: Körpergewicht, BMI, Diät, Aussagen über „normale“ Körper, Fotos von Menschen oder Föten, Ultraschall, Übung zu eigenem Körper, eigenen Erfahrungen oder Gefühlen. Vielfalt (Familien, Zeitpunkte der Pubertät, inter*/trans* nebenbei) ist selbstverständlich und ohne Wertung.
- Hilfe: Nummer gegen Kummer 116 111; Hilfe-Telefon Sexueller Missbrauch 0800 22 55 530. Zeiten vor jeder Veröffentlichung beim Anbieter prüfen.

## Exercise patterns

Muster nach der Kompetenz (Fragetypen der Runtime; Rückmeldung sagt warum, jede falsche Option hat ein eigenes `info`, jede Frage `explanation`; `examples: accepted/rejected` für jede Übung):

- Beschriften: `matching` mit `pairsFrom: material` aus `labelled-figure` (`legend: false`, Marker links, Name rechts); Organ ↔ Aufgabe mit `pairs` und eigenen Ablenkern (`distractors`). Beispiel: `src/geschlechtsorgane/weiblich.yaml`.
- Reihenfolge: `ordering` (Zyklusphasen, Weg der Spermien, Weg bis zur Einnistung, Händewaschen, Geburtsphasen), im YAML mit `# ordering+` markiert (nach dem Ausbau in app-templates mit `layout` und Bildern neu fassen; `ordering+` kommt noch nicht).
- Urteilen und Fall: Zwei-Fall-Vergleiche (Fall A gegen Fall B, z. B. Sex und Eisprung an verschiedenen Tagen), Fälle mit mehreren Kindern, die man nach dem Kriterium der Seite einordnet. Falsche Optionen sind echte Fehlvorstellungen und gleich lang wie die richtige; die Lage der richtigen Option ist gemischt; die Regel steht auf der Seite, nicht in der Frage.
- Rechnen und Ablesen: `generated` (Tampon: Einsetzzeit + 8 Stunden; Eisprungtag = Zykluslänge minus 14) und `number` mit Fehlerwerten (`mistakes`), die Regel steht jeweils nur auf der Seite (Zunahme pro Woche aus dem Gewicht der 28. Woche der Zeitleiste).
- Fall: `single-choice` oder `multiple-choice` mit den Figuren (erwünschte Nähe oder Übergriff: Nein sagen, weggehen, Hilfe holen, 116 111).
- Komponenten (nur wo kein Block passt, je höchstens 20 kB gzip, nur `vue` und Runtime, Text ohne JavaScript als `nojs`): `Zykluskalender` (Tagesregler 1-28, Eizelle und Schleimhaut als Schema, Seiten `zyklus` und `verhuetung`), `Schwangerschaftszeitleiste` (Regler über sechs Stufen: 4., 8., 12., 20., 28., 40. Woche, mit Größenvergleich als Zeichnung im Code, Seite `schwangerschaft`). Dazu die Übungskomponente `ZyklusTag` (Seite `zyklus`): Regler auf einen Tag stellen, der zu einer Beschreibung passt (Eizelle hat den Eierstock verlassen; Blutung vorbei, Eizelle reift; Schleimhaut dick nach dem Eisprung; Eizelle aufgelöst), Tage 1-28, vier Aufgaben nach Seed, Zeigen ohne Phasentext. Sie zeigen den Verlauf, den eine feste `labelled-figure` nicht zeigt. Props sind nur Strings, Zahlen und Listen davon; Typen müssen in der `.vue` stehen (kein importierter Alias). Der Zykluskalender zeigt ein Schema mit 28 Tagen (Blutung Tag 1-5, Eisprung Tag 14), der Text sagt „oft 25 bis 35 Tage“. Hormone nur als Wort.
- Daten: nur `src/data/schwangerschaft.yaml` (Woche, `kind`, Größenvergleich, Zahl, Neues; Quelle familienplanung.de, gelesen 2026-12-08), gelesen von der Komponente `Schwangerschaftszeitleiste` über `stages: { data: schwangerschaft }`. Keine weiteren Datendateien: kein Block liest sie (Organe und Methoden stehen in `table` und `matching`).

## Figures

- Nur schematische Bilder, keine Fotos von Menschen. Fremdes Material in der App: `befruchtung-weg.jpg` (Fertilization.jpg, scientificanimations.com / Manu5, CC BY-SA 4.0, Commons), die Organschemata `weiblich-innen.svg` und `maennlich-seitenschnitt.svg` als vereinfachte Neuzeichnung nach Commons-Vorlagen (CDC/Mysid/Hic et nunc, gemeinfrei; Tsaitgaist/Sciencia58, CC BY-SA 4.0). Alles andere ist eigene Zeichnung (Fable): `figuren`, `szene-klasse`, `szene-haende`, `szene-nein`, `fragenbox`, `hygiene-tafel`, `weiblich-aussen`, `eizelle-spermium`, `embryo-stufen`, `verhuetung-mittel`.
- Vorlagen vor Neuzeichnen (Nachtrag 3): erst Klexikon, Commons (LadyofHats), Servier, NIH BioArt prüfen. Nur was es nicht gibt, zeichnet ein Fable-Agent. Eigene Zeichnungen: CC BY-SA 4.0, Urheber Oliver Jägle, kein Text im SVG, unten rechts etwa 35 Einheiten frei fürs Lizenz-Abzeichen, Kontrast mindestens 4,5:1, nie nur Farbe als Unterschied.
- Beschriftung deutsch über `labelled-figure` (Marker, Legende). `alt` beschreibt das ganze Bild und nennt jeden Marker mit Teil; `caption` sagt, worauf man schaut. Seeigel-Bilder: Bildtext „Seeigel, bei Menschen läuft es ähnlich ab“.
- Der gemeinsame Körperumriss aus #410 bleibt neutral (Quelle `lernapps/biologie-koerper`, Branch `work`); Pubertät und Geschlechtsorgane werden in eigenen Schemata gezeigt.
- Nachweis jedes fremden Bildes in `src/images/` (Quelle, Urheber, Lizenz, Link, Bearbeitung) und in der Medienübersicht.

## Sources

BIÖG (früher BZgA): loveline.de, familienplanung.de, „Facts about Sex“ (`https://shop.bioeg.de/pdf/13066030.pdf`), „herzfroh 2.0“ (`https://shop.bioeg.de/pdf/13200000.pdf`); pro familia (`profamilia.de/fuer-jugendliche`); infektionsschutz.de (Händewaschen); § 176 StGB (gesetze-im-internet.de); Nummer gegen Kummer; Hilfe-Portal Sexueller Missbrauch; Klexikon/MiniKlexikon (Sätze nur mit Nachweis, CC BY-SA 4.0). Fakten übernommen, keine Sätze. Ungeprüft und vor Veröffentlichung vom Fachprüfer zu klären: Eizellgröße und Spermienlänge, Einnistungstag, Folsäure und Impfungen, Fruchtwasser, Kaiserschnitt, Schutzbotschaft „Mein Körper gehört mir“ mit Fachstelle belegen.

## Adding a chapter or round

1. Kompetenz-Id und „Ich kann …“ aus der Karte; Seite in `src/<kapitel>/<seite>.yaml`, in `chapter.yaml` unter `pages` eintragen, neues Kapitel in `src/app.yaml` unter `chapters`.
2. Seitenaufbau wie oben (Abschnitts-ids), Figuren und Fragenbox von der Vorseite fortsetzen.
3. Übungen aus den Mustern, `examples`, Rückmeldung mit Grund; Daten in `src/data/`.
4. Bilder: Vorlage prüfen, Nachweis in `src/images/`; Komponenten wiederverwenden (`Zykluskalender` bekommt in Welle 2 Hormonkurven).
5. 1 bis 3 ihrer Übungen in `selfAssessment` aufnehmen, wie Skill `lernapps-explainer-self-assessment` sagt (jede Seite des Kapitels mit 2 bis 3 Übungen, die ohne Seite und Bild verständlich sind).
6. `npx vp check --fix`, `npx vp build`, `npx --no -- lernapps check`, Commit.
7. Welle 2 (Kapitel 4, 5): Branch `increment/7-8`.

## Rules learned from mistakes

- Struktur und Funktion zuerst (Nachtrag 7): Zu jedem gezeigten Teil steht im Text, wie es gebaut ist, wozu es dient und warum („weil …, darum …“), bevor eine Übung oder der Einstieg danach fragt. Tabelle Teil | Bau | Funktion | Grund | Stelle | Übung: `.vibe/research/struktur-funktion.md`. Mindestens eine Übung je Seite schließt an einem neuen Fall von Bau auf Funktion (z. B. `hoden-aussen`, `samenleiter-fall`, `eileiter-haerchen`, `muttermund-frueh`). Quellen: familienplanung.de (Prostata macht beweglich, Bläschendrüsen Energie; Kupferspirale schränkt Spermien ein und erschwert die Einnistung).
- Hilfenummern am 2026-12-13 beim Anbieter geprüft: 116 111 (Nummer gegen Kummer, kostenlos, anonym) und 0800 22 55 530 (Hilfe-Telefon Sexueller Missbrauch, kostenfrei, anonym, auch Erwachsene). Zeiten stehen nicht in der App.
- Keine triviale Übung (Nachtrag 4): Mindestens die Hälfte je Seite verlangt Anwenden, Erklären oder Deuten; falsche Antworten sind echte Fehlvorstellungen (z. B. „Größe zeigt, wie weit die Pubertät ist“, „ab 13 ist man in der Pubertät“). Entstanden aus einer trivialen Übung in #407. Fragen stellen Figuren, nie den eigenen Körper.
- Antworten dürfen nicht an der Länge, am Ton oder an der Position erkennbar sein (Nachtrag, Orchestrator): Optionen gleich lang und gleich freundlich, richtige Antwort nicht immer an erster Stelle, nicht immer die längste. Das Skript `props.py` (nicht im Repo) prüft Länge und Position; Stand: richtige Option bei 8 von 24 Einzelauswahlen die längste, Position 0:7, 1:9, 2:6, 3:2.
- Eine Frage, die ein Kind aus dem Seitentitel oder aus der Frage selbst beantwortet, ist trivial: Fall, Beobachtung oder Vorhersage nehmen (Lernenden-Check und Fachprüfer, 2026-12-08).
- Ausblick und Ziel der nächsten Seite wiederholen nicht dieselbe Frage; der Ausblick nennt den Seitentitel.
- YAML: ein Text mit „: “ oder „, “ in einer Flussliste braucht Anführungszeichen; Komponenten-Props dürfen keine importierten Typaliase tragen.
- Tabellen höchstens 3 Spalten und kurze Wörter, sonst läuft die Tabelle bei 360 px über (geprüft mit Playwright, Seitenbreite 360 px).
