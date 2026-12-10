// Solstice no usa reveal: el contenido queda visible desde el primer momento.
// Se mantiene el componente y su API (as, className, children) para no tocar
// a quienes lo usan.
export default function Reveal({ as: Tag = 'div', className, children, ...rest }) {
  return (
    <Tag className={className} {...rest}>
      {children}
    </Tag>
  )
}
