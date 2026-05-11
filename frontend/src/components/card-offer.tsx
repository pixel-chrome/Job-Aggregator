import { Pencil, Trash2 } from 'lucide-react';
import { useAuth } from '../context/useAuth';

export type CardOfferProps = {
  id: string;
  title: string;
  company_name: string;
  company_logo_url?: string | null;
  location: string;
  salary_min?: number | null;
  salary_max?: number | null;
  contract_type?: string | null;
  isSelected?: boolean;
  onSelect?: (id: string) => void;
};

const formatSalary = (salaryMin?: number | null, salaryMax?: number | null) => {
  if (salaryMin !== null && salaryMin !== undefined && salaryMax !== null && salaryMax !== undefined) {
    return `${salaryMin} - ${salaryMax} €`;
  }
  if (salaryMin !== null && salaryMin !== undefined) {
    return `À partir de ${salaryMin} €`;
  }
  if (salaryMax !== null && salaryMax !== undefined) {
    return `Jusqu'à ${salaryMax} €`;
  }
  return 'Non précisé';
};

const getCompanyInitial = (name: string) => name.trim().slice(0, 2).toUpperCase();

function CardOffer({
  id,
  title,
  company_name,
  company_logo_url,
  location,
  salary_min,
  salary_max,
  contract_type,
  isSelected,
  onSelect,
}: CardOfferProps) {
  const { role } = useAuth();
  const salaryLabel = formatSalary(salary_min, salary_max);
  const canSelect = Boolean(onSelect);

  return (
    <article
      className={`group relative rounded-3xl border px-5 py-4 transition focus:outline-none ${
        isSelected
          ? "border-[#f6d889]/80 bg-[#17151a] shadow-[0_0_50px_rgba(216,178,94,0.18)]"
          : "border-white/10 bg-[#131417] hover:border-[#d8b25e]/60 hover:bg-[#141318]"
      } ${canSelect ? 'cursor-pointer' : ''}`}
      role={canSelect ? 'button' : undefined}
      tabIndex={canSelect ? 0 : undefined}
      onClick={canSelect ? () => onSelect?.(id) : undefined}
      onKeyDown={
        canSelect
          ? (event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                onSelect?.(id);
              }
            }
          : undefined
      }
    >
      <div className="flex min-h-[80px] items-start justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-white/10 text-xs font-semibold text-white">
            {company_logo_url ? (
              <img
                src={company_logo_url}
                alt={company_name}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            ) : (
              <span>{getCompanyInitial(company_name)}</span>
            )}
          </div>
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-lg font-semibold text-white">{title}</h3>
              {contract_type && (
                <span className="rounded-full border border-[#d8b25e]/40 bg-[#1f1a12] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#f6d889]">
                  {contract_type}
                </span>
              )}
            </div>
            <p className="text-sm text-white/80">{company_name}</p>
            <p className="text-xs text-white/60">{location}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-lg font-semibold text-[#f6d889]">{salaryLabel}</p>
          <p className="text-xs text-white/40">Salaire</p>
          {role === 'ADMIN' ? (
            <div className="mt-2 flex items-center justify-end gap-2">
              <button
                type="button"
                title="Supprimer l'offre"
                className="rounded-md border border-white/15 bg-[#191a20] p-1.5 text-white/70 transition hover:border-red-400/60 hover:text-red-300"
              >
                <Trash2 size={13} />
              </button>
              <button
                type="button"
                title="Modifier l'offre"
                className="rounded-md border border-white/15 bg-[#191a20] p-1.5 text-white/70 transition hover:border-[#58A6FF]/60 hover:text-[#58A6FF]"
              >
                <Pencil size={13} />
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export default CardOffer
