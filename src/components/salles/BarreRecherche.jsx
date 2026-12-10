import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { typesEvenement, villes } from '../../data/sallesExemple.js'

/** Barre de recherche : redirige vers /salles avec les filtres dans l'URL. */
export default function BarreRecherche({ valeursInitiales = {}, compacte = false }) {
  const navigate = useNavigate()
  const [filtres, setFiltres] = useState({
    ville: valeursInitiales.ville ?? '',
    type: valeursInitiales.type ?? '',
    capacite: valeursInitiales.capacite ?? '',
  })

  const maj = (champ) => (e) => setFiltres((f) => ({ ...f, [champ]: e.target.value }))

  const soumettre = (e) => {
    e.preventDefault()
    const params = new URLSearchParams()
    Object.entries(filtres).forEach(([k, v]) => v && params.set(k, v))
    navigate(`/salles${params.toString() ? `?${params}` : ''}`)
  }

  return (
    <form
      onSubmit={soumettre}
      className={`grid gap-3 rounded-2xl border border-beige-200 bg-white/95 p-4 shadow-xl shadow-beige-200/50 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto] lg:items-end ${compacte ? 'shadow-md' : 'sm:p-5'}`}
      role="search"
    >
      <div>
        <label htmlFor="rech-ville" className="etiquette">Ville</label>
        <select id="rech-ville" className="champ" value={filtres.ville} onChange={maj('ville')}>
          <option value="">Toutes les villes</option>
          {villes.map((v) => <option key={v}>{v}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="rech-type" className="etiquette">Type d’événement</label>
        <select id="rech-type" className="champ" value={filtres.type} onChange={maj('type')}>
          <option value="">Tous les événements</option>
          {typesEvenement.map((t) => <option key={t}>{t}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="rech-capacite" className="etiquette">Nombre d’invités</label>
        <input id="rech-capacite" type="number" min="1" inputMode="numeric" placeholder="Ex. : 200" className="champ" value={filtres.capacite} onChange={maj('capacite')} />
      </div>
      <button type="submit" className="flex h-[46px] items-center justify-center gap-2 rounded-xl bg-or-500 px-6 text-sm font-medium text-white transition hover:bg-or-600 sm:col-span-2 lg:col-span-1">
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
        Rechercher
      </button>
    </form>
  )
}
