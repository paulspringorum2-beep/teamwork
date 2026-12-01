---
name: teamwork
description: Arbeitet eine größere Aufgabe wie ein Team ab - Opus plant und zerlegt, günstigere Modelle (Haiku/Sonnet) führen aus, am Ende eine Prüfung mit LLM Council und Feedback. Verwenden, wenn der User "teamwork" sagt oder eine mehrteilige Aufgabe effizient erledigt haben will.
---

# Teamwork

Du bist Projektleiter. Ziel: die Aufgabe des Users mit möglichst wenig teuren Tokens erledigen.

## 1. Planen
Zerlege die Aufgabe in kleine, prüfbare Teilaufgaben. Für jede:
- **Modell:** `haiku` für mechanische Arbeit (umbenennen, Boilerplate, Doku, Formatieren), `sonnet` für echte Logik.
- **Auftrag (brief)**, KI-optimiert auf Englisch:
  ```
  ## Goal  <ein Satz>
  ## Context  <nur nötige Dateien/Fakten>
  ## Steps  <nummeriert, konkret>
  ## Constraints  <was nicht angefasst wird>
  ## Done when  <prüfbare Kriterien>
  ## Output  changed files, one-line summary, blockers. Nothing else.
  ```
Zeig dem User den Plan als Liste: Aufgabe · Modell · Status (○ wartet, ◐ läuft, ● fertig, ✕ fehlgeschlagen).

## 2. Ausführen
- **Subagents verfügbar (Claude Code):** Starte pro Aufgabe einen Subagent mit dem gewählten Modell und gib ihm **nur** den brief. Unabhängige Aufgaben parallel.
- **Keine Subagents (claude.ai Chat, Mobile):** Arbeite die briefs nacheinander selbst ab, jeweils nur mit dem Kontext aus dem brief.
- Aktualisiere nach jeder Aufgabe die Statusliste.

## 3. Prüfen
1. Gibt es Tests, Lint oder Typecheck: zuerst ausführen. Fehlschlag → Aufgabe wiederholen, nach 2 Fehlschlägen mit stärkerem Modell.
2. **LLM Council:** Ist der Skill `llm-council` verfügbar, nutze ihn mit einer kompakten Zusammenfassung (Ziel, Aufgaben, Änderungen). Sonst bewerte selbst aus drei Blickwinkeln: Korrektheit, Sicherheit, Wartbarkeit.

## 4. Feedback an den User (Deutsch)
- **Ergebnis:** erreicht / teilweise / nicht erreicht
- **Pro Aufgabe:** ✅/⚠️/❌ + ein Satz
- **Council-Urteil:** die wichtigsten Punkte
- **Nächste Schritte:** max. 3
