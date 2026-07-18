import { AnimatePresence, motion } from 'framer-motion'
import { useCallback, useRef, useState } from 'react'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Ingredients from './components/Ingredients.jsx'
import Product3D from './components/Product3D.jsx'
import Ritual from './components/Ritual.jsx'
import Buy from './components/Buy.jsx'
import Footer from './components/Footer.jsx'

const PRICE = 34

export default function App() {
  const [count, setCount] = useState(0)
  const [toast, setToast] = useState(null)
  const timer = useRef(null)

  const showToast = useCallback((msg) => {
    setToast(msg)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setToast(null), 2200)
  }, [])

  const add = useCallback((n) => {
    setCount((c) => c + n)
    showToast(`${n > 1 ? `${n} boîtes ajoutées` : '1 boîte ajoutée'} — ${n * PRICE} €`)
  }, [showToast])

  const openCart = useCallback(() => {
    showToast(count === 0 ? 'Votre panier est vide' : `${count} article(s) · ${count * PRICE} €`)
  }, [count, showToast])

  return (
    <>
      <Nav count={count} onCart={openCart} />
      <main>
        <Hero onAdd={add} />
        <Ingredients />
        <Product3D />
        <Ritual />
        <Buy onAdd={add} />
      </main>
      <Footer />

      <AnimatePresence>
        {toast && (
          <motion.div
            className="toast"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
