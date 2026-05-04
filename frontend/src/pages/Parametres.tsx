import PageShell from '../components/PageShell';

function Parametres() {
  return (
    <PageShell
      title="Paramètres"
      subtitle="Configuration"
      description="Ajuste ton expérience, la sécurité et les notifications."
    >
      <section className="mx-auto flex w-full max-w-4xl flex-col gap-6">
        <div className="rounded-2xl border border-white/10 bg-[#111217]/80 p-8 shadow-[0_0_30px_rgba(216,178,94,0.08)]">
          <p className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-white/40">Compte</p>
          <h3 className="mt-2 text-lg font-semibold text-white">Informations du compte</h3>
          <p className="mt-2 text-sm text-white/60">Modifie tes informations personnelles et tes accès.</p>

          <div className="mt-6 grid gap-4 text-sm text-white/60 sm:grid-cols-2">
            <div className="rounded-xl border border-white/10 bg-[#15161c]/80 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/40">Nom complet</p>
              <p className="mt-2 text-white/70">Alex Martin</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#15161c]/80 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/40">Email</p>
              <p className="mt-2 text-white/70">alex@domain.com</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#15161c]/80 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/40">Téléphone</p>
              <p className="mt-2 text-white/70">+33 6 12 34 56 78</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#15161c]/80 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/40">Localisation</p>
              <p className="mt-2 text-white/70">Paris, France</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#15161c]/80 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/40">Langue</p>
              <p className="mt-2 text-white/70">Français</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#15161c]/80 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/40">Mot de passe</p>
              <p className="mt-2 text-white/70">Dernière modif. il y a 2 mois</p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button className="rounded-xl border border-[#d8b25e]/40 px-4 py-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#f6d889] transition hover:bg-[#f6d889] hover:text-[#141518]">
              Modifier les infos
            </button>
            <button className="rounded-xl border border-white/10 bg-[#1a1a1f] px-4 py-3 text-xs font-semibold uppercase tracking-[0.24em] text-white/70 transition hover:border-[#58A6FF]/60 hover:text-white">
              Changer le mot de passe
            </button>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

export default Parametres;
