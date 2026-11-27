import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import Media from './Media'
import Magnetic from './Magnetic'
import { BRAND } from '../brand'

const Line = ({ children }) => (
  <span className="line"><span className="line__inner">{children}</span></span>
)

export default function Hero({ ready }) {
  const root = useRef(null)
  const frame = useRef(null)
  const inner = useRef(null)

  // intro — plays once the preloader has gone
  useEffect(() => {
    if (!ready) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
      tl.fromTo(inner.current.firstChild, { scale: 1.3 }, { scale: 1, duration: 3.2, ease: 'power3.out' })
        .from('.hero .line__inner', { yPercent: 115, duration: 1.6, stagger: 0.12 }, 0.2)
        .from('.hero__eyebrow, .hero__sub, .hero__cta > *', { y: 30, opacity: 0, duration: 1.2, stagger: 0.08 }, 0.7)
        .from('.hero__specs > *', { y: 20, opacity: 0, duration: 1, stagger: 0.08 }, 1)
    }, root)
    return () => ctx.revert()
  }, [ready])

  // scroll pin — created immediately so later pinned sections measure correctly
  useEffect(() => {
    const ctx = gsap.context(() => {
      // film frame shrinks into a rounded card, copy drifts away
      const st = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: 'top top', end: '+=90%', scrub: 1, pin: true },
      })
      st.to(frame.current, { clipPath: 'inset(7% 5% 7% 5% round 28px)', ease: 'none' }, 0)
        .to(inner.current, { scale: 1.25, ease: 'none' }, 0)
        .to('.hero__copy', { yPercent: -40, opacity: 0, ease: 'none' }, 0)
        .to('.hero__specs', { opacity: 0, y: 40, ease: 'none' }, 0)
    }, root)
    return () => ctx.revert()
  }, [])

  const scrollTo = (id) => window.__lenis?.scrollTo(id, { offset: -40 })

  return (
    <section className="hero" id="top" ref={root}>
      <div className="hero__frame" ref={frame}>
        <Media src="/media/hero-embrace.mp4" poster="/media/hero-embrace.jpg" grade="wine" className="hero__media" innerRef={inner} eager alt="Couple embracing against city lights" />
      </div>

      <div className="hero__copy">
        <p className="hero__eyebrow">{BRAND.name} — {BRAND.descriptor}</p>
        <h1 className="hero__title">
          <Line>Closer</Line>
          <Line>than <em>ever.</em></Line>
        </h1>
        <p className="hero__sub">
          Whisper-thin protection, crafted to disappear —<br />so nothing comes between the two of you.
        </p>
        <div className="hero__cta">
          <Magnetic className="btn" onClick={() => scrollTo('#products')}>Discover the collection</Magnetic>
          <Magnetic className="btn btn--ghost" onClick={() => scrollTo('#feel')}><span className="play">▶</span> Watch the film</Magnetic>
        </div>
      </div>

      <div className="hero__specs">
        <div><strong>0.036 mm</strong><span>Ultra-thin latex</span></div>
        <div><strong>100%</strong><span>Electronically tested</span></div>
        <div><strong>Vegan</strong><span>Natural, odour-free</span></div>
        <div className="hero__scrollcue"><span className="hero__scrolline" />Scroll</div>
      </div>
    </section>
  )
}
