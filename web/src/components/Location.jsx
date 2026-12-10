import { useEffect, useState } from 'react'
import Reveal from './Reveal.jsx'
import { Icon } from './IconSprite.jsx'
import { isOpenNow } from '../data/content.js'
import styles from './Location.module.css'

export default function Location() {
  const [open, setOpen] = useState(null)

  useEffect(() => {
    setOpen(isOpenNow())
  }, [])

  return (
    <section id="ubicacion" className="band-ink section">
      <div className={`wrap ${styles.grid}`}>
        <Reveal className={styles.copy}>
          <h2>Encuéntranos en Chorrillos</h2>
          <p className={styles.status} aria-live="polite">
            {open === null
              ? 'Comprobando horario...'
              : open
                ? 'Abierto ahora'
                : 'Cerrado ahora - vuelve de 11am a 5pm'}
          </p>
          <a className={`link-ink ${styles.route}`} href="https://www.google.com/maps/search/?api=query=Av.+Defensores+del+Morro+Chorrillos+Lima" target="_blank" rel="noopener">Cómo llegar</a>
        </Reveal>

        <Reveal as="dl" className={styles.facts}>
          <div className={styles.row}>
            <dt className={styles.label}><Icon name="pin" size={18} />Dirección</dt>
            <dd className={styles.value}>Av. Defensores del Morro, cuadra 14 - Chorrillos, Lima</dd>
          </div>
          <div className={styles.row}>
            <dt className={styles.label}><Icon name="clock" size={18} />Horario</dt>
            <dd className={styles.value}>Martes a domingo, 11:00 am - 5:00 pm. Lunes cerrado.</dd>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
