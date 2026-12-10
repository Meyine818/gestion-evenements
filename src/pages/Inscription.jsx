import { useState } from 'react'
import Alerte from '../components/ui/Alerte.jsx'
import Bouton from '../components/ui/Bouton.jsx'
import { supabaseEstConfigure } from '../lib/supabaseClient.js'
import { sInscrire } from '../services/authService.js'
import CadreAuth, { LienAuth } from './CadreAuth.jsx'

export default function Inscription() {
  const [form, setForm] = useState({ nomComplet: '', email: '', motDePasse: '', confirmation: '' })
  const [envoi, setEnvoi] = useState(false)
  const [erreur, setErreur] = useState('')
  const [succes, setSucces] = useState(false)

  const maj = (champ) => (e) => setForm((f) => ({ ...f, [champ]: e.target.value }))

  const soumettre = async (e) => {
    e.preventDefault()
    setErreur('')
    if (form.motDePasse.length < 8) return setErreur('Le mot de passe doit contenir au moins 8 caractères.')
    if (form.motDePasse !== form.confirmation) return setErreur('Les mots de passe ne correspondent pas.')
    setEnvoi(true)
    try {
      await sInscrire(form)
      setSucces(true)
    } catch (err) {
      setErreur(err.message)
    } finally {
      setEnvoi(false)
    }
  }

  return (
    <CadreAuth
      titre="Inscription"
      sousTitre="Créez votre compte pour réserver ou proposer une salle."
      pied={<>Déjà inscrit ? <LienAuth to="/connexion">Connectez-vous</LienAuth></>}
    >
      {succes ? (
        <Alerte type="succes">Compte créé ! Vérifiez votre boîte e-mail pour confirmer votre adresse.</Alerte>
      ) : (
        <form onSubmit={soumettre} className="space-y-5">
          {!supabaseEstConfigure && <Alerte>L’inscription sera active dès que Supabase sera configuré.</Alerte>}
          {erreur && <Alerte type="erreur">{erreur}</Alerte>}
          <div>
            <label htmlFor="nom" className="etiquette">Nom complet</label>
            <input id="nom" required autoComplete="name" className="champ" placeholder="Prénom et nom" value={form.nomComplet} onChange={maj('nomComplet')} />
          </div>
          <div>
            <label htmlFor="email" className="etiquette">Adresse e-mail</label>
            <input id="email" type="email" required autoComplete="email" className="champ" placeholder="vous@exemple.com" value={form.email} onChange={maj('email')} />
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="mdp" className="etiquette">Mot de passe</label>
              <input id="mdp" type="password" required minLength={8} autoComplete="new-password" className="champ" placeholder="8 caractères min." value={form.motDePasse} onChange={maj('motDePasse')} />
            </div>
            <div>
              <label htmlFor="conf" className="etiquette">Confirmation</label>
              <input id="conf" type="password" required autoComplete="new-password" className="champ" placeholder="••••••••" value={form.confirmation} onChange={maj('confirmation')} />
            </div>
          </div>
          <Bouton type="submit" className="w-full" disabled={envoi}>{envoi ? 'Création…' : 'Créer mon compte'}</Bouton>
        </form>
      )}
    </CadreAuth>
  )
}
