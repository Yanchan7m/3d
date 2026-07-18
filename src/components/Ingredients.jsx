import { motion } from 'framer-motion'
import { useState } from 'react'

const DATA = [
  { src: '/curcuma.jpg', name: 'Curcuma', latin: 'Curcuma longa', desc: 'La racine dorée, titrée en curcumine, associée à la pipérine du poivre noir.', tag: 'Articulations · digestion' },
  { src: '/shiitake.jpg', name: 'Shiitaké', latin: 'Lentinula edodes', desc: 'Le champignon adaptogène, riche en bêta-glucanes, cultivé sur bois.', tag: 'Immunité · vitalité' },
  { src: '/maca.jpg', name: 'Maca', latin: 'Lepidium meyenii', desc: 'La racine des hauts plateaux andins, cultivée au-dessus de 4 000 m.', tag: 'Énergie · équilibre' },
]

const reveal = {
  hidden: { opacity: 0, y: 40 },
  show: (i) => ({ opacity: 1, y: 0, transition: { duration: 0.8, delay: i * 0.12, ease: [0.2, 0.7, 0.2, 1] } }),
}

function Ingredient({ item, index }) {
  const [ok, setOk] = useState(true)
  return (
    <motion.article
      className="ingredient"
      variants={reveal}
      custom={index}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className="ing-frame">
        {ok ? (
          <img src={item.src} alt={item.name} loading="lazy" onError={() => setOk(false)} />
        ) : (
          <div className="ing-ph">
            <b>{item.name}</b>
            <small>Déposez {item.src.slice(1)} dans /public</small>
          </div>
        )}
      </div>
      <h3 className="ing-name">{item.name}</h3>
      <div className="ing-latin">{item.latin}</div>
      <p className="ing-desc">{item.desc}</p>
      <span className="ing-tag">{item.tag}</span>
    </motion.article>
  )
}

export default function Ingredients() {
  return (
    <section id="ingredients">
      <div className="wrap sec-pad">
        <motion.div
          className="sec-head"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8 }}
        >
          <div className="label">La formule</div>
          <h2>Trois plantes, chacune pour une raison précise.</h2>
          <p>Aucune poudre de remplissage. Chaque ingrédient est là parce qu'il fait quelque chose — et rien d'autre ne vient s'ajouter.</p>
        </motion.div>

        <div className="trio">
          {DATA.map((item, i) => (
            <Ingredient key={item.name} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
