import { BottomNav } from "../components/BottomNav"
import { EventsSection } from "../components/EventsSection"
import { Footer } from "../components/Footer"
import { GifBackground } from "../components/GifBackground"
import { Header } from "../components/Header"
import { Hero } from "../components/Hero"
import { HowItWorks } from "../components/HowItWorks"
import { ParallaxMarquee } from "../components/ParallaxMarquee"
import { PrizesSection } from "../components/PrizesSection"
import { RegisterSection } from "../components/RegisterSection"
import { VideoSection } from "../components/VideoSection"
import { useEmpaquesStore } from "../lib/useEmpaquesStore"
import { useLenis } from "../lib/useLenis"

export default function Index() {
  const store = useEmpaquesStore()
  useLenis()
  return (
    <main className="relative min-h-screen overflow-x-clip bg-background" data-oid="4d43a9cb5e" data-oid-component-root="true">
      <GifBackground />
      <div className="relative z-10 pb-44 md:pb-36" data-oid="59337d435b">
        <Header total={store.total} />
        <Hero empaques={store.empaques} />
        <ParallaxMarquee />
        <HowItWorks />
        <EventsSection />
        <RegisterSection store={store} />
        <PrizesSection total={store.total} />
        <VideoSection />
        <Footer />
      </div>
      <BottomNav />
    </main>
  )
}
