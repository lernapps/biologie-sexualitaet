---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks. Never change a key or a value by hand.
# Archetype, null until chosen in Explore. Allowed values: explainer, interactive, quiz.
archetype: explainer
# Current phase. Allowed values: explore, plan, code, commit.
phase: commit
# prePushFailures: failed pre-push runs, written by the hook.
prePushFailures: 2
# failedChecks: failed rules and runs, written by lernapps check and the hooks.
failedChecks: { checks-pass: 8 }
---

# Plan: biologie-sexualitaet, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- `npx --no -- lernapps plan next` prints the task to do now, `plan done` ticks it and prints the next one.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-12-08. Explore, Plan, Code, Commit.*

## Goal

<!-- 1–2 sentences: what learners do, what they learn. -->

## Key decisions

- Archetyp `explainer`: Der Auftrag verlangt einen Explainer im Format 2 (`strand: biologie/mensch`). Lernende lesen Seiten mit Abbildungen und üben dazwischen. `quiz` und `interactive` passen nicht (Erklären vor Üben, kein Spiel). Der Explainer kann Text, Abbildungen, Tabellen, Zeitleiste, Übungen mit Rückmeldung und eigene Vue-Komponenten; er kann kein Spiel, keinen Zeitmesser, keine eigenen Farben und keine Sprachausgabe (hier nicht gewünscht).
- Nur Deutsch, ein Seitenbaum (Regeln 2).
- Keine Fotos von Menschen; wiederkehrende Figuren statt der Lernenden (Regeln 3, 5).
- Bilder (Nachtrag 3, Orchestrator): erst Vorlage suchen (Klexikon, Commons/LadyofHats, Servier, NIH BioArt), Beschriftung deutsch über `labelled-figure`; Fable zeichnet nur Figuren der 6b, Fragenbox, Zykluskalender, Zeitleiste, Hygiene-Szenen ohne gute Vorlage. Die Code-Aufgaben unten, die „Fable“ für Organe, Embryo, Kondom, Pille, Spirale nennen, gelten nur, wenn keine Vorlage passt. Je Bild steht hier unten die Vorlage oder der Grund (Liste folgt nach der Vorlagen-Recherche).
- Bild-Vorlagen geprüft (Vorlagen-Recherche 2026-12-08; Commons-Seiten über WebFetch gelesen, Lizenz auf der Dateiseite vor dem Einbau erneut prüfen; Servier, NIH BioArt, Wellcome wegen 429 noch nicht durchsucht):
  - Figuren der 6b, Fragenbox, Szene Klasse: keine Vorlage möglich (eigene Figuren), Fable zeichnete sie (`figuren.svg`, `szene-klasse.svg`, `fragenbox.svg`; CC BY-SA 4.0, Oliver Jägle).
  - Pubertät (Seite veraenderungen): nur Tabelle, kein Schema. Die einzige Vorlage (`Tanner_scale-female.svg`) zeigt nackte Körper und steht in Commons unter „Child nudity“: nicht verwendet.
  - Weibliche Organe (`weiblich`): Vorlage `Scheme_female_reproductive_system-de-2.svg` (CDC, Mysid, Hic et nunc; gemeinfrei, Klexikon). Bearbeitung: deutscher Text entfernen, Marker und Legende. Vulva (äußere Organe): keine Vorlage gefunden, eine einfache Strichzeichnung zeichnet Fable.
  - Männliche Organe (`maennlich`): Vorlage `Male_anatomy_numbers_1.png` (Tsaitgaist, Sciencia58; CC BY-SA 4.0; nummeriert 1-18; Klexikon), Ausschnitt/Legende nur der Organe der Seite. Ist das Bild zu detailreich, bearbeitet Fable die Vorlage.
  - Zyklus: Komponente `Zykluskalender` zeichnet selbst (Tag für Tag Eizelle und Schleimhaut zusammen zeigt keine Vorlage; `Order_of_changes_in_ovary.svg` (CC BY-SA 3.0) zeigt nur den Eierstock, `Menstrual_Cycle_Diagram.svg` hat Hormonkurven, zu schwer für 5-6).
  - Befruchtung bis Einnistung: Vorlage `Fertilization.jpg` (scientificanimations.com, hochgeladen von Manu5; CC BY-SA 4.0), Stufen über Marker und Legende. Spermien-Mikrofoto `Human sperm under microscope.jpg` (CC0), Seeigel-Bilder (CC BY 4.0).
  - Embryo-/Fötus-Stufen und Größenvergleich: keine Vorlage; Fable zeichnet. Plazenta/Nabelschnur: `Placenta_de.svg` (Gray 1918, gemeinfrei) für die Seite geburt-schutz geprüft.
  - Geburt: `2920_Stages_of_Childbirth-en.svg` (Jmarchn, CC BY-SA 3.0) zeigt Blut und ist eher Klasse 7-8; Geburtsphasen als `ordering` ohne Bild, höchstens die ersten Panels.
  - Verhütung: Kupferspirale (`Multiload-Gynefix-Paragard.jpg`, LeiaWonder, CC BY-SA 4.0, 724 px), Kondom (`Kondom_gruen.jpg`, 298 px, Urheber unbekannt) und Pille (`Antibabypille.jpg`, Lizenz ohne Version) erfüllen Größe oder Lizenz nicht: Fable zeichnet Kondom, Pille und Spirale als einfache Gegenstände. Hygiene-Gegenstände: keine Vorlage, Fable.
- Stand der ersten Runde (Entscheidung des Menschen, 2026-12-12, über den Orchestrator): Die App bleibt zunächst so, wie sie auf `work` steht. Keine Runde 5, kein Merge, keine Veröffentlichung, bis der Orchestrator sich meldet.
- Übungen (Entscheidung des Orchestrators, Weg A, 2026-12-08; der Mensch kann sie ändern): Die Übungen werden tief auf den Maßstab der Runde 4 umgeschrieben statt nur nachgebessert. Maßstab je Seite: mindestens die Hälfte der Übungen im Anforderungsbereich II/III, keine Aufgabe allein durch Raten lösbar, keine Aufgabe ohne die Seite lösbar, gleich lange und gleich klingende Optionen, Lage der richtigen Option gemischt, falsche Optionen sind echte Fehlvorstellungen. Schwache Übungen entfallen (mindestens eine Pflichtübung je Seite bleibt). Dazu neu: Übungskomponente `ZyklusTag`, `generated`-Aufgaben mit Zahlen, Fälle mit Zwei-Fall-Vergleich. Runde 4: beide Prüfer messen je Seite; Seiten, die das Ziel verfehlen, werden mit Grund gemeldet.
- Seiten weiblich/maennlich: gleiche Bildart, gleiche Legendenkategorien (Keimdrüsen, Wege, äußere Organe); zweite Seite endet mit Vergleichstabelle (`table`, `rowHeaders`, Zeilen = Merkmale, höchstens 3 Spalten), neutrale Reihenfolge.

## Notes

Strang `biologie/mensch` (Karte: https://lernapps.net/apps/map/biologie.json, gelesen am 2026-12-08). Welle 1 = Stufe 5-6, 8 Bausteine, alle bisher von keiner App geübt (`practisedBy` leer). Alle Voraussetzungen liegen im Explainer selbst; keine Sammel-Wiederholung nötig.

| Kapitel | Baustein (id) · Karte (Schritt, öffnet) | „Ich kann …“ (Karte) |
|---|---|---|
| 1 Ich werde erwachsen | `pubertaet` (5-6, Schritt 1, öffnet 26) | körperliche und seelische Veränderungen in der Pubertät bei Mädchen und Jungen beschreiben |
| 1 | `hygiene` (Schritt 2, öffnet 6; verlangt pubertaet) | erklären, warum Körperpflege und Hygiene im Alltag und in der Pubertät wichtig sind und wie sie vor Ansteckung schützen |
| 1 | `sexuelle-selbstbestimmung` (Schritt 2, öffnet 0; verlangt pubertaet) | eigene Grenzen benennen, die Grenzen anderer achten und erwünschte Nähe von Übergriffen unterscheiden |
| 2 Geschlechtsorgane und Menstruationszyklus | `geschlechtsorgane` (Schritt 2, öffnet 16; verlangt pubertaet) | Bau und Aufgaben der weiblichen und männlichen Geschlechtsorgane beschreiben |
| 2 | `menstruationszyklus` (Schritt 3, öffnet 2; verlangt geschlechtsorgane) | in Grundzügen erklären, was während eines Menstruationszyklus mit Eizelle und Gebärmutterschleimhaut geschieht |
| 3 Wie ein Kind entsteht | `befruchtung` (Schritt 3, öffnet 13; verlangt geschlechtsorgane) | Eizelle und Spermienzelle vergleichen und beschreiben, wie es zur Befruchtung kommt |
| 3 | `schwangerschaft-und-geburt` (Schritt 4, öffnet 1; verlangt befruchtung) | Entwicklung vom Embryo zum Fötus und die Geburt beschreiben und begründen, wie eine Schwangere ihr Kind vor Gesundheitsrisiken schützt |
| 3 | `verhuetung` (Schritt 4, öffnet 2; verlangt befruchtung) | Methoden der Empfängnisverhütung beschreiben und erklären, warum Kondome auch vor Infektionen schützen |

Reihenfolge der Seiten folgt der Karte (Schritt 1 bis 4) und dem Auftrag.

**Quellen (geöffnet, Stand 2026-12-08; Fakten übernommen, keine Sätze):** BIÖG (früher BZgA): loveline.de (Körper, Menstruation, Fruchtbarkeit, Samenerguss), familienplanung.de (Zyklus, Befruchtung, Schwangerschaftswochen, Geburt, Verhütungsmethoden, Pille danach, Pearl-Index), Kartenset „Facts about Sex“ (https://shop.bioeg.de/pdf/13066030.pdf), Handreichung „herzfroh 2.0“ (https://shop.bioeg.de/pdf/13200000.pdf); pro familia (profamilia.de/fuer-jugendliche); infektionsschutz.de (Händewaschen); § 176 StGB (gesetze-im-internet.de); Nummer gegen Kummer 116 111 und Hilfe-Telefon Sexueller Missbrauch 0800 22 55 530 (Zeiten vor Veröffentlichung noch einmal prüfen). Klexikon/MiniKlexikon sind nach Nachtrag 2 erlaubt (Sätze nur mit Nachweis; noch nicht geöffnet).

**Entscheidungen zu abweichenden Quellen (Vorschlag, zur Bestätigung):** Zyklus „meist 25 bis 35 Tage, bei vielen etwa 4 Wochen“, ohne Median (Quellen: 25-32, 25-35, 21-34). Pubertätsbeginn als Spanne (Mädchen meist 9-14, Jungen meist 10-14), nie „13“. Tampon „alle 4 bis 6 Stunden, spätestens nach 8“. Verhütung ohne Pearl-Index-Zahlen; nur „sehr sicher“/„weniger sicher“ plus Schutz vor Infektionen (nur Kondom). Rezept/Altersgrenzen bei Verhütung: nur „Beratung, Schweigepflicht“. Keine Sexting-Details.

**Ungeprüft:** Eizellgröße und Spermienlänge (keine Quelle gelesen), Einnistungstag, Folsäure/Impfungen, Fruchtwasser, Erdbeere als Größenvergleich (Quelle nennt Weintraube, Aprikose, Honigmelone, Blumenkohl, Mohnsamen), Kaiserschnitt, Sexting, Präventionsbotschaften „Mein Körper gehört mir“, Median 28.

**Bilderliste (Recherche, Metadaten der Dateiseiten laut Wikimedia-API; Bilder noch NICHT gesichtet, Lizenz auf der Dateiseite vor dem Einbau erneut prüfen):**

| Seite | Datei (commons.wikimedia.org/wiki/File:…) | Urheber · Lizenz | Hinweis |
|---|---|---|---|
| befruchtung | Human sperm under microscope.jpg | Prof. Ideal · CC0 | Spermien (Mikrofoto), 8000×6000; Maßstab fehlt, Eignung offen |
| befruchtung | Sea urchin fertilization.jpg | Chiara.gambardella · CC BY 4.0 | Seeigel-Eier befruchtet; nur Ersatz für menschliche Eizelle (Tier, sagen wir im Bildtext) |
| befruchtung | Paracentrotus lividus cleavage stadia.jpg | Laurent Formery u. a. · CC BY 4.0 | Eizelle, 2, 4, 8 Zellen (Seeigel), 1282 px |
| befruchtung | Human Blastocyst (NIH BioArt 209 - 630577).png | NIAID/Ryan Kissinger · gemeinfrei | Schema der Blastozyste |
| schwangerschaft | Poppyseed macro.jpg | Theeprion · CC BY 4.0 | Mohnsamen (Größenvergleich) |
| schwangerschaft | Raspberries (251456599).jpeg | Paul Zucker · CC BY 3.0 | Himbeere |
| schwangerschaft | Lemon Grey 2252546.jpg | ulleo · CC0 | Zitrone |
| schwangerschaft | Cantaloupe cut and whole.jpg | Atomicbre · CC BY 3.0 | Melone (zwei Motive) |
| verhuetung | Plaquettes de pilule.jpg | Ceridwen · CC BY-SA 2.0 fr | Pillenpackungen |
| verhuetung | Condom pack 2 1000pxw.jpg | Anka Grzywacz · CC BY 2.5 pl | nur 1000 px (unter 1200): wahrscheinlich nicht |

**Lücken:** Mikrofoto Eizelle mit Spermien (Säuger/Mensch), Zygote bis Blastozyste als Foto, Embryo/Fötus-Zeichnung, Erdbeere/Orange/Wassermelone als Einzelmotiv, ungeöffnete Kondompackung ≥ 1200 px, Spirale, Hygiene-Gegenstände (Seife, Zahnbürste, Handtuch, Binde, Tampon, Tasse), Hautbakterien (REM), Pubertät (Haar, Haut), Geschlechtsorgane. Wikimedia drosselte (429); Wellcome, CDC, NIH BioArt, Servier, BHL, Klexikon-Bilder sind noch nicht abgefragt. Verworfen: Bilder von Menschen/Körperteilen, „Spermium.png“ (unklare Lizenz), Videos.

**Selbst zeichnen (Fable-Agent, CC BY-SA 4.0, Urheber Oliver Jägle):** Figuren (Gruppe von Jugendlichen), Pubertätsveränderungen als Schema, weibliche und männliche Geschlechtsorgane (Seitenschnitt, schematisch), Zykluskalender mit wachsender Schleimhaut, Zeitleiste Befruchtung bis Geburt, Weg der Spermien/Befruchtung, Verhütungsmethoden am Kalender/an der Zeitleiste, Hygiene-Gegenstände als einfache Icons. Der gemeinsame Körperumriss (#410) bleibt neutral und wird hier höchstens als Bezug genutzt.

**Weg zu jeder Kompetenz und Fehlvorstellung, die die Rückmeldung fängt:**
- `pubertaet`: Figuren zeigen Veränderungen; Lernende ordnen sie Mädchen, Jungen oder beiden zu (Spannen statt feste Zahl). Fängt: „Pubertät beginnt mit 13“, „früh oder spät ist ein Fehler“, „nur Mädchen haben Stimmungsschwankungen“.
- `hygiene`: Was brauche ich wofür? Zuordnen Gegenstand ↔ Zweck; Händewaschen als Weg der Keime. Fängt: „Seife in die Scheide gehört zur Pflege“, „Deo ersetzt Waschen“.
- `sexuelle-selbstbestimmung`: Situationen der Figuren; Lernende entscheiden, ob Nähe erwünscht ist, und wählen Ja, Nein, Hilfe holen. Fängt: „Nein ist unhöflich“, „Verwandte dürfen alles“, „schlechte Geheimnisse muss man behalten“. Hilfe: 116 111.
- `geschlechtsorgane`: beschriften am Schema, Organ ↔ Aufgabe, Weg der Spermien ordnen. Fängt: Vulva/Scheide verwechseln, „Eizellen entstehen jeden Monat neu“.
- `menstruationszyklus`: am Zykluskalender ablesen, Phasen ordnen, Tage bestimmen. Fängt: „Alle haben den Zyklus gleichzeitig“, „Blutung = Verletzung“, „Eisprung genau am Tag 14“.
- `befruchtung`: Eizelle und Spermium vergleichen (Größe, Zahl, Beweglichkeit), Weg ordnen. Fängt: „Küssen macht schwanger“, „viele Spermien befruchten“.
- `schwangerschaft-und-geburt`: Zeitleiste lesen (Größen, Monate), Geburtsphasen ordnen, Schutzmaßnahmen begründen. Fängt: „Das Kind isst mit dem Mund“, „Alkohol in kleinen Mengen ist harmlos“.
- `verhuetung`: Methode ↔ Wirkort am Kalender (Eisprung, Treffen, Einnistung), nur das Kondom schützt auch vor Infektionen. Fängt: „beim ersten Mal nicht“, „die Pille schützt vor Infektionen“, „nur in der Zyklusmitte“.

**Umfang:** drin: 8 Bausteine in 3 Kapiteln, nur Deutsch, Wortgleichungen nicht nötig, Hormone nur als Wort („Botenstoffe“, kein System, #412), kein Zyklus mit Hormonkurven, keine Verhütungsmethoden im Vergleich, keine Infektionen im Einzelnen, keine Vielfalt-Seite (Kapitel 4, 5 = Welle 2); Vielfalt kommt in Welle 1 als Normalität in Figuren und Sprache vor (inter*, trans* nur nebenbei, ohne Wertung). Zahlen: Zyklus 25-35 Tage, Eizelle etwa 0,1-0,2 mm (ungeprüft). Draußen: Meiose/Chromosomen (#404), Immunsystem (#414). Versuche zum Mitmachen: keiner nötig; Händewaschen als Alltagsversuch (Seife, 20 Sekunden) ohne Sicherheitsrisiko.


**Prüfung durch Gegenlesen (2026-12-08, Sub-Agent mit WebFetch, Seiten über eine Zusammenfassung gelesen, nicht im Rohtext):**
- Hilfenummern beim Anbieter bestätigt: Nummer gegen Kummer 116 111 (kostenlos, anonym; Mo-Sa 14-20 Uhr), Hilfe-Telefon Sexueller Missbrauch 0800 22 55 530 (anonym, kostenfrei; Mo, Mi, Fr 9-14 Uhr, Di, Do 15-20 Uhr). Die App nennt nur die Nummern, keine Zeiten.
- Klexikon (Pubertät, Menstruation, Schwangerschaft): stimmt überein: Zeichen der Pubertät (Brüste, Haare, Stimmbruch, Hoden/Penis, Regel), Zyklus „etwa alle vier Wochen“, unregelmäßig am Anfang, Schwangerschaft neun Monate, Embryo erste zwei Monate, Nabelschnur. Weicht ab oder fehlt im Klexikon: Pubertätsalter (Klexikon: „fast nie vor 9“, erste Regel meist 10 bis 16; unsere Spannen 9-14/10-14 stammen aus BIÖG „herzfroh 2.0“ und pro familia), Wachstumsschub/Schweiß/Pickel, 25-35 Tage, Lebensdauer Eizelle und Spermien, 400 000 Eizellen, 40 Wochen, Plazenta, Einnistung nach einer Woche. Diese Zahlen bleiben auf BIÖG-Quellen gestützt; der Fachprüfer klärt sie.
- Eigenschaftsprüfung per Skript (`.vibe` nicht nötig, Skript im Scratchpad): alle Übungen einzeln durchgespielt (Einzel- und Mehrfachauswahl, Zuordnung, Reihenfolge, Zahl): 0 Probleme (genau eine richtige Option, keine doppelten Optionen oder Rückmeldungen, kein Fehlerwert gleich der Antwort). Verzerrung: Am Anfang war die richtige Option bei 21 von 26 Einzelauswahlen die längste; nach dem Angleichen der Optionen noch bei 6 von 26 (mittleres Längenverhältnis 1,0). Position der richtigen Option: 0:8, 1:10, 2:6, 3:2.


**Prüfung der ganzen App (2026-12-08, zwei Sub-Agenten: Lernende 11 Jahre und Fachprüfer Biologie, beide über alle 10 Seiten, dazu der Anspruchsauftrag aus Nachtrag 4). Gefunden und behoben:**
- Ausblick und Ziel der Folgeseite wiederholten dieselbe Frage; jetzt nennt der Ausblick den Seitentitel (alle 9 Übergänge).
- Frau Berg war nicht als Lehrerin eingeführt (jetzt in der App-Einleitung und auf Seite 1); Rollen: Jona und Selin hatten fast immer unrecht, Tarek immer die Opferrolle: verteilt (Mia, Selin, Mias Cousin).
- Begriffe vor der Erklärung: Gebärmutterschleimhaut, Sex, Hormone, Spermium (= Spermienzelle), Menstruationstasse, Kupferspirale, Pille, Hebamme, Mutterpass, Presswehen, Intimbereich, Keime, Hilfe-Telefon: erklärt oder ersetzt. „Tafel“ → „Karten“.
- Fachpunkte: Gewicht 28. Woche 1200 g (nicht 1000 g, familienplanung.de); Zählweise der Schwangerschaftswochen erklärt (ab letzter Regel, Befruchtung etwa Woche 2, Fötus ab 9. Woche nach der Befruchtung ≈ 11. Woche); Brustschwellung bei Jungen „für eine Weile, geht meist von allein weg“; „Drüsen: keine“ aus der Vergleichstabelle gestrichen; Spanne der Jungen-Übung sachlich gefasst; Kupferspirale einheitlich benannt; Apotheke oder Ärztin bei Medikamenten; Eisprung-Tag 14 als Beispiel gekennzeichnet; Zyklus überall „etwa alle 4 Wochen“.
- Bilder: Marker an Organen und Embryo-Stufen entzerrt (Penis, Hoden/Nebenhoden/Hodensack, Einnistung, Embryo-Stufen oberhalb der Kreise); Schleimhaut an Tag 1 dünner gezeichnet.
- Übungen: 17 Einzelauswahlen hatten die richtige Option als längste; Optionen angeglichen (jetzt 8 von 24, mittleres Längenverhältnis 1,0). Triviale Übungen ersetzt: Eisprung bei 32 Tagen Zyklus (number), Tampon über Nacht (Uhrzeit), Sex am Montag und Eisprung am Samstag, Eizellen einer 40-Jährigen, Tarek duscht und riecht trotzdem, Wahr/Falsch jetzt auch mit „stimmt“ („12. Woche, 20 g“); `paare` (Bild ohne Namen) entfernt; pille-eisprung entfernt (Antwort stand in der Frage).
- Nicht behoben, offen für Welle 2 oder den Orchestrator: Reihenfolge-Übungen („ordering+“, warten auf den Ausbau); Hormone nur als Wort; Pille nur in einem Satz erklärt; Tabelle der Pubertätszeichen nennt Wörter vor ihrer Erklärung (Verweis auf das nächste Kapitel); Zeitleiste zeigt für die 40. Woche nur ein Symbol; Marker verdecken in Zeichnungen kleine Teile; Abstand der Schwierigkeit steigt nur wenig (kein seitenübergreifender Fall).
- Funde an der Plattform: `vp dev` lieferte einmal „module is not defined“ (500) (`vp build` und `vp preview` sauber); Wikimedia drosselt (429).


**Messung des Anspruchs der Übungen (Runde 3, 2026-12-08, nach Überarbeitung; zwei Sub-Agenten, Lernende 11 Jahre und Fachprüfer; Verdikte: trivial = fast sicher ohne Seite lösbar, erratbar = mindestens 40 % Treffer durch Ausschluss und Form, Wiedergabe = Seite nötig, nur abfragen, AED = Anwenden, Erklären, Deuten mit Seite). 51 Übungen.**

| Seite | Übungen | Fachprüfer: AED · Wiedergabe+AED | Lernende: AED · Wiedergabe+AED |
|---|---|---|---|
| veraenderungen | 5 | 0 · 1 (20 %) | 0 · 0 (0 %) |
| koerperpflege | 6 | 1 · 3 (50 %) | 1 · 2 (33 %) |
| nein-sagen | 7 | 0 · 0 (0 %) | 0 · 0 (0 %) |
| maennlich | 5 | 0 · 2 (40 %) | 0 · 2 (40 %) |
| weiblich | 4 | 0 · 1 (25 %) | 0 · 2 (50 %) |
| zyklus | 5 | 1 · 3 (60 %) | 0 · 1 (20 %) |
| befruchtung | 5 | 1 · 1 (20 %) | 1 · 2 (40 %) |
| schwangerschaft | 5 | 1 · 4 (80 %) | 0 · 1 (20 %) |
| geburt-schutz | 5 | 0 · 0 (0 %) | 0 · 0 (0 %) |
| verhuetung | 4 | 0 · 2 (50 %) | 0 · 2 (50 %) |
| **Summe** | **51** | trivial 23, erratbar 11, Wiedergabe 13, AED 4 (W+AED 33 %) | trivial 28, erratbar 11, Wiedergabe 10, AED 2 (W+AED 24 %) |

Verlauf: Runde 1 (Fachprüfer) AED 0 % bis 25 % je Seite, etwa 25 % nicht erratbar; Runde 2 (Lernende) 3 von 54 AED, 28 trivial. Das Ziel „keine triviale oder erratbare Übung, mindestens die Hälfte je Seite mehr als Wiedergabe“ ist **nicht erreicht**.
Ursachen laut Prüfern: (1) Fall mit Person ist oft nur Format: Die Behauptung der Figur ist in allen neun Behauptungsfällen falsch, die richtige Option ist die abwägende („normal“, „besprechen“). (2) Länge: richtige Option bei 12 von 28 Einzelauswahlen die längste (43 %), Position C 39 %, B 29 %, D 21 %, A 11 %; absolute Wörter in 35 % der falschen, 11 % der richtigen Optionen. (3) Wortecho zwischen Frage und Option (Schweiß/Schweißdrüsen). (4) Die Regel steht im Aufgabentext (eisprung-32, naechste-blutung, gewicht-faktor). (5) Absurde Distraktoren. Vorschlag in den Berichten: Datenfälle mit Zahlen, die erst die Seite deutet; Grenzfälle; Tabellen; Bildfälle; mehr `number`, Zuordnung ohne Wortecho; eine Übung als Komponente (Regler auf einen Tag stellen).

**Wie die Lernenden üben (Muster aus `lernapps-exercise-patterns`, Biologie):** benennen/zuordnen mit `labelled-figure` und `matching` (Organe, Verhütungsmethode ↔ Wirkung); Reihenfolge mit `ordering` (Zyklustage, Weg der Spermien, Geburtsphasen; „ordering+“ bei Seiten, die vom Ausbau profitieren); Urteilen mit `true-false` und Begründung in der Rückmeldung (Fehlvorstellungen); Ablesen am Zykluskalender und an der Zeitleiste (Größen, Monate); Fälle der Figuren mit `single-choice` (Ja, Nein, Hilfe holen: erwünschte Nähe oder Übergriff); `number` für Zyklus- und Schwangerschaftsrechnungen (Tage, Wochen). Keine Übung fragt nach dem eigenen Körper, eigenen Erfahrungen oder Gefühlen; immer die Figuren.


### Messung Runde 4 (nach der tiefen Umschreibung, Weg A)

Zwei Prüfer, 48 Übungen, Prüfauftrag „Anspruch der Übungen“ wörtlich. Zahlen je Seite: Übungen / mehr als Wiedergabe (Lernende, streng gezählt; Fachprüfer, nominell) / durch Raten lösbar (Lernende) / ohne Seite lösbar (Lernende):

| Seite | Übungen | Lernende: mehr als Wiedergabe | Fachprüfer: nominell II/III | erratbar | ohne Seite |
|---|---|---|---|---|---|
| veraenderungen | 4 | 2 (50 %) | 3 (75 %) | 3 | 4 |
| koerperpflege | 5 | 2 (40 %) | 3 (60 %) | 3 | 4 |
| nein-sagen | 5 | 5 (100 %) | 5 (100 %) | 5 | 5 |
| maennlich | 5 | 2 (40 %) | 2 (40 %) | 0 | 0 |
| weiblich | 5 | 1 (20 %) | 1 (20 %) | 3 | 3 |
| zyklus | 6 | 3 (50 %) | 5 (83 %) | 5 | 5 |
| befruchtung | 4 | 1 (25 %) | 1 (25 %) | 3 | 3 |
| schwangerschaft | 5 | 2 (40 %) | 2 (40 %) | 4 | 4 |
| geburt-schutz | 5 | 2 (40 %) | 3 (60 %) | 4 | 4 |
| verhuetung | 4 | 1 (25 %) | 2 (50 %) | 2 | 2 |
| gesamt | 48 | 21 (44 %) | 27 (56 %) | 32 (67 %) | 34 (71 %) |

Ziel (mindestens die Hälfte je Seite mehr als Wiedergabe, keine erratbar, keine ohne Seite lösbar) verfehlt: alle Seiten außer in Teilen veraenderungen und zyklus. Als wirklich nicht trivial gelten beide Prüfern etwa 7 bis 15 von 48 (z. B. samenleiter-fall, zwei-faelle, zunahme-pro-woche, tampon-wechsel, eisprung-tag, fall-erstes-mal, hoden-aussen).

Ursachen (beide Prüfer): (1) Behauptungsmuster: in 9 bis 11 Übungen irrt, wer im Fragetext etwas behauptet (Mia, Selin „hat gehört“, Cousine, Lehrerin), die richtige Option widerspricht; (2) die richtige Option ist in 13 von 21 Einzelfragen die längste oder gleich lang wie die längste, trägt ein Wort aus der Frage oder ist als Einzige vorsichtig formuliert; (3) das Kriterium steht im Fragetext („Lass los“, „seit Wochen“, „rechten Eierstock“); (4) Reihenfolge- und Zuordnungsübungen sind Wiedergabe mit Wortankern; (5) Probieren wird belohnt: nach jeder falschen Wahl nennt die App alle Gründe.

Behoben nach der Messung: Fachangaben (Pubertät Mädchen meist 8 bis 14, Jungen 10 bis 14, später möglich, Ärztin bei Sorgen; Brustschwellung „bei vielen Jungen“, oft nach Monaten; Beratung „in der Regel“ vertraulich, bei Gefahr darf sie Hilfe holen; Schutzalter-Fall Jana 22; Selin 12; Zyklus-Tage 15 bis 28 für „Schleimhaut dick“; Tampon-Beispielzahl 13; Hinweis „Mehrere Antworten sind richtig“).

Quellenlage Schweigepflicht-Ausnahme: § 4 KKG nur über buzer.de vom Fachprüfer geöffnet (Berufsgeheimnisträger „dürfen“ das Jugendamt informieren, Absatz 3, Befugnis, keine Pflicht); gesetze-im-internet.de lieferte 503. Als Quelle nicht eigenhändig geprüft.


Quellen Nachtrag 7 (geöffnet über Sub-Agent, 2026-12-08): familienplanung.de „Kupferspirale“ (Spermien „in ihrer Beweglichkeit und Befruchtungsfähigkeit eingeschränkt“; Einnistung einer befruchteten Eizelle nicht möglich), „Männliche Geschlechtsorgane“ (Bläschendrüse: Sekret „versorgt die Spermien mit Energie“; Prostata: Sekret „sorgt für die Beweglichkeit der Spermien“). Fruchtzucker dort nicht genannt, darum in der App nicht erwähnt.

## Explore

<!--
- Find out what the app teaches, for whom, how much and how it looks. Ask; write no code, run no `create`.
- An answer counts only in the creator's words under "Answers". At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [x] Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live: at
      their own address, free and public, and once listed as a copy on lernapps.net. Say that the technical part
      (GitHub) comes at the end and that you do it.
- [x] Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] Load skill `lernapps-map-assignment` and read the learning map of the subject as it says. The creator brings
      the content themselves (material, a word list, the pages): note under "Notes" which competencies of the map it
      covers. Else write the skill's assignment, with its story; the creator's yes answers the topics Content and
      Amount. A subject without a map: skip this task and say so.
- [x] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says: read the README of each archetype in question, then tell the
      creator in plain words what the chosen one can and cannot do. Write the archetype and its reason under "Key
      decisions".
- [x] Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [x] Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [x] Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [x] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [x] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [x] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.
      Creator: Orchestrator: Ja, weiter so. 1) Zyklus 'meist etwa 4 Wochen, oft 25 bis 35 Tage; in der Pubertät oft unregelmäßig, das ist normal'; Pubertät nur als Spanne. 2) Verhütung ohne Pearl-Index, nur 'sehr sicher/weniger sicher', nur Kondom schützt auch vor Infektionen; keine Rezept-/Altersregeln, nur Beratung mit Schweigepflicht; kein Sexting. 3) Nur belegte Größenvergleiche, Erdbeere fällt weg. 4) Vielfalt selbstverständlich in Figuren und Sprache, keine eigene Seite. a) Mikrofotos von Zellen erlaubt; Seeigel mit Bildtext 'Seeigel, bei Menschen läuft es ähnlich ab'. b) Kein Ultraschall, keine Fötusfotos, nur Zeichnungen. c) 'Hormone' einmal als 'Botenstoffe im Blut', keine Kurven. Zeichnungen im Stil des Körperumrisses (neutral, ohne Gesichter/Kleidung); Hygiene-Gegenstände, Kondom, Spirale als Zeichnung (Fable); kein Körpergewicht, BMI, Diät, keine Aussagen über normale Körper. Wikimedia mit eigenem User-Agent, eine Anfrage nach der anderen, Special:FilePath?width=1200; Klexikon prüfen (Pubertät, Menstruation, Schwangerschaft). Ungeprüftes prüft der Fachprüfer vor Veröffentlichen; Hilfenummern und Zeiten direkt vor dem PR beim Anbieter prüfen. Schutzbotschaft mit Fachstelle belegen (BIÖG, pro familia, Nummer gegen Kummer).

### Answers

<!-- The interview: per topic the creator's answer, in their words. Keep the topics. -->

<!-- Die Antworten kommen aus dem Auftrag (.epic/auftrag.md = Issue lernapps/apps#413) und den Regeln (.epic/regeln.md). Der Orchestrator ist hier der Auftraggeber. -->

- Goal: Orchestrator (Auftrag): „Ich verstehe, wie sich mein Körper in der Pubertät verändert, wie ein Kind entsteht und wie Verhütung und Schutz vor Infektionen funktionieren, und ich weiß, dass ich über meinen Körper selbst bestimme und dass sexuelle Vielfalt zum Leben gehört.“ Welle 1 (Klasse 5-6): Kapitel 1 bis 3.
- Learners: Orchestrator (Auftrag): Biologie, Klasse 5-6 (Welle 1); Welle 2 (Klasse 7-8) kommt später als Inkrement.
- Model and focus: Orchestrator (Regeln): Explainer im Format 2, Strang `biologie/mensch`; Schwerpunkt Beobachten, schematische Bilder, Bewerten am Fall; Folgekapitel greifen die Bilder auf (Zykluskalender, Zeitleiste).
- Hurdles: Orchestrator (Regeln 3, 4): Rückmeldung nennt typische Fehlvorstellungen; Fragenbox mit Fragen, die Kinder nicht laut stellen.
- Content: Orchestrator (Regeln 5): aus Lernlandkarte, KMK 2024 und zuverlässigen Quellen (BZgA/BIÖG, RKI …) mit Link; keine eigenen Materialien des Auftraggebers.
- Amount: Orchestrator (Auftrag): Kapitel 1-3, 8 Bausteine (pubertaet, hygiene, sexuelle-selbstbestimmung, geschlechtsorgane, menstruationszyklus, befruchtung, schwangerschaft-und-geburt, verhuetung).
- Languages: Orchestrator (Regeln 2): nur Deutsch, ein Seitenbaum, einfache Sprache (ISO 24495), „du“.
- Look and feel: fixed by the archetype (Runtime-Aussehen). Orchestrator (Regeln 3): sachlich und behutsam, ruhig wie ein Arbeitsblatt, schematische Abbildungen, wiederkehrende Figuren statt der Lernenden; Hellmodus und Dunkelmodus der Runtime.
- Terms: Orchestrator (Regeln 2, Auftrag): Fachbegriffe wie KMK 2024; Fragenbox, Zykluskalender, Zeitleiste; Vermutung, Variable, Kontrolle, Ergebnis.
- Finding the app: Orchestrator (Auftrag, ungeprüft; für den Eintrag später): Pubertät, Aufklärung, Menstruation, Verhütung, Schwangerschaft, Biologie Klasse 5, 6.

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read. After the yes you work on your own.
-->

### Tasks

- [x] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [x] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [x] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [x] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [x] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Orchestrator: Ja, mit einer Änderung bei den Bildern (Nachtrag 3): Für Geschlechtsorgane, Befruchtung, Embryo-Stufen, Kondom, Pille und Spirale zuerst fertige, sachliche, frei lizenzierte Schemata suchen (Klexikon, Commons/LadyofHats, Servier); deutsche Beschriftung über labelled-figure. Fable zeichnet nur, was es nicht gibt: Figuren der 6b, Fragenbox, Zykluskalender, Zeitleiste, Hygiene-Szenen ohne gute Vorlage. Bild-Aufgaben im Plan mit plan add nachtragen; unter Key decisions je Bild Vorlage oder Grund für die Zeichnung. 1) Musterseite ist veraenderungen, danach der Zykluskalender als erste Komponente. 2) Zwei Seiten weiblich und maennlich mit gleichem Aufbau, gleicher Bildart und gleichen Legendenkategorien (Keimdrüsen, Wege, äußere Organe); zweite Seite endet mit kurzer Vergleichstabelle (table, rowHeaders, Zeilen = Merkmale, höchstens 3 Spalten), neutrale Reihenfolge. Sonst wie geplant.

### Content method

<!-- Der Inhalt unten wird in Code zum Inhaltsführer `.agents/skills/app-content/SKILL.md`. -->

**Geschichte und Figuren.** Klasse 6b hat eine **Fragenbox**. Frau Berg (Biologielehrerin) zieht pro Stunde eine Frage; jede Seite beantwortet eine Frage und endet mit der nächsten („Ausblick“). Figuren, einmal festgelegt und auf jeder Seite gleich: **Jona** (12, kurze dunkle Haare), **Selin** (11, lange Haare mit Haarband), **Mia** (12, Zöpfe), **Tarek** (11, Brille), **Frau Berg** (Lehrerin, graue Haare). Unterschiedliche Herkunft ist im Namen und in den Hauttönen sichtbar, nie Thema. Zeichenstil nach `story-characters.svg`, neutral, ohne Kleidung, die Körper zeigt. Keine Foto-Menschen. Eine Szene je Seite; Pubertät und Organe zeigen eigene Schema-Bilder (nicht die Figuren nackt, nicht den gemeinsamen Umriss). Jede Übung nennt die Figuren, nie „du“ mit eigenem Körper: Fragen wie „Was kann Selin tun?“ statt „Was machst du?“. Vielfalt ist selbstverständlich in Figuren und Sprache (Familien, Formen und Zeitpunkte der Pubertät, inter*/trans* nur nebenbei, ohne Wertung).

**Seiten (10).** Aufbau jeder Seite nach der Musterseite von #410: Ziel mit einer Frage (aus der Fragenbox), Einstieg zum Beobachten, Erklärung mit Bild, Legende, Definition, Tabelle; **Merke** (Fehlvorstellung benennen); 4 bis 6 Übungen mit einem Fall als letzter Anwendung; Ausblick als Brücke. Höchstens 350 Wörter Lesetext. Hohe Bilder höchstens 70vh. Abschnitts-ids überall gleich: `ziel`, `einstieg`, `erklaerung`, `merke`, `uebung`, `ausblick`.

| Kap. | Seite (Datei) | Baustein | Frage der Box · Einstieg | Übungen (Muster) |
|---|---|---|---|---|
| 1 | `werden-erwachsen/veraenderungen` | pubertaet | „Warum bin ich plötzlich so müde und gereizt?“ · Gruppenbild: wer ist wie weit? | `matching` Veränderung ↔ Mädchen/Jungen/beide; `true-false` „13 ist normal“-Fehlvorstellung (Spanne); `single-choice` seelische Veränderung; `multiple-choice` Fall Tarek wächst später; `ordering` nein (Reihenfolge ist individuell) |
| 1 | `werden-erwachsen/koerperpflege` | hygiene | „Muss ich jetzt jeden Tag duschen?“ · Gegenstände-Tafel | `matching` Gegenstand ↔ Zweck; `single-choice` Händewaschen (20 s, Seife); `true-false` „in die Scheide gehört Seife“ (Falschvorstellung); `ordering` Händewaschen in 4 Schritten (ordering+); Fall Selin: Tampon-Wechsel nach 4-6 h |
| 1 | `werden-erwachsen/nein-sagen` | sexuelle-selbstbestimmung | „Darf ich Nein sagen, auch zu Verwandten?“ · Szene: Mia mag eine Umarmung nicht | `single-choice` Situationen (erwünscht/Übergriff); `true-false` „gute/schlechte Geheimnisse“; `multiple-choice` „Was kann Tarek tun?“ (Nein sagen, weggehen, erzählen, Hilfe 116 111); Fall; kein Aufsatz, keine Frage zu eigenen Erlebnissen |
| 2 | `geschlechtsorgane/weiblich` | geschlechtsorgane | „Wie sieht es in mir drinnen aus?“ (Frau Berg zeigt das Schema) | `matching` pairsFrom material (Marker ↔ Name, `legend: false`); Organ ↔ Aufgabe; `single-choice` Vulva/Scheide; `true-false` Eizellen entstehen nicht jeden Monat neu; Fall |
| 2 | `geschlechtsorgane/maennlich` | geschlechtsorgane | „Warum hängen die Hoden außen?“ | `matching` pairsFrom material; `ordering` Weg der Spermien (Hoden, Nebenhoden, Samenleiter, Harn-Samen-Röhre; ordering+); `single-choice` Hoden kühl (Temperatur); `true-false` „Penisgröße“ nur als „es gibt keine Norm“ |
| 2 | `geschlechtsorgane/zyklus` | menstruationszyklus | „Was ist die Periode, und ist Bluten schlimm?“ · Zykluskalender (Komponente, Tagesregler) | `ordering` vier Phasen (ordering+, Kreislauf); `number` Tage bis zum Eisprung (Toleranz); `true-false` „alle gleichzeitig“, „Zyklus Tag 14“; `single-choice` ablesen am Kalender (Schleimhaut dick/dünn); Fall Mia: unregelmäßig (normal, ärztlicher Rat wann) |
| 3 | `kind-entsteht/befruchtung` | befruchtung | „Wie kommt das Baby in den Bauch?“ · Mikrofotos Spermien und Seeigel-Eizelle | `matching` Eizelle ↔ Spermium (Größe, Zahl, Beweglichkeit); `ordering` Weg: Eisprung, Eileiter, Befruchtung, Einnistung (ordering+); `true-false` „Küssen macht schwanger“; `single-choice` wo geschieht es (Eileiter); Zwillinge |
| 3 | `kind-entsteht/schwangerschaft` | schwangerschaft-und-geburt | „Wie groß ist das Baby nach 3 Monaten?“ · Zeitleiste (Komponente, Monatsregler; Mohnsamen, Weintraube, Aprikose, Melone, Blumenkohl) | `number` Größenvergleich/Monate; `matching` Monat ↔ Vergleich; `single-choice` Versorgung (Plazenta, Nabelschnur); `true-false` „das Kind isst mit dem Mund“ |
| 3 | `kind-entsteht/geburt-schutz` | schwangerschaft-und-geburt | „Warum darf Selins Tante keinen Alkohol trinken?“ | `ordering` Geburt: Wehen, Eröffnung, Austreibung, Nachgeburt (ordering+); `multiple-choice` Schutz (kein Alkohol, kein Rauch, Vorsorge, Medikamente nur nach Rücksprache); Fall begründen: Fakt oder Wertung; kein Fötus-Foto |
| 3 | `kind-entsteht/verhuetung` | verhuetung | „Wie verhindert man, dass ein Kind entsteht?“ · Zykluskalender und Zeitleiste | `matching` Methode ↔ Wirkort (Eisprung, Treffen, Einnistung); `single-choice` „nur das Kondom schützt auch vor Infektionen“ (begründet am Weg der Keime); `true-false` „beim ersten Mal nicht“, „Pille schützt vor Infektionen“; Fall; Hinweis Beratung (pro familia, Schweigepflicht); keine Pearl-Zahlen |

Zwei kleine Brückenfragen im `ausblick` (nicht in den Karten): Seite 1 → 2 → … in der Reihenfolge der Tabelle. Chapter 1 endet mit einem Rückblick (`summary`).

**Engagement je Seite (Öffnung · Wechsel · Belohnung · Geschichte).**
- `veraenderungen`: Öffnung: Gruppenbild, Lernende sortieren drei Veränderungen („wer ist schon wie weit?“) mit Begründung · Wechsel: schauen, sortieren, lesen, Fall · Belohnung: „Ich kann erklären, warum alle in einer Klasse verschieden weit sind“ · Geschichte: Jona zieht die erste Frage aus der Fragenbox.
- `koerperpflege`: Öffnung: Tafel mit Gegenständen, was gehört zu welcher Stelle? · Wechsel: zuordnen, Reihenfolge, Fall · Belohnung: eigene Pflege-Liste für Selin (Figur) · Geschichte: Tarek fragt nach dem Duschen, Frau Berg zeigt Händewaschen.
- `nein-sagen`: Öffnung: Szene Mia, drei Reaktionen zur Wahl · Wechsel: lesen, urteilen, Fall · Belohnung: Satzbausteine „Nein“, „Stopp“, „Ich hole Hilfe“ · Geschichte: Mia hat die Frage gestellt, die sich niemand traut.
- `weiblich`: Öffnung: Schema mit Markern, rate welcher Marker ein Organ ist (nur zum Hinschauen, nicht bewertet) · Wechsel: Legende, Tabelle, beschriften · Belohnung: alle Marker richtig benannt · Geschichte: Frau Berg hängt das Schema an die Tafel.
- `maennlich`: Öffnung: Schema, Weg der Spermien als Pfeile · Wechsel: Pfeile folgen, ordnen, Fall · Belohnung: Weg beschreibbar · Geschichte: Tareks Frage zu den Hoden.
- `zyklus`: Öffnung: Zykluskalender, Regler ziehen und beobachten · Wechsel: Regler, Phasen, ordnen, ablesen · Belohnung: Kalender eines Monats lesen · Geschichte: Mias Frage zur Periode, Selin trägt einen Monat ein.
- `befruchtung`: Öffnung: Mikrofoto, was ist größer? · Wechsel: schauen, vergleichen, ordnen · Belohnung: Weg vom Eisprung bis zur Einnistung · Geschichte: die Frage „Wie kommt das Baby in den Bauch?“.
- `schwangerschaft`: Öffnung: Größenvergleich schätzen (Mohnsamen oder Melone?) · Wechsel: Regler, Tabelle, zuordnen · Belohnung: Zeitleiste ausgefüllt · Geschichte: Selins Tante ist schwanger.
- `geburt-schutz`: Öffnung: Fall Selins Tante: Was darf sie nicht? · Wechsel: lesen, urteilen, ordnen · Belohnung: begründetes Urteil (Fakt oder Wertung) · Geschichte: Selin erzählt, wie sie sich schützt.
- `verhuetung`: Öffnung: Zeitleiste und Kalender: Wo greift was ein? · Wechsel: zuordnen, urteilen, Fall · Belohnung: Kapitelrückblick, Ausblick auf Welle 2 · Geschichte: letzte Frage der Box, Beratung als Hilfe.

**Muster (Typen) und Rückmeldung.** Jede falsche Option hat ein eigenes `info`, jede Frage `explanation` (Gründe, nicht „Falsch“). Typische Fehlvorstellungen siehe Notes. `ordering+`: auf allen Seiten mit `ordering` markiert (Zyklus, Spermienweg, Befruchtungsweg, Händewaschen, Geburt); bis zur Version nutzen wir das heutige `ordering`. Prüfen über Eigenschaften: ein Skript probiert pro Übung alle Antworten, jede aus der richtigen abgeleitete falsche muss scheitern; Beispiele `accepted`/`rejected`.

**Daten.** `src/data/organe.yaml` (Organ, Aufgabe, Lage; je Geschlechtsorgan einmal), `src/data/verhuetung.yaml` (Methode, Wirkort, Schutz vor Infektionen ja/nein, Anwendung), `src/data/schwangerschaft.yaml` (Monat/Woche, Größenvergleich, Länge, Gewicht, mit Quelle).

**Komponenten (nur wo kein Block passt; `prefer-built-in-block`):**
1. `Zykluskalender` (Seite Zyklus, wiederverwendet bei Verhütung): Regler 1-28; zeigt Eizelle im Eierstock und Dicke der Gebärmutterschleimhaut (Schema, Text als Props); Tage mit Blutung und Eisprung markiert nicht nur durch Farbe. Zeigt, was `labelled-figure` (statisch) nicht zeigt: den Verlauf. Nojs: Tabelle der vier Phasen. Kann nicht: Hormone, Prognosen für eigene Zyklen.
2. `Zeitleiste` für Schwangerschaft (Monatsregler 1-9, Größenvergleich als Zeichnung, `timeline` kennt nur Jahreszahlen). Nojs: Tabelle. Kann nicht: Fötus als Foto, 3D (nicht nötig, siehe unten).
Beide ≤ 20 kB gzip, nur `vue` und Runtime, Test je Komponente, Dark Mode, 360 px.

**Bilder.** Selbst gezeichnet (Fable-Agent, CC BY-SA 4.0, Oliver Jägle, kein Text im SVG, 35 Einheiten frei unten rechts): Szenen mit den Figuren (je Seite), Schema Pubertät (zwei neutrale Figuren, Markierungen), Gegenstände Hygiene, Organe weiblich/männlich (Seitenschnitt, Marker), Phasen des Zyklus, Embryo/Fötus (Zeichnung, 6 Stufen), Befruchtungsweg, Kondom, Pille, Spirale (Gegenstand). Gemeinsamer Körperumriss (#410) bleibt neutral und wird nur als Bezug gebraucht. Fremde Bilder (Commons, Klexikon) nach Recherche, Nachweis in `src/images/` und `medien/`. Seeigel-Bilder im Bildtext: „Seeigel, bei Menschen läuft es ähnlich ab“. Kein Ultraschall, kein Fötusfoto, kein Foto eines Menschen. 3D: nicht nötig (keine Seite braucht echten Raum); keine Meldung an den Orchestrator.

**Zahlen und Sprache.** Zyklus „meist etwa 4 Wochen, oft 25 bis 35 Tage; in der Pubertät oft unregelmäßig, das ist normal“; Pubertät nur als Spanne; Einheiten mit Leerzeichen (0,1 mm), Dezimalkomma; „Hormone“ einmal als „Botenstoffe im Blut“; kein Gewicht, BMI, keine Diät, keine Aussagen über „normale“ Körper. Hilfe: Nummer gegen Kummer 116 111 (Zeiten vor PR beim Anbieter prüfen), Hilfe-Telefon Sexueller Missbrauch 0800 22 55 530. Schutzbotschaft („Mein Körper gehört mir“, Nein sagen, Hilfe holen, Geheimnisse, die schlecht fühlen, darf man erzählen) mit Fachstelle belegen (BIÖG, pro familia, Nummer gegen Kummer).

**Später (Welle 2):** Kapitel 4 und 5 (Hormonkurven im Zykluskalender, Vergleichstabelle, Infektionen, Vielfalt, Schwangerschaftsabbruch) als `increment/7-8`; der Inhaltsführer sagt, wo Zykluskalender und Daten liegen.
<!-- An explainer: per figure, model and component its learning action in two to four sentences
(`explainer-representation-explained`); per page its prerequisites the app does not practise, and which get a recap
page, which a link. -->

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
- What you cannot decide: choose, write it under "Key decisions" with "(guess)", go on.
- The creator asks for a change: say your reading in one sentence first, then change every place it holds for
  (`feedback-applied-everywhere`).
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-explainer`.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool:
      `.agents/skills/lernapps-explainer/references/blocks.md` and
      `.agents/skills/lernapps-explainer/references/exercises.md`. A foreign language: also
      `references/language-tasks.md` in the same folder. A component in the plan: also `references/components.md`.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Zeichnungen Satz 1 durch einen Fable-Agenten (Auftrag mit Zweck, Alter, viewBox, Farben, Legende, kein Text im SVG, Lizenz): Figuren Jona, Selin, Mia, Tarek, Frau Berg (Szene für Seite 1), Schema Pubertät. Ergebnis bei 360 und 1280 px prüfen, nachbessern lassen. Dann die Musterseite werden-erwachsen/veraenderungen mit Ziel, Einstieg, Erklärung, Merke, 5 Übungen mit Fall, Ausblick bauen; Nachweis in src/images/, Glossar, Quellen, LICENSE und LICENSE-CONTENT.md, README. Dann npx vp build.
- [x] Vorlagen für Schemata prüfen (Ergebnis des Vorlagen-Agenten; Klexikon, LadyofHats, Servier, NIH BioArt) und je Bild unter Key decisions notieren: genommene Vorlage (Urheber, Lizenz, Bearbeitung) oder Grund für eine Zeichnung durch Fable; deutsche Beschriftung über Marker und Legende; Bearbeitung nachweisen.
<!-- tasks: pattern (2 added): the one page or screen that is the pattern for the others -->
- [x] **Checkpoint:** the pattern page. Load skill `lernapps-learner-check` and do its learner check on the page. Fix
      what it finds. Then show the creator the page and ask whether the others may follow it. Stop and wait. A
      change: change the pattern first.
      Creator: Orchestrator: Ja, die anderen Seiten folgen dem Muster. Vorher drei Änderungen an der Musterseite, die für alle Folgeseiten gelten: 1) Tabelle ausgewogen: ergänze 'Hoden und Penis wachsen' (Mädchen nein, Jungen ja) und 'erster Samenerguss' (Mädchen nein, Jungen ja), beides in einem Satz im Absatz 'Warum ist das so?' erklären (mehr im nächsten Kapitel); Brüste bleibt; Fachprüfer prüft 'Jungen: meist nein' (vorübergehende Brustschwellung: 'manchmal, geht meist wieder weg'). 2) Fälle Lara und Tarek sind erratbar: Ablenker gleich lang und gleich freundlich im Ton, aber fachlich falsch (z. B. 'Das kommt vom Essen, sie sollte weniger essen' mit Rückmeldung, dass Essen den Beginn nicht steuert; 'Das kommt vom vielen Handy, nicht von der Pubertät'); Regel gleiche Länge und gleicher Ton bei allen Auswahlfragen der App prüfen. 3) Hinweise von lernapps check (erratbare Auswahl, Wortzahl) schon auf dieser Seite angehen, z. B. matching mit mehr Optionen als Einträgen, kürzere Rückmeldungen. Danach weiterbauen; Zwischenbericht erst wieder beim Zykluskalender (Screenshot 360 px).
- [x] Kapitel 1 fertig: Seiten koerperpflege und nein-sagen (Zeichnungen Hygiene-Gegenstände und Szenen durch Fable-Agent); Schutzbotschaft mit Fachstelle belegen; Kapitelrückblick.
- [x] Kapitel 2: Daten organe.yaml; Zeichnungen Organe weiblich und männlich (Fable, Seitenschnitt, Marker); Seiten weiblich und maennlich mit labelled-figure (legend false in Übungen), ordering Weg der Spermien (ordering+).
- [x] Komponente Zykluskalender (Test, nojs, Zeichnung im Komponente-Code, 20 kB) und Seite zyklus mit ordering der Phasen (ordering+); Prüfskript aller Antworten.
- [x] Kapitel 3: Daten schwangerschaft.yaml und verhuetung.yaml; Bilder Befruchtung (Mikrofotos Commons mit Nachweis, Seeigel-Bildtext), Seite befruchtung (ordering+); Embryo-Zeichnungen (Fable).
- [x] Komponente Schwangerschafts-Zeitleiste (Monatsregler, Test, nojs) und Seiten schwangerschaft und geburt-schutz (ordering+ bei Geburt); Kondom, Pille, Spirale als Zeichnung (Fable) und Seite verhuetung.
- [x] Medienübersicht, Glossar, Quellenliste in app.yaml, Hilfenummern bei Nummer gegen Kummer und Hilfe-Telefon auf den Seiten der Anbieter prüfen, Klexikon (Pubertät, Menstruation, Schwangerschaft) gegenlesen; Prüfen über Eigenschaften per Skript für alle Übungen.
- [x] Zwei Prüfer starten (Lernende 11 Jahre; Fachprüfer Biologie), beide über die Musterseite und die ganze App; Funde und Änderungen im PR; ungeprüfte Fakten mit Quelle klären.
<!-- tasks: pages (7 added): the other pages or screens, after the pattern -->
- [x] Update the content guide so that it describes the app as built (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [x] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds and write under "Notes" what you
      fixed.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [x] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [x] Load skill `lernapps-github`. Set up the repository and Pages as it says. Ask for the repository's name and
      every click only the creator can make, in one message.
- [x] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [x] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
      Creator: Mensch (über Orchestrator): Ja, veröffentlichen als erste Version, Feedback danach
- [x] (skipped: Merge nach main macht der Orchestrator nach dem Ja des Menschen, nicht diese Session) Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: `work` into `main` as one squash commit,
      the run of `Pages` watched to its end.
- [x] (skipped: Deploy-Adresse liefert der Orchestrator nach dem Merge) Open the address the job `deploy` printed and confirm that the app shows. Never use a derived address.
- [x] Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [x] Fill the retrospective.
- [ ] Commit this plan on `main` and push it: the listing check and the review read it there.
- [ ] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

<!-- YAML valid against the entry schema the listing skill names. Only known values, never invented. -->

```yaml
# yaml-language-server: $schema=https://lernapps.net/apps/schemas/entry.v1.schema.json
title: Pubertät, Sexualität und Fortpflanzung
subject: biologie
strand: biologie/mensch
grades: [5, 6]
summary: >-
  Die Klasse 6b hat eine Fragenbox. Mit Jona, Selin, Mia und Tarek lernst du, was in der Pubertät passiert, wie du
  deinen Körper pflegst und dass du über ihn selbst bestimmst. Du siehst Bilder der Geschlechtsorgane, schiebst den
  Regler durch den Zyklus und die Schwangerschaft und löst Aufgaben mit Rückmeldung.
url: https://lernapps.net/biologie-sexualitaet/   # UNGEPRÜFT: die Adresse, die der Job deploy meldet, einsetzen
keywords: [Pubertät, Aufklärung, Menstruation, Verhütung, Schwangerschaft, Geschlechtsorgane, Biologie Klasse 5, Biologie Klasse 6]
creator: { name: "Oliver Jägle" }
source: https://github.com/lernapps/biologie-sexualitaet
commit: "0000000000000000000000000000000000000000"   # nach dem Merge: git rev-parse HEAD von main, 40 Zeichen
fitness:
  account: false
  install: false
  storage: device
  thirdParty: none
  checked: false
```

Dieselbe Datei liegt unter `.vibe/listing/biologie-sexualitaet.yaml`. Offen bis zum Merge: `url` (die Adresse, die der Job `deploy` meldet) und die volle `commit`-Id. Fachliche Angaben `limits` entfallen (die App hält WCAG 2.1 AA und 360 px).

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

Commit. Checkpoints passed: Recherche, Plan, Musterseite, Veröffentlichen (Ja des Menschen, erste Version ohne Runde 5, Feedback nach der Veröffentlichung). Nicht erledigt von mir und beim Orchestrator: Merge nach `main`, Deploy, Katalogeintrag, Issue schließen.

### Creator turns after the plan

Direkte Nachrichten des Menschen an mich: keine; alles lief über den Orchestrator. Eingriffe des Menschen über den Orchestrator nach der Plan-Bestätigung: mehr als 3 (Ziel verfehlt): Klexikon als Quelle, Vorrang freier Bilder vor neuen Zeichnungen, Anspruch der Übungen (keine trivialen Übungen), 3D-Modelle und neue Tooling-Version, Struktur und Funktion vor den Übungen (Nachtrag 7), Entscheidung für Weg A (Übungen tief umschreiben), Veröffentlichung als erste Version ohne Runde 5, Anhebung auf Tooling 0.26.1.

### Where I had to guess

- Erst eigene Zeichnungen gebaut, dann Vorlagen nach Nachtrag 3 geprüft: Organbilder als Bearbeitung der Vorlagen, Rest eigene Zeichnung (Guess: nur wo keine gute Vorlage passte).
- Der Name der Urheberin/des Urhebers in `licence`/`author` und in der LICENSE stammt aus dem Auftrag.
- Pubertätsspanne Mädchen 8 bis 14, Jungen 10 bis 14: pro familia (10 bis 16), AOK, MSD und BIÖG-Heft nennen leicht verschiedene Zahlen; die Mitte ist meine Wahl.
- Schweigepflicht der Beratung: „in der Regel vertraulich, bei Gefahr darf sie Hilfe holen“; § 4 KKG habe ich selbst nicht geöffnet (503), nur ein Prüfer über buzer.de.
- Seitenfolge in Kapitel 2 alphabetisch (männlich, weiblich, Zyklus) und Größenvergleiche der Zeitleiste (Frucht-Reihe) nach den Angaben im Plan.
- Die Anzahl der Übungen je Seite (4 bis 6) und die vier Aufgaben der Komponente `ZyklusTag` habe ich selbst festgelegt.
- Ziel der Runde 4 (mindestens die Hälfte je Seite über Wiedergabe, keine erratbar) ist verfehlt: 44 % bzw. 56 % über Wiedergabe, etwa zwei Drittel der 48 Übungen gelten als lösbar ohne die Seite. Das habe ich gemeldet, der Mensch hat so entschieden.
- `url` und `commit` des Katalogeintrags sind Platzhalter bis zum Merge.
