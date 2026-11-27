import { forwardRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CATEGORIES, PRODUCTS } from '../data/products'

const inr = (n) => '₹' + n.toLocaleString('en-IN')

const ProductCard = forwardRef(function ProductCard({ p }, ref) {
  const [added, setAdded] = useState(false)
  const off = Math.round((1 - p.price / p.mrp) * 100)
  const add = () => { setAdded(true); setTimeout(() => setAdded(false), 1800) }

  return (
    <motion.article
      ref={ref}
      layout
      className="product"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="product__stage" data-hover>
        <img src={p.img} alt={p.name} loading="lazy" />
        <span className="product__tag">{p.tag}</span>
        {off > 0 && <span className="product__off">−{off}%</span>}
        <button className={`product__quick ${added ? 'is-added' : ''}`} onClick={add}>
          {added ? 'Added to bag ✓' : 'Quick add +'}
        </button>
      </div>
      <div className="product__info">
        <div>
          <p className="product__size">{p.size} · ★ {p.rating}</p>
          <h3>{p.name}</h3>
          <p className="product__desc">{p.desc}</p>
        </div>
        <div className="product__price">
          {inr(p.price)}
          <s>{inr(p.mrp)}</s>
        </div>
      </div>
    </motion.article>
  )
})

export default function Products() {
  const [cat, setCat] = useState('all')
  const list = cat === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.cat === cat)

  return (
    <section className="section products" id="products">
      <div className="section__head section__head--split">
        <div>
          <p className="label">( The collection )</p>
          <h2 className="h2">Everything for <em>the two of you.</em></h2>
        </div>
        <p className="muted">Condoms, flavours, lubes and a little play. Dermatologically tested,
          discreetly packed, delivered in 48 hours.</p>
      </div>

      <div className="tabs" role="tablist">
        {CATEGORIES.map((c) => {
          const n = c.id === 'all' ? PRODUCTS.length : PRODUCTS.filter((p) => p.cat === c.id).length
          return (
            <button key={c.id} role="tab" aria-selected={cat === c.id} className={`tab ${cat === c.id ? 'is-active' : ''}`} onClick={() => setCat(c.id)}>
              {cat === c.id && <motion.span layoutId="tabPill" className="tab__pill" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
              <span className="tab__label">{c.label} <sup>{n}</sup></span>
            </button>
          )
        })}
      </div>

      <motion.div layout className="products__grid">
        <AnimatePresence mode="popLayout">
          {list.map((p) => <ProductCard key={p.id} p={p} />)}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}
