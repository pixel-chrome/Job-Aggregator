import PageShell from '../components/PageShell';

function Ia() {
  return (
    <PageShell
      title="IA"
      subtitle="Signal Engine"
      description="Des outils intelligents pour accélérer la recherche et la candidature."
    >
      <section className="flex justify-center">
        <div className="w-full max-w-2xl rounded-2xl border border-white/10 bg-[#111217]/80 p-10 text-center shadow-[0_0_40px_rgba(88,166,255,0.12)]">
          <p className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-white/40">Bientôt</p>
          <h3 className="mt-3 text-2xl font-semibold text-white">Fonctionnalité IA en cours de développement</h3>
          <p className="mt-3 text-sm text-white/60">
            L’assistant IA arrive bientôt. Nous préparons une version qui t’aidera à optimiser ton CV et tes candidatures.
          </p>
          <button className="mt-6 rounded-full border border-[#58A6FF]/50 px-6 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#58A6FF] transition hover:bg-[#58A6FF] hover:text-[#0b0d10]">
            Être notifié
          </button>
        </div>
      </section>
    </PageShell>
  );
}

export default Ia;
