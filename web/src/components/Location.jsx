import Reveal from './Reveal.jsx'
import { Icon } from './IconSprite.jsx'
import styles from './Location.module.css'

export default function Location() {
  return (
    <section id="ubicacion" className="section">
      <div className={`wrap ${styles.grid}`}>
        <Reveal>
          <h2>Encuéntranos <span>en Chorrillos</span></h2>
          <ul className={styles.infoList}>
            <li>
              <Icon name="pin" size={20} className={styles.infoIcon} />
              <span>Av. Defensores del Morro, cuadra 14 - Chorrillos, Lima</span>
            </li>
            <li>
              <Icon name="clock" size={20} className={styles.infoIcon} />
              <span>Martes a domingo, 11:00 am - 5:00 pm. Lunes cerrado.</span>
            </li>
          </ul>
          <a className={styles.linkChalk} href="https://www.google.com/maps/search/?api=query=Av.+Defensores+del+Morro+Chorrillos+Lima" target="_blank" rel="noopener">Cómo llegar</a>
        </Reveal>

        <Reveal className={`paper-card ${styles.miniMap}`} style={{ rotate: -1.5 }} aria-hidden="true">
          <svg viewBox="0 0 320 220">
            <path d="M10 190C60 170 90 130 70 90C55 60 90 30 140 35" fill="none" stroke="var(--color-ink-soft)" strokeWidth="3" strokeLinecap="round" strokeDasharray="1 14" />
            <path d="M140 35C190 40 210 70 260 60" fill="none" stroke="var(--color-ink-soft)" strokeWidth="3" strokeLinecap="round" strokeDasharray="1 14" />
            <circle cx="260" cy="60" r="9" fill="var(--color-stamp)" />
            <path d="M260 45 v-14 M254 33 h12" stroke="var(--color-stamp)" strokeWidth="3" strokeLinecap="round" />
          </svg>
        </Reveal>
      </div>
    </section>
  )
}
