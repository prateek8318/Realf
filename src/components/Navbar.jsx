import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BRAND } from '../brand'

const links = [
  ['Collection', '#products'],
  ['Moments', '#moments'],
  ['Craft', '#craft'],
  ['FAQ', '#faq'],
]

const go = (e, href) => {
  e.preventDefault()
  window.__lenis ? window.__lenis.scrollTo(href, { offset: -40 }) : document.querySelector(href)?.scrollIntoView()
}

export default function Navbar() {
  const [hidden, setHidden] = useState(false)
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    let last = 0
    const onScroll = () => {
      const y = window.scrollY
      setSolid(y > 60)
      setHidden(y > last && y > 500)
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <motion.nav
        className={`nav ${solid ? 'nav--solid' : ''}`}
        animate={{ y: hidden && !open ? -110 : 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <ul className="nav__links">
          {links.slice(0, 2).map(([label, href]) => (
            <li key={href}><a href={href} onClick={(e) => go(e, href)}><span data-text={label}>{label}</span></a></li>
          ))}
        </ul>

        <a href="#top" className="nav__logo" onClick={(e) => go(e, '#top')}>{BRAND.name}</a>

        <ul className="nav__links nav__links--right">
          {links.slice(2).map(([label, href]) => (
            <li key={href}><a href={href} onClick={(e) => go(e, href)}><span data-text={label}>{label}</span></a></li>
          ))}
          <li><a href="#products" className="nav__bag" onClick={(e) => go(e, '#products')}>Bag <sup>0</sup></a></li>
        </ul>

        <button className={`burger ${open ? 'is-open' : ''}`} onClick={() => setOpen(!open)} aria-label="Menu">
          <span /><span />
        </button>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            {links.map(([label, href], i) => (
              <motion.a
                key={href} href={href}
                initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.25 + i * 0.07, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                onClick={(e) => { setOpen(false); go(e, href) }}
              >
                <em>0{i + 1}</em> {label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
