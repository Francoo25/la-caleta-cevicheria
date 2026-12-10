import Reveal from './Reveal.jsx'
import { Icon } from './IconSprite.jsx'
import { WHATSAPP_LINK } from '../data/content.js'
import styles from './Contact.module.css'

export default function Contact() {
  return (
    <section id="contacto" className="section">
      <Reveal as="div" className={`wrap ${styles.inner}`}>
        <h2 className={styles.title}>¿Antojo de ceviche?</h2>
        <div className={styles.side}>
          <p className="lead">Escríbenos y coordinamos tu pedido o tu mesa para el fin de semana.</p>
          <a className={`btn ${styles.cta}`} href={WHATSAPP_LINK} target="_blank" rel="noopener">
            <Icon name="whatsapp" size={20} />
            Escríbenos por WhatsApp
          </a>
        </div>
      </Reveal>
    </section>
  )
}
