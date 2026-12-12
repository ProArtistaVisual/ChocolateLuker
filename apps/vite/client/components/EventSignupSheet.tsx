import { useEffect, useState, type FormEvent } from "react"
import { createPortal } from "react-dom"
import { CheckCircle2, MapPin, X } from "lucide-react"
import type { LukerEvent } from "../lib/events"

type Props = {
  event: LukerEvent | null
  whenLabel: string
  onClose: () => void
  onSubmit: (data: { name: string; whatsapp: string }) => void
}

export function EventSignupSheet({ event, whenLabel, onClose, onSubmit }: Props) {
  const [name, setName] = useState("")
  const [whatsapp, setWhatsapp] = useState("")
  const [adult, setAdult] = useState(false)
  const [errors, setErrors] = useState<{ name?: string; whatsapp?: string; adult?: string }>({})
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (!event) return
    setName("")
    setWhatsapp("")
    setAdult(false)
    setErrors({})
    setDone(false)
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose()
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener("keydown", onKey)
    }
  }, [event, onClose])

  if (!event) return null

  function submit(e: FormEvent) {
    e.preventDefault()
    const digits = whatsapp.replace(/\D/g, "").replace(/^57(?=\d{10}$)/, "")
    const next: typeof errors = {}
    if (name.trim().length < 2) next.name = "Escribe tu nombre."
    if (!/^3\d{9}$/.test(digits)) next.whatsapp = "Usa un celular colombiano de 10 dígitos (empieza por 3)."
    if (!adult) next.adult = "Debes confirmar que eres mayor de edad."
    setErrors(next)
    if (Object.keys(next).length) return
    onSubmit({ name: name.trim(), whatsapp: digits })
    setDone(true)
  }

  return createPortal(
    <div data-lenis-prevent className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center" role="dialog" aria-modal="true" aria-labelledby="signup-title" data-oid="daf924d1c3" data-oid-component-root="true">
      <button type="button" aria-label="Cerrar" onClick={onClose} className="absolute inset-0 bg-foreground/60 backdrop-blur-sm" data-oid="14d23e01a0" />
      <div className="relative max-h-[calc(100svh-4.5rem)] w-full max-w-lg overflow-y-auto rounded-t-xl bg-card px-ds-lg pb-[max(env(safe-area-inset-bottom),2.75rem)] sm:pb-ds-lg pt-ds-md shadow-2xl sm:rounded-xl" data-oid="3169f26d3a" data-oid-text-editable="false" data-oid-text-source="element:div|element:button|expression:1ba270df7575">
        <div className="mx-auto mb-ds-md h-1.5 w-12 rounded-full bg-muted sm:hidden" aria-hidden="true" data-oid="588cd370ac" />
        <button type="button" onClick={onClose} aria-label="Cerrar formulario" className="absolute right-ds-md top-ds-md grid size-11 place-items-center rounded-full bg-muted text-foreground" data-oid="eee6326042">
          <X className="size-5" data-oid="e3d5d27898" />
        </button>

        {done ? (
          <div className="flex flex-col items-center gap-ds-md py-ds-xl text-center" data-oid="bbd1bbfa49">
            <CheckCircle2 className="size-16 text-success" data-oid="bd529a160e" />
            <h3 id="signup-title" className="font-display text-heading font-extrabold text-foreground" data-oid="d2fb2f6534">¡Quedaste apuntado!</h3>
            <p className="text-body text-muted-foreground" data-oid="855d730320" data-oid-text-editable="false" data-oid-text-source="text|expression:68633ac27319|text">Te escribiremos por WhatsApp con los detalles de “{event.name}”. Ve con ganas de conocer gente bonita.</p>
            <button type="button" onClick={onClose} className="ds-button ds-button-primary mt-ds-sm min-h-14 w-full" data-oid="f3610465ad">Listo</button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="flex flex-col gap-ds-md" data-oid="b3aee690d2">
            <div className="pr-12" data-oid="0f05863ec2">
              <p className="text-caption font-caption uppercase tracking-widest text-secondary" data-oid="9d90375c37">Me apunto</p>
              <h3 id="signup-title" className="mt-ds-xs font-display text-heading font-extrabold text-foreground" data-oid="09cab96e32">{event.name}</h3>
              <p className="mt-ds-xs flex items-center gap-ds-xs text-label font-label text-muted-foreground" data-oid="b1e6dc4d19">
                <MapPin className="size-4 shrink-0" data-oid="8090c82b2f" />
                <span data-oid="49678c5364">{`${event.place} · ${whenLabel}`}</span>
              </p>
            </div>

            <div className="ds-field" data-oid="9f6ba661fd" data-oid-text-editable="false" data-oid-text-source="element:label|element:input|expression:b66cee9c1cbb">
              <label htmlFor="lead-name" className="ds-field-label" data-oid="dbcd3ed6ac">Nombre</label>
              <input id="lead-name" className="ds-input min-h-12" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} aria-invalid={!!errors.name} placeholder="¿Cómo te llamas?" data-oid="ea0120243c" />
              {errors.name && <p className="text-caption font-caption text-destructive" data-oid="65148885a7">{errors.name}</p>}
            </div>

            <div className="ds-field" data-oid="5adc31ce02" data-oid-text-editable="false" data-oid-text-source="element:label|element:input|expression:468758343e41">
              <label htmlFor="lead-wa" className="ds-field-label" data-oid="c3028d44d5">WhatsApp</label>
              <input id="lead-wa" className="ds-input min-h-12" type="tel" inputMode="tel" autoComplete="tel" value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} aria-invalid={!!errors.whatsapp} placeholder="300 123 4567" data-oid="e7849ce2b5" />
              {errors.whatsapp && <p className="text-caption font-caption text-destructive" data-oid="f8f89c055a">{errors.whatsapp}</p>}
            </div>

            <div data-oid="a1591ba57a" data-oid-text-editable="false" data-oid-text-source="element:label|expression:1311857d0c92">
              <label className="flex cursor-pointer items-start gap-ds-sm rounded-lg border-2 border-border bg-background/60 p-ds-md text-label font-label text-foreground has-[:checked]:border-secondary" data-oid="2c120afcaf">
                <input type="checkbox" checked={adult} onChange={(e) => setAdult(e.target.checked)} className="mt-0.5 size-5 shrink-0 accent-[var(--secondary)]" data-oid="97a5e99679" />
                <span data-oid="7569ae91fc">Confirmo que soy mayor de 18 años.</span>
              </label>
              {errors.adult && <p className="mt-ds-xs text-caption font-caption text-destructive" data-oid="41f563ae7e">{errors.adult}</p>}
            </div>

            <p className="text-caption font-caption text-muted-foreground" data-oid="5729cc3ba7">Solo usaremos tus datos para contarte sobre este evento. Demo: se guardan en este navegador.</p>

            <button type="submit" className="ds-button min-h-14 w-full bg-secondary text-secondary-foreground shadow-lg hover:bg-secondary/90" data-oid="a63ad46364">Confirmar mi cupo</button>
          </form>
        )}
      </div>
    </div>,
    document.body,
  )
}
