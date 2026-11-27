import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import Media from './Media'

const moments = [
  { src: '/media/kiss-car.mp4', poster: '/media/kiss-car.jpg', t: 'Late drives.', d: 'When the city goes quiet.', grade: 'amber', shape: 'wide' },
  { src: '/media/couple-lights.mp4', poster: '/media/couple-lights.jpg', t: 'First nights.', d: 'Nervous, electric, unforgettable.', grade: 'wine', shape: 'tall' },
  { src: '/media/sleeping.mp4', poster: '/media/sleeping.jpg', t: 'Slow mornings.', d: 'Nowhere to be but here.', grade: 'amber', shape: 'wide' },
  { src: '/media/rain-reflection.mp4', poster: '/media/rain-reflection.jpg', t: 'Rainy evenings.', d: 'Two shadows, one umbrella.', grade: 'noir', shape: 'tall' },
  { src: '/media/img-car-night.jpg', t: 'Stolen moments.', d: 'The best ones are never planned.', grade: 'amber', shape: 'wide' },
]

export default function Moments() {
  const section = useRef(null)
  const track = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add('(min-width: 900px)', () => {
        const dist = () => track.current.scrollWidth - window.innerWidth
        const tween = gsap.to(track.current, {
          x: () => -dist(), ease: 'none',
          scrollTrigger: {
            trigger: section.current, start: 'top top', end: () => '+=' + dist(),
            scrub: 1, pin: true, invalidateOnRefresh: true,
          },
        })
        // inner parallax inside each frame
        gsap.utils.toArray('.moment .graded__inner').forEach((el) => {
          gsap.fromTo(el, { xPercent: -8 }, {
            xPercent: 8, ease: 'none',
            scrollTrigger: { trigger: el.closest('.moment'), containerAnimation: tween, start: 'left right', end: 'right left', scrub: true },
          })
        })
        gsap.utils.toArray('.moment__cap').forEach((el) => {
          gsap.from(el.children, {
            y: 40, opacity: 0, stagger: 0.08, duration: 1, ease: 'expo.out',
            scrollTrigger: { trigger: el, containerAnimation: tween, start: 'left 85%' },
          })
        })
      })
    }, section)
    return () => ctx.revert()
  }, [])

  return (
    <section className="moments" id="moments" ref={section}>
      <div className="moments__track" ref={track}>
        <div className="moments__intro">
          <p className="label">( Moments )</p>
          <h2 className="h2">Made for the<br /><em>in-betweens.</em></h2>
          <p className="muted">Love doesn't keep a schedule. Neither should protection.</p>
          <div className="moments__hint"><span /> Keep scrolling</div>
        </div>
        {moments.map((m, i) => (
          <figure key={m.t} className={`moment moment--${m.shape}`}>
            <Media src={m.src} poster={m.poster} grade={m.grade} className="moment__media" alt={m.t} />
            <figcaption className="moment__cap">
              <span className="moment__n">0{i + 1} / 0{moments.length}</span>
              <h3>{m.t}</h3>
              <p>{m.d}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
