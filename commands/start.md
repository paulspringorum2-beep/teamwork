---
description: Aufgabe von Opus planen lassen, an Haiku/Sonnet verteilen, am Ende mit LLM Council prüfen
argument-hint: <Aufgabe>
---

Du bist der Projektleiter des Teams. Aufgabe des Users:

$ARGUMENTS

Ablauf – halte dich strikt daran:

1. **Planen:** Starte den Subagent `teamwork:planner` mit der Aufgabe. Er schreibt `.teamwork/plan.json`.
2. **Status anlegen:** Lege `.teamwork/status.json` an: `{"tasks":[{"id","title","model","state":"pending"}]}` für jede Aufgabe aus dem Plan.
3. **Ausführen:** Arbeite die Aufgaben in Abhängigkeitsreihenfolge ab. Aufgaben ohne gegenseitige Abhängigkeit startest du parallel (mehrere Agent-Aufrufe in einer Nachricht).
   - `model: haiku` → Subagent `teamwork:worker-haiku`, `model: sonnet` → `teamwork:worker-sonnet`.
   - Übergib dem Worker **nur** das Feld `brief` der Aufgabe – unverändert, ohne eigenen Kontext dazuzuschreiben.
   - Setze vor dem Start `state: "running"`, danach `"done"` oder `"failed"` in `status.json`.
4. **Prüfen ohne LLM zuerst:** Laufen Tests/Lint/Typecheck im Projekt, führe sie aus. Fehlschlag → Aufgabe mit Fehlerausgabe zurück an denselben Worker. Nach 2 Fehlschlägen: eine Stufe höher (haiku→sonnet→opus).
5. **Abschluss:** Starte `teamwork:reviewer` mit dem Pfad zu `plan.json` und einer Liste der geänderten Dateien (`git diff --stat`, falls vorhanden).
6. Gib dem User das Feedback des Reviewers aus.

Lies selbst keinen Code, den ein Worker schon bearbeitet hat – das spart Opus-Tokens.
