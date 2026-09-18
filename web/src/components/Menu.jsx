import { motion, useReducedMotion } from 'framer-motion'
import Reveal from './Reveal.jsx'
import { Icon } from './IconSprite.jsx'
import { menuCategories } from '../data/content.js'
import styles from './Menu.module.css'

const stampVariants = {
  hidden: { opacity: 0, scale: 1.6, rotate: -22 },
  visible: {
    opacity: 0.85,
    scale: 1,
    rotate: -9,
    transition: { type: 'spring', stiffness: 260, damping: 14, delay: 0.35 },
  },
}

function StampBadge() {
  const reducedMotion = useReducedMotion()
  return (
    <motion.div
      className={styles.stamp}
      aria-hidden="true"
      variants={reducedMotion ? undefined : stampVariants}
      initial={reducedMotion ? { opacity: 0.85, rotate: -9 } : 'hidden'}
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
    >
      <svg viewBox="0 0 140 140">
        <circle cx="70" cy="70" r="62" fill="none" stroke="currentColor" strokeWidth="3" />
        <circle cx="70" cy="70" r="52" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path id="stamp-arc-top" d="M18 78C24 40 48 14 70 14C92 14 116 40 122 78" fill="none" />
        <path id="stamp-arc-bottom" d="M26 96C36 116 52 126 70 126C88 126 104 116 114 96" fill="none" />
        <text className={styles.stampText}>
          <textPath href="#stamp-arc-top" startOffset="50%" textAnchor="middle">MERCADO DEL DÍA</textPath>
        </text>
        <text className={styles.stampText}>
          <textPath href="#stamp-arc-bottom" startOffset="50%" textAnchor="middle">CHORRILLOS · LIMA</textPath>
        </text>
      </svg>
      <Icon name="fish" size={26} className={styles.stampIcon} />
    </motion.div>
  )
}

export default function Menu() {
  return (
    <section id="carta" className="section">
      <div className="wrap">
        <Reveal className="section-head">
          <h2>La carta <span>de hoy</span></h2>
          <p className="section-note">Precios en soles. Pescado y mariscos comprados en el terminal pesquero cada mañana.</p>
        </Reveal>

        <Reveal className={`paper-card ${styles.menuBoard}`}>
          <StampBadge />
          {menuCategories.map((category) => (
            <div key={category.name} className={styles.menuCategory}>
              <h3><Icon name="fish" size={18} className={styles.categoryIcon} />{category.name}</h3>
              <ul className={styles.menuList}>
                {category.items.map((item) => (
                  <li key={item.name}>
                    <span className={styles.menuItemName}>{item.name}</span>
                    <span className={styles.menuDots} />
                    <span className={styles.menuPrice}>{item.price}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
