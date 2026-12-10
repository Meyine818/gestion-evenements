import { Link } from 'react-router-dom'

/** Mise en page commune aux pages Connexion et Inscription. */
export default function CadreAuth({ titre, sousTitre, children, pied }) {
  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-creme to-ivoire">
      <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-or-300/25 blur-3xl" />
      <div className="conteneur relative flex justify-center py-14 sm:py-20">
        <div className="w-full max-w-md rounded-3xl border border-beige-200 bg-white p-7 shadow-xl shadow-beige-200/50 sm:p-9">
          <h1 className="text-center text-4xl font-semibold">{titre}</h1>
          <p className="mt-2 text-center text-sm text-encre-doux">{sousTitre}</p>
          <div className="mt-8">{children}</div>
          <p className="mt-6 text-center text-sm text-encre-doux">{pied}</p>
        </div>
      </div>
    </div>
  )
}

export function LienAuth({ to, children }) {
  return <Link to={to} className="font-medium text-or-600 hover:text-or-500">{children}</Link>
}
