import { useSearchParams } from 'react-router-dom'
import BarreRecherche from '../components/salles/BarreRecherche.jsx'
import GrilleSalles from '../components/salles/GrilleSalles.jsx'
import AvisExemple from '../components/ui/AvisExemple.jsx'
import { useSalles } from '../hooks/useSalles.js'

export default function ListeSalles() {
  const [params] = useSearchParams()
  const filtres = {
    ville: params.get('ville') ?? '',
    type: params.get('type') ?? '',
    capacite: params.get('capacite') ?? '',
  }
  const { salles, estExemple, chargement, erreur } = useSalles(filtres)

  return (
    <div className="conteneur py-10 sm:py-14">
      <header className="mb-8">
        <p className="text-xs font-medium uppercase tracking-widest text-or-600">Catalogue</p>
        <h1 className="mt-1 text-4xl font-semibold sm:text-5xl">Liste des salles</h1>
        <p className="mt-2 text-encre-doux">Affinez votre recherche pour trouver la salle adaptée à votre événement.</p>
      </header>

      {/* key : réinitialise le formulaire si l'URL change */}
      <BarreRecherche key={params.toString()} valeursInitiales={filtres} compacte />

      <div className="mt-8 space-y-6">
        {estExemple && <AvisExemple />}
        {!chargement && !erreur && (
          <p className="text-sm text-encre-doux">
            {salles.length} salle{salles.length > 1 ? 's' : ''} trouvée{salles.length > 1 ? 's' : ''}
          </p>
        )}
        <GrilleSalles salles={salles} estExemple={estExemple} chargement={chargement} erreur={erreur} />
      </div>
    </div>
  )
}
