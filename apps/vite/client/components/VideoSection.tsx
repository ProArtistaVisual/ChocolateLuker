import { useEffect, useRef, useState } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Maximize2, Pause, Play } from "lucide-react"
import { MEDIA } from "../lib/gifs"
import { LoopMedia } from "./LoopMedia"

const DURATION = 9000
const TITLES = ["Empezar bonito el día", "Lukrecio en la mesa", "Desayunos en familia"]

export function VideoSection() {
  const [chapter, setChapter] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [elapsed, setElapsed] = useState(0)
  const frameRef = useRef<HTMLDivElement>(null)

  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const scale = useTransform(scrollYProgress, [0, 0.45], [0.82, 1])
  const rotate = useTransform(scrollYProgress, [0, 0.45, 1], [-5, 0, 3])
  const titleX = useTransform(scrollYProgress, [0, 1], [-120, 60])
  const imgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"])

  useEffect(() => {
    if (!playing) return
    const t = window.setInterval(() => {
      setElapsed((e) => {
        if (e + 100 >= DURATION) {
          setChapter((c) => (c + 1) % MEDIA.length)
          return 0
        }
        return e + 100
      })
    }, 100)
    return () => window.clearInterval(t)
  }, [playing])

  function toggle() {
    setPlaying((p) => !p)
  }

  function selectChapter(i: number) {
    setChapter(i)
    setElapsed(0)
    setPlaying(true)
  }

  function fullscreen() {
    frameRef.current?.requestFullscreen?.().catch(() => undefined)
  }

  return (
    <section id="video" ref={ref} className="relative scroll-mt-32 px-ds-md py-ds-3xl md:scroll-mt-24" data-oid="fd7be258fe" data-oid-component-root="true">
      <div className="mx-auto max-w-6xl" data-oid="746d136393">
        <motion.div style={{ x: titleX }} data-oid="3aad76812f" data-oid-style-dynamic="x">
          <p className="text-label font-label uppercase tracking-widest text-secondary" data-oid="51d2301ca0">Mira la campaña</p>
          <h2 className="mt-ds-xs font-display text-display font-black text-accent drop-shadow-[0_3px_0_var(--card)]" data-oid="e59ed70b18">Mañanas en movimiento</h2>
        </motion.div>

        <div className="mt-ds-xl grid gap-ds-lg lg:grid-cols-[1.7fr_1fr] lg:items-center" data-oid="f98657d658">
        <motion.div style={{ scale, rotate }} data-oid="744362dc70" data-oid-style-dynamic="scale,rotate">
          <div ref={frameRef} className="relative overflow-hidden rounded-xl border-[6px] border-card bg-accent shadow-2xl" data-oid="9e5a5659cc">
            <div className="relative aspect-video w-full overflow-hidden" data-oid="f4258e3f23">
              <motion.div style={{ y: imgY }} className="absolute -inset-y-[10%] inset-x-0" data-oid="ae4bd876f0" data-oid-style-dynamic="y">
                <LoopMedia key={chapter} item={chapter} alt={TITLES[chapter]} paused={!playing} className="h-full w-full object-cover" />
              </motion.div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-accent/80 via-transparent to-transparent" data-oid="3e4badedd4" />
              <button type="button" onClick={toggle} className="absolute inset-0 grid place-items-center" aria-label={playing ? "Pausar" : "Reproducir"} data-oid="d617bd1e12">
                <span data-playing={playing} className="grid size-20 place-items-center rounded-full bg-secondary text-secondary-foreground shadow-2xl ring-8 ring-card/40 transition-all duration-300 data-[playing=true]:scale-75 data-[playing=true]:opacity-0 hover:data-[playing=true]:opacity-90" data-oid="e592d85455">
                  {playing ? <Pause className="size-9 fill-current" data-oid="c473f564f0" /> : <Play className="ml-1 size-9 fill-current" data-oid="e6746f236f" />}
                </span>
              </button>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-ds-sm p-ds-md" data-oid="47aec886e4">
                <p className="font-display text-[clamp(1.1rem,4.5vw,2rem)] font-extrabold leading-tight text-card" data-oid="ca82529e06">{TITLES[chapter]}</p>
                <button type="button" onClick={fullscreen} className="pointer-events-auto grid size-11 shrink-0 place-items-center rounded-full bg-card/80 text-foreground backdrop-blur" aria-label="Pantalla completa" data-oid="9905f47248">
                  <Maximize2 className="size-5" data-oid="5e8b63d08b" />
                </button>
              </div>
            </div>
            <div className="h-1.5 bg-card/20" data-oid="76b78d3f29">
              <div className="h-full bg-primary" style={{ width: `${(elapsed / DURATION) * 100}%` }} data-oid="b935140ee9" data-oid-style-dynamic="width" />
            </div>
          </div>
        </motion.div>

        <div role="tablist" aria-label="Capítulos" className="grid grid-cols-3 gap-ds-sm lg:grid-cols-1 lg:gap-ds-md" data-oid="30da0feba5">
          <button type="button" role="tab" aria-selected={chapter === 0} onClick={() => selectChapter(0)} className="flex flex-col items-start gap-ds-xs rounded-lg border-2 border-card bg-card/80 p-ds-sm text-left backdrop-blur transition-colors aria-selected:border-secondary aria-selected:bg-secondary aria-selected:text-secondary-foreground" data-oid="cd8cc22ec2">
            <span className="text-caption font-caption opacity-80" data-oid="c103852666">01</span>
            <span className="text-label font-label leading-tight" data-oid="15bd20860a">Empezar bonito</span>
          </button>
          <button type="button" role="tab" aria-selected={chapter === 1} onClick={() => selectChapter(1)} className="flex flex-col items-start gap-ds-xs rounded-lg border-2 border-card bg-card/80 p-ds-sm text-left backdrop-blur transition-colors aria-selected:border-secondary aria-selected:bg-secondary aria-selected:text-secondary-foreground" data-oid="53f5e5ed56">
            <span className="text-caption font-caption opacity-80" data-oid="da6519ca83">02</span>
            <span className="text-label font-label leading-tight" data-oid="6ad367c521">Lukrecio</span>
          </button>
          <button type="button" role="tab" aria-selected={chapter === 2} onClick={() => selectChapter(2)} className="flex flex-col items-start gap-ds-xs rounded-lg border-2 border-card bg-card/80 p-ds-sm text-left backdrop-blur transition-colors aria-selected:border-secondary aria-selected:bg-secondary aria-selected:text-secondary-foreground" data-oid="2630d01d7c">
            <span className="text-caption font-caption opacity-80" data-oid="bc24ef9cc3">03</span>
            <span className="text-label font-label leading-tight" data-oid="ce378e8f79">En familia</span>
          </button>
        </div>
        </div>
      </div>
    </section>
  )
}
