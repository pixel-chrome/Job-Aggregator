import { useState } from 'react';
import PageShell from '../components/PageShell';

const tabs = [
  {
    label: 'Emplois enregistrés',
    helper: 'Postes sauvegardés pour plus tard.',
    title: "Tu n'as encore rien sauvegardé",
    description: 'Ajoute des offres pour les retrouver ici et comparer facilement.',
    emptyCta: 'Explorer des offres',
    items: [
      { role: 'Frontend React Developer', company: 'NovaTech', location: 'Paris · Remote', meta: 'Enregistré hier' },
      { role: 'Product Designer', company: 'Helio Studio', location: 'Lyon', meta: 'Enregistré il y a 3 jours' },
      { role: 'Data Analyst', company: 'Pulse Data', location: 'Bordeaux', meta: 'Enregistré il y a 1 semaine' },
    ],
  },
  {
    label: 'Candidatures envoyées',
    helper: 'Suivi des candidatures actives.',
    title: 'Suivi des candidatures en cours',
    description: 'Retrouve ici les statuts et relances à prévoir.',
    emptyCta: 'Voir mes candidatures',
    items: [
      { role: 'Backend Node.js', company: 'Orion Labs', location: 'Remote', meta: 'Envoyée il y a 2 jours' },
      { role: 'DevOps Engineer', company: 'Cloudify', location: 'Paris', meta: 'En attente de réponse' },
      { role: 'Full-stack Engineer', company: 'Shift Mobility', location: 'Nantes', meta: 'Relance prévue' },
    ],
  },
  {
    label: 'Entretiens',
    helper: 'Invitations et rendez-vous planifiés.',
    title: 'Calendrier des entretiens',
    description: 'Centralise les rendez-vous et préparations en cours.',
    emptyCta: 'Préparer un entretien',
    items: [
      { role: 'Lead Frontend', company: 'Atlas Studio', location: 'Remote', meta: 'Entretien le 6 mai · 14:00' },
      { role: 'Product Owner', company: 'Kora', location: 'Paris', meta: 'Call RH le 8 mai · 10:30' },
    ],
  },
  {
    label: 'Archivées',
    helper: 'Historique des postes clos.',
    title: 'Historique des candidatures',
    description: 'Garde une trace des offres clôturées et des retours.',
    emptyCta: 'Consulter l’archive',
    items: [
      { role: 'UX Researcher', company: 'Signal', location: 'Remote', meta: 'Clôturée · 20 avril' },
      { role: 'Tech Lead', company: 'Aria', location: 'Paris', meta: 'Refusée · 12 avril' },
      { role: 'Data Engineer', company: 'Pulse Data', location: 'Lille', meta: 'Sans suite · 2 avril' },
    ],
  },
];

function MesEmplois() {
  const [activeTab, setActiveTab] = useState(tabs[0]);

  return (
    <PageShell
      title="Mes emplois"
      subtitle="Pilotage"
      description="Centralise tes candidatures, favoris et alertes de recherche."
    >
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <div className="flex flex-wrap gap-3">
          {tabs.map((tab) => (
            <button
              key={tab.label}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] transition ${
                activeTab.label === tab.label
                  ? 'border-[#d8b25e]/50 bg-[#1a1a1a] text-[#f6d889]'
                  : 'border-white/10 bg-[#111217]/80 text-white/70 hover:border-[#58A6FF]/60 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#111217]/80 p-6 shadow-[0_0_30px_rgba(216,178,94,0.08)]">
          <p className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-white/40">
            {activeTab.label}
          </p>
          <h3 className="mt-2 text-lg font-semibold text-white">{activeTab.title}</h3>
          <p className="mt-2 text-sm text-white/60">{activeTab.description}</p>
          <button className="mt-5 rounded-full border border-[#58A6FF]/50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#58A6FF] transition hover:bg-[#58A6FF] hover:text-[#0b0d10]">
            {activeTab.emptyCta}
          </button>

          <div className="mt-6 grid gap-4">
            {activeTab.items.map((item) => (
              <div
                key={`${item.role}-${item.company}`}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#15161c]/80 p-4"
              >
                <div>
                  <h4 className="text-sm font-semibold text-white">{item.role}</h4>
                  <p className="text-xs text-white/60">
                    {item.company} · {item.location}
                  </p>
                </div>
                <span className="text-[0.65rem] uppercase tracking-[0.2em] text-white/40">
                  {item.meta}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}

export default MesEmplois;
