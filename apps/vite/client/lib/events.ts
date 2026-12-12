export type LukerEvent = {
  id: string
  name: string
  place: string
  barrio: string
  review: string
  start: Date
  end: Date
  spots: number
}

function relative(minutesFromNow: number) {
  return new Date(Date.now() + minutesFromNow * 60_000)
}

function atDay(daysFromToday: number, hour: number, minute = 0) {
  const d = new Date()
  d.setDate(d.getDate() + daysFromToday)
  d.setHours(hour, minute, 0, 0)
  return d
}

function plusHours(d: Date, h: number) {
  return new Date(d.getTime() + h * 3_600_000)
}

/** Sample LUKER Chocolate events in Bogotá. Dates are relative to today so the demo always has live and upcoming plans. */
export function buildEvents(): LukerEvent[] {
  const liveStart = relative(-45)
  const soonStart = relative(50)
  const tomorrow = atDay(1, 9)
  const in2 = atDay(2, 16)
  const in4 = atDay(4, 11)
  const in10 = atDay(10, 19)

  return [
    {
      id: "juegos-chapinero",
      name: "Chocolate y juegos de mesa",
      place: "Casa Luker Chapinero",
      barrio: "Chapinero Alto",
      review: "Mesas compartidas a propósito: llegas solo y sales con equipo para la próxima partida.",
      start: liveStart,
      end: plusHours(liveStart, 3),
      spots: 18,
    },
    {
      id: "cata-quinta",
      name: "Cata de chocolate de origen",
      place: "Terraza Luker Quinta Camacho",
      barrio: "Quinta Camacho",
      review: "Seis cacaos colombianos y un anfitrión que rompe el hielo en cada ronda. Ideal para conversar sin presión.",
      start: soonStart,
      end: plusHours(soonStart, 2),
      spots: 12,
    },
    {
      id: "desayuno-usaquen",
      name: "Desayuno bonito en el mercado",
      place: "Mercado de las Pulgas de Usaquén",
      barrio: "Usaquén",
      review: "Chocolate caliente, almojábanas y una mesa larga donde el plan es sentarte al lado de alguien nuevo.",
      start: tomorrow,
      end: plusHours(tomorrow, 2.5),
      spots: 30,
    },
    {
      id: "taller-candelaria",
      name: "Taller de chocolate santafereño",
      place: "Casona Luker La Candelaria",
      barrio: "La Candelaria",
      review: "Se cocina en parejas que se arman al llegar. Terminas con receta, queso derretido y nuevos amigos.",
      start: in2,
      end: plusHours(in2, 2),
      spots: 16,
    },
    {
      id: "picnic-93",
      name: "Picnic Luker al parque",
      place: "Parque de la 93",
      barrio: "Chicó",
      review: "Mantas, juegos y estaciones de Choco Express. Hay dinámicas para conocer gente cada media hora.",
      start: in4,
      end: plusHours(in4, 3),
      spots: 40,
    },
    {
      id: "cafe-teusaquillo",
      name: "Noche de café y conversación",
      place: "Lukafé Teusaquillo",
      barrio: "Teusaquillo",
      review: "Tarjetas con preguntas, café de especialidad y cambio de mesa cada 15 minutos. Charla garantizada.",
      start: in10,
      end: plusHours(in10, 2),
      spots: 24,
    },
  ]
}

export function mapsUrl(e: LukerEvent) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${e.place}, ${e.barrio}, Bogotá`)}`
}

export function formatCountdown(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000))
  const d = Math.floor(total / 86400)
  const h = Math.floor((total % 86400) / 3600)
  const m = Math.floor((total % 3600) / 60)
  const s = total % 60
  const pad = (n: number) => String(n).padStart(2, "0")
  if (d > 0) return `${d}d ${pad(h)}h ${pad(m)}m`
  return `${pad(h)}:${pad(m)}:${pad(s)}`
}

const timeFmt = new Intl.DateTimeFormat("es-CO", { hour: "numeric", minute: "2-digit" })
const dayFmt = new Intl.DateTimeFormat("es-CO", { weekday: "short", day: "numeric", month: "short" })

export function formatWhen(e: LukerEvent, now: Date) {
  const sameDay = e.start.toDateString() === now.toDateString()
  const t = `${timeFmt.format(e.start)} – ${timeFmt.format(e.end)}`
  return sameDay ? `Hoy · ${t}` : `${dayFmt.format(e.start)} · ${t}`
}

export type Lead = { eventId: string; name: string; whatsapp: string; createdAt: string }

const LEADS_KEY = "luker-event-leads"

export function loadLeads(): Lead[] {
  try {
    return JSON.parse(localStorage.getItem(LEADS_KEY) ?? "[]") as Lead[]
  } catch {
    return []
  }
}

export function saveLead(lead: Lead) {
  const all = [...loadLeads(), lead]
  localStorage.setItem(LEADS_KEY, JSON.stringify(all))
  return all
}
