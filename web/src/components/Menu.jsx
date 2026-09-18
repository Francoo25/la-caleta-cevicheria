import Reveal from './Reveal.jsx'
import { Icon } from './IconSprite.jsx'
import { menuCategories } from '../data/content.js'
import styles from './Menu.module.css'

export default function Menu() {
  return (
    <section id="carta" className="section">
      <div className="wrap">
        <Reveal className="section-head">
          <h2>La carta <span>de hoy</span></h2>
          <p className="section-note">Precios en soles. Pescado y mariscos comprados en el terminal pesquero cada mañana.</p>
        </Reveal>

        <Reveal className={`paper-card ${styles.menuBoard}`}>
          {menuCategories.map((category) => (
            <div key={category.name} className={styles.menuCategory}>
              <h3><Icon name="fish" size={18} className={styles.categoryIcon} />{category.name}</h3>
              <ul className={styles.menuList}>
                {category.items.map((item) => (
                  <li key={item.name}>
                    <span className={styles.menuItemName}>{item.name}</span>
                    <span className={styles.menuDots} />
                    <span className={styles.menuPrice}>{item.price}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
