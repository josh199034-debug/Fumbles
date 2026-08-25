import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'monsterdex.caught'

function load(): Set<string> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return new Set()
    return new Set(JSON.parse(raw) as string[])
  } catch {
    return new Set()
  }
}

export function useCaught() {
  const [caught, setCaught] = useState<Set<string>>(() => load())

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...caught]))
    } catch {
      // ignore write failures (private browsing, storage disabled, etc.)
    }
  }, [caught])

  const toggle = useCallback((id: string) => {
    setCaught((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }, [])

  const isCaught = useCallback((id: string) => caught.has(id), [caught])

  return { caught, toggle, isCaught, count: caught.size }
}
