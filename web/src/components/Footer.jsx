import styles from './Footer.module.css'

// Costura de olas a tiza entre la última sección y el footer: variación
// ilustrada (línea, no relleno fotográfico) del patrón "seigaiha" estudiado
// en kitanogurume.co.jp, adaptada al mundo de La Pizarra del Muelle.
function WaveSeam() {
  return (
    <svg className={styles.waveSeam} viewBox="0 0 480 40" preserveAspectRatio="none" aria-hidden="true">
      <path
        d="M0 40V20C20 8 40 8 60 20C80 32 100 32 120 20C140 8 160 8 180 20C200 32 220 32 240 20C260 8 280 8 300 20C320 32 340 32 360 20C380 8 400 8 420 20C440 32 460 32 480 20V40Z"
        fill="currentColor"
      />
    </svg>
  )
}

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <WaveSeam />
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
