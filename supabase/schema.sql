-- Schéma proposé pour Salles Mauritanie (à exécuter dans l'éditeur SQL de Supabase).
-- Aucune donnée n'est insérée : les salles réelles seront ajoutées par les propriétaires.

create table if not exists public.salles (
  id uuid primary key default gen_random_uuid(),
  proprietaire_id uuid references auth.users (id) on delete set null,
  nom text not null,
  ville text not null,
  quartier text,
  capacite integer not null check (capacite > 0),
  prix_indicatif numeric,            -- en MRU, null = « Tarif sur demande »
  types_evenement text[] not null default '{}',
  equipements text[] not null default '{}',
  description text,
  image_url text,                    -- URL publique (bucket Supabase Storage « salles »)
  publiee boolean not null default false,
  cree_le timestamptz not null default now()
);

alter table public.salles enable row level security;

-- Tout le monde peut consulter les salles publiées.
create policy "Lecture des salles publiées"
  on public.salles for select
  using (publiee = true or auth.uid() = proprietaire_id);

-- Un propriétaire connecté gère uniquement ses propres salles.
create policy "Création par le propriétaire"
  on public.salles for insert
  with check (auth.uid() = proprietaire_id);

create policy "Modification par le propriétaire"
  on public.salles for update
  using (auth.uid() = proprietaire_id);

create policy "Suppression par le propriétaire"
  on public.salles for delete
  using (auth.uid() = proprietaire_id);
