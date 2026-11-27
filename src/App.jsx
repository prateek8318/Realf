import { useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import Preloader from './components/Preloader'
import Cursor from './components/Cursor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Manifesto from './components/Manifesto'
import Showcase from './components/Showcase'
import Feel from './components/Feel'
import Marquee from './components/Marquee'
import Products from './components/Products'
import Moments from './components/Moments'
import Craft from './components/Craft'
import Testimonials from './components/Testimonials'
import Faq from './components/Faq'
import Footer from './components/Footer'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.3, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) })
    window.__lenis = lenis
    lenis.on('scroll', ScrollTrigger.update)
    const raf = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(raf)
      lenis.destroy()
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = loading ? 'hidden' : ''
    if (loading) window.__lenis?.stop()
    else {
      window.__lenis?.start()
      // media/fonts change layout after load — recalc pin positions
      requestAnimationFrame(() => ScrollTrigger.refresh())
      document.fonts?.ready.then(() => ScrollTrigger.refresh())
    }
  }, [loading])

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && <Preloader key="pre" onDone={() => setLoading(false)} />}
      </AnimatePresence>
      <Cursor />
      <div className="grain" aria-hidden />
      <Navbar />
      <main>
        <Hero ready={!loading} />
        <Manifesto />
        <Showcase />
        <Feel />
        <Marquee />
        <Products />
        <Moments />
        <Craft />
        <Testimonials />
        <Faq />
      </main>
      <Footer />
    </>
  )
}
