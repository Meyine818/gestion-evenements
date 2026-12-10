import Alerte from '../ui/Alerte.jsx'
import Chargement from '../ui/Chargement.jsx'
import CarteSalle from './CarteSalle.jsx'

export default function GrilleSalles({ salles, estExemple, chargement, erreur, limite }) {
  if (chargement) return <Chargement texte="Chargement des salles…" />
  if (erreur) return <Alerte type="erreur">Impossible de charger les salles pour le moment. Veuillez réessayer plus tard.</Alerte>
  if (!salles.length) {
    return (
      <div className="rounded-2xl border border-dashed border-beige-300 bg-white/60 px-6 py-14 text-center">
        <p className="font-serif text-2xl">Aucune salle ne correspond à votre recherche</p>
        <p className="mt-2 text-sm text-encre-doux">Essayez une autre ville ou un nombre d’invités différent.</p>
      </div>
    )
  }
  const affichees = limite ? salles.slice(0, limite) : salles
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {affichees.map((s) => <CarteSalle key={s.id} salle={s} estExemple={estExemple} />)}
    </div>
  )
}
