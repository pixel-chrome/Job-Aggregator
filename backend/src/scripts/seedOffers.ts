import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const offers = [
  {
    external_id: 'seed-001',
    source: 'seed',
    title: 'Data Engineer',
    description:
      'Construire et maintenir des pipelines de données pour des produits à forte audience. Collaboration étroite avec les équipes produit et data science.',
    description_preview: 'Pipelines de données, observabilité et qualité pour une scale-up santé.',
    raw_description:
      'Tu travailleras sur Kafka, Airflow et dbt pour fiabiliser les flux. Stack Python, SQL, BigQuery. Remote 2 jours/semaine.',
    company_name: 'Alan',
    company_logo_url: 'https://placehold.co/64x64',
    company_website_url: 'https://alan.com',
    location: 'Paris · Hybride',
    contract_type: 'CDI',
    salary_min: 48000,
    salary_max: 65000,
    salary_currency: 'EUR',
    salary_recurrence: 'année',
    status: 'active',
    original_url: 'https://example.com/jobs/seed-001',
    published_at: new Date('2026-05-02T09:12:00Z'),
  },
  {
    external_id: 'seed-002',
    source: 'seed',
    title: 'Backend Engineer Node.js',
    description:
      'Développement d’API performantes et sécurisées pour une plateforme fintech B2B. Forte exigence de qualité et de perf.',
    description_preview: 'Node.js, TypeScript, microservices, haute disponibilité.',
    raw_description:
      'Responsable des endpoints critiques, sécurité JWT, monitoring Datadog, CI/CD GitHub Actions. Travail en squad produit.',
    company_name: 'Qonto',
    company_logo_url: 'https://placehold.co/64x64',
    company_website_url: 'https://qonto.com',
    location: 'Paris · Hybride',
    contract_type: 'CDI',
    salary_min: 55000,
    salary_max: 75000,
    salary_currency: 'EUR',
    salary_recurrence: 'année',
    status: 'active',
    original_url: 'https://example.com/jobs/seed-002',
    published_at: new Date('2026-05-01T08:30:00Z'),
  },
  {
    external_id: 'seed-003',
    source: 'seed',
    title: 'Frontend React',
    description:
      'Créer des interfaces fluides et accessibles pour une app e-santé. Travail étroit avec UX/UI.',
    description_preview: 'React 19, design system, accessibilité, performance.',
    raw_description:
      'Tu implémenteras des parcours patients, tests e2e et animations framer-motion. Stack : React, Vite, Tailwind.',
    company_name: 'Doctolib',
    company_logo_url: 'https://placehold.co/64x64',
    company_website_url: 'https://doctolib.com',
    location: 'Nantes · Hybride',
    contract_type: 'CDI',
    salary_min: 42000,
    salary_max: 60000,
    salary_currency: 'EUR',
    salary_recurrence: 'année',
    status: 'active',
    original_url: 'https://example.com/jobs/seed-003',
    published_at: new Date('2026-05-03T10:15:00Z'),
  },
  {
    external_id: 'seed-004',
    source: 'seed',
    title: 'Product Designer',
    description:
      'Concevoir des expériences utilisateurs centrées sur les besoins, du research aux tests utilisateurs.',
    description_preview: 'Design system, Figma, recherche utilisateur, prototypage.',
    raw_description:
      'Tu mèneras des interviews clients, prototypage rapide et tests d’usabilité sur une marketplace B2B.',
    company_name: 'Mirakl',
    company_logo_url: 'https://placehold.co/64x64',
    company_website_url: 'https://mirakl.com',
    location: 'Bordeaux · Hybride',
    contract_type: 'CDI',
    salary_min: 40000,
    salary_max: 54000,
    salary_currency: 'EUR',
    salary_recurrence: 'année',
    status: 'active',
    original_url: 'https://example.com/jobs/seed-004',
    published_at: new Date('2026-05-04T13:45:00Z'),
  },
  {
    external_id: 'seed-005',
    source: 'seed',
    title: 'DevOps Engineer',
    description:
      'Automatiser les déploiements et la supervision d’une plateforme e-commerce circulaire.',
    description_preview: 'Terraform, Kubernetes, observabilité, SRE.',
    raw_description:
      'Stack : GCP, Terraform, ArgoCD, Prometheus. Participation aux astreintes 1 fois/mois.',
    company_name: 'Back Market',
    company_logo_url: 'https://placehold.co/64x64',
    company_website_url: 'https://backmarket.com',
    location: 'Remote',
    contract_type: 'CDI',
    salary_min: 60000,
    salary_max: 82000,
    salary_currency: 'EUR',
    salary_recurrence: 'année',
    status: 'active',
    original_url: 'https://example.com/jobs/seed-005',
    published_at: new Date('2026-04-28T07:50:00Z'),
  },
  {
    external_id: 'seed-006',
    source: 'seed',
    title: 'Data Analyst',
    description:
      'Analyser les données pour guider les décisions produit et marketing. Focus sur les KPIs d’acquisition.',
    description_preview: 'SQL, Looker, cohortes, dashboards, ROI campagnes.',
    raw_description:
      'Tu créeras des dashboards self-service et des analyses ad hoc. Stack : BigQuery, dbt, Looker.',
    company_name: 'PayFit',
    company_logo_url: 'https://placehold.co/64x64',
    company_website_url: 'https://payfit.com',
    location: 'Lyon · Hybride',
    contract_type: 'CDI',
    salary_min: 38000,
    salary_max: 50000,
    salary_currency: 'EUR',
    salary_recurrence: 'année',
    status: 'active',
    original_url: 'https://example.com/jobs/seed-006',
    published_at: new Date('2026-05-05T11:20:00Z'),
  },
  {
    external_id: 'seed-007',
    source: 'seed',
    title: 'Full-stack Engineer',
    description:
      'Développer des fonctionnalités end-to-end sur une stack JS (React + Node).',
    description_preview: 'React, Node, PostgreSQL, ownership complet sur features.',
    raw_description:
      'Tu livreras des features de bout en bout, avec tests unitaires et monitoring. Stack : TS, Prisma, Postgres.',
    company_name: 'Swile',
    company_logo_url: 'https://placehold.co/64x64',
    company_website_url: 'https://swile.co',
    location: 'Montpellier · Hybride',
    contract_type: 'CDI',
    salary_min: 48000,
    salary_max: 65000,
    salary_currency: 'EUR',
    salary_recurrence: 'année',
    status: 'active',
    original_url: 'https://example.com/jobs/seed-007',
    published_at: new Date('2026-05-06T09:05:00Z'),
  },
  {
    external_id: 'seed-008',
    source: 'seed',
    title: 'QA Engineer',
    description:
      'Garantir la qualité logicielle et automatiser les tests sur une app mobile internationale.',
    description_preview: 'Automatisation E2E, Playwright, CI/CD.',
    raw_description:
      'Tu renforceras la suite de tests et la stratégie qualité (unit, integration, E2E).',
    company_name: 'BlaBlaCar',
    company_logo_url: 'https://placehold.co/64x64',
    company_website_url: 'https://blablacar.com',
    location: 'Paris · Hybride',
    contract_type: 'CDI',
    salary_min: 42000,
    salary_max: 56000,
    salary_currency: 'EUR',
    salary_recurrence: 'année',
    status: 'active',
    original_url: 'https://example.com/jobs/seed-008',
    published_at: new Date('2026-05-06T15:40:00Z'),
  },
  {
    external_id: 'seed-009',
    source: 'seed',
    title: 'Product Manager',
    description:
      'Piloter la roadmap et coordonner les équipes pour une app banking grand public.',
    description_preview: 'Discovery, roadmap, delivery, analytics, growth.',
    raw_description:
      'Définition de la vision produit, mise en place d’OKR, mesure d’impact et coordination multi-squad.',
    company_name: 'Lydia',
    company_logo_url: 'https://placehold.co/64x64',
    company_website_url: 'https://lydia-app.com',
    location: 'Remote',
    contract_type: 'CDI',
    salary_min: 58000,
    salary_max: 78000,
    salary_currency: 'EUR',
    salary_recurrence: 'année',
    status: 'active',
    original_url: 'https://example.com/jobs/seed-009',
    published_at: new Date('2026-05-02T12:10:00Z'),
  },
  {
    external_id: 'seed-010',
    source: 'seed',
    title: 'Stage Développeur Front',
    description:
      'Participer au développement d’une app web moderne et apprendre les bonnes pratiques.',
    description_preview: 'Stage 6 mois, React, TypeScript, mentorat senior.',
    raw_description:
      'Tu participeras aux features UI, aux tests et à l’intégration d’API. Encadrement par un lead front.',
    company_name: 'Orange',
    company_logo_url: 'https://placehold.co/64x64',
    company_website_url: 'https://orange.com',
    location: 'Toulouse',
    contract_type: 'Stage',
    salary_min: 1100,
    salary_max: 1200,
    salary_currency: 'EUR',
    salary_recurrence: 'mois',
    status: 'active',
    original_url: 'https://example.com/jobs/seed-010',
    published_at: new Date('2026-05-07T09:00:00Z'),
  },
];

const main = async () => {
  await prisma.offer.createMany({ data: offers });
  console.log('✅ 10 offres seedées');
};

main()
  .catch((error) => {
    console.error('❌ Erreur seed offers:', error);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
