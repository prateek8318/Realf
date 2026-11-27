import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Media from './Media'

const reviews = [
  { q: 'Thin Feel honestly feels like nothing — and that’s the whole point.', n: 'Arjun & Meera', c: 'Bengaluru' },
  { q: 'No latex smell, beautiful packaging, and it arrived in a plain box. Feels like a luxury product.', n: 'Rohit', c: 'Mumbai' },
  { q: 'Performa genuinely changed things for us. We’re never going back.', n: 'Karan', c: 'Delhi' },
  { q: 'The Massage 2-in-1 is now a permanent part of date night. Silky, never sticky.', n: 'Sneha', c: 'Pune' },
]

export default function Testimonials() {
  const [i, setI] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % reviews.length), 6000)
    return () => clearInterval(id)
  }, [])

  const r = reviews[i]
  return (
    <section className="testimonials" id="reviews">
      <Media src="/media/smoke.mp4" poster="/media/smoke.jpg" grade="noir" className="testimonials__bg" alt="" />
      <div className="testimonials__content">
        <p className="label">( In their words )</p>
        <div className="stars">★★★★★ <span>4.9 from 38,000+ verified couples</span></div>

        <div className="testimonials__stage">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={i}
              initial={{ opacity: 0, y: 30, filter: 'blur(14px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -30, filter: 'blur(14px)' }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <p>“{r.q}”</p>
              <footer>— {r.n}, <span>{r.c}</span></footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        <div className="dots">
          {reviews.map((_, k) => (
            <button key={k} onClick={() => setI(k)} aria-label={`Review ${k + 1}`}>
              {k === i && <motion.span layoutId="dot" className="dots__fill" />}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
