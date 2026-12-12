import { useCallback, useEffect, useMemo, useState } from "react"

export type Kind = "empaque" | "producto"

export type Entry = {
  id: string
  code: string
  productId: string
  productName: string
  kind: Kind
  points: number
  date: string
}

export const PRODUCTS = [
  { id: "tradicional", name: "Chocolate Luker Tradicional", points: 15 },
  { id: "choco", name: "Choco Express", points: 10 },
  { id: "sinazucar", name: "Choco Express Sin Azúcar", points: 12 },
  { id: "lukafe", name: "Lukafé Intenso", points: 12 },
  { id: "cocoa", name: "Cocoa Luker", points: 8 },
]

export const KIND_BONUS: Record<Kind, number> = { empaque: 5, producto: 0 }

const KEY = "luker-empaques-v1"
/** Storage key used by earlier versions; read once and migrated so saved points are kept. */
const LEGACY_KEY = "luker-tapas-v1"

export function normalizeCode(raw: string) {
  return raw.toUpperCase().replace(/[^A-Z0-9]/g, "")
}

function loadEntries(): Entry[] {
  try {
    const current = localStorage.getItem(KEY)
    if (current) return JSON.parse(current) as Entry[]
    const legacy = localStorage.getItem(LEGACY_KEY)
    if (!legacy) return []
    const parsed = JSON.parse(legacy) as Array<Omit<Entry, "kind"> & { kind: string }>
    return parsed.map((e) => ({ ...e, kind: e.kind === "producto" ? "producto" : "empaque" }))
  } catch {
    return []
  }
}

export function useEmpaquesStore() {
  const [entries, setEntries] = useState<Entry[]>(loadEntries)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(entries))
      localStorage.removeItem(LEGACY_KEY)
    } catch {
      /* storage unavailable */
    }
  }, [entries])

  const add = useCallback(
    (raw: string, productId: string, kind: Kind): { ok: true; entry: Entry } | { ok: false; error: string } => {
      const code = normalizeCode(raw)
      if (code.length !== 8) return { ok: false, error: "El código debe tener 8 letras o números." }
      if (entries.some((e) => e.code === code)) return { ok: false, error: "Este código ya fue registrado." }
      const product = PRODUCTS.find((p) => p.id === productId) ?? PRODUCTS[0]
      const entry: Entry = {
        id: `${Date.now()}-${code}`,
        code,
        productId: product.id,
        productName: product.name,
        kind,
        points: product.points + KIND_BONUS[kind],
        date: new Date().toISOString(),
      }
      setEntries((prev) => [entry, ...prev])
      return { ok: true, entry }
    },
    [entries],
  )

  const remove = useCallback((id: string) => {
    setEntries((prev) => prev.filter((e) => e.id !== id))
  }, [])

  const stats = useMemo(
    () => ({
      total: entries.reduce((s, e) => s + e.points, 0),
      empaques: entries.filter((e) => e.kind === "empaque").length,
      productos: entries.filter((e) => e.kind === "producto").length,
    }),
    [entries],
  )

  return { entries, add, remove, ...stats }
}

export type EmpaquesStore = ReturnType<typeof useEmpaquesStore>
