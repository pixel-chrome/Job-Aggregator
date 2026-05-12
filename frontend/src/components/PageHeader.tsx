import { Search } from "lucide-react";

type PageHeaderProps = {
  total?: number | null;
  displayed?: number;
  collapsed?: boolean;
};

function PageHeader({ total, displayed, collapsed }: PageHeaderProps) {
  return (
    <div className={`sticky top-0 z-20 bg-transparent ${collapsed ? 'pt-0' : 'pt-4'}`}>
      <div className={`transition-all duration-200 overflow-hidden ${collapsed ? 'max-h-0 mb-0' : 'max-h-[220px] mb-4'}`}>
        <div className="flex flex-col gap-2">
          <div className="flex w-full justify-center">
            <div className="group w-full max-w-3xl">
              <div className={`sticky top-4 z-30 flex items-center gap-3 rounded-full border border-white/10 bg-[#15161b] px-7 text-sm text-white/70 shadow-[0_0_24px_rgba(216,178,94,0.15)] transition-all duration-300 group-hover:border-[#d8b25e]/60 group-hover:bg-[#1b1d23] group-hover:shadow-[0_0_36px_rgba(216,178,94,0.3)] ${collapsed ? 'py-2 opacity-0 pointer-events-none' : 'py-3.5 opacity-100'}`}>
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
              <h1 className="text-2xl font-semibold text-white">
                {displayed != null && total != null ? `${displayed.toLocaleString()} / ${total.toLocaleString()} résultats` : (total != null ? `${total.toLocaleString()} résultats` : 'Chargement...')}
              </h1>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-white/10 bg-[#15161b] px-4 py-2 text-xs text-white/60">
              Trier par : <span className="font-semibold text-white">Pertinence</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PageHeader;
