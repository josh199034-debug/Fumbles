import { useMemo, useState } from 'react'
import { MONSTERS } from './data/monsters'
import type { MonsterType } from './data/types'
import { useCaught } from './hooks/useCaught'
import { MonsterCard } from './components/MonsterCard'
import { MonsterDetail } from './components/MonsterDetail'
import { SearchFilterBar, type SortKey } from './components/SearchFilterBar'

function App() {
  const [query, setQuery] = useState('')
  const [activeTypes, setActiveTypes] = useState<Set<MonsterType>>(new Set())
  const [sort, setSort] = useState<SortKey>('number')
  const [caughtOnly, setCaughtOnly] = useState(false)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const { isCaught, toggle, count } = useCaught()

  const toggleType = (type: MonsterType) => {
    setActiveTypes((prev) => {
      const next = new Set(prev)
      if (next.has(type)) next.delete(type)
      else next.add(type)
      return next
    })
  }

  const filtered = useMemo(() => {
    let list = MONSTERS.filter((m) => m.name.toLowerCase().includes(query.trim().toLowerCase()))
    if (activeTypes.size > 0) list = list.filter((m) => activeTypes.has(m.type))
    if (caughtOnly) list = list.filter((m) => isCaught(m.id))

    list = [...list].sort((a, b) => {
      if (sort === 'name') return a.name.localeCompare(b.name)
      if (sort === 'cr') return a.crValue - b.crValue
      return a.number - b.number
    })
    return list
  }, [query, activeTypes, caughtOnly, sort, isCaught])

  const selected = selectedId ? MONSTERS.find((m) => m.id === selectedId) ?? null : null

  return (
    <div className="min-h-screen bg-stone-950 text-white">
      <header className="border-b border-white/10 bg-gradient-to-b from-stone-900 to-stone-950 px-4 py-8 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-amber-400 sm:text-5xl">Monster-Dex</h1>
        <p className="mx-auto mt-2 max-w-xl text-sm text-stone-400 sm:text-base">
          A field guide to the beasts, fiends, and things-that-should-not-be of the Monster Manual.
          Gotta catalog 'em all.
        </p>
        <p className="mt-3 text-xs text-stone-500">
          {count} of {MONSTERS.length} monsters recorded in your dex
        </p>
      </header>

      <SearchFilterBar
        query={query}
        onQueryChange={setQuery}
        activeTypes={activeTypes}
        onToggleType={toggleType}
        onClearTypes={() => setActiveTypes(new Set())}
        sort={sort}
        onSortChange={setSort}
        caughtOnly={caughtOnly}
        onCaughtOnlyChange={setCaughtOnly}
        resultCount={filtered.length}
      />

      <main className="mx-auto max-w-6xl px-4 pb-16">
        {filtered.length === 0 ? (
          <p className="mt-16 text-center text-stone-500">No monsters match your search. Try clearing filters.</p>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {filtered.map((m) => (
              <MonsterCard key={m.id} monster={m} caught={isCaught(m.id)} onSelect={setSelectedId} />
            ))}
          </div>
        )}
      </main>

      {selected && (
        <MonsterDetail
          monster={selected}
          caught={isCaught(selected.id)}
          onToggleCaught={toggle}
          onClose={() => setSelectedId(null)}
        />
      )}
    </div>
  )
}

export default App
