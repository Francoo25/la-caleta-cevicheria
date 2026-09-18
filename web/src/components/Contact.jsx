import { motion } from 'framer-motion'
import Reveal from './Reveal.jsx'
import { Icon } from './IconSprite.jsx'
import { WHATSAPP_LINK } from '../data/content.js'
import styles from './Contact.module.css'

export default function Contact() {
  return (
    <section id="contacto" className={`section ${styles.contact}`}>
      <Reveal as="div" className={`wrap ${styles.contactInner}`}>
        <h2>¿Antojo <span>de ceviche</span>?</h2>
        <p className={styles.contactSubtitle}>Escríbenos y coordinamos tu pedido o tu mesa para el fin de semana.</p>
        <motion.a
          className={`btn btn-stamp btn-lg ${styles.cta}`}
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
          Escríbenos por WhatsApp
        </motion.a>
      </Reveal>
    </section>
  )
}
