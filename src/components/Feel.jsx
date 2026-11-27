import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import Media from './Media'

export default function Feel() {
  const root = useRef(null)
  const inner = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(inner.current, { yPercent: -12, scale: 1.15 }, {
        yPercent: 12, scale: 1, ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
      })
      gsap.from('.feel__num span', {
        yPercent: 100, stagger: 0.04, duration: 1.4, ease: 'expo.out',
        scrollTrigger: { trigger: '.feel__num', start: 'top 80%' },
      })
      gsap.from('.feel__copy > *', {
        y: 40, opacity: 0, stagger: 0.1, duration: 1.2, ease: 'expo.out',
        scrollTrigger: { trigger: '.feel__copy', start: 'top 85%' },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section className="feel" id="feel" ref={root}>
      <Media src="/media/silk.mp4" poster="/media/silk.jpg" grade="wine" className="feel__media" innerRef={inner} alt="Flowing silk" />
      <div className="feel__content">
        <p className="label">( The feeling )</p>
        <div className="feel__num" aria-label="0.036 millimetres">
          {'0.036'.split('').map((c, i) => <span key={i}>{c}</span>)}
          <small>mm</small>
        </div>
        <div className="feel__copy">
          <h2 className="h2">Thinner than <em>a whisper.</em></h2>
          <p>Our latex is centrifuge-purified and drawn to just 0.036 millimetres — thinner than a strand
            of hair, yet tested to hold over forty litres of air. You'll feel warmth. Texture. Each other.
            Not us.</p>
        </div>
      </div>
    </section>
  )
}
