import { useCallback, useEffect, useState } from 'react'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { Loader } from './components/layout/Loader'
import { CustomCursor } from './components/layout/CustomCursor'
import { Hero } from './components/sections/Hero'
import { About } from './components/sections/About'
import { Skills } from './components/sections/Skills'
import { Projects } from './components/sections/Projects'
import { Timeline } from './components/sections/Timeline'
import { Contact } from './components/sections/Contact'
import { useReducedMotion } from './hooks/useMediaQuery'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import { ScrollTrigger } from './lib/gsap'

/** Délai max d'attente de la scène 3D avant de masquer le loader quoi qu'il arrive. */
const LOADER_TIMEOUT = 5000

export default function App() {
  const reduced = useReducedMotion()
  const [sceneReady, setSceneReady] = useState(false)
  useSmoothScroll(!reduced)

  const onSceneReady = useCallback(() => setSceneReady(true), [])

  useEffect(() => {
    const id = setTimeout(() => setSceneReady(true), LOADER_TIMEOUT)
    return () => clearTimeout(id)
  }, [])

  // Recalcule les positions des ScrollTriggers une fois les polices chargées
  useEffect(() => {
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
  }, [])

  return (
    <>
      <Loader done={sceneReady} />
      <CustomCursor />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[300] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-white"
      >
        Aller au contenu
      </a>
      <Navbar />
      <main id="main">
        <Hero onSceneReady={onSceneReady} introReady={sceneReady} />
        <About />
        <Skills />
        <Projects />
        <Timeline />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
