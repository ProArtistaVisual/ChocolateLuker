import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Coffee, KeyRound, PartyPopper } from "lucide-react"

export function HowItWorks() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const titleX = useTransform(scrollYProgress, [0, 1], [-80, 80])
  const y1 = useTransform(scrollYProgress, [0, 1], [60, -60])
  const y2 = useTransform(scrollYProgress, [0, 1], [140, -120])
  const y3 = useTransform(scrollYProgress, [0, 1], [220, -180])

  return (
    <section id="como" ref={ref} className="relative scroll-mt-32 px-ds-md py-ds-3xl md:scroll-mt-24" data-oid="ab4a9fdc1b" data-oid-component-root="true">
      <div className="mx-auto max-w-6xl" data-oid="a253671dc1">
        <motion.div style={{ x: titleX }} data-oid="2e3619de1d" data-oid-style-dynamic="x">
          <p className="text-label font-label uppercase tracking-widest text-secondary" data-oid="2803337c95">Así de fácil</p>
          <h2 className="mt-ds-xs font-display text-display font-black text-accent drop-shadow-[0_3px_0_var(--card)]" data-oid="cc50297d11">3 pasos, cero enredos</h2>
        </motion.div>

        <div className="mt-ds-2xl grid gap-ds-lg sm:grid-cols-2 lg:grid-cols-3" data-oid="61ce7bd2f1">
          <motion.div style={{ y: y1 }} data-oid="2283ccdd5b" data-oid-style-dynamic="y">
            <article className="relative overflow-hidden rounded-xl bg-card/90 p-ds-lg shadow-xl backdrop-blur" data-oid="fc1b529129">
              <span className="absolute -right-2 -top-6 font-display text-[7rem] font-black leading-none text-primary/60" aria-hidden="true" data-oid="7628590689">1</span>
              <span className="relative grid size-14 place-items-center rounded-full bg-primary text-primary-foreground" data-oid="486c632f28">
                <Coffee className="size-7" data-oid="74c1c71867" />
              </span>
              <h3 className="relative mt-ds-md font-display text-2xl font-extrabold text-foreground" data-oid="fea8b4303f">Desayuna Luker</h3>
              <p className="relative mt-ds-sm text-body text-muted-foreground" data-oid="806245c889">Compra tu chocolate, Choco Express o Lukafé favorito y prepárate una taza bonita.</p>
            </article>
          </motion.div>
          <motion.div style={{ y: y2 }} data-oid="433ff798a3" data-oid-style-dynamic="y">
            <article className="relative overflow-hidden rounded-xl bg-secondary p-ds-lg text-secondary-foreground shadow-xl" data-oid="ad52267b21">
              <span className="absolute -right-2 -top-6 font-display text-[7rem] font-black leading-none text-card/25" aria-hidden="true" data-oid="6e224145a5">2</span>
              <span className="relative grid size-14 place-items-center rounded-full bg-primary text-primary-foreground" data-oid="95aa79184b">
                <KeyRound className="size-7" data-oid="0d49d4b725" />
              </span>
              <h3 className="relative mt-ds-md font-display text-2xl font-extrabold text-primary" data-oid="721e73d135">Busca el código</h3>
              <p className="relative mt-ds-sm text-body text-secondary-foreground" data-oid="e1f555afa7">En cada empaque Luker encontrarás un código de 8 caracteres.</p>
            </article>
          </motion.div>
          <motion.div style={{ y: y3 }} className="sm:col-span-2 lg:col-span-1" data-oid="c93847b846" data-oid-style-dynamic="y">
            <article className="relative overflow-hidden rounded-xl bg-accent p-ds-lg shadow-xl" data-oid="e61042f4fd">
              <span className="absolute -right-2 -top-6 font-display text-[7rem] font-black leading-none text-accent-foreground/20" aria-hidden="true" data-oid="30a6af109b">3</span>
              <span className="relative grid size-14 place-items-center rounded-full bg-primary text-primary-foreground" data-oid="ccaf9626b5">
                <PartyPopper className="size-7" data-oid="931b1cf534" />
              </span>
              <h3 className="relative mt-ds-md font-display text-2xl font-extrabold text-accent-foreground" data-oid="b484e62f4e">Suma y gana</h3>
              <p className="relative mt-ds-sm text-body text-card" data-oid="a51b20397d">Regístralo aquí, acumula puntos y reclama tus premios el 31 de diciembre.</p>
            </article>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
