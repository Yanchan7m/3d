import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef, useState } from 'react'
import Jar3D from './Jar3D.jsx'
import { useDarkMode } from '../useTheme.js'

const FACTS = [
  ['Format', '60 gélules végétales'],
  ['Cure', '1 mois'],
  ['Prise', '2 par jour, au repas'],
  ['Contenant', 'Verre ambré recyclable'],
]

export default function Buy({ onAdd }) {
  const dark = useDarkMode()
  const [qty, setQty] = useState(1)
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const turn = useTransform(scrollYProgress, [0, 1], [0.1, 0.9])

  return (
    <section id="commander" ref={ref}>
      <div className="wrap sec-pad">
        <div className="buy">
          <div className="buy-stage">
            <Jar3D progress={turn} dark={dark} />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            <div className="label">Commander</div>
            <h2>Trois Racines</h2>
            <p style={{ color: 'var(--ink-soft)', marginTop: '1rem', maxWidth: '40ch' }}>
              La cure d'un mois. Livraison offerte dès la première commande, sans engagement.
            </p>
            <div className="price-lg">34&nbsp;€ <small>· soit 1,13 € / jour</small></div>

            <ul className="facts">
              {FACTS.map(([k, v]) => (
                <li key={k}><span className="k">{k}</span><span className="v">{v}</span></li>
              ))}
            </ul>

            <div className="buy-actions">
              <div className="qty" role="group" aria-label="Quantité">
                <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Retirer un">–</button>
                <span aria-live="polite">{qty}</span>
                <button type="button" onClick={() => setQty((q) => Math.min(9, q + 1))} aria-label="Ajouter un">+</button>
              </div>
              <button className="btn" onClick={() => onAdd(qty)}>Ajouter au panier</button>
            </div>

            <div className="microtrust">
              <span>Livraison offerte</span>
              <span>Paiement sécurisé</span>
              <span>Fabriqué en France</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
