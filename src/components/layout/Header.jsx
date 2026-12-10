import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import Logo from './Logo.jsx'

const liens = [
  { to: '/', label: 'Accueil', end: true },
  { to: '/salles', label: 'Nos salles' },
]

const classeLien = ({ isActive }) =>
  `text-sm font-medium transition ${isActive ? 'text-or-600' : 'text-encre-doux hover:text-encre'}`

export default function Header() {
  const [ouvert, setOuvert] = useState(false)
  const fermer = () => setOuvert(false)

  return (
    <header className="sticky top-0 z-40 border-b border-beige-200/70 bg-ivoire/90 backdrop-blur">
      <div className="conteneur flex h-16 items-center justify-between">
        <Logo />

        <nav className="hidden items-center gap-8 md:flex" aria-label="Navigation principale">
          {liens.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={classeLien}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <NavLink to="/connexion" className="rounded-full px-4 py-2 text-sm font-medium text-encre hover:bg-beige-100">
            Connexion
          </NavLink>
          <NavLink to="/inscription" className="rounded-full bg-or-500 px-5 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-or-600">
            Inscription
          </NavLink>
        </div>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-lg text-encre hover:bg-beige-100 md:hidden"
          onClick={() => setOuvert((o) => !o)}
          aria-expanded={ouvert}
          aria-label={ouvert ? 'Fermer le menu' : 'Ouvrir le menu'}
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {ouvert ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {ouvert && (
        <nav className="border-t border-beige-200 bg-ivoire md:hidden" aria-label="Navigation mobile">
          <div className="conteneur flex flex-col gap-1 py-4">
            {liens.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end} onClick={fermer} className={(p) => `${classeLien(p)} rounded-lg px-3 py-2.5 hover:bg-beige-100`}>
                {l.label}
              </NavLink>
            ))}
            <div className="mt-3 grid grid-cols-2 gap-3">
              <NavLink to="/connexion" onClick={fermer} className="rounded-full border border-beige-300 py-2.5 text-center text-sm font-medium">
                Connexion
              </NavLink>
              <NavLink to="/inscription" onClick={fermer} className="rounded-full bg-or-500 py-2.5 text-center text-sm font-medium text-white">
                Inscription
              </NavLink>
            </div>
          </div>
        </nav>
      )}
    </header>
  )
}
