import { motion } from 'framer-motion'

// Reemplaza el IntersectionObserver + [data-reveal] manual de la v1 (ver
// docs/decisions.md, "Reveal-on-scroll no se activaba") por whileInView de
// Framer Motion. Mantiene el mismo efecto blur→foco (1.05s,
// cubic-bezier(0.22, 1, 0.36, 1), translateY 18px) ya elegido y documentado
// para este proyecto, en vez del fade+translateY genérico de farodev-site.
// Ya no necesita el fallback de la clase `.js`: sin JS no hay contenido de
// ningún tipo (React lo pinta todo), así que no hay riesgo de secciones
// invisibles.
const variants = {
  hidden: { opacity: 0, y: 18, filter: 'blur(8px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 1.05, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function Reveal({ as: Tag = 'div', className, children, ...rest }) {
  const Component = motion[Tag] || motion.div
  return (
    <Component
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      {...rest}
    >
      {children}
    </Component>
  )
}
