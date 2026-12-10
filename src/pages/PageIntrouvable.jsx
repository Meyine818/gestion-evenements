import Bouton from '../components/ui/Bouton.jsx'

export default function PageIntrouvable() {
  return (
    <div className="conteneur py-24 text-center">
      <p className="font-serif text-7xl font-semibold text-or-400">404</p>
      <h1 className="mt-4 text-4xl font-semibold">Page introuvable</h1>
      <p className="mt-3 text-encre-doux">La page que vous cherchez n’existe pas ou a été déplacée.</p>
      <Bouton to="/" className="mt-8">Retour à l’accueil</Bouton>
    </div>
  )
}
