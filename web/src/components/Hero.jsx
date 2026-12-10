import { Icon } from './IconSprite.jsx'
import { WHATSAPP_LINK, photos } from '../data/content.js'
import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section id="top" className={styles.hero}>
      <div className={`wrap ${styles.inner}`}>
        <div className={styles.copy}>
          <h1 className={styles.title}>
            La Caleta<br />
            Cevichería
          </h1>

          <p className={`lead ${styles.subtitle}`}>Ceviche del día, servido frente al mar en Chorrillos.</p>

          <div className={styles.actions}>
            <a className="btn" href={WHATSAPP_LINK} target="_blank" rel="noopener">
              <Icon name="whatsapp" size={20} />
              Pedir por WhatsApp
            </a>
            <a className="link-ink" href="#carta">Ver la carta</a>
          </div>
        </div>

        <figure className={`photo ${styles.figure}`}>
          <div className={styles.frame} data-slot="hero" data-alt={photos.hero.alt}>
            <img src={photos.hero.src} alt={photos.hero.alt} width="1280" height="878" fetchPriority="high" />
          </div>
          <figcaption className="small">Pescado fresco todos los días</figcaption>
        </figure>
      </div>
    </section>
  )
}
