import Reveal from './Reveal.jsx'
import { menuCategories, photos } from '../data/content.js'
import styles from './Menu.module.css'

export default function Menu() {
  return (
    <section id="carta" className="section">
      <div className="wrap">
        <div className={`rule-top ${styles.head}`}>
          <h2>La carta de hoy</h2>
          <p className="small">Precios en soles.</p>
        </div>

        <div className={styles.layout}>
          <figure className={`photo ${styles.photo}`}>
            <div className={styles.frame} data-slot="carta" data-alt={photos.carta.alt}>
              <img src={photos.carta.src} alt={photos.carta.alt} width="960" height="1440" />
            </div>
            <figcaption className="small">Pescado y mariscos comprados en el terminal pesquero cada mañana.</figcaption>
          </figure>

          <Reveal className={`well ${styles.board}`}>
            {menuCategories.map((category) => (
              <div key={category.name} className={styles.category}>
                <h3>{category.name}</h3>
                <ul className={styles.list}>
                  {category.items.map((item) => (
                    <li key={item.name}>
                      <span className={styles.itemName}>{item.name}</span>
                      <span className={styles.dots} aria-hidden="true" />
                      <span className={`num ${styles.price}`}>{item.price}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
