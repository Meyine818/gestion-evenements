const styles = {
  info: 'border-or-300 bg-or-300/15 text-encre',
  erreur: 'border-red-200 bg-red-50 text-red-800',
  succes: 'border-emerald-200 bg-emerald-50 text-emerald-800',
}

export default function Alerte({ type = 'info', children, className = '' }) {
  return (
    <div role={type === 'erreur' ? 'alert' : 'status'} className={`rounded-xl border px-4 py-3 text-sm ${styles[type]} ${className}`}>
      {children}
    </div>
  )
}
