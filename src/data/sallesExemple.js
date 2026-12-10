/**
 * Salles d'EXEMPLE, purement fictives, utilisées uniquement pour la maquette
 * tant que Supabase n'est pas configuré. Elles ne correspondent à aucun
 * établissement réel et ne contiennent aucune donnée de réservation.
 * Elles sont signalées par le badge « Exemple » dans l'interface.
 */
export const sallesExemple = [
  {
    id: 'exemple-1',
    nom: 'Salle exemple « Les Dunes »',
    ville: 'Nouakchott',
    quartier: 'Quartier à définir',
    capacite: 400,
    prix_indicatif: null,
    types_evenement: ['Mariage', 'Réception'],
    equipements: ['Climatisation', 'Parking', 'Sonorisation'],
    description:
      'Fiche de démonstration servant à illustrer la présentation d’une salle. Les informations réelles seront chargées depuis Supabase.',
    image_url: null,
  },
  {
    id: 'exemple-2',
    nom: 'Salle exemple « Oasis »',
    ville: 'Nouadhibou',
    quartier: 'Quartier à définir',
    capacite: 250,
    prix_indicatif: null,
    types_evenement: ['Conférence', 'Séminaire'],
    equipements: ['Vidéoprojecteur', 'Wi-Fi', 'Climatisation'],
    description:
      'Fiche de démonstration servant à illustrer la présentation d’une salle. Les informations réelles seront chargées depuis Supabase.',
    image_url: null,
  },
  {
    id: 'exemple-3',
    nom: 'Salle exemple « Palmeraie »',
    ville: 'Atar',
    quartier: 'Quartier à définir',
    capacite: 150,
    prix_indicatif: null,
    types_evenement: ['Anniversaire', 'Réception'],
    equipements: ['Jardin', 'Traiteur partenaire'],
    description:
      'Fiche de démonstration servant à illustrer la présentation d’une salle. Les informations réelles seront chargées depuis Supabase.',
    image_url: null,
  },
  {
    id: 'exemple-4',
    nom: 'Salle exemple « Fleuve »',
    ville: 'Rosso',
    quartier: 'Quartier à définir',
    capacite: 600,
    prix_indicatif: null,
    types_evenement: ['Mariage', 'Baptême'],
    equipements: ['Parking', 'Cuisine équipée', 'Groupe électrogène'],
    description:
      'Fiche de démonstration servant à illustrer la présentation d’une salle. Les informations réelles seront chargées depuis Supabase.',
    image_url: null,
  },
]

export const villes = [
  'Nouakchott',
  'Nouadhibou',
  'Rosso',
  'Kaédi',
  'Kiffa',
  'Atar',
  'Zouérat',
  'Néma',
]

export const typesEvenement = [
  'Mariage',
  'Baptême',
  'Anniversaire',
  'Réception',
  'Conférence',
  'Séminaire',
]
