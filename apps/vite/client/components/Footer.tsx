import { Instagram } from "lucide-react"

export function Footer() {
  return (
    <footer className="relative px-ds-md pb-ds-xl pt-ds-2xl" data-oid="53c04e894a" data-oid-component-root="true">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-ds-md rounded-xl bg-card/90 p-ds-lg text-center shadow-xl backdrop-blur sm:flex-row sm:justify-between sm:text-left" data-oid="319c0e1838">
        <h2 className="font-display text-heading font-black uppercase text-accent" data-oid="26960514c6">Conoce más en:</h2>
        <a href="https://www.instagram.com/chocolateluker/" target="_blank" rel="noreferrer" className="ds-button min-h-14 gap-ds-sm bg-secondary px-ds-lg text-lg text-secondary-foreground shadow-lg hover:bg-secondary/90" data-oid="93c7bdd960">
          <Instagram className="size-6" data-oid="0a24fd4ca9" />
          @chocolateluker
        </a>
      </div>
      <p className="mt-ds-md text-center text-caption font-caption text-muted-foreground" data-oid="8f77b50266">Luker · 120 años haciendo magia en las mañanas. Promoción válida hasta el 31 de diciembre.</p>
    </footer>
  )
}
