import { atom, read, update } from 'claude-code'
import type { Register } from 'claude-code'

import type { Task } from '../types'

const PANE = 'teamwork'
const tasks = atom({ plugin: 'teamwork-panel', key: 'tasks' } as const, [] as Task[], { shape: 'tasks-1' })
const ICON: Record<string, string> = { pending: '○', running: '◐', done: '●', failed: '✕' }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({ name: 'teamwork-panel', description: 'Teamwork-Agenten in der Seitenleiste zeigen' })
    let last = ''
    // shortcut: polls every 2 s; a file watcher would be instant if the API offers one later
    $.clock.every(2000, async () => {
      const root = await $.session.root()
      let text = ''
      try { text = await $.fs.read(`${root}/.teamwork/status.json`) } catch { return }
      if (text === last) return
      last = text
      try {
        const list = (JSON.parse(text).tasks ?? []) as Task[]
        await update($, tasks, () => list)
        if (list.length > 0) void $.ui.open({ id: PANE, title: 'Teamwork' })
      } catch { /* half-written file: next tick reads it again */ }
    })
    return next(e)
  })

  on('command.run', { command: 'teamwork-panel' }, async $ => {
    await $.ui.open({ id: PANE, title: 'Teamwork' })
    return { text: 'Teamwork-Panel geöffnet.' }
  })

  on('ui.render', { component: 'Pane', requestId: PANE }, async ($, e) => {
    const { Box, Text } = $.ui.resolve(e)
    const list = await read($, tasks)
    const done = list.filter(t => t.state === 'done').length
    return (
      <Box flexDirection="column">
        {list.length === 0 && <Text dimColor>Kein Teamwork-Lauf aktiv. Starte mit /teamwork:start</Text>}
        {list.length > 0 && <Text bold>{done}/{list.length} erledigt</Text>}
        {list.map(t => (
          <Text dimColor={t.state === 'done'} color={t.state === 'failed' ? 'red' : undefined}>
            {ICON[t.state] ?? '?'} {t.title} · {t.model}
          </Text>
        ))}
      </Box>
    )
  })
}
