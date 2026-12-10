import { supabase, supabaseEstConfigure } from '../lib/supabaseClient.js'
import { sallesExemple } from '../data/sallesExemple.js'

/**
 * Accès aux salles.
 * - Si Supabase est configuré : lecture de la table `salles` (voir supabase/schema.sql).
 * - Sinon : renvoie les salles d'exemple fictives (champ `estExemple: true`).
 */

function filtrer(salles, { ville, capacite, type, recherche } = {}) {
  const texte = recherche?.trim().toLowerCase()
  return salles.filter((s) => {
    if (ville && s.ville !== ville) return false
    if (capacite && s.capacite < Number(capacite)) return false
    if (type && !s.types_evenement?.includes(type)) return false
    if (texte && !`${s.nom} ${s.ville} ${s.quartier ?? ''}`.toLowerCase().includes(texte)) return false
    return true
  })
}

export async function listerSalles(filtres = {}) {
  if (!supabaseEstConfigure) {
    return { salles: filtrer(sallesExemple, filtres), estExemple: true }
  }

  let requete = supabase.from('salles').select('*').order('nom')
  if (filtres.ville) requete = requete.eq('ville', filtres.ville)
  if (filtres.capacite) requete = requete.gte('capacite', Number(filtres.capacite))
  if (filtres.type) requete = requete.contains('types_evenement', [filtres.type])
  if (filtres.recherche?.trim()) requete = requete.ilike('nom', `%${filtres.recherche.trim()}%`)

  const { data, error } = await requete
  if (error) throw error
  return { salles: data ?? [], estExemple: false }
}

export async function obtenirSalle(id) {
  if (!supabaseEstConfigure) {
    return { salle: sallesExemple.find((s) => s.id === id) ?? null, estExemple: true }
  }

  const { data, error } = await supabase.from('salles').select('*').eq('id', id).maybeSingle()
  if (error) throw error
  return { salle: data, estExemple: false }
}
