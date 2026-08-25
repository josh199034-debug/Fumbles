import { useEffect } from 'react'
import type { Monster } from '../data/types'
import { TYPE_COLOR } from '../data/typeMeta'

interface Props {
  monster: Monster
  caught: boolean
  onToggleCaught: (id: string) => void
  onClose: () => void
}

function abilityMod(score: number) {
  const mod = Math.floor((score - 10) / 2)
  return mod >= 0 ? `+${mod}` : `${mod}`
}

const ABILITY_LABELS: { key: keyof Monster['abilities']; label: string }[] = [
  { key: 'str', label: 'STR' },
  { key: 'dex', label: 'DEX' },
  { key: 'con', label: 'CON' },
  { key: 'int', label: 'INT' },
  { key: 'wis', label: 'WIS' },
  { key: 'cha', label: 'CHA' },
]

export function MonsterDetail({ monster, caught, onToggleCaught, onClose }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/70 p-4 backdrop-blur-sm sm:items-center"
      onClick={onClose}
    >
      <div
        className="my-8 w-full max-w-2xl overflow-hidden rounded-2xl border border-white/10 bg-stone-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className={`flex items-start gap-4 border-b-2 p-6 ${TYPE_COLOR[monster.type]}`}>
          <span className="text-6xl drop-shadow" aria-hidden>
            {monster.emoji}
          </span>
          <div className="flex-1">
            <p className="font-mono text-xs opacity-70">#{String(monster.number).padStart(3, '0')}</p>
            <h2 className="text-2xl font-bold text-white">{monster.name}</h2>
            <p className="text-sm opacity-90">
              {monster.size} {monster.type}, {monster.alignment}
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-full bg-black/30 px-3 py-1 text-sm text-white hover:bg-black/50"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        <div className="max-h-[70vh] overflow-y-auto p-6 text-stone-200">
          <p className="mb-5 italic leading-relaxed text-stone-300">{monster.description}</p>

          <div className="mb-5 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
            <Stat label="Armor Class" value={String(monster.ac)} />
            <Stat label="Hit Points" value={`${monster.hp} (${monster.hitDice})`} />
            <Stat label="Speed" value={monster.speed} />
            <Stat label="Challenge" value={monster.cr} />
          </div>

          <div className="mb-5 grid grid-cols-3 gap-2 sm:grid-cols-6">
            {ABILITY_LABELS.map(({ key, label }) => (
              <div key={key} className="rounded-lg border border-white/10 bg-stone-800 py-2 text-center">
                <div className="text-xs text-stone-400">{label}</div>
                <div className="text-sm font-semibold text-white">
                  {monster.abilities[key]} ({abilityMod(monster.abilities[key])})
                </div>
              </div>
            ))}
          </div>

          <div className="mb-5 space-y-1 text-sm text-stone-400">
            {monster.senses && (
              <p>
                <span className="font-semibold text-stone-300">Senses:</span> {monster.senses}
              </p>
            )}
            {monster.languages && (
              <p>
                <span className="font-semibold text-stone-300">Languages:</span> {monster.languages}
              </p>
            )}
            {monster.resistances && (
              <p>
                <span className="font-semibold text-stone-300">Resistances:</span> {monster.resistances}
              </p>
            )}
            {monster.immunities && (
              <p>
                <span className="font-semibold text-stone-300">Immunities:</span> {monster.immunities}
              </p>
            )}
            {monster.vulnerabilities && (
              <p>
                <span className="font-semibold text-stone-300">Vulnerabilities:</span> {monster.vulnerabilities}
              </p>
            )}
          </div>

          {monster.traits.length > 0 && (
            <Section title="Traits" features={monster.traits} />
          )}
          {monster.actions.length > 0 && (
            <Section title="Actions" features={monster.actions} />
          )}

          <button
            onClick={() => onToggleCaught(monster.id)}
            className={`mt-4 w-full rounded-lg py-2 text-sm font-semibold transition ${
              caught
                ? 'bg-amber-500 text-stone-950 hover:bg-amber-400'
                : 'border border-white/20 text-stone-300 hover:border-amber-500 hover:text-amber-400'
            }`}
          >
            {caught ? '✅ Recorded in your dex' : 'Mark as encountered'}
          </button>
        </div>
      </div>
    </div>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-white/10 bg-stone-800 px-3 py-2">
      <div className="text-xs text-stone-400">{label}</div>
      <div className="text-sm font-semibold text-white">{value}</div>
    </div>
  )
}

function Section({ title, features }: { title: string; features: { name: string; desc: string }[] }) {
  return (
    <div className="mb-5">
      <h3 className="mb-2 border-b border-white/10 pb-1 text-sm font-bold uppercase tracking-wide text-amber-400">
        {title}
      </h3>
      <div className="space-y-2">
        {features.map((f) => (
          <p key={f.name} className="text-sm leading-relaxed">
            <span className="font-semibold italic text-stone-100">{f.name}.</span> {f.desc}
          </p>
        ))}
      </div>
    </div>
  )
}
