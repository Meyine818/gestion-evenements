/** Image de la salle, ou visuel décoratif si aucune photo n'est disponible. */
export default function VisuelSalle({ salle, className = '' }) {
  if (salle.image_url) {
    return <img src={salle.image_url} alt={salle.nom} className={`object-cover ${className}`} loading="lazy" />
  }
  return (
    <div className={`relative overflow-hidden bg-gradient-to-br from-beige-100 via-creme to-beige-200 ${className}`} aria-hidden="true">
      <svg viewBox="0 0 200 120" className="absolute inset-0 h-full w-full text-or-400/50" preserveAspectRatio="xMidYMid slice">
        <path d="M0 95 Q50 70 100 92 T200 85 V120 H0Z" fill="currentColor" opacity=".35" />
        <path d="M70 96V60a30 30 0 0 1 60 0v36" fill="none" stroke="currentColor" strokeWidth="3" />
        <path d="M84 96V66a16 16 0 0 1 32 0v30" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="100" cy="38" r="4" fill="currentColor" />
      </svg>
      <span className="absolute bottom-3 left-3 text-[11px] font-medium uppercase tracking-widest text-or-600/70">Photo à venir</span>
    </div>
  )
}
