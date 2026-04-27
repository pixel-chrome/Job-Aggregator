# Database Documentation

## ADR — Database Schema

### Why
Le projet nécessite de stocker des utilisateurs avec gestion des rôles, des offres d'emploi agrégées depuis des sources externes (WeLoveDevs), et des données enrichies par le module IA. Le schéma doit supporter les features de recherche/filtrage, les favoris utilisateur, et le suivi des ingestions.

### How
Base de données relationnelle **MySQL 8+** avec 6 tables liées par des clés étrangères et des contraintes d'intégrité explicites.

### Trade-off
PostgreSQL offrait un type `UUID` natif et un support des arrays, mais MySQL a été retenu pour la familiarité de l'équipe et la maturité de l'outillage disponible. Les arrays sont stockés en `TEXT` sérialisé (JSON) dans `offer_ai_data.keywords`.

---

## Diagramme ERD

```mermaid
erDiagram
  USERS {
    char(36)    id PK
    varchar(255) email UK
    varchar(255) password_hash
    varchar(100) username UK
    enum        role
    boolean     is_active
    tinyint     login_attempts
    datetime    locked_until
    datetime    created_at
    datetime    updated_at
  }
  OFFERS {
    char(36)    id PK
    varchar(255) external_id
    varchar(50)  source
    varchar(255) title
    text        description
    varchar(255) company_name
    varchar(255) company_logo_url
    varchar(255) company_website_url
    varchar(255) location
    enum        contract_type
    int         salary_min
    int         salary_max
    varchar(255) original_url
    datetime    published_at
    datetime    expires_at
    enum        status
    datetime    ingested_at
    datetime    updated_at
  }
  SAVED_OFFERS {
    char(36)    id PK
    char(36)    user_id FK
    char(36)    offer_id FK
    datetime    saved_at
  }
  OFFER_TAGS {
    char(36)    id PK
    char(36)    offer_id FK
    varchar(50) tag
    varchar(50) source
    float       confidence
  }
  OFFER_AI_DATA {
    char(36)    id PK
    char(36)    offer_id FK
    text        keywords
    varchar(100) category
    float       relevance_score
    text        summary
    datetime    processed_at
  }
  INGESTION_LOGS {
    char(36)    id PK
    varchar(50) source
    enum        status
    int         offers_fetched
    int         offers_inserted
    int         offers_updated
    float       duration_avg_ms
    text        errors
    datetime    started_at
    datetime    ended_at
  }

  USERS ||--o{ SAVED_OFFERS : saves
  OFFERS ||--o{ SAVED_OFFERS : saved_in
  OFFERS ||--o{ OFFER_TAGS : has
  OFFERS ||--|{ OFFER_AI_DATA : enriched_by
```

---

## Description des tables

### `users`
Gère l'authentification et les rôles d'accès.

| Colonne | Type | Contrainte | Description |
|---|---|---|---|
| `id` | `CHAR(36)` | PK, NOT NULL | Identifiant unique UUID |
| `email` | `VARCHAR(255)` | NOT NULL, UNIQUE | Email de connexion |
| `password_hash` | `VARCHAR(255)` | NOT NULL | Mot de passe hashé (bcrypt) |
| `username` | `VARCHAR(100)` | NOT NULL, UNIQUE | Nom d'affichage |
| `role` | `ENUM('user','admin')` | NOT NULL, DEFAULT 'user' | Rôle d'accès |
| `is_active` | `BOOLEAN` | NOT NULL, DEFAULT TRUE | Compte actif ou désactivé |
| `login_attempts` | `TINYINT UNSIGNED` | NOT NULL, DEFAULT 0 | Compteur de tentatives échouées |
| `locked_until` | `DATETIME` | NULL | Date de fin de blocage (brute-force) |
| `created_at` | `DATETIME` | NOT NULL, DEFAULT NOW() | Date de création |
| `updated_at` | `DATETIME` | NOT NULL, AUTO UPDATE | Date de dernière modification |

---

### `offers`
Table centrale. Stocke les offres normalisées issues des sources externes.

| Colonne | Type | Contrainte | Description |
|---|---|---|---|
| `id` | `CHAR(36)` | PK, NOT NULL | Identifiant unique UUID |
| `external_id` | `VARCHAR(255)` | NOT NULL | ID de l'offre dans la source d'origine |
| `source` | `VARCHAR(50)` | NOT NULL | Nom de la source (ex: `welovedevs`) |
| `title` | `VARCHAR(255)` | NOT NULL | Intitulé du poste |
| `description` | `TEXT` | NOT NULL | Description complète |
| `company_name` | `VARCHAR(255)` | NOT NULL | Nom de l'entreprise |
| `company_logo_url` | `VARCHAR(255)` | NULL | URL du logo |
| `company_website_url` | `VARCHAR(255)` | NULL | Site web de l'entreprise |
| `location` | `VARCHAR(255)` | NOT NULL | Localisation |
| `contract_type` | `ENUM(...)` | NOT NULL | Type de contrat |
| `salary_min` | `INT UNSIGNED` | NULL | Salaire minimum |
| `salary_max` | `INT UNSIGNED` | NULL | Salaire maximum |
| `original_url` | `VARCHAR(255)` | NULL | Lien vers l'offre originale |
| `published_at` | `DATETIME` | NOT NULL | Date de publication |
| `expires_at` | `DATETIME` | NULL | Date d'expiration |
| `status` | `ENUM('active','expired','removed')` | NOT NULL, DEFAULT 'active' | Statut de modération |
| `ingested_at` | `DATETIME` | NOT NULL, DEFAULT NOW() | Date d'ingestion en base |
| `updated_at` | `DATETIME` | NOT NULL, AUTO UPDATE | Date de dernière modification |

**Contrainte d'unicité :** `(external_id, source)` — empêche les doublons lors des ingestions répétées.

---

### `saved_offers`
Table de liaison pour les offres sauvegardées par les utilisateurs.

| Colonne | Type | Contrainte | Description |
|---|---|---|---|
| `id` | `CHAR(36)` | PK, NOT NULL | Identifiant unique UUID |
| `user_id` | `CHAR(36)` | FK → users(id), CASCADE | Utilisateur |
| `offer_id` | `CHAR(36)` | FK → offers(id), CASCADE | Offre sauvegardée |
| `saved_at` | `DATETIME` | NOT NULL, DEFAULT NOW() | Date de sauvegarde |

**Contrainte d'unicité :** `(user_id, offer_id)` — un utilisateur ne peut sauvegarder la même offre qu'une fois.

---

### `offer_tags`
Tags associés aux offres, pouvant provenir de l'IA ou de la source externe.

| Colonne | Type | Contrainte | Description |
|---|---|---|---|
| `id` | `CHAR(36)` | PK, NOT NULL | Identifiant unique UUID |
| `offer_id` | `CHAR(36)` | FK → offers(id), CASCADE | Offre associée |
| `tag` | `VARCHAR(50)` | NOT NULL | Valeur du tag (ex: `React`, `Remote`) |
| `source` | `VARCHAR(50)` | NULL | Origine du tag (`ai`, `welovedevs`, etc.) |
| `confidence` | `FLOAT` | NULL | Score de confiance du modèle IA (0-1) |

**Contrainte d'unicité :** `(offer_id, tag)` — pas de doublon de tag sur une même offre.

---

### `offer_ai_data`
Données enrichies produites par le module IA pour chaque offre.

| Colonne | Type | Contrainte | Description |
|---|---|---|---|
| `id` | `CHAR(36)` | PK, NOT NULL | Identifiant unique UUID |
| `offer_id` | `CHAR(36)` | FK → offers(id), CASCADE, UNIQUE | Offre associée (1-1) |
| `keywords` | `TEXT` | NULL | Mots-clés extraits (JSON sérialisé) |
| `category` | `VARCHAR(100)` | NULL | Catégorie détectée (ex: `Backend`, `DevOps`) |
| `relevance_score` | `FLOAT` | NULL | Score de pertinence (0-1) |
| `summary` | `TEXT` | NULL | Résumé généré par le modèle |
| `processed_at` | `DATETIME` | NOT NULL, DEFAULT NOW() | Date de traitement |

---

### `ingestion_logs`
Trace chaque exécution du pipeline d'ingestion pour le monitoring et le debug.

| Colonne | Type | Contrainte | Description |
|---|---|---|---|
| `id` | `CHAR(36)` | PK, NOT NULL | Identifiant unique UUID |
| `source` | `VARCHAR(50)` | NOT NULL | Source ingérée (ex: `welovedevs`) |
| `status` | `ENUM('success','partial','failed')` | NOT NULL, DEFAULT 'success' | Résultat de l'ingestion |
| `offers_fetched` | `INT UNSIGNED` | NOT NULL, DEFAULT 0 | Nombre d'offres récupérées |
| `offers_inserted` | `INT UNSIGNED` | NOT NULL, DEFAULT 0 | Nombre d'offres insérées |
| `offers_updated` | `INT UNSIGNED` | NOT NULL, DEFAULT 0 | Nombre d'offres mises à jour |
| `duration_avg_ms` | `FLOAT` | NULL | Durée moyenne de traitement par offre (ms) |
| `errors` | `TEXT` | NULL | Message d'erreur si échec |
| `started_at` | `DATETIME` | NOT NULL, DEFAULT NOW() | Début de l'ingestion |
| `ended_at` | `DATETIME` | NULL | Fin de l'ingestion |

---

## Contraintes d'intégrité résumées

| Table | Contrainte | Type |
|---|---|---|
| `users` | `email` unique | UNIQUE KEY |
| `users` | `username` unique | UNIQUE KEY |
| `offers` | `(external_id, source)` unique | UNIQUE KEY |
| `saved_offers` | `(user_id, offer_id)` unique | UNIQUE KEY |
| `saved_offers` | suppression en cascade si user/offre supprimé | ON DELETE CASCADE |
| `offer_tags` | `(offer_id, tag)` unique | UNIQUE KEY |
| `offer_tags` | suppression en cascade si offre supprimée | ON DELETE CASCADE |
| `offer_ai_data` | une seule entrée par offre | UNIQUE KEY |
| `offer_ai_data` | suppression en cascade si offre supprimée | ON DELETE CASCADE |