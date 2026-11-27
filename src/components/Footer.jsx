import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import Magnetic from './Magnetic'
import Media from './Media'
import { BRAND } from '../brand'

export default function Footer() {
  const root = useRef(null)
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.cta__big .line__inner', {
        yPercent: 110, stagger: 0.12, duration: 1.6, ease: 'expo.out',
        scrollTrigger: { trigger: '.cta', start: 'top 70%' },
      })
      gsap.fromTo('.footer__word span', { yPercent: 100 }, {
        yPercent: 0, stagger: 0.05, ease: 'expo.out', duration: 1.4,
        scrollTrigger: { trigger: '.footer__word', start: 'top 95%' },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  const submit = (e) => {
    e.preventDefault()
    if (email) setDone(true)
  }

  return (
    <footer className="footer" ref={root}>
      <div className="cta">
        <Media src="/media/sunset-lovers.mp4" poster="/media/sunset-lovers.jpg" grade="wine" className="cta__bg" alt="" />
        <div className="cta__content">
          <p className="label">( Join the inner circle )</p>
          <h2 className="cta__big">
            <span className="line"><span className="line__inner">Stay close.</span></span>
            <span className="line"><span className="line__inner"><em>Stay safe.</em></span></span>
          </h2>
          <p className="cta__sub">15% off your first order, early access to new drops, and zero spam. Ever.</p>
          <form className="cta__form" onSubmit={submit}>
            <input type="email" placeholder="Your email address" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <Magnetic className="btn" type="submit">{done ? 'Welcome in ✓' : 'Subscribe'}</Magnetic>
          </form>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="footer__cols">
          <div><h5>Shop</h5><a href="#products">Condoms</a><a href="#products">Flavoured</a><a href="#products">Lubes & Gels</a><a href="#products">Play</a></div>
          <div><h5>Learn</h5><a href="#craft">Our craft</a><a href="#faq">FAQ</a><a href="#faq">Sizing guide</a><a href="#faq">How to use</a></div>
          <div><h5>Company</h5><a href="#top">About</a><a href="#top">Journal</a><a href="#top">Contact</a><a href="#top">Privacy</a></div>
          <div><h5>Follow</h5><a href="#top">Instagram</a><a href="#top">YouTube</a><a href="#top">X / Twitter</a></div>
        </div>
        <div className="footer__word" aria-label={BRAND.name}>
          {BRAND.name.split('').map((c, i) => <span key={i}>{c}</span>)}
        </div>
        <p className="footer__note">
          Personal demo project — not affiliated with Durex or Reckitt. For adults 18+ · Condoms reduce but do not eliminate the risk of
          pregnancy and STIs. Film: Mixkit. Product photos: Wikimedia Commons — Achim Raschka (CC BY-SA 4.0), Dainis Graveris (CC BY 2.0), Corode, Sciencia58, Xehpuk, Tomhannen, Pava.
        </p>
      </div>
    </footer>
  )
}
