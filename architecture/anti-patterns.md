# Anti-patterns

| Common mistake | Do this instead |
|---|---|
| `SharedModule` that imports and exports everything | Standalone components imported where used |
| Folders by type (`components/`, `services/`) at the app root | Folders by feature, then by type inside |
| Components injecting `HttpClient` | Data-access services/stores |
| Nested `subscribe` calls and manual unsubscribes | Signals, `toSignal`, `rxResource`/`httpResource`, or RxJS operators + `takeUntilDestroyed` |
| One global store with every entity | Store per feature; app-wide only for session/user |
| Default change detection everywhere | `OnPush` (and zoneless when ready) |
| Template method calls doing work (`{{ total() }}` computing arrays) | `computed()` signals |
| Untyped `FormGroup` / `any` | Typed reactive forms; `nonNullable` builder |
| Hard-coded API URLs per environment build | Runtime config (`/config.json`) loaded at startup |
| Catching errors in every component | Interceptor + global ErrorHandler; components show state from the store |
| Huge feature components (500+ lines) | Smart page + small ui components |
| Copy-pasted buttons/inputs | Design system in `shared/ui` (CDK/Material based) |
