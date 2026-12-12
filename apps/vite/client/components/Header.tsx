import { Heart } from "lucide-react"

export function Header({ total }: { total: number }) {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 bg-gradient-to-b from-primary/80 via-primary/40 to-transparent px-ds-md pb-ds-sm pt-[max(env(safe-area-inset-top),3.5rem)] md:pt-[max(env(safe-area-inset-top),1rem)]" data-oid="437ce387ff" data-oid-component-root="true">
      <div className="pointer-events-auto mx-auto flex max-w-6xl items-center justify-between rounded-full border border-card/60 bg-card/80 py-ds-xs pl-ds-md pr-ds-xs shadow-lg backdrop-blur-md" data-oid="c00753ee45">
        <a href="#inicio" className="flex flex-col items-center leading-none" aria-label="Luker inicio" data-oid="fd230e0188">
          <span className="flex gap-0.5" aria-hidden="true" data-oid="6ac3205fc4">
            <span className="size-1.5 rounded-full bg-warning" data-oid="cc4fee86eb" />
            <span className="size-1.5 rounded-full bg-warning" data-oid="da4ddf1edf" />
            <span className="size-1.5 rounded-full bg-warning" data-oid="6c8688d82a" />
          </span>
          <span className="font-display text-2xl font-black tracking-tight text-secondary" data-oid="bad2be3d35">LUKER</span>
        </a>
        <p className="flex items-center gap-ds-sm rounded-full bg-secondary py-ds-sm pl-ds-sm pr-ds-md text-label font-label text-secondary-foreground" data-oid="4b8e6fc226">
          <Heart className="size-5 fill-primary text-primary" data-oid="83024bcec5" />
          <span data-oid="6985ed3b64" data-oid-text-editable="false" data-oid-text-source="expression:2a817ecb08c5|text">{total.toLocaleString("es-CO")} pts</span>
        </p>
      </div>
    </header>
  )
}
