import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import Media from './Media'

const layers = [
  { t: 'Natural latex core', d: 'Centrifuge-purified and de-proteinised to reduce odour and allergens.' },
  { t: 'Silk-touch lubricant', d: 'Medical-grade, water-based, pH-balanced for natural glide.' },
  { t: 'Reservoir tip', d: 'Teat-ended design for extra comfort and peace of mind.' },
  { t: 'Hermetic foil seal', d: 'Light-proof, triple-laminated. Fresh for five years.' },
]

const stats = [
  { v: 99.9, s: '%', l: 'Barrier efficacy in lab tests', dec: 1 },
  { v: 2, s: 'M+', l: 'Couples, and counting', dec: 0 },
  { v: 4.9, s: '/5', l: 'Average verified rating', dec: 1 },
  { v: 48, s: 'h', l: 'Discreet delivery, pan-India', dec: 0 },
]

export default function Craft() {
  const root = useRef(null)
  const inner = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.craft__media', { clipPath: 'inset(18% 18% 18% 18%)' }, {
        clipPath: 'inset(0% 0% 0% 0%)', ease: 'none',
        scrollTrigger: { trigger: '.craft__media', start: 'top 90%', end: 'top 25%', scrub: true },
      })
      gsap.fromTo(inner.current, { scale: 1.15 }, {
        scale: 1, ease: 'none',
        scrollTrigger: { trigger: '.craft__media', start: 'top bottom', end: 'bottom top', scrub: true },
      })
      gsap.utils.toArray('.craft__layer').forEach((el) => {
        gsap.from(el, { y: 50, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%' } })
      })
      gsap.utils.toArray('.stat__num').forEach((el) => {
        const end = parseFloat(el.dataset.v)
        const dec = parseInt(el.dataset.dec, 10)
        const o = { n: 0 }
        gsap.to(o, {
          n: end, duration: 2.4, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%' },
          onUpdate: () => { el.textContent = o.n.toFixed(dec) },
        })
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section className="section craft" id="craft" ref={root}>
      <div className="craft__grid">
        <Media src="/media/img-hands-love.jpg" grade="amber" className="craft__media" innerRef={inner} alt="Two hands held together" />
        <div className="craft__text">
          <p className="label">( The craft )</p>
          <h2 className="h2">Obsessive care,<br /><em>invisible results.</em></h2>
          <div className="craft__layers">
            {layers.map((l, i) => (
              <div className="craft__layer" key={l.t}>
                <span>0{i + 1}</span>
                <div><h4>{l.t}</h4><p>{l.d}</p></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="stats">
        {stats.map((s) => (
          <div className="stat" key={s.l}>
            <div className="stat__value">
              <span className="stat__num" data-v={s.v} data-dec={s.dec}>0</span><em>{s.s}</em>
            </div>
            <p>{s.l}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
