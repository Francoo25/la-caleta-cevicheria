import { motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { useState } from 'react'
import { Icon } from './IconSprite.jsx'
import { WHATSAPP_LINK } from '../data/content.js'
import styles from './FloatingWhatsApp.module.css'

// Aparece después de pasar la altura de la ventana (mismo criterio que
// "salir del hero" sin depender de un ref a esa sección).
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
      initial={{ opacity: 0, y: 12 }}
      animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
      style={{ pointerEvents: visible ? 'auto' : 'none' }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
    >
      <Icon name="whatsapp" size={26} />
    </motion.a>
  )
}
