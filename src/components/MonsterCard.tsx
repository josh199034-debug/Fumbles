import type { Monster } from '../data/types'
import { TYPE_COLOR } from '../data/typeMeta'

interface Props {
  monster: Monster
  caught: boolean
  onSelect: (id: string) => void
}

export function MonsterCard({ monster, caught, onSelect }: Props) {
  return (
    <button
      onClick={() => onSelect(monster.id)}
      className={`group relative flex flex-col items-center gap-2 rounded-xl border-2 p-4 text-left transition hover:-translate-y-1 hover:shadow-lg hover:shadow-black/30 ${TYPE_COLOR[monster.type]}`}
    >
      <span className="absolute left-2 top-2 font-mono text-xs opacity-60">
        #{String(monster.number).padStart(3, '0')}
      </span>
      {caught && (
        <span className="absolute right-2 top-2 text-lg" title="Recorded in your dex">
          ✅
        </span>
      )}
      <span className="text-5xl leading-none drop-shadow" aria-hidden>
        {monster.emoji}
      </span>
      <span className="text-center text-base font-semibold text-white">{monster.name}</span>
      <span className="text-center text-xs uppercase tracking-wide opacity-80">
        {monster.type} · CR {monster.cr}
      </span>
    </button>
  )
}
