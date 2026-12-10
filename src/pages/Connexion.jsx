import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Alerte from '../components/ui/Alerte.jsx'
import Bouton from '../components/ui/Bouton.jsx'
import { supabaseEstConfigure } from '../lib/supabaseClient.js'
import { seConnecter } from '../services/authService.js'
import CadreAuth, { LienAuth } from './CadreAuth.jsx'

export default function Connexion() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', motDePasse: '' })
  const [envoi, setEnvoi] = useState(false)
  const [erreur, setErreur] = useState('')

  const maj = (champ) => (e) => setForm((f) => ({ ...f, [champ]: e.target.value }))

  const soumettre = async (e) => {
    e.preventDefault()
    setErreur('')
    setEnvoi(true)
    try {
      await seConnecter(form)
      navigate('/')
    } catch (err) {
      setErreur(err.message === 'Invalid login credentials' ? 'Adresse e-mail ou mot de passe incorrect.' : err.message)
    } finally {
      setEnvoi(false)
    }
  }

  return (
    <CadreAuth
      titre="Connexion"
      sousTitre="Heureux de vous revoir sur Salles Mauritanie."
      pied={<>Pas encore de compte ? <LienAuth to="/inscription">Inscrivez-vous</LienAuth></>}
    >
      <form onSubmit={soumettre} className="space-y-5">
        {!supabaseEstConfigure && <Alerte>La connexion sera active dès que Supabase sera configuré.</Alerte>}
        {erreur && <Alerte type="erreur">{erreur}</Alerte>}
        <div>
          <label htmlFor="email" className="etiquette">Adresse e-mail</label>
          <input id="email" type="email" required autoComplete="email" className="champ" placeholder="vous@exemple.com" value={form.email} onChange={maj('email')} />
        </div>
        <div>
          <label htmlFor="mdp" className="etiquette">Mot de passe</label>
          <input id="mdp" type="password" required autoComplete="current-password" className="champ" placeholder="••••••••" value={form.motDePasse} onChange={maj('motDePasse')} />
        </div>
        <Bouton type="submit" className="w-full" disabled={envoi}>{envoi ? 'Connexion…' : 'Se connecter'}</Bouton>
      </form>
    </CadreAuth>
  )
}
