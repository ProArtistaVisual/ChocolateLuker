import { useEffect, useState } from "react"
import { Gift, Home, ListChecks, Play, ScanLine } from "lucide-react"

const IDS = ["inicio", "como", "registrar", "premios", "video"]

export function BottomNav() {
  const [active, setActive] = useState("inicio")

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: "-45% 0px -50% 0px" },
    )
    IDS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [])

  return (
    <nav className="pointer-events-none fixed inset-x-0 bottom-0 z-40 bg-gradient-to-t from-background/90 via-background/50 to-transparent px-ds-md pt-ds-lg pb-[max(env(safe-area-inset-bottom),2.125rem)] md:pb-[max(env(safe-area-inset-bottom),1.25rem)]" aria-label="Navegación principal" data-oid="327a099d26" data-oid-component-root="true">
      <div className="pointer-events-auto mx-auto flex max-w-md items-end justify-between rounded-full border border-card/60 bg-card/90 px-ds-sm py-ds-xs shadow-2xl backdrop-blur-md" data-oid="e45c2a897d">
        <a href="#inicio" aria-current={active === "inicio" ? "page" : undefined} className="flex min-h-12 min-w-14 flex-col items-center justify-center gap-0.5 rounded-full text-muted-foreground aria-[current=page]:text-secondary" data-oid="2913f2ecec">
          <Home className="size-5" data-oid="2a30e61dd5" />
          <span className="text-caption font-caption" data-oid="60fac72c3d">Inicio</span>
        </a>
        <a href="#como" aria-current={active === "como" ? "page" : undefined} className="flex min-h-12 min-w-14 flex-col items-center justify-center gap-0.5 rounded-full text-muted-foreground aria-[current=page]:text-secondary" data-oid="42c14956cf">
          <ListChecks className="size-5" data-oid="e04b63ac48" />
          <span className="text-caption font-caption" data-oid="ebe3135f72">Pasos</span>
        </a>
        <a href="#registrar" aria-current={active === "registrar" ? "page" : undefined} className="-mt-ds-xl grid size-16 place-items-center rounded-full bg-secondary text-primary shadow-xl ring-4 ring-primary transition-transform active:scale-95 aria-[current=page]:scale-110" aria-label="Registrar empaque" data-oid="fa857b38c8">
          <ScanLine className="size-7" data-oid="5b45d5fd7e" />
        </a>
        <a href="#premios" aria-current={active === "premios" ? "page" : undefined} className="flex min-h-12 min-w-14 flex-col items-center justify-center gap-0.5 rounded-full text-muted-foreground aria-[current=page]:text-secondary" data-oid="cbf592bdd5">
          <Gift className="size-5" data-oid="0435b8058b" />
          <span className="text-caption font-caption" data-oid="18cde253bc">Premios</span>
        </a>
        <a href="#video" aria-current={active === "video" ? "page" : undefined} className="flex min-h-12 min-w-14 flex-col items-center justify-center gap-0.5 rounded-full text-muted-foreground aria-[current=page]:text-secondary" data-oid="0eb4487e1d">
          <Play className="size-5" data-oid="fda7904f0a" />
          <span className="text-caption font-caption" data-oid="7b27a83684">Video</span>
        </a>
      </div>
    </nav>
  )
}
