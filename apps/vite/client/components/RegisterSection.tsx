import { useEffect, useRef, useState, type FormEvent } from "react"
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion"
import { Check, CircleAlert, Package, ScanLine, Sparkles, Trash2, Wand2 } from "lucide-react"
import { KIND_BONUS, PRODUCTS, type EmpaquesStore, type Kind } from "../lib/useEmpaquesStore"

function randomCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"
  let out = ""
  for (let i = 0; i < 8; i++) out += chars[Math.floor(Math.random() * chars.length)]
  return `${out.slice(0, 4)}-${out.slice(4)}`
}

function formatCode(raw: string) {
  const clean = raw.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 8)
  return clean.length > 4 ? `${clean.slice(0, 4)}-${clean.slice(4)}` : clean
}

export function RegisterSection({ store }: { store: EmpaquesStore }) {
  const [code, setCode] = useState("")
  const [productId, setProductId] = useState(PRODUCTS[0].id)
  const [kind, setKind] = useState<Kind>("empaque")
  const [msg, setMsg] = useState<{ type: "ok" | "error"; text: string } | null>(null)
  const [burst, setBurst] = useState<{ key: number; points: number } | null>(null)
  const msgRef = useRef<HTMLParagraphElement>(null)

  // Keep the result message visible above the fixed bottom nav after submitting.
  useEffect(() => {
    if (msg) msgRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" })
  }, [msg])

  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const headY = useTransform(scrollYProgress, [0, 1], [80, -80])
  const ghostX = useTransform(scrollYProgress, [0, 1], ["10%", "-40%"])
  const listY = useTransform(scrollYProgress, [0, 1], [60, -40])

  const product = PRODUCTS.find((p) => p.id === productId) ?? PRODUCTS[0]
  const preview = product.points + KIND_BONUS[kind]

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    const r = store.add(code, productId, kind)
    if (r.ok) {
      setMsg({ type: "ok", text: `¡Listo! ${r.entry.productName} sumó ${r.entry.points} puntos.` })
      setBurst({ key: Date.now(), points: r.entry.points })
      setCode("")
    } else {
      setMsg({ type: "error", text: r.error })
    }
  }

  return (
    <section id="registrar" ref={ref} className="relative scroll-mt-32 px-ds-md py-ds-3xl md:scroll-mt-24" data-oid="15646c9d23" data-oid-component-root="true">
      <motion.div style={{ x: ghostX }} className="pointer-events-none absolute left-0 top-ds-xl whitespace-nowrap" aria-hidden="true" data-oid="f813f1f031" data-oid-style-dynamic="x">
        <p className="font-display text-[clamp(5rem,26vw,14rem)] font-black uppercase leading-none text-card/40" data-oid="7a5562f6a7">empaques empaques</p>
      </motion.div>

      <div className="relative mx-auto grid max-w-6xl gap-ds-xl md:grid-cols-[1.1fr_0.9fr]" data-oid="69caa31893">
        <div data-oid="aeb55635ab">
          <motion.div style={{ y: headY }} data-oid="78cf44e517" data-oid-style-dynamic="y">
            <p className="text-label font-label uppercase tracking-widest text-secondary" data-oid="895425b69c">Registro de empaques</p>
            <h2 className="mt-ds-xs font-display text-display font-black text-accent drop-shadow-[0_3px_0_var(--card)]" data-oid="c7d3664a42">Escanea y suma</h2>
          </motion.div>

          <form onSubmit={onSubmit} className="relative mt-ds-xl flex flex-col gap-ds-lg rounded-xl bg-card/95 p-ds-lg shadow-2xl backdrop-blur" data-oid="6e543b787f" data-oid-text-editable="false" data-oid-text-source="element:div|element:fieldset|element:div|element:div|expression:be3db4d4e819">
            <div className="ds-field" data-oid="7c4de7202c">
              <label htmlFor="code" className="ds-field-label" data-oid="289f5dfab2">Código del empaque</label>
              <div className="flex gap-ds-sm" data-oid="d633d1b9ed">
                <input
                  id="code"
                  value={code}
                  onChange={(e) => setCode(formatCode(e.target.value))}
                  placeholder="ABCD-1234"
                  autoComplete="off"
                  inputMode="text"
                  className="ds-input min-h-14 w-full min-w-0 scroll-mb-48 scroll-mt-36 font-display text-2xl font-extrabold uppercase tracking-[0.2em]" data-oid="d6a19ba88e"
                />
                <button type="button" onClick={() => setCode(randomCode())} className="ds-button ds-button-secondary min-h-14 shrink-0 px-ds-md" aria-label="Usar código de prueba" data-oid="479952b9ee">
                  <Wand2 className="size-5" data-oid="404fd3a193" />
                </button>
              </div>
              <p className="text-caption font-caption text-muted-foreground" data-oid="9149105c53">8 letras o números. ¿Sin código a mano? Toca la varita para probar.</p>
            </div>

            <fieldset className="ds-radio-group grid grid-cols-2 gap-ds-sm" data-oid="568fcb5bda">
              <legend className="ds-field-label mb-ds-sm" data-oid="3f24da0b53">¿Qué vas a registrar?</legend>
              <label className="ds-radio flex cursor-pointer items-center gap-ds-sm rounded-lg border-2 border-border p-ds-md has-[:checked]:border-secondary has-[:checked]:bg-secondary/10" data-oid="3b458ad64c">
                <input type="radio" name="kind" checked={kind === "empaque"} onChange={() => setKind("empaque")} data-oid="ae953f7d66" />
                <span className="flex flex-col" data-oid="d60c232d42">
                  <span className="text-label font-label" data-oid="4e358ba1ad">Empaque</span>
                  <span className="text-caption font-caption text-secondary" data-oid="53d50a5846">+5 bonus</span>
                </span>
              </label>
              <label className="ds-radio flex cursor-pointer items-center gap-ds-sm rounded-lg border-2 border-border p-ds-md has-[:checked]:border-secondary has-[:checked]:bg-secondary/10" data-oid="51c65e18f2">
                <input type="radio" name="kind" checked={kind === "producto"} onChange={() => setKind("producto")} data-oid="cc5e22e452" />
                <span className="flex flex-col" data-oid="aac17295ab">
                  <span className="text-label font-label" data-oid="8c5f1a183f">Producto</span>
                  <span className="text-caption font-caption text-muted-foreground" data-oid="13566a8699">Código impreso</span>
                </span>
              </label>
            </fieldset>

            <div className="ds-field" data-oid="0124585e18">
              <p className="ds-field-label" id="product-label" data-oid="1c4cce6e52">Producto Luker</p>
              <div role="listbox" aria-labelledby="product-label" className="ds-listbox flex flex-col gap-ds-xs" data-oid="4cf1c7324d">
                {PRODUCTS.map((p, index) => (
                  <button
                    key={p.id}
                    type="button"
                    role="option"
                    data-index={index}
                    aria-selected={productId === p.id}
                    onClick={() => setProductId(p.id)}
                    className="ds-listbox-option flex min-h-12 items-center justify-between rounded-md px-ds-md text-left text-body aria-selected:bg-primary aria-selected:font-semibold" data-oid="2d8a3edbc4" data-oid-shared="true"
                  >
                    <span data-oid="3e2b0297b3" data-oid-shared="true">{p.name}</span>
                    <span className="text-caption font-caption text-muted-foreground" data-oid="e7deb62052" data-oid-shared="true" data-oid-text-editable="false" data-oid-text-source="expression:865406187290|text">{p.points} pts</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="relative" data-oid="e70a73d418">
              <button type="submit" className="ds-button min-h-16 w-full justify-between bg-secondary py-ds-xs pl-ds-lg pr-ds-xs text-lg text-secondary-foreground shadow-xl hover:bg-secondary/90" data-oid="c00a59bf98">
                <span className="flex items-center gap-ds-sm" data-oid="f4766cfb9e">
                  <ScanLine className="size-6" data-oid="ce0f6aa6ca" />
                  Registrar
                </span>
                <span className="rounded-full bg-primary px-ds-md py-ds-sm font-display text-lg font-black text-primary-foreground" data-oid="731d894f0e" data-oid-text-editable="false" data-oid-text-source="text|expression:1aa787fe0cfb">+{preview}</span>
              </button>
              <AnimatePresence>
                {burst && (
                  <motion.div
                    key={burst.key}
                    initial={{ opacity: 1, y: 0, scale: 0.6 }}
                    animate={{ opacity: 0, y: -110, scale: 1.4 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] as const }}
                    onAnimationComplete={() => setBurst(null)}
                    className="pointer-events-none absolute inset-x-0 top-0 flex justify-center" data-oid="fe019568c3"
                  >
                    <span className="font-display text-5xl font-black text-secondary drop-shadow-[0_3px_0_var(--primary)]" data-oid="8aa2107742" data-oid-text-editable="false" data-oid-text-source="text|expression:decad7db1caa">+{burst.points}</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {msg && (
              <p ref={msgRef} role="status" data-type={msg.type} className="flex scroll-mb-48 scroll-mt-36 items-center gap-ds-sm rounded-md bg-success/15 p-ds-md text-label font-label text-success data-[type=error]:bg-destructive/10 data-[type=error]:text-destructive" data-oid="0e1e255e94" data-oid-text-editable="false" data-oid-text-source="expression:4a038a117a77|element:span">
                {msg.type === "ok" ? <Check className="size-5 shrink-0" data-oid="d19f46bda6" /> : <CircleAlert className="size-5 shrink-0" data-oid="8e314d266b" />}
                <span data-oid="3f62357c7d">{msg.text}</span>
              </p>
            )}
          </form>
        </div>

        <motion.div style={{ y: listY }} className="md:pt-40" data-oid="25637316ef" data-oid-style-dynamic="y">
          <div className="rounded-xl bg-accent p-ds-lg text-card shadow-2xl" data-oid="b1e4ad4c7b" data-oid-text-editable="false" data-oid-text-source="element:div|element:div|expression:9af424d8d797">
            <div className="flex items-center justify-between" data-oid="a12c8c0f15">
              <h3 className="font-display text-2xl font-extrabold text-accent-foreground" data-oid="0cb9810a4c">Mis registros</h3>
              <Sparkles className="size-6 text-accent-foreground" data-oid="e6bf69d714" />
            </div>
            <div className="mt-ds-md grid grid-cols-3 gap-ds-sm" data-oid="958a3b38fe">
              <div className="rounded-md bg-card/10 p-ds-sm text-center" data-oid="8721bb46c2">
                <p className="font-display text-3xl font-black text-primary" data-oid="f70026f832">{store.empaques}</p>
                <p className="text-caption font-caption" data-oid="30923a3897">Empaques</p>
              </div>
              <div className="rounded-md bg-card/10 p-ds-sm text-center" data-oid="4affba581d">
                <p className="font-display text-3xl font-black text-primary" data-oid="8e7c960a10">{store.productos}</p>
                <p className="text-caption font-caption" data-oid="45af8be034">Productos</p>
              </div>
              <div className="rounded-md bg-secondary p-ds-sm text-center" data-oid="fec6f1d5c1">
                <p className="font-display text-3xl font-black text-primary" data-oid="f08894244e">{store.total}</p>
                <p className="text-caption font-caption" data-oid="7e65fcc1c6">Puntos</p>
              </div>
            </div>

            {store.entries.length === 0 ? (
              <p className="mt-ds-lg rounded-md border-2 border-dashed border-card/30 p-ds-lg text-center text-body" data-oid="92877ec7c4">Aún no tienes registros. Tu primer código te espera en cualquier empaque Luker.</p>
            ) : (
              <ul data-lenis-prevent className="mt-ds-lg flex max-h-[420px] flex-col gap-ds-sm overflow-y-auto overscroll-contain pr-ds-xs" data-oid="d8db58d5fd">
                {store.entries.map((entry, index) => (
                  <li key={entry.id} data-index={index} className="flex items-center gap-ds-sm rounded-md bg-card p-ds-sm text-foreground" data-oid="9c13148ff5" data-oid-shared="true">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground" data-oid="de44330115" data-oid-shared="true">
                      {entry.kind === "empaque" ? <ScanLine className="size-5" data-oid="288ecbe300" data-oid-shared="true" /> : <Package className="size-5" data-oid="8f8dd3ff6b" data-oid-shared="true" />}
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col" data-oid="a570e83b2e" data-oid-shared="true">
                      <span className="truncate text-label font-label" data-oid="e21732304d" data-oid-shared="true">{entry.productName}</span>
                      <span className="text-caption font-caption tracking-widest text-muted-foreground" data-oid="77a18a76da" data-oid-shared="true">{entry.code}</span>
                    </span>
                    <span className="font-display text-lg font-black text-secondary" data-oid="8018ce3342" data-oid-shared="true" data-oid-text-editable="false" data-oid-text-source="text|expression:7343a019e8b6">+{entry.points}</span>
                    <button type="button" onClick={() => store.remove(entry.id)} className="grid size-10 place-items-center rounded-full text-muted-foreground hover:bg-muted" aria-label={`Eliminar ${entry.code}`} data-oid="ab3b546d3b" data-oid-shared="true">
                      <Trash2 className="size-4" data-oid="ef2255deb0" data-oid-shared="true" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
