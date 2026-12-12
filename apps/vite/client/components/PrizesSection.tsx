import { useEffect, useRef, useState } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Coffee, Gift, Heart, Lock, Plane, Ticket } from "lucide-react"

const TIERS = [100, 250, 500, 900, 1500]

function useCountdown() {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const t = window.setInterval(() => setNow(Date.now()), 30000)
    return () => window.clearInterval(t)
  }, [])
  const end = new Date(new Date(now).getFullYear(), 11, 31, 23, 59, 59).getTime()
  const diff = Math.max(0, end - now)
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
  }
}

export function PrizesSection({ total }: { total: number }) {
  const { days, hours, minutes } = useCountdown()
  const next = TIERS.find((t) => t > total)
  const prev = [...TIERS].reverse().find((t) => t <= total) ?? 0
  const pct = next ? Math.round(((total - prev) / (next - prev)) * 100) : 100

  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const titleScale = useTransform(scrollYProgress, [0, 0.45], [0.8, 1])
  const titleX = useTransform(scrollYProgress, [0, 1], [60, -60])
  const colA = useTransform(scrollYProgress, [0, 1], [80, -80])
  const colB = useTransform(scrollYProgress, [0, 1], [180, -160])

  return (
    <section id="premios" ref={ref} className="relative scroll-mt-32 px-ds-md py-ds-3xl md:scroll-mt-24" data-oid="046cb62925" data-oid-component-root="true">
      <div className="mx-auto max-w-6xl" data-oid="8e014a719d">
        <motion.div style={{ scale: titleScale, x: titleX }} className="origin-left" data-oid="5a3980d741" data-oid-style-dynamic="scale,x">
          <p className="text-label font-label uppercase tracking-widest text-secondary" data-oid="26ae0aa0cb">Gran entrega 31 de diciembre</p>
          <h2 className="mt-ds-xs font-display text-display font-black text-accent drop-shadow-[0_3px_0_var(--card)]" data-oid="7da2fc5d62">Premios que enamoran</h2>
        </motion.div>

        <div className="mt-ds-xl grid gap-ds-md rounded-xl bg-secondary p-ds-lg text-secondary-foreground shadow-2xl sm:grid-cols-[1fr_auto] sm:items-center" data-oid="168a5dd4bf">
          <div data-oid="d42d8fe2cc">
            <p className="text-label font-label" data-oid="cf05ecbd3e">{next ? `Te faltan ${next - total} pts para el siguiente premio` : "¡Desbloqueaste todos los premios!"}</p>
            <div className="mt-ds-sm h-5 overflow-hidden rounded-full bg-card/25" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} data-oid="1d92d40f25">
              <div className="h-full rounded-full bg-primary transition-[width] duration-700 ease-out" style={{ width: `${pct}%` }} data-oid="b0fbecf7e5" data-oid-style-dynamic="width" />
            </div>
            <p className="mt-ds-xs text-caption font-caption" data-oid="e3e0b322f1" data-oid-text-editable="false" data-oid-text-source="expression:5a537e209151|text">{total} pts acumulados</p>
          </div>
          <div className="flex gap-ds-sm" data-oid="fc4816e76c">
            <p className="flex min-w-16 flex-col items-center rounded-md bg-card px-ds-sm py-ds-sm text-foreground" data-oid="89076e123d">
              <span className="font-display text-3xl font-black text-secondary" data-oid="911570262e">{days}</span>
              <span className="text-caption font-caption" data-oid="b4b0138580">días</span>
            </p>
            <p className="flex min-w-16 flex-col items-center rounded-md bg-card px-ds-sm py-ds-sm text-foreground" data-oid="2a18b4b6ba">
              <span className="font-display text-3xl font-black text-secondary" data-oid="03ed2aaa22">{hours}</span>
              <span className="text-caption font-caption" data-oid="71f406aebd">horas</span>
            </p>
            <p className="flex min-w-16 flex-col items-center rounded-md bg-card px-ds-sm py-ds-sm text-foreground" data-oid="88451cef25">
              <span className="font-display text-3xl font-black text-secondary" data-oid="2743c25bc6">{minutes}</span>
              <span className="text-caption font-caption" data-oid="62ea1b548c">min</span>
            </p>
          </div>
        </div>

        <div className="mt-ds-xl grid gap-ds-md md:grid-cols-2" data-oid="2c01e1c9a2">
          <motion.div style={{ y: colA }} className="flex flex-col gap-ds-md" data-oid="8a5143203c" data-oid-style-dynamic="y">
            <article data-unlocked={total >= 100} className="group flex items-center gap-ds-md rounded-xl bg-card/90 p-ds-md shadow-lg backdrop-blur data-[unlocked=true]:bg-primary" data-oid="dad8fcca4c" data-oid-text-editable="false" data-oid-text-source="element:span|element:div|expression:c890c22f6dcd">
              <span className="grid size-16 shrink-0 place-items-center rounded-lg bg-muted text-accent group-data-[unlocked=true]:bg-secondary group-data-[unlocked=true]:text-primary" data-oid="5927bc3eb5"><Coffee className="size-8" data-oid="74ef087c45" /></span>
              <div className="min-w-0 flex-1" data-oid="62bd571802">
                <h3 className="font-display text-xl font-extrabold text-foreground" data-oid="e1cf4e6f8b">Mug Lukrecio corazón</h3>
                <p className="text-caption font-caption text-muted-foreground" data-oid="24390f145e">100 pts</p>
              </div>
              {total >= 100 ? <Heart className="size-6 fill-secondary text-secondary" data-oid="3984e93555" /> : <Lock className="size-5 text-muted-foreground" data-oid="46517088b4" />}
            </article>
            <article data-unlocked={total >= 500} className="group flex items-center gap-ds-md rounded-xl bg-card/90 p-ds-md shadow-lg backdrop-blur data-[unlocked=true]:bg-primary" data-oid="6f5987f0a0" data-oid-text-editable="false" data-oid-text-source="element:span|element:div|expression:897c7f6cf474">
              <span className="grid size-16 shrink-0 place-items-center rounded-lg bg-muted text-accent group-data-[unlocked=true]:bg-secondary group-data-[unlocked=true]:text-primary" data-oid="47a9bf75d8"><Gift className="size-8" data-oid="fd76630f74" /></span>
              <div className="min-w-0 flex-1" data-oid="5a94434850">
                <h3 className="font-display text-xl font-extrabold text-foreground" data-oid="0191616031">Peluche Lukrecio gigante</h3>
                <p className="text-caption font-caption text-muted-foreground" data-oid="7ce9697c00">500 pts</p>
              </div>
              {total >= 500 ? <Heart className="size-6 fill-secondary text-secondary" data-oid="dc7cd00d97" /> : <Lock className="size-5 text-muted-foreground" data-oid="993cb580b8" />}
            </article>
            <article data-unlocked={total >= 1500} className="group relative overflow-hidden rounded-xl bg-accent p-ds-lg text-card shadow-2xl" data-oid="e6fa462708">
              <Plane className="absolute -right-4 -top-4 size-32 rotate-12 text-card/10" data-oid="9fc8c2fca2" />
              <p className="text-caption font-caption uppercase tracking-widest text-accent-foreground" data-oid="194e67c176">Gran premio · 1500 pts</p>
              <h3 className="mt-ds-xs font-display text-3xl font-black text-primary" data-oid="ecc435ee85">Viaje a Manizales para 2</h3>
              <p className="mt-ds-sm text-body" data-oid="e61c30c841">Conoce la casa de Luker y celebra 120 años haciendo magia en las mañanas.</p>
              <p className="mt-ds-md inline-flex rounded-full bg-primary px-ds-md py-ds-xs text-label font-label text-primary-foreground group-data-[unlocked=false]:bg-card/15 group-data-[unlocked=false]:text-card" data-oid="536d4c433e">{total >= 1500 ? "¡Desbloqueado!" : `${1500 - total} pts para lograrlo`}</p>
            </article>
          </motion.div>
          <motion.div style={{ y: colB }} className="flex flex-col gap-ds-md md:pt-ds-3xl" data-oid="9cae8db249" data-oid-style-dynamic="y">
            <article data-unlocked={total >= 250} className="group flex items-center gap-ds-md rounded-xl bg-card/90 p-ds-md shadow-lg backdrop-blur data-[unlocked=true]:bg-primary" data-oid="7543bfd600" data-oid-text-editable="false" data-oid-text-source="element:span|element:div|expression:3ed7fd12da5f">
              <span className="grid size-16 shrink-0 place-items-center rounded-lg bg-muted text-accent group-data-[unlocked=true]:bg-secondary group-data-[unlocked=true]:text-primary" data-oid="8f1da8619f"><Heart className="size-8" data-oid="37668efc09" /></span>
              <div className="min-w-0 flex-1" data-oid="09f7758e3c">
                <h3 className="font-display text-xl font-extrabold text-foreground" data-oid="2a5cc5f22e">Kit desayuno bonito</h3>
                <p className="text-caption font-caption text-muted-foreground" data-oid="04c90d909b">250 pts</p>
              </div>
              {total >= 250 ? <Heart className="size-6 fill-secondary text-secondary" data-oid="e7ae57e438" /> : <Lock className="size-5 text-muted-foreground" data-oid="8972168e9a" />}
            </article>
            <article data-unlocked={total >= 900} className="group flex items-center gap-ds-md rounded-xl bg-card/90 p-ds-md shadow-lg backdrop-blur data-[unlocked=true]:bg-primary" data-oid="0ab33456af" data-oid-text-editable="false" data-oid-text-source="element:span|element:div|expression:56832a6df90a">
              <span className="grid size-16 shrink-0 place-items-center rounded-lg bg-muted text-accent group-data-[unlocked=true]:bg-secondary group-data-[unlocked=true]:text-primary" data-oid="73784bcc85"><Ticket className="size-8" data-oid="794d652318" /></span>
              <div className="min-w-0 flex-1" data-oid="ec5592658b">
                <h3 className="font-display text-xl font-extrabold text-foreground" data-oid="59d3eae6d4">Bono de mercado $500.000</h3>
                <p className="text-caption font-caption text-muted-foreground" data-oid="9f70e74cdf">900 pts</p>
              </div>
              {total >= 900 ? <Heart className="size-6 fill-secondary text-secondary" data-oid="069375da53" /> : <Lock className="size-5 text-muted-foreground" data-oid="15a1d185cd" />}
            </article>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
