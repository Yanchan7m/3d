import { motion } from 'framer-motion'

const STEPS = [
  { n: '01', h: 'Au réveil', p: "Une gélule avec un grand verre d'eau, avant le petit-déjeuner. Le maca prend le relais." },
  { n: '02', h: 'Au déjeuner', p: "La seconde gélule pendant le repas — la curcumine s'absorbe mieux avec un corps gras." },
  { n: '03', h: 'Sur la durée', p: "Les adaptogènes agissent en fond. Comptez une cure de trois semaines pour ressentir l'équilibre." },
]

export default function Ritual() {
  return (
    <section id="rituel" className="band">
      <div className="wrap sec-pad">
        <motion.div
          className="sec-head"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8 }}
        >
          <div className="label">Le rituel</div>
          <h2>Simple, deux fois par jour.</h2>
        </motion.div>
        <div className="steps">
          {STEPS.map((s, i) => (
            <motion.div
              className="step"
              key={s.n}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
            >
              <div className="num">{s.n}</div>
              <h3>{s.h}</h3>
              <p>{s.p}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
