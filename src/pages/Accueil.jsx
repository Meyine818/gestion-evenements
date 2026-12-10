import { Link } from 'react-router-dom'
import BarreRecherche from '../components/salles/BarreRecherche.jsx'
import GrilleSalles from '../components/salles/GrilleSalles.jsx'
import AvisExemple from '../components/ui/AvisExemple.jsx'
import Bouton from '../components/ui/Bouton.jsx'
import { useSalles } from '../hooks/useSalles.js'

const etapes = [
  { titre: 'Recherchez', texte: 'Filtrez par ville, type d’événement et nombre d’invités.', icone: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm9 16-3.5-3.5' },
  { titre: 'Comparez', texte: 'Consultez capacités, équipements et tarifs en un coup d’œil.', icone: 'M4 19V9m6 10V5m6 14v-7m4 7H2' },
  { titre: 'Réservez', texte: 'Envoyez votre demande au propriétaire en quelques clics.', icone: 'M7 3v3m10-3v3M4 9h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm4 9 2 2 4-4' },
]

export default function Accueil() {
  const { salles, estExemple, chargement, erreur } = useSalles()

  return (
    <>
      {/* Bandeau principal */}
      <section className="relative overflow-hidden bg-gradient-to-b from-creme to-ivoire">
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-or-300/25 blur-3xl" />
        <div className="pointer-events-none absolute -left-24 top-40 h-72 w-72 rounded-full bg-beige-200/60 blur-3xl" />
        <div className="conteneur relative pb-16 pt-14 sm:pt-20 lg:pb-24">
          <div className="mx-auto max-w-3xl text-center">
            <p className="inline-flex items-center gap-2 rounded-full border border-or-300/60 bg-white/70 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-or-600">
              <span className="h-1.5 w-1.5 rounded-full bg-or-500" /> Salles de réception en Mauritanie
            </p>
            <h1 className="mt-6 text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
              Le lieu idéal pour vos <span className="italic text-or-500">plus beaux</span> moments
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base text-encre-doux sm:text-lg">
              Mariages, baptêmes, réceptions ou conférences : découvrez, comparez et réservez la salle qui vous ressemble, de Nouakchott à Nouadhibou.
            </p>
          </div>
          <div className="mx-auto mt-10 max-w-5xl">
            <BarreRecherche />
          </div>
        </div>
      </section>

      {/* Salles à découvrir */}
      <section className="conteneur py-14">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-or-600">Sélection</p>
            <h2 className="mt-1 text-3xl font-semibold sm:text-4xl">Salles à découvrir</h2>
          </div>
          <Link to="/salles" className="text-sm font-medium text-or-600 hover:text-or-500">Voir toutes les salles →</Link>
        </div>
        {estExemple && <AvisExemple />}
        <div className={estExemple ? 'mt-6' : ''}>
          <GrilleSalles salles={salles} estExemple={estExemple} chargement={chargement} erreur={erreur} limite={4} />
        </div>
      </section>

      {/* Fonctionnement */}
      <section className="conteneur py-10">
        <div className="rounded-3xl border border-beige-200 bg-white px-6 py-12 sm:px-12">
          <h2 className="text-center text-3xl font-semibold sm:text-4xl">Comment ça marche ?</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {etapes.map((e, i) => (
              <div key={e.titre} className="text-center">
                <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-beige-100 text-or-500">
                  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={e.icone} /></svg>
                </div>
                <h3 className="mt-4 text-2xl font-semibold"><span className="text-or-400">{i + 1}.</span> {e.titre}</h3>
                <p className="mt-2 text-sm text-encre-doux">{e.texte}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Appel à l'action */}
      <section className="conteneur py-10">
        <div className="relative overflow-hidden rounded-3xl bg-encre px-6 py-12 text-center text-ivoire sm:px-12">
          <div className="pointer-events-none absolute -bottom-24 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-or-500/30 blur-3xl" />
          <h2 className="relative text-3xl font-semibold sm:text-4xl">Vous possédez une salle de réception ?</h2>
          <p className="relative mx-auto mt-3 max-w-xl text-sm text-ivoire/75">
            Créez votre compte pour préparer la mise en ligne de votre salle et toucher de nouveaux clients.
          </p>
          <Bouton to="/inscription" className="relative mt-7">Créer un compte</Bouton>
        </div>
      </section>
    </>
  )
}
