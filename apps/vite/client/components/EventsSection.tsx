import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { CalendarHeart, Clock, MapPin, Navigation, UserPlus, Users } from "lucide-react"
import { buildEvents, formatCountdown, formatWhen, loadLeads, mapsUrl, saveLead, type Lead, type LukerEvent } from "../lib/events"
import { EventSignupSheet } from "./EventSignupSheet"

type Filter = "hoy" | "semana" | "todos"

export function EventsSection() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const titleX = useTransform(scrollYProgress, [0, 1], [80, -80])
  const blobY = useTransform(scrollYProgress, [0, 1], [120, -160])

  const events = useMemo(() => buildEvents(), [])
  const [now, setNow] = useState(() => new Date())
  const [filter, setFilter] = useState<Filter>("hoy")
  const [leads, setLeads] = useState<Lead[]>(() => loadLeads())
  const [selected, setSelected] = useState<LukerEvent | null>(null)

  useEffect(() => {
    const t = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(t)
  }, [])

  const visible = useMemo(() => {
    const week = now.getTime() + 7 * 86_400_000
    return events
      .filter((e) => e.end > now)
      .filter((e) => {
        if (filter === "hoy") return e.start.toDateString() === now.toDateString() || e.start <= now
        if (filter === "semana") return e.start.getTime() <= week
        return true
      })
      .sort((a, b) => a.start.getTime() - b.start.getTime())
  }, [events, filter, now])

  const close = useCallback(() => setSelected(null), [])

  function handleSubmit(data: { name: string; whatsapp: string }) {
    if (!selected) return
    setLeads(saveLead({ eventId: selected.id, ...data, createdAt: new Date().toISOString() }))
  }

  return (
    <section id="eventos" ref={ref} className="relative scroll-mt-32 overflow-x-clip px-ds-md md:scroll-mt-24 py-ds-3xl" data-oid="338073d6fb" data-oid-component-root="true">
      <motion.div style={{ y: blobY }} className="pointer-events-none absolute -right-24 top-20 size-72 rounded-full bg-secondary/25 blur-3xl" aria-hidden="true" data-oid="497dc0e660" data-oid-style-dynamic="y" />

      <div className="relative mx-auto max-w-6xl" data-oid="18d5fa5eb2" data-oid-text-editable="false">
        <motion.div style={{ x: titleX }} data-oid="848225212a" data-oid-style-dynamic="x">
          <p className="text-label font-label uppercase tracking-widest text-secondary" data-oid="f465146184">LUKER Chocolate en Bogotá</p>
          <h2 className="mt-ds-xs font-display text-display font-black text-accent drop-shadow-[0_3px_0_var(--card)]" data-oid="b6e379dfe4">Eventos para conocer gente</h2>
        </motion.div>
        <p className="mt-ds-md max-w-xl rounded-lg bg-card/80 p-ds-md text-body text-foreground backdrop-blur" data-oid="000502fd17">
          Planes con chocolate de por medio y mesas compartidas. Aparta tu cupo y llega con tus empaques: cada evento suma puntos extra.
        </p>

        <div role="tablist" aria-label="Filtrar eventos" className="sticky top-[7.5rem] z-20 mt-ds-lg flex md:top-20 md:max-w-xl gap-ds-xs rounded-full bg-card/90 p-ds-xs shadow-lg backdrop-blur" data-oid="27c68fe04b">
          <button type="button" role="tab" aria-selected={filter === "hoy"} onClick={() => setFilter("hoy")} className="min-h-11 flex-1 rounded-full px-ds-md text-label font-label text-foreground transition-colors aria-selected:bg-accent aria-selected:text-accent-foreground" data-oid="ae611946f6">Hoy</button>
          <button type="button" role="tab" aria-selected={filter === "semana"} onClick={() => setFilter("semana")} className="min-h-11 flex-1 rounded-full px-ds-md text-label font-label text-foreground transition-colors aria-selected:bg-accent aria-selected:text-accent-foreground" data-oid="9dca405492">Esta semana</button>
          <button type="button" role="tab" aria-selected={filter === "todos"} onClick={() => setFilter("todos")} className="min-h-11 flex-1 rounded-full px-ds-md text-label font-label text-foreground transition-colors aria-selected:bg-accent aria-selected:text-accent-foreground" data-oid="f8431dc530">Todos</button>
        </div>

        {visible.length === 0 ? (
          <div className="mt-ds-lg flex flex-col items-center gap-ds-sm rounded-xl bg-card/90 p-ds-xl text-center shadow-xl" data-oid="6a7a499e28">
            <CalendarHeart className="size-10 text-secondary" data-oid="3b537d9066" />
            <h3 className="font-display text-2xl font-extrabold text-foreground" data-oid="132d6af903">Hoy no hay más planes</h3>
            <p className="text-body text-muted-foreground" data-oid="63588bfb26">Mira lo que viene esta semana y aparta tu cupo con tiempo.</p>
            <button type="button" onClick={() => setFilter("semana")} className="ds-button ds-button-primary mt-ds-sm min-h-12" data-oid="da004bc9d1">Ver esta semana</button>
          </div>
        ) : (
          <ul className="mt-ds-lg grid gap-ds-lg md:grid-cols-2 lg:grid-cols-3" data-oid="4c946b0792">
            {visible.map((event, index) => {
              const live = event.start <= now && event.end > now
              const taken = leads.filter((l) => l.eventId === event.id).length
              const left = Math.max(0, event.spots - taken)
              const joined = taken > 0
              const low = left > 0 && left <= 5
              return (
                <li key={event.id} data-index={index} className="relative flex flex-col overflow-hidden rounded-xl border-4 border-card bg-card/95 shadow-xl backdrop-blur" data-oid="04c2fe34ab" data-oid-shared="true">
                  <div data-live={live} className="flex items-center justify-between gap-ds-sm bg-primary px-ds-md py-ds-sm text-primary-foreground data-[live=true]:bg-secondary data-[live=true]:text-secondary-foreground" data-oid="add0dabb7f" data-oid-shared="true">
                    <span className="flex items-center gap-ds-xs text-caption font-caption uppercase tracking-widest" data-oid="5d659a4449" data-oid-shared="true" data-oid-text-editable="false" data-oid-text-source="expression:2115e2d2c906|expression:1f78c6555b0d">
                      {live ? <span className="size-2.5 animate-pulse rounded-full bg-primary" aria-hidden="true" data-oid="c8c66a2b61" data-oid-shared="true" /> : <Clock className="size-3.5" data-oid="9ad8f7b06a" data-oid-shared="true" />}
                      {live ? "En vivo" : "Próximo"}
                    </span>
                    <time className="font-display text-lg font-extrabold tabular-nums" aria-live="off" data-oid="e83ad322e3" data-oid-shared="true">{live ? `Termina en ${formatCountdown(event.end.getTime() - now.getTime())}` : `Empieza en ${formatCountdown(event.start.getTime() - now.getTime())}`}</time>
                  </div>

                  <div className="flex flex-1 flex-col gap-ds-sm p-ds-md" data-oid="cf390af3dc" data-oid-shared="true">
                    <h3 className="font-display text-2xl font-extrabold leading-tight text-foreground" data-oid="eae575519a" data-oid-shared="true">{event.name}</h3>
                    <p className="flex items-start gap-ds-xs text-label font-label text-muted-foreground" data-oid="3eb82d0f82" data-oid-shared="true">
                      <MapPin className="mt-0.5 size-4 shrink-0 text-secondary" data-oid="5b798612af" data-oid-shared="true" />
                      <span data-oid="b47cbc8170" data-oid-shared="true">{`${event.place} · ${event.barrio}`}</span>
                    </p>
                    <p className="flex items-center gap-ds-xs text-label font-label text-muted-foreground" data-oid="ac0ab08f38" data-oid-shared="true">
                      <Clock className="size-4 shrink-0 text-secondary" data-oid="ed4df8143a" data-oid-shared="true" />
                      <span data-oid="76849cbed9" data-oid-shared="true">{formatWhen(event, now)}</span>
                    </p>
                    <p className="mt-ds-xs rounded-lg bg-background/70 p-ds-sm text-body text-foreground" data-oid="bbe77138cc" data-oid-shared="true">{event.review}</p>

                    <div className="mt-ds-xs flex items-center justify-between gap-ds-sm" data-oid="aca80b3737" data-oid-shared="true" data-oid-text-editable="false" data-oid-text-source="element:span|expression:c14fd378f0c9">
                      <span data-low={low} data-full={left === 0} className="flex items-center gap-ds-xs rounded-full bg-muted px-ds-sm py-ds-xs text-label font-label text-foreground data-[low=true]:bg-warning data-[low=true]:text-warning-foreground data-[full=true]:bg-destructive data-[full=true]:text-destructive-foreground" data-oid="9736678675" data-oid-shared="true" data-oid-text-editable="false">
                        <Users className="size-4" data-oid="2e2c0d9287" data-oid-shared="true" />
                        {left === 0 ? "Agotado" : `${left} cupos`}
                      </span>
                      {joined && <span className="text-caption font-caption text-success" data-oid="5988dc2d84" data-oid-shared="true">Ya estás apuntado</span>}
                    </div>

                    <div className="mt-auto grid grid-cols-2 gap-ds-sm pt-ds-sm" data-oid="2fc987466a" data-oid-shared="true">
                      <a href={mapsUrl(event)} target="_blank" rel="noopener noreferrer" className="ds-button ds-button-secondary min-h-12 gap-ds-xs bg-card px-ds-sm" data-oid="08cf761806" data-oid-shared="true">
                        <Navigation className="size-4" data-oid="b80574a9e6" data-oid-shared="true" />
                        Cómo llegar
                      </a>
                      <button type="button" disabled={left === 0} onClick={() => setSelected(event)} className="ds-button min-h-12 gap-ds-xs bg-secondary px-ds-sm text-secondary-foreground shadow-lg hover:bg-secondary/90 disabled:cursor-not-allowed disabled:opacity-50" data-oid="4178183aac" data-oid-shared="true">
                        <UserPlus className="size-4" data-oid="4af0fe00c6" data-oid-shared="true" />
                        Me apunto
                      </button>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </div>

      <EventSignupSheet event={selected} whenLabel={selected ? formatWhen(selected, now) : ""} onClose={close} onSubmit={handleSubmit} />
    </section>
  )
}
