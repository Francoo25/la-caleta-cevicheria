import { useEffect, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Icon } from './IconSprite.jsx'
import { WHATSAPP_LINK, isOpenNow } from '../data/content.js'
import styles from './Hero.module.css'

export default function Hero() {
  const [open, setOpen] = useState(null)
  const reducedMotion = useReducedMotion()
  const { scrollY } = useScroll()
  const dustY = useTransform(scrollY, [0, 500], [0, 40], { clamp: true })

  useEffect(() => {
    setOpen(isOpenNow())
  }, [])

  return (
    <section id="top" className={styles.hero}>
      {!reducedMotion && (
        <motion.div
          className={styles.chalkDust}
          aria-hidden="true"
          style={{ y: dustY }}
          animate={{ x: [0, 10, -8, 0] }}
          transition={{ duration: 22, ease: 'easeInOut', repeat: Infinity, repeatType: 'mirror' }}
        />
      )}

      <div className={styles.heroInner}>
        <svg className={styles.heroArc} viewBox="0 0 1000 160" aria-hidden="true">
          <path id="arc-path" d="M40 150C220 20 780 20 960 150" fill="none" />
          <text className={styles.heroArcText}>
            <textPath href="#arc-path" startOffset="50%" textAnchor="middle">Pescado fresco todos los días</textPath>
          </text>
        </svg>

        <p className={styles.openTag} aria-live="polite">
          <span className={`${styles.openDot} ${open === null ? '' : open ? styles.isOpen : styles.isClosed}`} />
          <span>
            {open === null
              ? 'Comprobando horario...'
              : open
                ? 'Abierto ahora'
                : 'Cerrado ahora - vuelve de 11am a 5pm'}
          </span>
        </p>

        <h1 className={styles.heroTitle}>
          La Caleta<br />
          <span className={styles.heroTitleAccent}>Cevichería</span>
        </h1>

        <svg className={styles.chalkUnderline} viewBox="0 0 420 40" aria-hidden="true">
          <motion.path
            d="M8 26C90 10 210 8 300 18C330 21 370 14 412 24"
            fill="none"
            stroke="var(--color-chalk-yellow)"
            strokeWidth="5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
          />
        </svg>

        <p className={styles.heroSubtitle}>Ceviche del día, servido frente al mar en Chorrillos.</p>

        <div className={styles.heroActions}>
          <motion.a
            className="btn btn-stamp btn-lg"
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener"
            initial="rest"
            whileHover="hover"
            whileTap="hover"
            animate="rest"
            variants={{ rest: { y: 0, boxShadow: '0 3px 0 var(--color-stamp-deep)' }, hover: { y: -2, boxShadow: '0 5px 0 var(--color-stamp-deep)' } }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <Icon name="whatsapp" size={20} />
            Pedir por WhatsApp
          </motion.a>
          <a className={styles.linkChalk} href="#carta">Ver la carta</a>
        </div>
      </div>
    </section>
  )
}
