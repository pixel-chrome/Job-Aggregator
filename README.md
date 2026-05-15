# Information sur les tables de la db
## Base de donnees: role de chaque table

- `users`: gere les comptes (inscription/connexion), les roles `user/admin` et l'etat du compte. Les colonnes `login_attempts` et `locked_until` servent a la mitigation brute-force demandee.

- `offers`: table centrale des offres ingerees (WeLoveDevs obligatoire + autres sources possibles). Elle contient les champs metier requis: titre, description, entreprise, localisation, type de contrat, date, salaire, statut.

- `saved_offers`: lien utilisateur <-> offre pour les fonctionnalites personnelles (dashboard, favoris). La contrainte unique evite les doublons de sauvegarde.

- `offer_tags`: tags normalises par offre pour la recherche/filtres avances (feature data) et une meilleure exploration des offres.

- `offer_ai_data`: sortie de la feature IA (mots-cles, categorie, score de pertinence, resume) pour aider la prise de decision dans le dashboard.

- `ingestion_logs`: traces des imports (source, volume, erreurs, duree) pour le suivi operationnel, le debug, et la justification des choix data/CI.

By ```Les MaxiBossTropForts```

## Voir la DB Prisma
- Dans backend/ executer:
```DATABASE_URL="mysql://filsdapuh:motdepasse_supersecret@localhost:3306/db_jobaggregator" npx prisma studio```


# Lancer le site
- A la racine du projet executer:
```docker compose up --build```
- Attendre de voir:
```
===== Done ! =====
ingest-1    | total: xxxx
```
