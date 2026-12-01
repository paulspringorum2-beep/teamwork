#!/bin/sh
# Hängt jedes beendete Subagent-Ereignis an .teamwork/events.log an (für die Seitenleiste, kostet keine Tokens).
# Nur aktiv, wenn gerade ein Teamwork-Lauf existiert.
dir="${CLAUDE_PROJECT_DIR:-.}/.teamwork"
[ -d "$dir" ] || exit 0
input=$(cat)
printf '%s %s\n' "$(date -u +%FT%TZ)" "$(printf '%s' "$input" | tr -d '\n')" >> "$dir/events.log"
exit 0
