# Salles Mauritanie

Plateforme de découverte, de comparaison et de réservation de salles de réception en Mauritanie.

**Stack :** React + Vite · Tailwind CSS v4 · Supabase (base de données, authentification, stockage) · JavaScript · React Router.

## Lancer le projet

Prérequis : Node.js 20 ou plus récent.

```bash
npm install
npm run dev        # serveur de développement : http://localhost:5173
npm run build      # build de production dans dist/
npm run preview    # prévisualiser le build
npm run lint       # analyse du code (oxlint)
```

Sans configuration Supabase, l'application fonctionne en **mode démonstration** : des salles d'exemple
fictives (badge « Exemple ») sont affichées et la connexion/inscription sont désactivées.

## Configurer Supabase

1. Créez un projet sur Supabase.
2. Copiez `.env.example` en `.env.local` et renseignez `VITE_SUPABASE_URL` et `VITE_SUPABASE_ANON_KEY`
   (Project Settings > API). **Utilisez uniquement la clé publique `anon`**, jamais la clé `service_role`.
   `.env.local` est ignoré par Git.
3. Exécutez `supabase/schema.sql` dans l'éditeur SQL de Supabase (table `salles` + règles RLS).
4. Relancez `npm run dev`.

## Structure

```
src/
├── App.jsx                 # Routes
├── main.jsx                # Point d'entrée (BrowserRouter)
├── index.css               # Tailwind + thème (beige, blanc cassé, doré)
├── lib/supabaseClient.js   # Client Supabase (variables d'environnement)
├── services/               # Accès aux données : salles, authentification
├── hooks/useSalles.js      # Chargement des salles
├── data/sallesExemple.js   # Salles fictives pour le mode démonstration, villes, types
├── components/
│   ├── layout/             # Layout, Header (menu mobile), Footer, Logo
│   ├── salles/             # BarreRecherche, CarteSalle, GrilleSalles, VisuelSalle
│   └── ui/                 # Bouton, Alerte, Chargement, AvisExemple
└── pages/                  # Accueil, ListeSalles, DetailsSalle, Connexion, Inscription, 404
supabase/schema.sql         # Schéma de base de données proposé
```

## Pages

| Route          | Page                |
| -------------- | ------------------- |
| `/`            | Accueil             |
| `/salles`      | Liste des salles (filtres `?ville=&type=&capacite=`) |
| `/salles/:id`  | Détails d'une salle |
| `/connexion`   | Connexion           |
| `/inscription` | Inscription         |
