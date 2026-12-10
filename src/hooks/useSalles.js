import { useEffect, useState } from 'react'
import { listerSalles, obtenirSalle } from '../services/sallesService.js'

export function useSalles(filtres) {
  const [etat, setEtat] = useState({ salles: [], estExemple: false, chargement: true, erreur: null })
  const cle = JSON.stringify(filtres ?? {})

  useEffect(() => {
    let actif = true
    setEtat((e) => ({ ...e, chargement: true, erreur: null }))
    listerSalles(JSON.parse(cle))
      .then((res) => actif && setEtat({ ...res, chargement: false, erreur: null }))
      .catch((err) => actif && setEtat({ salles: [], estExemple: false, chargement: false, erreur: err }))
    return () => {
      actif = false
    }
  }, [cle])

  return etat
}

export function useSalle(id) {
  const [etat, setEtat] = useState({ salle: null, estExemple: false, chargement: true, erreur: null })

  useEffect(() => {
    let actif = true
    setEtat((e) => ({ ...e, chargement: true, erreur: null }))
    obtenirSalle(id)
      .then((res) => actif && setEtat({ ...res, chargement: false, erreur: null }))
      .catch((err) => actif && setEtat({ salle: null, estExemple: false, chargement: false, erreur: err }))
    return () => {
      actif = false
    }
  }, [id])

  return etat
}
