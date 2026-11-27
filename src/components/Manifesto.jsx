import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import Media from './Media'

const TEXT =
  'We believe the most intimate moments deserve the most thoughtful protection. Nothing clinical. Nothing awkward. Just a whisper-thin layer of confidence — made for the two of you, and nothing in between.'

const ACCENT = new Set(['intimate', 'thoughtful', 'confidence', 'two'])

export default function Manifesto() {
  const root = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.manifesto__w', { opacity: 0.12 }, {
        opacity: 1, stagger: 0.08, ease: 'none',
        scrollTrigger: { trigger: '.manifesto__text', start: 'top 80%', end: 'bottom 45%', scrub: true },
      })
      gsap.utils.toArray('.manifesto__img').forEach((el, i) => {
        gsap.fromTo(el, { yPercent: 20 + i * 15 }, {
          yPercent: -20 - i * 15, ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
        })
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section className="manifesto" ref={root}>
      <p className="label">( Our belief )</p>
      <p className="manifesto__text">
        {TEXT.split(' ').map((w, i) => {
          const clean = w.replace(/[^a-z]/gi, '').toLowerCase()
          return (
            <span key={i} className={`manifesto__w ${ACCENT.has(clean) ? 'is-accent' : ''}`}>{w} </span>
          )
        })}
      </p>
      <Media src="/media/img-hands-love.jpg" grade="amber" className="manifesto__img manifesto__img--a" alt="Hands held together" />
      <Media src="/media/img-flirt-sunset.jpg" grade="wine" className="manifesto__img manifesto__img--b" alt="Couple silhouette at dusk" />
    </section>
  )
}
