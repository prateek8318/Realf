import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

const callouts = [
  { k: '01', t: 'Hermetic foil', d: 'Light-proof laminated foil keeps every condom fresh for up to five years.', pos: 'tl' },
  { k: '02', t: 'Easy-tear edge', d: 'Crimped serrated edges open cleanly in the dark — no teeth, no fumbling.', pos: 'tr' },
  { k: '03', t: 'Silicone lubricated', d: 'Pre-lubricated for comfort right out of the packet.', pos: 'bl' },
  { k: '04', t: 'Electronically tested', d: 'Every single condom is checked before it is sealed.', pos: 'br' },
]

export default function Showcase() {
  const root = useRef(null)
  const stage = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: root.current, start: 'top top', end: '+=220%', scrub: 1, pin: true },
      })
      // the real packet turns in 3D as you scroll, foil glint sweeps across it
      tl.fromTo('.rp__tilt', { rotateY: -32, rotateX: 22, rotateZ: -14, scale: 0.78 }, { rotateY: 24, rotateX: -10, rotateZ: 6, scale: 1.04, duration: 3 }, 0)
        .fromTo('.rp__glint', { backgroundPosition: '-60% 0%' }, { backgroundPosition: '160% 0%', duration: 3 }, 0)
        .fromTo('.rp__float--a', { y: 140, rotate: -30 }, { y: -160, rotate: 10, duration: 3 }, 0)
        .fromTo('.rp__float--b', { y: -100, rotate: 20 }, { y: 180, rotate: -25, duration: 3 }, 0)
        .from('.showcase__title .line__inner', { yPercent: 110, stagger: 0.1, duration: 0.6 }, 0)
        .to('.showcase__title', { opacity: 0.07, duration: 0.6 }, 1.1)
      callouts.forEach((_, i) => {
        tl.from(`.callout--${i}`, { opacity: 0, y: 40, filter: 'blur(10px)', duration: 0.45 }, 0.5 + i * 0.5)
      })
    }, root)

    // gentle mouse parallax on top of the scroll rotation
    const el = stage.current
    const onMove = (e) => {
      const x = e.clientX / window.innerWidth - 0.5
      const y = e.clientY / window.innerHeight - 0.5
      gsap.to(el, { rotateY: x * 10, rotateX: -y * 8, duration: 1.2, ease: 'power3.out' })
    }
    window.addEventListener('mousemove', onMove)
    return () => { ctx.revert(); window.removeEventListener('mousemove', onMove) }
  }, [])

  return (
    <section className="showcase" ref={root}>
      <h2 className="showcase__title">
        <span className="line"><span className="line__inner">The</span></span>
        <span className="line"><span className="line__inner"><em>packet.</em></span></span>
      </h2>

      <div className="rp" ref={stage}>
        <img className="rp__float rp__float--a" src="/cutouts/packet-blue.webp" alt="" />
        <img className="rp__float rp__float--b" src="/cutouts/packet-purple.webp" alt="" />
        <div className="rp__tilt">
          <img className="rp__img" src="/cutouts/packet-red.webp" alt="Durex condom packet" />
          <div className="rp__glint" aria-hidden />
        </div>
        <div className="rp__shadow" aria-hidden />
      </div>

      {callouts.map((c, i) => (
        <div key={c.k} className={`callout callout--${i} callout--${c.pos}`}>
          <span className="callout__k">{c.k}</span>
          <h4>{c.t}</h4>
          <p>{c.d}</p>
        </div>
      ))}
    </section>
  )
}
