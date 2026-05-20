# Job Aggregator

Agregateur d'offres tech (stages / alternances / CDI) bati autour de l'API WeLoveDevs.

## Stack

- **Frontend** : React 19 + Vite + Tailwind + TypeScript
- **Backend** : Express 5 + Prisma 5 + TypeScript
- **Base de donnees** : MySQL 8.0
- **CI** : GitHub Actions (`runs-on: self-hosted`)
- **Orchestration** : Docker Compose (4 services : `frontend`, `backend`, `database`, `ingest`)

## Demarrage

Pre-requis : Docker + Docker Compose.

```bash
cp .env.example .env       # remplir API_KEY, JWT_SECRET, DB_*
docker compose up --build  # lance toute la stack
```

Services exposes :
- Frontend : http://localhost:5173
- Backend  : http://localhost:3000
- MySQL    : localhost:3306

### Ingestion manuelle des offres (WeLoveDevs) *facultatif, l'ingestion se fait auto au lancement

```bash
docker compose run --rm ingest
# variables optionnelles : INGEST_PAGE, INGEST_SIZE, API_DELAY (ms)
```

## Tests

```bash
cd backend
npm install
npm test
```

17 tests Vitest couvrent :
- les fonctions de normalisation d'ingestion ([backend/tests/normalize.test.ts](backend/tests/normalize.test.ts)) ;
- 2 routes API protegees par JWT ([backend/tests/routes.test.ts](backend/tests/routes.test.ts)).

## Audit d'accessibilite

L'audit Lighthouse / axe doit etre lance sur les 3 parcours coeur :
1. Inscription : http://localhost:5173/login
2. Recherche d'offres : http://localhost:5173/
3. Detail offre : http://localhost:5173/offre/<id>

Commande recommandee (Chrome installe) :
```bash
npx lighthouse http://localhost:5173/login --only-categories=accessibility --output=html --output-path=docs/a11y/login.html
npx lighthouse http://localhost:5173/ --only-categories=accessibility --output=html --output-path=docs/a11y/home.html
```

Le rapport HTML est a deposer dans `docs/a11y/`. Objectif : score >= 90 (WCAG 2.1 AA).

## Documentation

- [docs/database.md](docs/database.md) - Schema MySQL detaille
- [docs/adr/](docs/adr/) - Architecture Decision Records (produit, archi, data, IA, securite, CI, dashboard)
- [docs/innovation.md](docs/innovation.md) - Justification innovation (Why / Hypothese / Mesure)
- [docs/wireframe/](docs/wireframe/) - Wireframes des vues cles

## Equipe

`Les MaxiBossTropForts`
