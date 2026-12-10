import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Icon } from './IconSprite.jsx'
import { WHATSAPP_LINK } from '../data/content.js'
import styles from './Header.module.css'

function WhatsAppCta({ className, onClick }) {
  return (
    <a
      className={`btn-quiet ${className}`}
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener"
      onClick={onClick}
    >
      <Icon name="whatsapp" size={16} />
      Pedir por WhatsApp
    </a>
  )
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className={styles.header}>
      <div className={styles.pill}>
        <div className={styles.inner}>
          <a className={styles.brand} href="#top">
            La Caleta
          </a>

          <nav className={styles.nav} aria-label="Principal">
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
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            >
              <a href="#carta" onClick={() => setMenuOpen(false)}>La carta</a>
              <a href="#ubicacion" onClick={() => setMenuOpen(false)}>Ubicación</a>
              <a href="#contacto" onClick={() => setMenuOpen(false)}>Contacto</a>
              <WhatsAppCta className={styles.mobileCta} onClick={() => setMenuOpen(false)} />
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}
