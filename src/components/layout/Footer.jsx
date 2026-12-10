import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-beige-200 bg-creme">
      <div className="conteneur grid gap-10 py-12 md:grid-cols-3">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm text-encre-doux">
            Découvrez, comparez et réservez des salles de réception partout en Mauritanie.
          </p>
        </div>
        <div>
          <h3 className="text-lg font-semibold">Navigation</h3>
          <ul className="mt-3 space-y-2 text-sm text-encre-doux">
            <li><Link to="/" className="hover:text-or-600">Accueil</Link></li>
            <li><Link to="/salles" className="hover:text-or-600">Liste des salles</Link></li>
            <li><Link to="/connexion" className="hover:text-or-600">Connexion</Link></li>
            <li><Link to="/inscription" className="hover:text-or-600">Inscription</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-semibold">Propriétaires de salles</h3>
          <p className="mt-3 text-sm text-encre-doux">
            Bientôt : publiez votre salle et recevez des demandes de réservation directement sur la plateforme.
          </p>
        </div>
      </div>
      <div className="border-t border-beige-200 py-5 text-center text-xs text-encre-doux">
        © {new Date().getFullYear()} Salles Mauritanie. Tous droits réservés.
      </div>
    </footer>
  )
}
