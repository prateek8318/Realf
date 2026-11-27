import { motion } from 'framer-motion'

const items = ['Thin Feel', 'Fetherlite', 'Performa', 'Flavoured', 'Play Massage 2-in-1', 'Hands Off', 'Eyes Off']

export default function Marquee() {
  const row = [...items, ...items]
  return (
    <section className="marquee" aria-hidden>
      <motion.div className="marquee__track" animate={{ x: ['0%', '-50%'] }} transition={{ duration: 40, ease: 'linear', repeat: Infinity }}>
        {row.map((t, i) => (
          <span key={i}>{i % 2 ? <em>{t}</em> : t}<i>✦</i></span>
        ))}
      </motion.div>
    </section>
  )
}
