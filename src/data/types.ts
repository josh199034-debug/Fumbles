export type MonsterType =
  | 'Aberration'
  | 'Beast'
  | 'Celestial'
  | 'Construct'
  | 'Dragon'
  | 'Elemental'
  | 'Fey'
  | 'Fiend'
  | 'Giant'
  | 'Humanoid'
  | 'Monstrosity'
  | 'Ooze'
  | 'Plant'
  | 'Undead'

export interface AbilityScores {
  str: number
  dex: number
  con: number
  int: number
  wis: number
  cha: number
}

export interface Feature {
  name: string
  desc: string
}

export interface Monster {
  id: string
  number: number
  name: string
  type: MonsterType
  size: 'Tiny' | 'Small' | 'Medium' | 'Large' | 'Huge' | 'Gargantuan'
  alignment: string
  cr: string
  crValue: number
  ac: number
  acNote?: string
  hp: number
  hitDice: string
  speed: string
  abilities: AbilityScores
  senses?: string
  languages?: string
  resistances?: string
  immunities?: string
  vulnerabilities?: string
  traits: Feature[]
  actions: Feature[]
  description: string
  emoji: string
}
