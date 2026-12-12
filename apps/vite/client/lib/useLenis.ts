import { useEffect } from "react"
import Lenis from "lenis"
import "lenis/dist/lenis.css"

/** Smooth, inertial page scrolling for the parallax home page. Disabled for users who prefer reduced motion. */
export function useLenis() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
      anchors: false,
      // Modals/sheets mark themselves with data-lenis-prevent so they scroll natively.
      prevent: (node) => !!node.closest?.("[data-lenis-prevent]"),
    })

    let frame = 0
    const raf = (time: number) => {
      lenis.raf(time)
      frame = requestAnimationFrame(raf)
    }
    frame = requestAnimationFrame(raf)

    // Smooth anchor links that respect each section's scroll-margin-top, so headings land below the fixed header (and the dynamic island).
    const onClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement | null)?.closest?.('a[href^="#"]') as HTMLAnchorElement | null
      if (!link) return
      const id = link.getAttribute("href")?.slice(1)
      const el = id ? document.getElementById(id) : null
      if (!el) return
      e.preventDefault()
      const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0
      lenis.scrollTo(el, { offset: -margin })
      history.replaceState(null, "", `#${id}`)
    }
    document.addEventListener("click", onClick)

    // Pause smoothing while something locks body scroll (e.g. the signup sheet).
    const observer = new MutationObserver(() => {
      if (document.body.style.overflow === "hidden") lenis.stop()
      else lenis.start()
    })
    observer.observe(document.body, { attributes: true, attributeFilter: ["style"] })

    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener("click", onClick)
      observer.disconnect()
      lenis.destroy()
    }
  }, [])
}
