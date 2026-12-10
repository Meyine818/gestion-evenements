import { createClient } from '@supabase/supabase-js'

/**
 * Client Supabase côté navigateur.
 *
 * Les valeurs sont lues depuis les variables d'environnement Vite
 * (fichier `.env.local`, voir `.env.example`). Aucune clé n'est écrite dans le code.
 * Seule la clé publique « anon » doit être utilisée ici : la sécurité des données
 * repose sur les règles RLS (Row Level Security) définies dans Supabase.
 */
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabaseEstConfigure = Boolean(supabaseUrl && supabaseAnonKey)

export const supabase = supabaseEstConfigure
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null

if (!supabaseEstConfigure && import.meta.env.DEV) {
  console.info(
    '[Salles Mauritanie] Supabase n’est pas configuré : renseignez VITE_SUPABASE_URL et VITE_SUPABASE_ANON_KEY dans .env.local. Des salles d’exemple sont affichées.',
  )
}
