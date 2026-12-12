import { assetPath } from "./assetPath"

/**
 * Animated media for the app. Each entry plays the WebM version first and
 * automatically falls back to the original GIF if the WebM is missing or the
 * browser cannot play it (e.g. older iPhones).
 *
 * Put the converted files in `apps/vite/public/videos/` with these names:
 *   luker-1.webm  ← eeeeeeeee.gif
 *   luker-2.webm  ← rrrrrrrrr.gif
 *   luker-3.webm  ← eeeeeeeeeeewww.gif
 */
export const MEDIA = [
  {
    webm: assetPath("videos/luker-1.webm"),
    gif: assetPath("mercury-assets/urn_aaid_sc_US_91585213-6dc4-4df2-9a5b-099be77c6ba9-eeeeeeeee.gif"),
  },
  {
    webm: assetPath("videos/luker-2.webm"),
    gif: assetPath("mercury-assets/urn_aaid_sc_US_5b97d87c-896b-4afa-8906-3c5ec2fb44d5-rrrrrrrrr.gif"),
  },
  {
    webm: assetPath("videos/luker-3.webm"),
    gif: assetPath("mercury-assets/urn_aaid_sc_US_525a4ae5-3645-4868-ba9a-c890cfc68634-eeeeeeeeeeewww.gif"),
  },
]

export const GIFS = MEDIA.map((m) => m.gif)
