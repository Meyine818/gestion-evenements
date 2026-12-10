export default function Chargement({ texte = 'Chargement…' }) {
  return (
    <div className="flex items-center justify-center gap-3 py-16 text-encre-doux" role="status">
      <span className="h-5 w-5 animate-spin rounded-full border-2 border-beige-300 border-t-or-500" />
      <span className="text-sm">{texte}</span>
    </div>
  )
}
