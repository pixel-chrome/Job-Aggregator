import PageShell from '../components/PageShell';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';

function Profil() {
  const { role } = useAuth();
  const navigate = useNavigate();

  return (
    <PageShell
      title="Profil"
      subtitle="Identité"
      description="Complète ton profil pour booster ta visibilité et recevoir des recommandations plus précises."
    >
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-10">
        <section className="flex justify-center">
          <div className="w-full max-w-3xl rounded-2xl border border-white/10 bg-[#111217]/80 p-6 text-center shadow-[0_0_30px_rgba(216,178,94,0.08)]">
            <p className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-white/40">Avancement</p>
            <h3 className="mt-2 text-lg font-semibold text-white">Profil complété à 72%</h3>
            <p className="mt-2 text-sm text-white/60">
              Ajoute tes expériences clés et tes compétences pour passer en priorité dans les recherches.
            </p>
            <div className="mt-6 h-2 w-full overflow-hidden rounded-full bg-white/5">
              <div className="h-full w-[72%] rounded-full bg-gradient-to-r from-[#f6d889] to-[#58A6FF]" />
            </div>
            <div className="mt-4 flex flex-wrap justify-center gap-3 text-[0.7rem] text-white/55">
              <span className="rounded-full border border-white/10 px-3 py-1">Expériences</span>
              <span className="rounded-full border border-white/10 px-3 py-1">Compétences</span>
              <span className="rounded-full border border-white/10 px-3 py-1">Localisation</span>
              <span className="rounded-full border border-white/10 px-3 py-1">Disponibilités</span>
            </div>
            {role === 'ADMIN' ? (
              <button
                type="button"
                onClick={() => navigate('/analytics')}
                className="mt-5 rounded-xl border border-[#58A6FF]/50 bg-[#151b2a] px-5 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#58A6FF] transition hover:bg-[#58A6FF] hover:text-[#0b0d10]"
              >
                Accéder aux Analytics
              </button>
            ) : null}
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="flex flex-col gap-6">
            <div className="rounded-2xl border border-white/10 bg-[#111217]/80 p-6 shadow-[0_0_30px_rgba(216,178,94,0.08)]">
              <p className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-white/40">CV</p>
              <h3 className="mt-2 text-lg font-semibold text-white">CV principal</h3>
              <p className="mt-2 text-sm text-white/60">Version PDF • Dernière mise à jour : 12 avr 2026</p>
              <button className="mt-5 w-full rounded-xl border border-[#d8b25e]/40 px-4 py-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#f6d889] transition hover:bg-[#f6d889] hover:text-[#141518]">
                Remplacer le CV
              </button>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#111217]/80 p-6 shadow-[0_0_30px_rgba(216,178,94,0.08)]">
              <p className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-white/40">Compétences</p>
              <h3 className="mt-2 text-lg font-semibold text-white">Stack principale</h3>
              <div className="mt-3 flex flex-wrap gap-2 text-xs text-white/70">
                {['React', 'Node.js', 'TypeScript', 'SQL', 'AWS', 'CI/CD'].map((skill) => (
                  <span key={skill} className="rounded-full border border-white/10 px-3 py-1">
                    {skill}
                  </span>
                ))}
              </div>
              <button className="mt-5 w-full rounded-xl border border-white/10 bg-[#1a1a1f] px-4 py-3 text-xs font-semibold uppercase tracking-[0.24em] text-white/70 transition hover:border-[#58A6FF]/60 hover:text-white">
                Modifier les compétences
              </button>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#111217]/80 p-6 shadow-[0_0_30px_rgba(216,178,94,0.08)]">
              <p className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-white/40">Expériences</p>
              <h3 className="mt-2 text-lg font-semibold text-white">Parcours récent</h3>
              <div className="mt-3 space-y-3 text-sm text-white/60">
                <div className="flex items-center justify-between">
                  <span>Senior React Engineer · NovaTech</span>
                  <span className="text-white/40">2023 — Aujourd’hui</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Lead Node.js Developer · Orion Labs</span>
                  <span className="text-white/40">2021 — 2023</span>
                </div>
              </div>
              <button className="mt-5 w-full rounded-xl border border-white/10 bg-[#1a1a1f] px-4 py-3 text-xs font-semibold uppercase tracking-[0.24em] text-white/70 transition hover:border-[#58A6FF]/60 hover:text-white">
                Gérer les expériences
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#111217]/80 p-6 shadow-[0_0_30px_rgba(216,178,94,0.08)]">
            <div className="space-y-6">
              <div>
                <p className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-white/40">Statut</p>
                <h3 className="mt-2 text-lg font-semibold text-white">À l'écoute</h3>
                <p className="mt-2 text-sm text-white/60">Indique aux recruteurs que tu es ouvert aux opportunités.</p>
                <button className="mt-5 w-full rounded-xl border border-white/10 bg-[#1a1a1f] px-4 py-3 text-xs font-semibold uppercase tracking-[0.24em] text-white/70 transition hover:border-[#58A6FF]/60 hover:text-white">
                  Mettre à jour le statut
                </button>
              </div>

              <div className="h-px w-full bg-white/10" />

              <div>
                <p className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-white/40">Disponibilités</p>
                <h3 className="mt-2 text-lg font-semibold text-white">Horaires & rythme</h3>
                <div className="mt-3 space-y-2 text-sm text-white/60">
                  <div className="flex items-center justify-between">
                    <span>Temps de travail</span>
                    <span className="text-white/40">Temps plein</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Mobilité</span>
                    <span className="text-white/40">Remote / Hybrid</span>
                  </div>
                </div>
                <button className="mt-5 w-full rounded-xl border border-white/10 bg-[#1a1a1f] px-4 py-3 text-xs font-semibold uppercase tracking-[0.24em] text-white/70 transition hover:border-[#58A6FF]/60 hover:text-white">
                  Ajuster les horaires
                </button>
              </div>

              <div className="h-px w-full bg-white/10" />

              <div>
                <p className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-white/40">Localisation</p>
                <h3 className="mt-2 text-lg font-semibold text-white">Zones recherchées</h3>
                <ul className="mt-3 space-y-2 text-sm text-white/60">
                  <li>• Paris · Île-de-France</li>
                  <li>• Lyon · Rhône-Alpes</li>
                  <li>• 100% Remote</li>
                </ul>
                <button className="mt-5 w-full rounded-xl border border-white/10 bg-[#1a1a1f] px-4 py-3 text-xs font-semibold uppercase tracking-[0.24em] text-white/70 transition hover:border-[#58A6FF]/60 hover:text-white">
                  Modifier les lieux
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </PageShell>
  );
}

export default Profil;
