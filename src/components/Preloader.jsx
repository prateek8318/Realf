import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { BRAND } from '../brand'

export default function Preloader({ onDone }) {
  const [count, setCount] = useState(0)
  const done = useRef(onDone)

  useEffect(() => {
    let n = 0
    const id = setInterval(() => {
      n = Math.min(100, n + Math.ceil(Math.random() * 6))
      setCount(n)
      if (n === 100) {
        clearInterval(id)
        setTimeout(() => done.current(), 600)
      }
    }, 40)
    return () => clearInterval(id)
  }, [])

  return (
    <motion.div
      className="preloader"
      exit={{ clipPath: 'inset(0 0 100% 0)' }}
      transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="preloader__name">
        {BRAND.name.split('').map((ch, i) => (
          <span key={i} className="preloader__clip">
            <motion.span
              initial={{ y: '110%' }}
              animate={{ y: 0 }}
              transition={{ delay: 0.15 + i * 0.07, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            >
              {ch}
            </motion.span>
          </span>
        ))}
      </div>
      <div className="preloader__bar"><span style={{ transform: `scaleX(${count / 100})` }} /></div>
      <div className="preloader__meta">
        <span>{BRAND.descriptor}</span>
        <span>{String(count).padStart(3, '0')}</span>
      </div>
    </motion.div>
  )
}
