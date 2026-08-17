import { AppHeader } from './components/AppHeader'

export function App() {
  return (
    <main className="app-shell">
      <AppHeader />
      <section className="workspace" aria-label="Incident workspace">
        <p>Queue controls are loading.</p>
      </section>
    </main>
  )
}
