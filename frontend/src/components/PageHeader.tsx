import { Search } from "lucide-react";

function PageHeader() {
  return (
    <div className="flex flex-col gap-2 mb-8">
      <div className="flex w-full justify-center">
        <div className="group w-full max-w-3xl">
          <div className="flex items-center gap-3 rounded-full border border-white/10 bg-[#15161b] px-7 py-3.5 text-sm text-white/70 shadow-[0_0_24px_rgba(216,178,94,0.15)] transition-all duration-300 group-hover:border-[#d8b25e]/60 group-hover:bg-[#1b1d23] group-hover:shadow-[0_0_36px_rgba(216,178,94,0.3)]">
            <Search size={18} className="text-[#d8b25e]" aria-hidden="true" />
            <input
              type="text"
              placeholder="Rechercher un poste, une compétence..."
              className="w-full bg-transparent text-base text-white/90 outline-none transition-all duration-300 group-hover:tracking-wide focus:tracking-wide"
            />
          </div>
        </div>
      </div>

      <div className="flex w-full justify-center">
        
      </div>

      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <p className="text-xs uppercase tracking-[0.2em] text-white/40">Offres d'emploi</p>
          <h1 className="text-2xl font-semibold text-white">12 540 résultats</h1>
        </div>
        <div className="flex items-center gap-2 rounded-full border border-white/10 bg-[#15161b] px-4 py-2 text-xs text-white/60">
          Trier par : <span className="font-semibold text-white">Pertinence</span>
        </div>
      </div>
    </div>
  );
}

export default PageHeader;
