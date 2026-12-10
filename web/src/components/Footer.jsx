import { photos } from '../data/content.js'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`wrap ${styles.inner}`}>
        <div className={styles.col}>
          <p className={styles.brand}>La Caleta Cevichería</p>
          <p>Chorrillos, Lima</p>
        </div>

        <nav className={styles.col} aria-label="Pie de página">
          <a href="#carta">La carta</a>
          <a href="#ubicacion">Ubicación</a>
          <a href="#contacto">Contacto</a>
        </nav>

        <div className={styles.col}>
          <p>
            Sitio de ejemplo del portafolio de{' '}
            <a href="https://francoo25.github.io/farodev-site/" target="_blank" rel="noopener">FaroDev</a>
          </p>
          <p className="small">
            Fotografías:{' '}
            <a href={photos.hero.credit.href} target="_blank" rel="noopener">{photos.hero.credit.name}</a> ({photos.hero.credit.licence}),{' '}
            <a href={photos.carta.credit.href} target="_blank" rel="noopener">{photos.carta.credit.name}</a> ({photos.carta.credit.licence}), Wikimedia Commons
          </p>
        </div>
      </div>
    </footer>
  )
}
