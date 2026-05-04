import { ArrowLeft, Bookmark, Briefcase, Building2, CheckCircle2 } from "lucide-react";

function Detail() {
  return (
    <section className="flex h-full w-full flex-col gap-6 rounded-[32px] border border-white/10 bg-[#121316] p-6 text-white shadow-[0_0_60px_rgba(0,0,0,0.35)]">
      <div className="flex items-center justify-between">
        <button className="gold-particle-hover flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#15171b] text-white/70">
          <ArrowLeft size={18} />
        </button>
        <div className="flex items-center gap-2">
          <button className="gold-particle-hover flex items-center gap-2 rounded-full border border-white/10 bg-[#15171b] px-4 py-2 text-xs text-white/70">
            <Bookmark size={14} /> Sauvegarder
          </button>
          <button className="gold-particle-hover rounded-full bg-[#f6d889] px-4 py-2 text-xs font-semibold text-[#1a1203]">
            Postuler
          </button>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-black">
          <span className="text-lg font-bold">alan</span>
        </div>
        <div>
          <div className="flex items-center gap-3">
            <h2 className="text-2xl font-semibold">Data Engineer</h2>
            <span className="rounded-full border border-[#d8b25e]/50 bg-[#1f1a12] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#f6d889]">
              Nouveau
            </span>
          </div>
          <p className="text-sm text-white/60">Alan • Paris, France • Remote</p>
          <p className="text-xs text-white/40">il y a 2h • 80k - 110k • Plein temps</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-6">
        <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-[#d8b25e]/60">
          <div className="absolute inset-2 rounded-full border border-[#d8b25e]/30" />
          <span className="text-2xl font-semibold text-[#f6d889]">92%</span>
        </div>
        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-white">Pourquoi ce match ?</h3>
          {[
            "Compétences techniques",
            "Expérience similaire",
            "Culture d'entreprise",
            "Localisation",
            "Salaire",
          ].map((item) => (
            <div key={item} className="flex items-center gap-2 text-xs text-white/60">
              <CheckCircle2 size={14} className="text-[#f6d889]" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-4 text-xs text-white/60">
        {[
          "À propos",
          "Compétences",
          "Équipe",
          "Entreprise",
          "Avis",
        ].map((tab, index) => (
          <button
            key={tab}
            className={`gold-particle-hover rounded-full px-3 py-1 ${
              index === 0 ? "bg-[#1a1b20] text-white" : "text-white/50"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="space-y-4">
          <div>
            <h3 className="text-sm font-semibold text-white">À propos du poste</h3>
            <p className="mt-2 text-sm text-white/60">
              Chez Alan, nous construisons la meilleure expérience de santé au monde.
              En tant que Data Engineer, tu auras un impact direct sur la qualité des
              données et l'analyse au service de millions d'utilisateurs.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white">Tes missions</h4>
            <ul className="mt-2 space-y-2 text-sm text-white/60">
              <li className="flex items-center gap-2">
                <Briefcase size={14} className="text-[#f6d889]" />
                Concevoir et maintenir des pipelines de données robustes
              </li>
              <li className="flex items-center gap-2">
                <Briefcase size={14} className="text-[#f6d889]" />
                Collaborer avec les équipes data et produit
              </li>
              <li className="flex items-center gap-2">
                <Briefcase size={14} className="text-[#f6d889]" />
                Garantir la qualité et la fiabilité des données
              </li>
              <li className="flex items-center gap-2">
                <Briefcase size={14} className="text-[#f6d889]" />
                Optimiser les performances et les coûts
              </li>
            </ul>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-3xl border border-white/10 bg-[#15161b] p-4">
            <h4 className="text-sm font-semibold text-white">Compétences requises</h4>
            <div className="mt-3 space-y-2 text-xs text-white/60">
              {[
                "Python",
                "SQL",
                "Airflow",
                "BigQuery",
                "dbt",
              ].map((skill) => (
                <div key={skill} className="flex items-center justify-between">
                  <span>{skill}</span>
                  <div className="flex gap-1 text-[#f6d889]">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <span key={index}>•</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#15161b] p-4">
            <h4 className="text-sm font-semibold text-white">Avantages</h4>
            <ul className="mt-3 space-y-2 text-xs text-white/60">
              {[
                "Télétravail",
                "Mutuelle premium",
                "Carte Swile",
                "Budget formation",
              ].map((perk) => (
                <li key={perk} className="flex items-center gap-2">
                  <Building2 size={14} className="text-[#f6d889]" /> {perk}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Detail