# Teamwork

Claude-Code-Plugin, das große Aufgaben wie ein Team abarbeitet und dabei Tokens spart:

1. **Opus plant**: zerlegt die Aufgabe in kleine Teilaufgaben und schreibt für jede einen präzisen, KI-optimierten Auftrag.
2. **Haiku und Sonnet arbeiten**: mechanische Aufgaben gehen an Haiku, echte Logik an Sonnet. Unabhängige Aufgaben laufen parallel.
3. **Tests vor dem Review**: Tests, Lint und Typecheck laufen zuerst. Scheitert eine Aufgabe zweimal, übernimmt das nächststärkere Modell.
4. **Opus prüft mit dem LLM Council** und gibt dir ein Feedback: Ergebnis, ✅/⚠️/❌ pro Aufgabe, nächste Schritte.

Dazu gibt es **teamwork-panel**: eine Seitenleiste, die alle Agenten und ihren Fortschritt live anzeigt (nur in der Desktop-App).

## Installation

### Claude Code (CLI und Desktop)

```
/plugin marketplace add paulspringorum2-beep/teamwork
/plugin install teamwork@teamwork
/plugin install teamwork-panel@teamwork
```

Oder lokal ohne Installation:

```bash
claude --plugin-dir /pfad/zu/teamwork
```

### Web-Version (claude.ai/code)

Im Zielprojekt `.claude/settings.json` anlegen und committen:

```json
{
  "extraKnownMarketplaces": {
    "teamwork": { "source": { "source": "github", "repo": "paulspringorum2-beep/teamwork" } }
  },
  "enabledPlugins": { "teamwork@teamwork": true }
}
```

Ist der Skill `llm-council` nicht installiert, bildet der Reviewer den Council selbst aus drei Sonnet-Agents.

## Nutzung

```
/teamwork:start Baue einen Login mit E-Mail und Passwort
```

Plan und Status liegen in `.teamwork/` im Projekt (`plan.json`, `status.json`). Das Panel öffnet sich von selbst, sobald ein Lauf startet, oder von Hand mit `/teamwork-panel`.

## Aufbau

| Pfad | Inhalt |
| --- | --- |
| `commands/start.md` | Ablauf des Projektleiters |
| `agents/planner.md` | Opus: Plan und Aufträge |
| `agents/worker-haiku.md`, `agents/worker-sonnet.md` | Ausführende Agents |
| `agents/reviewer.md` | Opus: Abschlussprüfung mit Council |
| `hooks/`, `scripts/` | Protokolliert beendete Agents in `.teamwork/events.log` |
| `panel/` | Seitenleisten-Mod `teamwork-panel` |

Die Agents nutzen feste Modell-IDs (`claude-opus-5-5`, `claude-sonnet-5-5`, `claude-haiku-5-5`).
