import { Link } from 'react-router-dom'

const variantes = {
  principal: 'bg-or-500 text-white hover:bg-or-600 shadow-sm',
  secondaire: 'border border-beige-300 bg-white text-encre hover:bg-beige-100',
  sombre: 'bg-encre text-ivoire hover:bg-encre/90',
}

export default function Bouton({ to, variante = 'principal', className = '', children, ...props }) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-60 ${variantes[variante]} ${className}`
  if (to) return <Link to={to} className={classes} {...props}>{children}</Link>
  return <button className={classes} {...props}>{children}</button>
}
