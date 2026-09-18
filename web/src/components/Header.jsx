import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Icon } from './IconSprite.jsx'
import { WHATSAPP_LINK } from '../data/content.js'
import styles from './Header.module.css'

function WhatsAppCta({ className, onClick }) {
  return (
    <motion.a
      className={`btn btn-stamp ${className}`}
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener"
      onClick={onClick}
      initial="rest"
      whileHover="hover"
      whileTap="hover"
      animate="rest"
      variants={{ rest: { y: 0, boxShadow: '0 3px 0 var(--color-stamp-deep)' }, hover: { y: -2, boxShadow: '0 5px 0 var(--color-stamp-deep)' } }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
    >
      <Icon name="whatsapp" size={16} />
      Pedir por WhatsApp
    </motion.a>
  )
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className={styles.header}>
      <div className={`wrap ${styles.inner}`}>
        <a className={styles.brand} href="#top">
          La Caleta<span>.</span>
        </a>

        <nav className={styles.nav}>
          <a href="#carta">La carta</a>
          <a href="#ubicacion">Ubicación</a>
          <a href="#contacto">Contacto</a>
        </nav>

        <WhatsAppCta className={styles.headerCta} />

        <button
          className={styles.navToggle}
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <Icon name={menuOpen ? 'close' : 'menu'} size={24} />
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="main-nav"
            className={styles.mobileNav}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="wrap">
              <a href="#carta" onClick={() => setMenuOpen(false)}>La carta</a>
              <a href="#ubicacion" onClick={() => setMenuOpen(false)}>Ubicación</a>
              <a href="#contacto" onClick={() => setMenuOpen(false)}>Contacto</a>
              <WhatsAppCta className={styles.mobileCta} onClick={() => setMenuOpen(false)} />
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
