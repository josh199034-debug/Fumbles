import type { MonsterType } from '../data/types'
import { ALL_TYPES } from '../data/typeMeta'

export type SortKey = 'number' | 'name' | 'cr'

interface Props {
  query: string
  onQueryChange: (q: string) => void
  activeTypes: Set<MonsterType>
  onToggleType: (type: MonsterType) => void
  onClearTypes: () => void
  sort: SortKey
  onSortChange: (s: SortKey) => void
  caughtOnly: boolean
  onCaughtOnlyChange: (v: boolean) => void
  resultCount: number
}

export function SearchFilterBar({
  query,
  onQueryChange,
  activeTypes,
  onToggleType,
  onClearTypes,
  sort,
  onSortChange,
  caughtOnly,
  onCaughtOnlyChange,
  resultCount,
}: Props) {
  return (
    <div className="sticky top-0 z-10 mb-6 flex flex-col gap-3 border-b border-white/10 bg-stone-950/95 px-4 py-4 backdrop-blur">
      <div className="flex flex-wrap items-center gap-3">
        <input
          type="search"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Search by name..."
          className="w-full max-w-xs rounded-lg border border-white/20 bg-stone-900 px-3 py-2 text-sm text-white placeholder:text-stone-500 focus:border-amber-500 focus:outline-none"
        />
        <select
          value={sort}
          onChange={(e) => onSortChange(e.target.value as SortKey)}
          className="rounded-lg border border-white/20 bg-stone-900 px-3 py-2 text-sm text-white focus:border-amber-500 focus:outline-none"
        >
          <option value="number">Sort: Dex #</option>
          <option value="name">Sort: Name</option>
          <option value="cr">Sort: Challenge Rating</option>
        </select>
        <label className="flex items-center gap-2 text-sm text-stone-300">
          <input
            type="checkbox"
            checked={caughtOnly}
            onChange={(e) => onCaughtOnlyChange(e.target.checked)}
            className="h-4 w-4 accent-amber-500"
          />
          Recorded only
        </label>
        <span className="ml-auto text-sm text-stone-400">{resultCount} shown</span>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {ALL_TYPES.map((type) => {
          const active = activeTypes.has(type)
          return (
            <button
              key={type}
              onClick={() => onToggleType(type)}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                active
                  ? 'border-amber-500 bg-amber-500 text-stone-950'
                  : 'border-white/20 bg-transparent text-stone-300 hover:border-white/40'
              }`}
            >
              {type}
            </button>
          )
        })}
        {activeTypes.size > 0 && (
          <button
            onClick={onClearTypes}
            className="rounded-full border border-white/20 px-3 py-1 text-xs text-stone-400 hover:text-white"
          >
            Clear types
          </button>
        )}
      </div>
    </div>
  )
}
