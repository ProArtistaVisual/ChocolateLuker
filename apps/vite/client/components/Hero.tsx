import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowRight, ChevronsDown, Gift, ScanLine } from "lucide-react"
import { HeartRelief } from "./HeartRelief"
import { LoopMedia } from "./LoopMedia"

export function Hero({ empaques }: { empaques: number }) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const heartY = useTransform(scrollYProgress, [0, 1], [0, 200])
  const heartRotate = useTransform(scrollYProgress, [0, 1], [-4, 12])
  const heartScale = useTransform(scrollYProgress, [0, 1], [1, 1.2])
  const heartTilt = useTransform(scrollYProgress, [0, 0.8], [0, 38])
  const bigY = useTransform(scrollYProgress, [0, 1], [0, -90])
  const leftX = useTransform(scrollYProgress, [0, 1], [0, -140])
  const rightX = useTransform(scrollYProgress, [0, 1], [0, 140])
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 80])
  const cardY = useTransform(scrollYProgress, [0, 1], [0, -240])
  const cardRotate = useTransform(scrollYProgress, [0, 1], [6, -10])
  const fade = useTransform(scrollYProgress, [0, 0.85], [1, 0])
  const lineDraw = useTransform(scrollYProgress, [0, 0.6], [0.2, 1])

  return (
    <section id="inicio" ref={ref} className="relative min-h-[100svh] overflow-hidden px-ds-md pb-ds-3xl pt-40 md:pt-32 lg:pt-36" data-oid="e216f69b2d" data-oid-component-root="true">
      <svg className="pointer-events-none absolute inset-x-0 top-24 h-[70%] w-full text-secondary" viewBox="0 0 400 400" preserveAspectRatio="none" fill="none" aria-hidden="true" data-oid="ab851b512f">
        <motion.path
          d="M-20 330 C60 300 90 220 150 240 C210 260 190 340 250 320 C300 300 280 200 330 150 C360 120 400 140 420 110"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          style={{ pathLength: lineDraw }}
        />
      </svg>

      <div className="relative mx-auto grid max-w-6xl items-center gap-ds-2xl md:grid-cols-[1.1fr_0.9fr]" data-oid="2b82f72a81">
        <div className="flex flex-col items-center md:items-start" data-oid="68377df4ae">
          <motion.div style={{ y: heartY, rotate: heartRotate, scale: heartScale, opacity: fade }} className="relative aspect-[100/92] w-full max-w-[460px]" data-oid="c531885cba" data-oid-style-dynamic="y,rotate,scale,opacity">
            <HeartRelief scrollTilt={heartTilt}>
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-ds-xs pb-[16%]" data-oid="11e9b523a0">
              <motion.div style={{ x: leftX }} data-oid="97ebf2e1e2" data-oid-style-dynamic="x">
                <p className="font-display text-[clamp(1.1rem,5.5vw,2.1rem)] font-black uppercase leading-none tracking-wide text-card" data-oid="f8cfa03682">Es terminar</p>
              </motion.div>
              <motion.div style={{ y: bigY }} data-oid="af730d6a49" data-oid-style-dynamic="y">
                <h1 className="font-display text-[clamp(3rem,16vw,5.75rem)] font-black uppercase leading-[0.9] tracking-tight text-primary drop-shadow-[0_5px_0_var(--accent)]" data-oid="9af4d76161">Bonito</h1>
              </motion.div>
              <motion.div style={{ x: rightX }} data-oid="dd337ddd64" data-oid-style-dynamic="x">
                <p className="font-display text-[clamp(1.1rem,5.5vw,2.1rem)] font-black uppercase leading-none tracking-wide text-card" data-oid="7c0134d7a1">el año</p>
              </motion.div>
            </div>
            </HeartRelief>
          </motion.div>

          <motion.div style={{ y: copyY }} className="mt-ds-md flex w-full max-w-md flex-col items-center gap-ds-lg md:items-start" data-oid="65e6fbc539" data-oid-style-dynamic="y">
            <p className="rounded-lg bg-card/85 p-ds-md text-center text-body text-foreground shadow-md backdrop-blur md:text-left" data-oid="14b7ca3601">
              Registra cada empaque y cada producto Luker, acumula corazones-puntos y gana premios en la gran entrega del 31 de diciembre.
            </p>
            <div className="flex w-full flex-col gap-ds-sm sm:flex-row" data-oid="3467696d13">
              <a href="#registrar" className="ds-button min-h-14 justify-between gap-ds-sm bg-secondary py-ds-xs pl-ds-lg pr-ds-xs text-secondary-foreground shadow-lg hover:bg-secondary/90" data-oid="71dc77cf0a">
                <span className="flex items-center gap-ds-sm" data-oid="51997b0e40">
                  <ScanLine className="size-5" data-oid="7b5dbf2333" />
                  Registrar empaque
                </span>
                <span className="grid size-11 place-items-center rounded-full bg-primary text-primary-foreground" data-oid="df2750b8d5">
                  <ArrowRight className="size-5" data-oid="0df5d8b5b0" />
                </span>
              </a>
              <a href="#premios" className="ds-button ds-button-secondary min-h-14 gap-ds-sm bg-card/70 px-ds-lg backdrop-blur" data-oid="5f4bdc1ba3">
                <Gift className="size-5" data-oid="05a0b29ee2" />
                Ver premios
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div style={{ y: cardY, rotate: cardRotate }} className="relative mx-auto w-full max-w-[320px] md:max-w-[380px]" data-oid="328d0c1056" data-oid-style-dynamic="y,rotate">
          <div className="relative aspect-[4/5] overflow-hidden rounded-xl border-[6px] border-card bg-muted shadow-2xl" data-oid="7d9c740d3c">
            <LoopMedia item={1} alt="Lukrecio disfrutando un desayuno Luker" className="absolute inset-0 h-full w-full object-cover" />
          </div>
          <p className="absolute -left-3 top-6 -rotate-12 rounded-full bg-secondary px-ds-md py-ds-sm font-display text-xl font-black text-primary shadow-lg" data-oid="94f8762e0a">+15 pts</p>
          <p className="absolute -bottom-4 -right-2 rotate-6 rounded-lg bg-accent px-ds-md py-ds-sm text-label font-label text-accent-foreground shadow-lg" data-oid="07cee278e0">{empaques === 1 ? "1 empaque registrado" : `${empaques} empaques registrados`}</p>
        </motion.div>
      </div>

      <a href="#como" className="absolute bottom-ds-xl left-1/2 hidden -translate-x-1/2 animate-bounce text-accent sm:block" aria-label="Bajar" data-oid="d1a86f29cc">
        <ChevronsDown className="size-8" data-oid="d8f4a4b814" />
      </a>
    </section>
  )
}
