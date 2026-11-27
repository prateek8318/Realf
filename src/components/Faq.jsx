import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const faqs = [
  ['How effective are Durex condoms?', 'When used correctly every time, latex condoms are about 98% effective at preventing pregnancy and greatly reduce the risk of most STIs. Every one of our condoms is electronically tested and meets ISO 4074 standards.'],
  ['Which size is right for me?', 'Our standard fit (53mm nominal width) suits most people. If it feels tight or slips, check our sizing guide or try our larger-fit range, which has a slightly roomier fit.'],
  ['Is delivery really discreet?', 'Yes. Orders ship in plain, unbranded boxes and the bank statement shows a neutral merchant name.'],
  ['Can I use oil-based lubricants?', 'No — oil-based products (baby oil, lotion, coconut oil) weaken latex. Use water-based or silicone-based lubricants only.'],
  ['Are the flavoured condoms safe for oral use?', 'Yes — flavoured condoms are designed for oral sex and use sugar-free flavouring. Like any condom, use a new one for each act and with water- or silicone-based lube only.'],
  ['Which lube should I pick?', 'Water-based lubes (like our Salted Caramel) are condom-safe and easy to wash off. The Play Massage 2-in-1 doubles as a body-massage gel. Avoid oil-based products with latex.'],
  ['What is the shelf life?', '5 years from manufacture when stored in a cool, dry place. Always check the expiry date printed on the foil.'],
]

export default function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section className="section faq" id="faq">
      <div className="section__head">
        <p className="label">( Questions )</p>
        <h2 className="h2">Let's talk <em>openly.</em></h2>
      </div>
      <div className="faq__list">
        {faqs.map(([q, a], i) => {
          const isOpen = open === i
          return (
            <div className={`faq__item ${isOpen ? 'is-open' : ''}`} key={q}>
              <button className="faq__q" onClick={() => setOpen(isOpen ? -1 : i)}>
                <span>{q}</span>
                <motion.span className="faq__plus" animate={{ rotate: isOpen ? 135 : 0 }} transition={{ type: 'spring', stiffness: 260, damping: 18 }}>+</motion.span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    className="faq__a"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p>{a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </section>
  )
}
