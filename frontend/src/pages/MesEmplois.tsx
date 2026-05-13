import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageShell from '../components/PageShell';
import {
  loadSavedOffers,
  removeSavedOffer,
  loadSavedOffersAsync,
  deleteSavedOfferAsync,
  type SavedOffer,
} from '../utils/savedOffers';
import { useAuth } from '../context/useAuth';
import { listApplications, type ApplicationRecord } from '../utils/applications';
import {
  addArchive,
  addInterview,
  loadArchives,
  loadInterviews,
  removeInterview,
  type ArchiveRecord,
  type InterviewRecord,
} from '../utils/mesEmploisStorage';

type TabItem = {
  id?: string;
  offerId?: string;
  role: string;
  company: string;
  location: string;
  meta: string;
  applicant?: string;
  cvUrl?: string;
  linkedinUrl?: string;
  stage?: string;
  place?: string;
  status?: string;
};

type Tab = {
  label: string;
  helper: string;
  title: string;
  description: string;
  emptyCta: string;
  items: TabItem[];
};

const tabs: Tab[] = [
  {
    label: 'Emplois enregistrés',
    helper: 'Postes sauvegardés pour plus tard.',
    title: "Tu n'as encore rien sauvegardé",
    description: 'Ajoute des offres pour les retrouver ici et comparer facilement.',
    emptyCta: 'Explorer des offres',
    items: [],
  },
  {
    label: 'Candidatures envoyées',
    helper: 'Suivi des candidatures actives.',
    title: 'Suivi des candidatures en cours',
    description: 'Retrouve ici les statuts et relances à prévoir.',
    emptyCta: '',
    items: [],
  },
  {
    label: 'Entretiens',
    helper: 'Invitations et rendez-vous planifiés.',
    title: 'Calendrier des entretiens',
    description: 'Centralise les rendez-vous et préparations en cours.',
    emptyCta: 'Préparer un entretien',
    items: [],
  },
  {
    label: 'Archivées',
    helper: 'Historique des postes clos.',
    title: 'Historique des candidatures',
    description: 'Garde une trace des offres clôturées et des retours.',
    emptyCta: 'Consulter l’archive',
    items: [],
  },
];

function MesEmplois() {
  const [activeTab, setActiveTab] = useState(tabs[0]);
  const [savedOffers, setSavedOffers] = useState<SavedOffer[]>([]);
  const auth = useAuth();
  const [applications, setApplications] = useState<ApplicationRecord[]>([]);
  const [interviews, setInterviews] = useState<InterviewRecord[]>([]);
  const [archives, setArchives] = useState<ArchiveRecord[]>([]);
  const [activeApplication, setActiveApplication] = useState<ApplicationRecord | null>(null);
  const [isInterviewOpen, setIsInterviewOpen] = useState(false);
  const [isArchiveOpen, setIsArchiveOpen] = useState(false);
  const [interviewStage, setInterviewStage] = useState('Entretien RH');
  const [interviewDate, setInterviewDate] = useState('');
  const [interviewTime, setInterviewTime] = useState('');
  const [interviewPlace, setInterviewPlace] = useState('');
  const [archiveStatus, setArchiveStatus] = useState('Accepté');
  const navigate = useNavigate();

  useEffect(() => {
    const refresh = async () => {
      if (auth?.isAuthenticated) {
        const items = await loadSavedOffersAsync();
        setSavedOffers(items);
      } else {
        setSavedOffers(loadSavedOffers());
      }
    };
    refresh();
    window.addEventListener('storage', () => refresh());
    return () => window.removeEventListener('storage', () => refresh());
  }, []);

  useEffect(() => {
    const refresh = () => {
      setInterviews(loadInterviews());
      setArchives(loadArchives());
    };
    refresh();
    window.addEventListener('storage', refresh);
    return () => window.removeEventListener('storage', refresh);
  }, []);

  useEffect(() => {
    let mounted = true;
    listApplications()
      .then((data) => {
        if (mounted) setApplications(data);
      })
      .catch(() => {
        if (mounted) setApplications([]);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const formatSavedDate = (value: string) =>
    new Date(value).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });

  const archivedOfferIds = new Set(archives.map((archive) => archive.offerId));

  const activeItems =
    activeTab.label === 'Emplois enregistrés'
      ? savedOffers.map((offer) => ({
          id: offer.id,
          offerId: offer.id,
          role: offer.title,
          company: offer.company,
          location: offer.location,
          meta: `Enregistré le ${formatSavedDate(offer.savedAt)}`,
        }))
      : activeTab.label === 'Candidatures envoyées'
        ? applications
          .filter((application) => !archivedOfferIds.has(application.offerId))
          .map((application) => ({
            id: application.offerId,
            offerId: application.offerId,
            role: application.offerTitle,
            company: application.companyName,
            location: application.location,
            meta: `Envoyée le ${formatSavedDate(application.createdAt)}`,
            applicant: `${application.firstName} ${application.lastName}`,
            cvUrl: application.cvUrl,
            linkedinUrl: application.linkedinUrl,
          }))
      : activeTab.label === 'Entretiens'
        ? interviews.map((interview) => ({
            id: interview.offerId,
            offerId: interview.offerId,
            role: interview.role,
            company: interview.company,
            location: interview.location,
            meta: `${interview.stage} · ${interview.scheduledAt}`,
            place: interview.place,
          }))
      : activeTab.label === 'Archivées'
        ? archives.map((archive) => ({
            id: archive.offerId,
            offerId: archive.offerId,
            role: archive.role,
            company: archive.company,
            location: archive.location,
            meta: `${archive.status} · ${formatSavedDate(archive.archivedAt)}`,
            status: archive.status,
          }))
      : activeTab.items;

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

        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#111217]/90 to-[#0f1014]/90 p-6 shadow-[0_0_45px_rgba(216,178,94,0.12)]">
          <p className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-white/40">
            {activeTab.label}
          </p>
          <h3 className="mt-2 text-lg font-semibold text-white">{activeTab.title}</h3>
          <p className="mt-2 text-sm text-white/60">{activeTab.description}</p>
          {activeTab.emptyCta ? (
            <button className="mt-5 rounded-full border border-[#58A6FF]/50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#58A6FF] transition hover:bg-[#58A6FF] hover:text-[#0b0d10]">
              {activeTab.emptyCta}
            </button>
          ) : null}

          <div className="mt-6 grid gap-4">
            {activeItems.length > 0 ? (
              activeItems.map((item) => (
                <button
                  key={`${item.role}-${item.company}`}
                  type="button"
                  onClick={() => {
                    if (
                      (activeTab.label === 'Emplois enregistrés' ||
                        activeTab.label === 'Candidatures envoyées' ||
                        activeTab.label === 'Entretiens' ||
                        activeTab.label === 'Archivées') &&
                      (item.offerId ?? item.id)
                    ) {
                      navigate(`/?offerId=${item.offerId ?? item.id}`);
                    }
                  }}
                  className="flex w-full flex-wrap items-start justify-between gap-6 rounded-2xl border border-white/10 bg-[#15161c]/80 p-5 text-left transition hover:border-[#58A6FF]/40 hover:bg-[#171821]"
                >
                  <div className="space-y-2">
                    <div>
                      <h4 className="text-base font-semibold text-white">{item.role}</h4>
                      <p className="text-sm text-white/70">
                        {item.company} · {item.location}
                      </p>
                    </div>
                    {(item as any).applicant ? (
                      <p className="text-sm text-white/60">
                        Candidat: <span className="font-semibold text-white">{(item as any).applicant}</span>
                      </p>
                    ) : null}
                    {(item as any).place ? (
                      <p className="text-sm text-white/55">Lieu / lien: {(item as any).place}</p>
                    ) : null}
                    {(item as any).cvUrl || (item as any).linkedinUrl ? (
                      <div className="flex flex-wrap gap-2">
                        {(item as any).cvUrl ? (
                          <a
                            href={(item as any).cvUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="rounded-full border border-[#58A6FF]/40 bg-[#111827] px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-[#58A6FF] transition hover:border-[#58A6FF]/80 hover:text-white"
                            onClick={(event) => event.stopPropagation()}
                          >
                            CV
                          </a>
                        ) : null}
                        {(item as any).linkedinUrl ? (
                          <a
                            href={(item as any).linkedinUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="rounded-full border border-white/10 bg-[#1a1c22] px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-white/70 transition hover:border-[#58A6FF]/60 hover:text-white"
                            onClick={(event) => event.stopPropagation()}
                          >
                            LinkedIn
                          </a>
                        ) : null}
                      </div>
                    ) : null}
                  </div>
                  <div className="flex flex-wrap items-center justify-end gap-3">
                    <span className="rounded-full border border-white/10 bg-[#101117] px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-white/50">
                      {item.meta}
                    </span>
                    {activeTab.label === 'Candidatures envoyées' && item.offerId ? (
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={(event) => {
                            event.stopPropagation();
                            const application = applications.find(
                              (entry) => entry.offerId === item.offerId,
                            );
                            if (!application) return;
                            setActiveApplication(application);
                            setInterviewStage('Entretien RH');
                            setInterviewDate('');
                            setInterviewTime('');
                            setInterviewPlace('');
                            setIsInterviewOpen(true);
                          }}
                          className="rounded-full border border-[#f6d889]/40 bg-[#1f1a12] px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-[#f6d889] transition hover:border-[#f6d889]/80"
                        >
                          Planifier entretien
                        </button>
                        <button
                          type="button"
                          onClick={(event) => {
                            event.stopPropagation();
                            const application = applications.find(
                              (entry) => entry.offerId === item.offerId,
                            );
                            if (!application) return;
                            setActiveApplication(application);
                            setArchiveStatus('Accepté');
                            setIsArchiveOpen(true);
                          }}
                          className="rounded-full border border-white/10 bg-[#1a1c22] px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-white/70 transition hover:border-[#58A6FF]/60 hover:text-white"
                        >
                          Archiver
                        </button>
                      </div>
                    ) : null}
                    {activeTab.label === 'Emplois enregistrés' ? (
                      <div className="flex items-center gap-2">
                        <span className="rounded-full border border-[#58A6FF]/40 bg-[#111827] px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-[#58A6FF]">
                          Voir l'offre
                        </span>
                        {item.id ? (
                          <button
                            type="button"
                            onClick={(event) => {
                              event.stopPropagation();
                              (async () => {
                                if (auth?.isAuthenticated) {
                                  await deleteSavedOfferAsync(item.id as string);
                                  const items = await loadSavedOffersAsync();
                                  setSavedOffers(items);
                                } else {
                                  setSavedOffers(removeSavedOffer(item.id as string));
                                }
                              })();
                            }}
                            className="rounded-full border border-red-400/40 bg-transparent px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-red-200 transition hover:border-red-300 hover:text-red-100"
                          >
                            Retirer
                          </button>
                        ) : null}
                      </div>
                    ) : null}
                  </div>
                </button>
              ))
            ) : (
              <div className="rounded-xl border border-white/10 bg-[#15161c]/60 p-4 text-sm text-white/50">
                Aucun poste enregistré pour le moment.
              </div>
            )}
          </div>
        </div>
      </section>
      {isInterviewOpen && activeApplication ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
          <div className="w-full max-w-lg rounded-3xl border border-white/10 bg-[#121318] p-6 shadow-[0_30px_80px_rgba(0,0,0,0.55)]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-white/40">Planifier</p>
                <h3 className="mt-2 text-xl font-semibold text-white">
                  {activeApplication.offerTitle}
                </h3>
                <p className="mt-1 text-sm text-white/60">
                  {activeApplication.companyName} • {activeApplication.location}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsInterviewOpen(false)}
                className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/60 transition hover:border-white/30"
              >
                Fermer
              </button>
            </div>

            <form
              className="mt-6 grid gap-4"
              onSubmit={(event) => {
                event.preventDefault();
                if (!activeApplication) return;
                const scheduledAt = interviewDate && interviewTime
                  ? `${formatSavedDate(interviewDate)} · ${interviewTime}`
                  : 'À planifier';
                const updated = addInterview({
                  id: crypto.randomUUID(),
                  offerId: activeApplication.offerId,
                  role: activeApplication.offerTitle,
                  company: activeApplication.companyName,
                  location: activeApplication.location,
                  stage: interviewStage,
                  scheduledAt,
                  place: interviewPlace || 'À définir',
                });
                setInterviews(updated);
                setIsInterviewOpen(false);
              }}
            >
              <div>
                <label className="text-xs font-semibold uppercase tracking-[0.24em] text-white/50">Type</label>
                <select
                  value={interviewStage}
                  onChange={(event) => setInterviewStage(event.target.value)}
                  className="mt-2 w-full rounded-xl border border-white/10 bg-[#0f1014] px-4 py-2 text-sm text-white outline-none focus:border-[#58A6FF]/60"
                >
                  <option>Entretien RH</option>
                  <option>Entretien technique</option>
                  <option>Entretien manager</option>
                  <option>Entretien final</option>
                </select>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold uppercase tracking-[0.24em] text-white/50">Date</label>
                  <input
                    type="date"
                    value={interviewDate}
                    onChange={(event) => setInterviewDate(event.target.value)}
                    className="mt-2 w-full rounded-xl border border-white/10 bg-[#0f1014] px-4 py-2 text-sm text-white outline-none focus:border-[#58A6FF]/60"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase tracking-[0.24em] text-white/50">Heure</label>
                  <input
                    type="time"
                    value={interviewTime}
                    onChange={(event) => setInterviewTime(event.target.value)}
                    className="mt-2 w-full rounded-xl border border-white/10 bg-[#0f1014] px-4 py-2 text-sm text-white outline-none focus:border-[#58A6FF]/60"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-[0.24em] text-white/50">Lieu / lien visio</label>
                <input
                  value={interviewPlace}
                  onChange={(event) => setInterviewPlace(event.target.value)}
                  placeholder="Zoom / Google Meet / Adresse"
                  className="mt-2 w-full rounded-xl border border-white/10 bg-[#0f1014] px-4 py-2 text-sm text-white outline-none focus:border-[#58A6FF]/60"
                />
              </div>
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="rounded-full bg-[#58A6FF] px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#0b0d10] transition hover:brightness-110"
                >
                  Enregistrer
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}

      {isArchiveOpen && activeApplication ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
          <div className="w-full max-w-lg rounded-3xl border border-white/10 bg-[#121318] p-6 shadow-[0_30px_80px_rgba(0,0,0,0.55)]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-white/40">Archiver</p>
                <h3 className="mt-2 text-xl font-semibold text-white">
                  {activeApplication.offerTitle}
                </h3>
                <p className="mt-1 text-sm text-white/60">
                  {activeApplication.companyName} • {activeApplication.location}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsArchiveOpen(false)}
                className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/60 transition hover:border-white/30"
              >
                Fermer
              </button>
            </div>
            <form
              className="mt-6 grid gap-4"
              onSubmit={(event) => {
                event.preventDefault();
                if (!activeApplication) return;
                const updated = addArchive({
                  id: crypto.randomUUID(),
                  offerId: activeApplication.offerId,
                  role: activeApplication.offerTitle,
                  company: activeApplication.companyName,
                  location: activeApplication.location,
                  status: archiveStatus,
                  archivedAt: new Date().toISOString(),
                });
                setArchives(updated);
                setInterviews(removeInterview(activeApplication.offerId));
                setIsArchiveOpen(false);
              }}
            >
              <div>
                <label className="text-xs font-semibold uppercase tracking-[0.24em] text-white/50">Statut</label>
                <select
                  value={archiveStatus}
                  onChange={(event) => setArchiveStatus(event.target.value)}
                  className="mt-2 w-full rounded-xl border border-white/10 bg-[#0f1014] px-4 py-2 text-sm text-white outline-none focus:border-[#58A6FF]/60"
                >
                  <option>Accepté</option>
                  <option>Refusé</option>
                  <option>Sans suite</option>
                  <option>Annulé</option>
                </select>
              </div>
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="rounded-full bg-[#f6d889] px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#1a1203] transition hover:brightness-110"
                >
                  Archiver
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </PageShell>
  );
}

export default MesEmplois;
