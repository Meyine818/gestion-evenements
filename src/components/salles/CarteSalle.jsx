import { Link } from 'react-router-dom'
import VisuelSalle from './VisuelSalle.jsx'

export function BadgeExemple() {
  return (
    <span className="rounded-full bg-encre/80 px-2.5 py-1 text-[11px] font-medium uppercase tracking-wide text-ivoire">
      Exemple
    </span>
  )
}

export function formaterPrix(prix) {
  return prix ? `${Number(prix).toLocaleString('fr-FR')} MRU` : 'Tarif sur demande'
}

export default function CarteSalle({ salle, estExemple }) {
  return (
    <Link
      to={`/salles/${salle.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-beige-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg hover:shadow-beige-200/60"
    >
      <div className="relative">
        <VisuelSalle salle={salle} className="aspect-[4/3] w-full" />
        {estExemple && <div className="absolute right-3 top-3"><BadgeExemple /></div>}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-medium uppercase tracking-wider text-or-600">{salle.ville}</p>
        <h3 className="mt-1 text-xl font-semibold leading-snug group-hover:text-or-600">{salle.nom}</h3>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {salle.types_evenement?.slice(0, 3).map((t) => (
            <span key={t} className="rounded-full bg-beige-100 px-2.5 py-0.5 text-xs text-encre-doux">{t}</span>
          ))}
        </div>
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-beige-100 pt-4 text-sm">
          <span className="text-encre-doux">Jusqu’à <strong className="text-encre">{salle.capacite}</strong> invités</span>
          <span className="text-right font-medium text-encre">{formaterPrix(salle.prix_indicatif)}</span>
        </div>
      </div>
    </Link>
  )
}
