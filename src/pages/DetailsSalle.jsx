import { Link, useParams } from 'react-router-dom'
import { BadgeExemple, formaterPrix } from '../components/salles/CarteSalle.jsx'
import VisuelSalle from '../components/salles/VisuelSalle.jsx'
import Alerte from '../components/ui/Alerte.jsx'
import Bouton from '../components/ui/Bouton.jsx'
import Chargement from '../components/ui/Chargement.jsx'
import { useSalle } from '../hooks/useSalles.js'

function Info({ label, valeur }) {
  return (
    <div className="rounded-xl bg-beige-100/60 p-4">
      <dt className="text-xs uppercase tracking-wider text-encre-doux">{label}</dt>
      <dd className="mt-1 font-medium">{valeur}</dd>
    </div>
  )
}

export default function DetailsSalle() {
  const { id } = useParams()
  const { salle, estExemple, chargement, erreur } = useSalle(id)

  if (chargement) return <Chargement texte="Chargement de la salle…" />

  if (erreur || !salle) {
    return (
      <div className="conteneur py-20 text-center">
        <h1 className="text-4xl font-semibold">Salle introuvable</h1>
        <p className="mt-3 text-encre-doux">Cette salle n’existe pas ou n’est plus disponible.</p>
        <Bouton to="/salles" className="mt-8">Retour à la liste</Bouton>
      </div>
    )
  }

  return (
    <div className="conteneur py-8 sm:py-12">
      <nav className="mb-6 text-sm text-encre-doux" aria-label="Fil d’Ariane">
        <Link to="/" className="hover:text-or-600">Accueil</Link> <span className="mx-1">/</span>
        <Link to="/salles" className="hover:text-or-600">Salles</Link> <span className="mx-1">/</span>
        <span className="text-encre">{salle.nom}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr]">
        <div>
          <div className="relative overflow-hidden rounded-3xl">
            <VisuelSalle salle={salle} className="aspect-[16/10] w-full" />
            {estExemple && <div className="absolute left-4 top-4"><BadgeExemple /></div>}
          </div>

          <p className="mt-8 text-xs font-medium uppercase tracking-widest text-or-600">
            {salle.ville}{salle.quartier ? ` · ${salle.quartier}` : ''}
          </p>
          <h1 className="mt-1 text-4xl font-semibold sm:text-5xl">{salle.nom}</h1>
          {salle.description && <p className="mt-5 leading-relaxed text-encre-doux">{salle.description}</p>}

          {salle.equipements?.length > 0 && (
            <section className="mt-10">
              <h2 className="text-2xl font-semibold">Équipements</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {salle.equipements.map((eq) => (
                  <li key={eq} className="flex items-center gap-3 rounded-xl border border-beige-200 bg-white px-4 py-3 text-sm">
                    <span className="h-2 w-2 rounded-full bg-or-400" /> {eq}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-3xl border border-beige-200 bg-white p-6 shadow-sm">
            <p className="text-sm text-encre-doux">Tarif indicatif</p>
            <p className="mt-1 font-serif text-3xl font-semibold">{formaterPrix(salle.prix_indicatif)}</p>
            <dl className="mt-6 grid grid-cols-2 gap-3">
              <Info label="Capacité" valeur={`${salle.capacite} invités`} />
              <Info label="Ville" valeur={salle.ville} />
            </dl>
            {salle.types_evenement?.length > 0 && (
              <div className="mt-5">
                <p className="etiquette">Événements</p>
                <div className="flex flex-wrap gap-1.5">
                  {salle.types_evenement.map((t) => (
                    <span key={t} className="rounded-full bg-beige-100 px-3 py-1 text-xs text-encre-doux">{t}</span>
                  ))}
                </div>
              </div>
            )}
            <Bouton className="mt-6 w-full" disabled title="Disponible prochainement">
              Demander une réservation
            </Bouton>
            <Alerte className="mt-4">La réservation en ligne sera disponible prochainement.</Alerte>
          </div>
        </aside>
      </div>
    </div>
  )
}
