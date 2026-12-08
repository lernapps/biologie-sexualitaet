---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks. Never change a key or a value by hand.
# Archetype, null until chosen in Explore. Allowed values: explainer, interactive, quiz.
archetype: explainer
# Current phase. Allowed values: explore, plan, code, commit.
phase: explore
# prePushFailures: failed pre-push runs, written by the hook.
prePushFailures: 0
# failedChecks: failed rules and runs, written by lernapps check and the hooks.
failedChecks: {}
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

**Wie die Lernenden üben (Muster aus `lernapps-exercise-patterns`, Biologie):** benennen/zuordnen mit `labelled-figure` und `matching` (Organe, Verhütungsmethode ↔ Wirkung); Reihenfolge mit `ordering` (Zyklustage, Weg der Spermien, Geburtsphasen; „ordering+“ bei Seiten, die vom Ausbau profitieren); Urteilen mit `true-false` und Begründung in der Rückmeldung (Fehlvorstellungen); Ablesen am Zykluskalender und an der Zeitleiste (Größen, Monate); Fälle der Figuren mit `single-choice` (Ja, Nein, Hilfe holen: erwünschte Nähe oder Übergriff); `number` für Zyklus- und Schwangerschaftsrechnungen (Tage, Wochen). Keine Übung fragt nach dem eigenen Körper, eigenen Erfahrungen oder Gefühlen; immer die Figuren.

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
- [ ] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.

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

- [ ] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [ ] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [ ] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [ ] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [ ] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [ ] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [ ] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.

### Content method

<!-- One line each: the patterns and where; the figures and how they are made; the data files; each component, what it
checks and what it cannot; how a later agent adds a chapter. It becomes the content guide in Code. -->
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

- [ ] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [ ] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [ ] Load skill `lernapps-explainer`.
- [ ] Load skill `lernapps-content-questions`. Read whole, with your file tool:
      `.agents/skills/lernapps-explainer/references/blocks.md` and
      `.agents/skills/lernapps-explainer/references/exercises.md`. A foreign language: also
      `references/language-tasks.md` in the same folder. A component in the plan: also `references/components.md`.
- [ ] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
<!-- tasks: pattern: the one page or screen that is the pattern for the others -->
- [ ] **Checkpoint:** the pattern page. Load skill `lernapps-learner-check` and do its learner check on the page. Fix
      what it finds. Then show the creator the page and ask whether the others may follow it. Stop and wait. A
      change: change the pattern first.
<!-- tasks: pages: the other pages or screens, after the pattern -->
- [ ] Update the content guide so that it describes the app as built (`app-content-matches`).
- [ ] Run `npx --no -- lernapps check` until it passes.
- [ ] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [ ] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds and write under "Notes" what you
      fixed.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [ ] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [ ] Load skill `lernapps-github`. Set up the repository and Pages as it says. Ask for the repository's name and
      every click only the creator can make, in one message.
- [ ] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [ ] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
- [ ] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: `work` into `main` as one squash commit,
      the run of `Pages` watched to its end.
- [ ] Open the address the job `deploy` printed and confirm that the app shows. Never use a derived address.
- [ ] Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [ ] Fill the retrospective.
- [ ] Commit this plan on `main` and push it: the listing check and the review read it there.
- [ ] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

<!-- YAML valid against the entry schema the listing skill names. Only known values, never invented. -->

```yaml
```

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

<!-- Last phase completed, checkpoints passed. E.g. "commit; confirmed, published". -->

### Creator turns after the plan

<!-- Number of creator messages after the confirmation, topic of each. Target: at most 3. -->

### Where I had to guess

<!-- Each gap in plan, skills, messages or answers, and your choice. "None" if none. -->
