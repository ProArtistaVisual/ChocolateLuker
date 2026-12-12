import { useEffect, useRef, useState } from "react"
import { MEDIA } from "../lib/gifs"

type LoopMediaProps = {
  item: number
  className?: string
  alt?: string
  /** Pause playback (WebM pauses natively, GIF fallback freezes on a canvas snapshot). */
  paused?: boolean
  /** When false nothing is downloaded yet (used for progressive loading). */
  load?: boolean
  onReady?: () => void
}

/** Plays the WebM version of a clip and falls back to the original GIF automatically. */
export function LoopMedia({ item, className, alt = "", paused = false, load = true, onReady }: LoopMediaProps) {
  const media = MEDIA[item]
  const [useGif, setUseGif] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const imgRef = useRef<HTMLImageElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    setUseGif(false)
  }, [item])

  useEffect(() => {
    const v = videoRef.current
    if (!v || useGif || !load) return
    if (paused) v.pause()
    else v.play().catch(() => undefined)
  }, [paused, useGif, load, item])

  useEffect(() => {
    if (!useGif || !paused) return
    const img = imgRef.current
    const c = canvasRef.current
    if (img && c && img.naturalWidth) {
      c.width = img.naturalWidth
      c.height = img.naturalHeight
      c.getContext("2d")?.drawImage(img, 0, 0)
    }
  }, [paused, useGif])

  if (!load) return null

  if (useGif) {
    return (
      <>
        <img
          ref={imgRef}
          src={media.gif}
          alt={alt}
          decoding="async"
          onLoad={onReady}
          onError={(e) => {
            e.currentTarget.hidden = true
          }}
          className={className} data-oid="dfebd64425" data-oid-classname-dynamic="true"
        />
        <canvas
          ref={canvasRef}
          data-show={paused}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-0 data-[show=true]:opacity-100" data-oid="c35d1031ba"
        />
      </>
    )
  }

  return (
    <video
      ref={videoRef}
      key={media.webm}
      src={media.webm}
      autoPlay={!paused}
      loop
      muted
      playsInline
      preload="auto"
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : true}
      onLoadedData={onReady}
      onError={() => setUseGif(true)}
      className={className} data-oid="705482aa86" data-oid-component-root="true" data-oid-classname-dynamic="true"
    />
  )
}
