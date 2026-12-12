import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"

export function ParallaxMarquee() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const x1 = useTransform(scrollYProgress, [0, 1], [0, -500])
  const x2 = useTransform(scrollYProgress, [0, 1], [-500, 0])

  return (
    <div ref={ref} className="relative py-ds-2xl" aria-hidden="true" data-oid="b987dfd9b4" data-oid-component-root="true">
      <div className="-rotate-3 overflow-hidden bg-secondary py-ds-md shadow-xl" data-oid="eb83de2ff5">
        <motion.div style={{ x: x1 }} className="flex w-max gap-ds-xl whitespace-nowrap" data-oid="5f4263b165" data-oid-style-dynamic="x">
          <p className="font-display text-[clamp(2rem,9vw,4rem)] font-black uppercase leading-none text-primary" data-oid="41194a7aa9">Registra ♥ Suma ♥ Gana ♥ Registra ♥ Suma ♥ Gana ♥ Registra ♥ Suma ♥ Gana ♥</p>
        </motion.div>
      </div>
      <div className="-mt-ds-sm rotate-2 overflow-hidden bg-primary py-ds-sm shadow-lg" data-oid="75b14fe6d7">
        <motion.div style={{ x: x2 }} className="flex w-max gap-ds-xl whitespace-nowrap" data-oid="071f0fde02" data-oid-style-dynamic="x">
          <p className="font-display text-[clamp(1.25rem,5vw,2.25rem)] font-extrabold uppercase leading-none text-accent" data-oid="b85ecc9c9e">Cada empaque cuenta · Desayunos bonitos · Premios de fin de año · Cada empaque cuenta · Desayunos bonitos · Premios de fin de año ·</p>
        </motion.div>
      </div>
    </div>
  )
}
