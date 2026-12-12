---
colors:
  primitives:
    expressive:
      primary:
        "100": 50.4 100% 89%
        "300": 49.8 100% 70%
        "500": 49.2 100% 50%
        "700": 45 100% 43.9%
        "900": 39.1 100% 27.1%
      secondary:
        "100": 1.9 100% 93.9%
        "300": 2.5 100% 76.1%
        "500": 357.6 78.7% 49.8%
        "700": 357.1 81.9% 39%
        "900": 357 83.3% 23.5%
      tertiary:
        "100": 29 59.2% 90.4%
        "300": 28.2 48.6% 65.7%
        "500": 25 54% 39.2%
        "700": 22.2 63.5% 22.5%
        "900": 22 67.2% 12%
    neutral:
      neutral:
        "100": 45 100% 96.9%
        "300": 42.1 62.7% 85.3%
        "500": 33.2 27.2% 53.1%
        "700": 27.1 50.8% 23.9%
        "900": 24.7 58.6% 11.4%
    status:
      danger:
        "100": 0 87.1% 93.9%
        "300": 0 80.4% 80%
        "500": 0 68.2% 53.1%
        "700": 0 68% 38%
        "900": 0 71.2% 21.8%
      success:
        "100": 130.9 52.4% 91.8%
        "300": 133.8 49.3% 70.6%
        "500": 135.9 56.3% 42.2%
        "700": 136.8 61.6% 29.6%
        "900": 140.4 65.4% 15.9%
      warning:
        "100": 33.9 100% 91%
        "300": 31.6 100% 73.9%
        "500": 31.5 89.2% 52.7%
        "700": 30.5 91.4% 36.7%
        "900": 30 94.3% 20.8%
  semantic:
    accent: "{color.expressive.tertiary.700}"
    accent-foreground: "{color.expressive.primary.300}"
    background: "{color.expressive.primary.100}"
    border: "{color.neutral.neutral.300}"
    card: "{color.neutral.neutral.100}"
    card-foreground: "{color.neutral.neutral.900}"
    destructive: "{color.status.danger.700}"
    destructive-foreground: "{color.neutral.neutral.100}"
    foreground: "{color.neutral.neutral.900}"
    input: "{color.neutral.neutral.300}"
    muted: "{color.neutral.neutral.300}"
    muted-foreground: "{color.neutral.neutral.700}"
    popover: "{color.neutral.neutral.100}"
    popover-foreground: "{color.neutral.neutral.900}"
    primary: "{color.expressive.primary.500}"
    primary-foreground: "{color.expressive.tertiary.900}"
    ring: "{color.expressive.secondary.500}"
    secondary: "{color.expressive.secondary.500}"
    secondary-foreground: "{color.neutral.neutral.100}"
    success: "{color.status.success.700}"
    success-foreground: "{color.neutral.neutral.100}"
    warning: "{color.status.warning.500}"
    warning-foreground: "{color.neutral.neutral.900}"
components:
  button:
    secondary:
      outlineColor: foreground
      outlineWidth: 2px
      style: outline
    shadow: md
  menu:
    shadow: lg
description: "Warm, playful Luker breakfast-brand system: sunny dominant yellow,
  heart-red accents, cocoa-brown text, chunky rounded display type and pill
  buttons for a mobile-first rewards app."
font:
  poppins:
    cssFamilyName: Poppins
    fallback: sans-serif
    source: google
    sourceFamilyId: Poppins
  rubik:
    cssFamilyName: Rubik
    fallback: sans-serif
    source: google
    sourceFamilyId: Rubik
id: 5e05ccda-14ce-422b-a97d-835ea4dda83c
radii:
  button: 9999px
  full: 9999px
  lg: 1.25rem
  md: 0.875rem
  none: 0px
  sm: 0.5rem
  xl: 2rem
spacing:
  2xl: 3rem
  3xl: 4.5rem
  lg: 1.5rem
  md: 1rem
  sm: 0.5rem
  xl: 2rem
  xs: 0.25rem
type:
  scale:
    body:
      fontKey: poppins
      fontSize: 1rem
      fontStyle: normal
      letterSpacing: normal
      lineHeight: "1.55"
    caption:
      fontKey: poppins
      fontSize: 0.75rem
      fontStyle: normal
      letterSpacing: 0.02em
      lineHeight: "1.4"
    display:
      fontKey: rubik
      fontSize: clamp(2.75rem, 11vw, 5.5rem)
      fontStyle: normal
      letterSpacing: -0.02em
      lineHeight: "0.95"
    heading:
      fontKey: rubik
      fontSize: clamp(1.5rem, 5vw, 2.25rem)
      fontStyle: normal
      letterSpacing: -0.01em
      lineHeight: "1.1"
    label:
      fontKey: poppins
      fontSize: 0.9375rem
      fontStyle: normal
      letterSpacing: 0.01em
      lineHeight: "1.3"
  weights:
    body: 400
    caption: 500
    display: 900
    heading: 800
    label: 600
version: 1
---

Warm, playful Luker breakfast-brand system: sunny dominant yellow, heart-red accents, cocoa-brown text, chunky rounded display type and pill buttons for a mobile-first rewards app.