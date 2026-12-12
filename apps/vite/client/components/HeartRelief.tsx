import { useEffect, useId, type ReactNode } from "react"
import { animate, motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "framer-motion"

/** Rounder, balanced heart silhouette. */
export const HEART_PATH =
  "M50 87 C47.5 85.3 6 60 6 32.5 C6 17.5 17.4 7 30.6 7 C39.4 7 46.2 11.6 50 18.6 C53.8 11.6 60.6 7 69.4 7 C82.6 7 94 17.5 94 32.5 C94 60 52.5 85.3 50 87 Z"

const beatTransition = { duration: 1.4, times: [0, 0.14, 0.28, 0.44, 1], repeat: Infinity, repeatDelay: 0.7 }
const ease = [0.45, 0, 0.55, 1] as const

/**
 * Modern "soft clay" 3D heart: inflated glossy face with inner light/shadow, rotating brand halo,
 * pulse rings on each beat and floating mini hearts on separate depth planes for parallax.
 * Tilts toward pointer/device, sways at rest and leans back with scroll (`scrollTilt`).
 */
export function HeartRelief({ children, scrollTilt }: { children?: ReactNode; scrollTilt?: MotionValue<number> }) {
  const reduce = useReducedMotion()
  const uid = useId().replace(/:/g, "")
  const ids = { face: `hf-${uid}`, glow: `hg-${uid}`, clay: `hc-${uid}`, blur: `hb-${uid}`, clip: `hk-${uid}`, rim: `hr-${uid}` }

  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const sx = useSpring(px, { stiffness: 110, damping: 15 })
  const sy = useSpring(py, { stiffness: 110, damping: 15 })
  const idle = useMotionValue(0)
  const zero = useMotionValue(0)
  const st = scrollTilt ?? zero

  const rotateY = useTransform([sx, idle], (v: number[]) => v[0] + v[1])
  const rotateX = useTransform([sy, st], (v: number[]) => v[0] + v[1])
  const glossX = useTransform(rotateY, [-25, 25], [8, -8])
  const glossY = useTransform(rotateX, [-25, 25], [-6, 6])
  const textX = useTransform(rotateY, [-25, 25], [-8, 8])

  useEffect(() => {
    if (reduce) return
    const sway = animate(idle, [-7, 7], { duration: 3.6, repeat: Infinity, repeatType: "mirror", ease })
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType === "touch") return
      px.set((e.clientX / window.innerWidth - 0.5) * 30)
      py.set(-(e.clientY / window.innerHeight - 0.5) * 22)
    }
    const onLeave = () => {
      px.set(0)
      py.set(0)
    }
    const onOrient = (e: DeviceOrientationEvent) => {
      if (e.gamma == null || e.beta == null) return
      const clamp = (n: number) => Math.max(-1, Math.min(1, n))
      px.set(clamp(e.gamma / 30) * 18)
      py.set(clamp((e.beta - 45) / 30) * -14)
    }
    window.addEventListener("pointermove", onPointer)
    document.addEventListener("pointerleave", onLeave)
    window.addEventListener("deviceorientation", onOrient)
    return () => {
      sway.stop()
      window.removeEventListener("pointermove", onPointer)
      document.removeEventListener("pointerleave", onLeave)
      window.removeEventListener("deviceorientation", onOrient)
    }
  }, [reduce, idle, px, py])

  const beat = reduce ? undefined : { scale: [1, 1.06, 1, 1.1, 1] }
  const ring = reduce ? undefined : { scale: [0.96, 1.32], opacity: [0.55, 0] }

  return (
    <div className="absolute inset-0" style={{ perspective: 1000 }} data-oid="4227b912af" data-oid-component-root="true">
      {/* soft colored floor shadow */}
      <motion.div
        className="pointer-events-none absolute inset-x-[18%] -bottom-[7%] h-[11%] rounded-full bg-secondary/40 blur-2xl"
        animate={reduce ? undefined : { scale: [1, 0.9, 1, 0.84, 1], opacity: [0.9, 0.6, 0.9, 0.5, 0.9] }}
        transition={beatTransition}
        aria-hidden="true" data-oid="c6e5a97127"
      />

      <motion.div className="absolute inset-0" style={{ rotateX, rotateY, transformStyle: "preserve-3d" }} data-oid="428fffb272" data-oid-style-dynamic="rotateX,rotateY">
        {/* rotating brand halo, far plane */}
        <div className="pointer-events-none absolute inset-[6%]" style={{ transform: "translateZ(-70px)" }} aria-hidden="true" data-oid="67b924ed09">
          <motion.div
            className="h-full w-full rounded-full bg-[conic-gradient(from_0deg,var(--primary),var(--secondary),var(--card),var(--primary))] opacity-70 blur-2xl"
            animate={reduce ? undefined : { rotate: 360 }}
            transition={{ duration: 14, repeat: Infinity, ease: "linear" }} data-oid="ff27b002b7"
          />
        </div>

        {/* pulse rings */}
        <motion.svg viewBox="0 0 100 92" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible text-secondary" style={{ z: -20 }} initial={{ opacity: 0 }} animate={ring} transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 0.5, ease: [0.16, 1, 0.3, 1] }} aria-hidden="true" data-oid="3f9cd3f52d" data-oid-style-dynamic="z">
          <path d={HEART_PATH} fill="none" stroke="currentColor" strokeWidth="1.4" />
        </motion.svg>
        <motion.svg viewBox="0 0 100 92" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible text-card" style={{ z: -30 }} initial={{ opacity: 0 }} animate={ring} transition={{ duration: 1.6, delay: 0.35, repeat: Infinity, repeatDelay: 0.5, ease: [0.16, 1, 0.3, 1] }} aria-hidden="true" data-oid="41290a4ead" data-oid-style-dynamic="z">
          <path d={HEART_PATH} fill="none" stroke="currentColor" strokeWidth="1" />
        </motion.svg>

        <motion.div className="absolute inset-0" style={{ transformStyle: "preserve-3d" }} animate={beat} transition={beatTransition} data-oid="00245a6b60">
          {/* clay heart face */}
          <svg viewBox="0 0 100 92" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true" data-oid="6f7d0240b2">
            <defs>
              <linearGradient id={ids.face} x1="0.15" y1="0" x2="0.85" y2="1">
                <stop offset="0%" style={{ stopColor: "color-mix(in oklab, var(--secondary) 72%, var(--primary))" }} />
                <stop offset="45%" style={{ stopColor: "var(--secondary)" }} />
                <stop offset="100%" style={{ stopColor: "color-mix(in oklab, var(--secondary) 60%, var(--accent))" }} />
              </linearGradient>
              <radialGradient id={ids.glow} cx="34%" cy="26%" r="55%">
                <stop offset="0%" stopColor="white" stopOpacity="0.55" />
                <stop offset="100%" stopColor="white" stopOpacity="0" />
              </radialGradient>
              <linearGradient id={ids.rim} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="white" stopOpacity="0.9" />
                <stop offset="40%" stopColor="white" stopOpacity="0.15" />
                <stop offset="100%" style={{ stopColor: "var(--primary)" }} stopOpacity="0.85" />
              </linearGradient>
              <filter id={ids.clay} x="-10%" y="-10%" width="120%" height="120%">
                <feGaussianBlur in="SourceAlpha" stdDeviation="3.2" result="b" />
                <feOffset in="b" dx="-3" dy="-4" result="o1" />
                <feComposite in="SourceAlpha" in2="o1" operator="out" result="edgeDark" />
                <feFlood style={{ floodColor: "var(--accent)" }} floodOpacity="0.6" result="dark" />
                <feComposite in="dark" in2="edgeDark" operator="in" result="shadeDark" />
                <feOffset in="b" dx="3" dy="4" result="o2" />
                <feComposite in="SourceAlpha" in2="o2" operator="out" result="edgeLight" />
                <feFlood floodColor="white" floodOpacity="0.55" result="light" />
                <feComposite in="light" in2="edgeLight" operator="in" result="shadeLight" />
                <feMerge result="m">
                  <feMergeNode in="SourceGraphic" />
                  <feMergeNode in="shadeDark" />
                  <feMergeNode in="shadeLight" />
                </feMerge>
                <feComposite in="m" in2="SourceAlpha" operator="in" />
              </filter>
              <filter id={ids.blur} x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="2.2" />
              </filter>
              <clipPath id={ids.clip}>
                <path d={HEART_PATH} />
              </clipPath>
            </defs>

            <path d={HEART_PATH} fill={`url(#${ids.face})`} filter={`url(#${ids.clay})`} />
            <g clipPath={`url(#${ids.clip})`}>
              <path d={HEART_PATH} fill={`url(#${ids.glow})`} />
              <g transform="rotate(-32 30 22)">
                <motion.ellipse cx="30" cy="22" rx="13" ry="6" fill="white" opacity="0.75" filter={`url(#${ids.blur})`} style={{ x: glossX, y: glossY }} />
              </g>
              <motion.circle cx="78" cy="24" r="2.4" fill="white" opacity="0.85" style={{ x: glossX, y: glossY }} />
            </g>
            <path d={HEART_PATH} fill="none" stroke={`url(#${ids.rim})`} strokeWidth="1.1" />
          </svg>

          <motion.div className="absolute inset-0" style={{ z: 40, x: textX, transformStyle: "preserve-3d" }} data-oid="8378186859" data-oid-style-dynamic="x">
            {children}
          </motion.div>
        </motion.div>

        {/* floating mini hearts on near planes (strongest parallax) */}
        <div className="pointer-events-none absolute -right-[4%] top-[2%] w-[16%]" style={{ transform: "translateZ(90px)" }} aria-hidden="true" data-oid="5f66c936e3">
          <motion.svg viewBox="0 0 100 92" className="w-full text-primary drop-shadow-lg" animate={reduce ? undefined : { y: [0, -10, 0], rotate: [12, 22, 12] }} transition={{ duration: 3, repeat: Infinity, ease }} data-oid="9605340f24">
            <path d={HEART_PATH} fill="currentColor" />
            <ellipse cx="32" cy="26" rx="12" ry="6" fill="white" opacity="0.6" transform="rotate(-32 32 26)" />
          </motion.svg>
        </div>
        <div className="pointer-events-none absolute -left-[6%] top-[46%] w-[11%]" style={{ transform: "translateZ(70px)" }} aria-hidden="true" data-oid="51e6587984">
          <motion.svg viewBox="0 0 100 92" className="w-full text-card drop-shadow-lg" animate={reduce ? undefined : { y: [0, 8, 0], rotate: [-16, -6, -16] }} transition={{ duration: 3.6, repeat: Infinity, ease, delay: 0.4 }} data-oid="4cf712a1d8">
            <path d={HEART_PATH} fill="currentColor" />
          </motion.svg>
        </div>
        <div className="pointer-events-none absolute bottom-[4%] right-[8%] w-[8%]" style={{ transform: "translateZ(110px)" }} aria-hidden="true" data-oid="0743ba561d">
          <motion.svg viewBox="0 0 100 92" className="w-full text-secondary drop-shadow-md" animate={reduce ? undefined : { y: [0, -6, 0], rotate: [8, -4, 8] }} transition={{ duration: 2.6, repeat: Infinity, ease, delay: 0.8 }} data-oid="23437ebbd4">
            <path d={HEART_PATH} fill="currentColor" stroke="white" strokeOpacity="0.8" strokeWidth="6" />
          </motion.svg>
        </div>
        <div className="pointer-events-none absolute left-[10%] top-[6%] w-[7%]" style={{ transform: "translateZ(60px)" }} aria-hidden="true" data-oid="c29107ac4c">
          <motion.svg viewBox="0 0 24 24" className="w-full text-primary" animate={reduce ? undefined : { scale: [0.7, 1.15, 0.7], rotate: [0, 45, 0] }} transition={{ duration: 2.2, repeat: Infinity, ease }} data-oid="6609dd0ca5">
            <path d="M12 0 C13 8 16 11 24 12 C16 13 13 16 12 24 C11 16 8 13 0 12 C8 11 11 8 12 0 Z" fill="currentColor" />
          </motion.svg>
        </div>
      </motion.div>
    </div>
  )
}
