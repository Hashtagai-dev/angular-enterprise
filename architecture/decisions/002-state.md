# 002: Signals for state, stores per feature

| Need | Use |
|---|---|
| Local component state | `signal()`, `computed()` |
| Server data for one screen | `httpResource()`/`rxResource()` or a store method + signals |
| Feature state shared by several components, with loading/error | NgRx SignalStore (or a service with private signals and public readonly views) |
| Complex event-driven flows across features (undo, websockets, many effects) | NgRx Store + Effects |

Stores expose readonly signals and methods. Components never set store signals directly.
Loading and error are part of the state (`status: 'idle' | 'loading' | 'loaded' | 'error'`).
