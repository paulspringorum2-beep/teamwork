export type Task = { id: string; title: string; model: string; state: string }

declare module 'claude-code' {
  interface PluginState {
    'teamwork-panel': { tasks: Shaped<Task[]> }
  }
}
