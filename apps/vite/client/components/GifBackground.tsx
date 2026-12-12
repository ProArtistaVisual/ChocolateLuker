import { useEffect, useState } from "react"
import { GIFS } from "../lib/gifs"
import { LoopMedia } from "./LoopMedia"

export function GifBackground() {
  const [active, setActive] = useState(0)
  // Progressive loading: only request the next GIF once the previous one finished downloading.
  const [allowed, setAllowed] = useState(1)
  const [loaded, setLoaded] = useState<boolean[]>(() => GIFS.map(() => false))

  const markLoaded = (i: number) => {
    setLoaded((prev) => {
      if (prev[i]) return prev
      const next = [...prev]
      next[i] = true
      return next
    })
    setAllowed((a) => Math.max(a, Math.min(GIFS.length, i + 2)))
  }

  useEffect(() => {
    const t = window.setInterval(() => {
      setActive((p) => {
        const n = (p + 1) % GIFS.length
        return loaded[n] ? n : p
      })
    }, 8000)
    return () => window.clearInterval(t)
  }, [loaded])

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-primary" aria-hidden="true" data-oid="c1fdb57d4d" data-oid-component-root="true">
      <div data-active={active === 0} className="absolute inset-0 scale-125 opacity-0 transition-[opacity,transform] duration-[2000ms] ease-out data-[active=true]:scale-105 data-[active=true]:opacity-100" data-oid="91abfda9ce">
        <LoopMedia item={0} paused={active !== 0} onReady={() => markLoaded(0)} className="absolute inset-0 h-full w-full object-cover" />
      </div>
      <div data-active={active === 1} className="absolute inset-0 scale-125 opacity-0 transition-[opacity,transform] duration-[2000ms] ease-out data-[active=true]:scale-105 data-[active=true]:opacity-100" data-oid="725c2f8822">
        <LoopMedia item={1} load={allowed > 1} paused={active !== 1} onReady={() => markLoaded(1)} className="absolute inset-0 h-full w-full object-cover" />
      </div>
      <div data-active={active === 2} className="absolute inset-0 scale-125 opacity-0 transition-[opacity,transform] duration-[2000ms] ease-out data-[active=true]:scale-105 data-[active=true]:opacity-100" data-oid="c386494f38">
        <LoopMedia item={2} load={allowed > 2} paused={active !== 2} onReady={() => markLoaded(2)} className="absolute inset-0 h-full w-full object-cover" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-primary/55 via-primary/30 to-background/85" data-oid="6c91423044" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,transparent_30%,var(--background)_95%)] opacity-60" data-oid="4fc5c9dfb9" />
      <div className="absolute bottom-36 left-1/2 md:bottom-28 flex -translate-x-1/2 gap-ds-xs" data-oid="053e389053">
        <span data-active={active === 0} className="h-1.5 w-4 rounded-full bg-card/60 transition-all duration-500 data-[active=true]:w-10 data-[active=true]:bg-secondary" data-oid="5bccff6b16" />
        <span data-active={active === 1} className="h-1.5 w-4 rounded-full bg-card/60 transition-all duration-500 data-[active=true]:w-10 data-[active=true]:bg-secondary" data-oid="ff97d17a49" />
        <span data-active={active === 2} className="h-1.5 w-4 rounded-full bg-card/60 transition-all duration-500 data-[active=true]:w-10 data-[active=true]:bg-secondary" data-oid="9639629fc1" />
      </div>
    </div>
  )
}
