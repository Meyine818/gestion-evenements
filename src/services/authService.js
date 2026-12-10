import { supabase, supabaseEstConfigure } from '../lib/supabaseClient.js'

const MESSAGE_NON_CONFIGURE =
  'L’authentification n’est pas encore disponible : Supabase n’est pas configuré.'

function verifierConfiguration() {
  if (!supabaseEstConfigure) throw new Error(MESSAGE_NON_CONFIGURE)
}

export async function seConnecter({ email, motDePasse }) {
  verifierConfiguration()
  const { data, error } = await supabase.auth.signInWithPassword({ email, password: motDePasse })
  if (error) throw error
  return data
}

export async function sInscrire({ nomComplet, email, motDePasse }) {
  verifierConfiguration()
  const { data, error } = await supabase.auth.signUp({
    email,
    password: motDePasse,
    options: { data: { nom_complet: nomComplet } },
  })
  if (error) throw error
  return data
}

export async function seDeconnecter() {
  verifierConfiguration()
  const { error } = await supabase.auth.signOut()
  if (error) throw error
}
