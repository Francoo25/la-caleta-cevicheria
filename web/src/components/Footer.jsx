import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`wrap ${styles.inner}`}>
        <p>La Caleta Cevichería &middot; Chorrillos, Lima</p>
        <p className={styles.credit}>
          Sitio de ejemplo del portafolio de{' '}
          <a href="https://francoo25.github.io/farodev-site/" target="_blank" rel="noopener">FaroDev</a>
        </p>
      </div>
    </footer>
  )
}
