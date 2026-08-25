import type { MonsterType } from './types'

export const TYPE_EMOJI: Record<MonsterType, string> = {
  Aberration: '👁️',
  Beast: '🐾',
  Celestial: '😇',
  Construct: '⚙️',
  Dragon: '🐉',
  Elemental: '🔥',
  Fey: '🍄',
  Fiend: '😈',
  Giant: '🗿',
  Humanoid: '⚔️',
  Monstrosity: '🦂',
  Ooze: '🟢',
  Plant: '🌿',
  Undead: '💀',
}

export const TYPE_COLOR: Record<MonsterType, string> = {
  Aberration: 'bg-purple-900 text-purple-200 border-purple-700',
  Beast: 'bg-amber-900 text-amber-200 border-amber-700',
  Celestial: 'bg-yellow-900 text-yellow-100 border-yellow-600',
  Construct: 'bg-zinc-700 text-zinc-200 border-zinc-500',
  Dragon: 'bg-red-900 text-red-200 border-red-700',
  Elemental: 'bg-orange-900 text-orange-200 border-orange-700',
  Fey: 'bg-pink-900 text-pink-200 border-pink-700',
  Fiend: 'bg-rose-950 text-rose-200 border-rose-700',
  Giant: 'bg-stone-700 text-stone-200 border-stone-500',
  Humanoid: 'bg-sky-900 text-sky-200 border-sky-700',
  Monstrosity: 'bg-lime-900 text-lime-200 border-lime-700',
  Ooze: 'bg-emerald-900 text-emerald-200 border-emerald-700',
  Plant: 'bg-green-900 text-green-200 border-green-700',
  Undead: 'bg-slate-800 text-slate-200 border-slate-500',
}

export const ALL_TYPES: MonsterType[] = [
  'Aberration',
  'Beast',
  'Celestial',
  'Construct',
  'Dragon',
  'Elemental',
  'Fey',
  'Fiend',
  'Giant',
  'Humanoid',
  'Monstrosity',
  'Ooze',
  'Plant',
  'Undead',
]
