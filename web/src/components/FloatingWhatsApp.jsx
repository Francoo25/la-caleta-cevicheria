import { motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { useState } from 'react'
import { Icon } from './IconSprite.jsx'
import { WHATSAPP_LINK } from '../data/content.js'
import styles from './FloatingWhatsApp.module.css'

// Reemplaza el IntersectionObserver sobre #top de la v1: aparece después de
// pasar la altura de la ventana (el hero mide ~92vh), mismo criterio que
// "salir del hero" sin depender de un ref a esa sección.
export default function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (y) => {
    setVisible(y > window.innerHeight * 0.8)
  })

  return (
    <motion.a
      className={styles.floatWhatsapp}
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener"
      aria-label="Escribir por WhatsApp"
      initial={{ opacity: 0, y: 12, scale: 0.9 }}
      animate={visible ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 12, scale: 0.9 }}
      style={{ pointerEvents: visible ? 'auto' : 'none' }}
      whileHover={{ backgroundColor: 'var(--color-stamp-deep)' }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
    >
      <Icon name="whatsapp" size={26} />
    </motion.a>
  )
}
