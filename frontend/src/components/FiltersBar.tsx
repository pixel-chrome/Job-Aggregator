import { ChevronDown, SlidersHorizontal } from "lucide-react";

const filters = ["Tous les filtres", "Date de publication", "Expérience", "Lieu", "Salaire"];

function FiltersBar() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {filters.map((filter, index) => (
        <button
          key={filter}
          className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold transition ${
            index === 0
              ? "border-[#d8b25e]/40 bg-[#1a1b20] text-[#f6d889]"
              : "border-white/10 bg-[#14161b] text-white/70 hover:border-white/20 hover:text-white"
          }`}
        >
          {index === 0 && <SlidersHorizontal size={14} />}
          <span>{filter}</span>
          {index !== 0 && <ChevronDown size={14} className="text-white/40" />}
        </button>
      ))}
    </div>
  );
}

export default FiltersBar;
