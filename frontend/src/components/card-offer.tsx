import { useEffect, useState } from 'react';
import { Bookmark, Pencil, Trash2 } from 'lucide-react';
import { useAuth } from '../context/useAuth';
import { formatContractType } from '../utils/contractTypes';
import { isOfferSaved, toggleSavedOffer, createSavedOfferAsync, deleteSavedOfferAsync } from '../utils/savedOffers';

export type CardOfferProps = {
  id: string;
  title: string;

  small_company?: {
    company_name?: string | null;
    fallback_gallery_url?: string | null;
  } | null;

  details?: {
    salary_min?: number | null;
    salary_max?: number | null;
  } | null;

  contract_types?: {
    contract_type?: string | null;
  }[];

  formatted_places?: {
    place?: string | null;
  }[];

  isSelected?: boolean;
  onSelect?: (id: string) => void;
};

const getCompanyInitial = (name?: string | null) => {
  if (!name) return '?';
  return name.trim().slice(0, 2).toUpperCase();
};

function CardOffer({
  id,
  title,
  small_company,
  contract_types,
  formatted_places,
  isSelected,
  onSelect,
}: CardOfferProps) {
  const { role, token } = useAuth();
  const [isSaved, setIsSaved] = useState(() => isOfferSaved(id));

  useEffect(() => {
    setIsSaved(isOfferSaved(id));
    if (token) {
      import('../utils/savedOffers').then((m) => m.loadSavedOffersAsync()).then((items) => {
        setIsSaved(items.some((item) => item.id === id));
      }).catch(() => {});
    }
  }, [id, token]);

  const handleSave = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      if (token) {
        if (isSaved) {
          const ok = await deleteSavedOfferAsync(id);
          if (ok) setIsSaved(false);
        } else {
          const ok = await createSavedOfferAsync(id);
          if (ok) setIsSaved(true);
        }
      } else {
        const { saved } = toggleSavedOffer({
          id,
          title,
          company: small_company?.company_name ?? '',
          location: formatted_places?.[0]?.place ?? '',
          savedAt: new Date().toISOString(),
        });
        setIsSaved(saved);
      }
    } catch {
      const { saved } = toggleSavedOffer({
        id,
        title,
        company: small_company?.company_name ?? '',
        location: formatted_places?.[0]?.place ?? '',
        savedAt: new Date().toISOString(),
      });
      setIsSaved(saved);
    }
  };

  const companyName = small_company?.company_name;
  const canSelect = Boolean(onSelect);

  return (
    <article
      className={`group relative rounded-3xl border px-5 py-4 transition focus:outline-none ${
        isSelected
          ? 'border-[#f6d889]/80 bg-[#17151a] shadow-[0_0_50px_rgba(216,178,94,0.18)]'
          : 'border-white/10 bg-[#131417] hover:border-[#d8b25e]/60 hover:bg-[#141318]'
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
            {small_company?.fallback_gallery_url ? (
              <img
                src={small_company.fallback_gallery_url}
                alt={companyName ?? 'company'}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            ) : (
              <span>{getCompanyInitial(companyName)}</span>
            )}
          </div>

          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-lg font-semibold text-white">{title}</h3>

              {contract_types?.[0]?.contract_type && (
                <span className="rounded-full border border-[#d8b25e]/40 bg-[#1f1a12] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#f6d889]">
                  {formatContractType(contract_types[0].contract_type)}
                </span>
              )}
            </div>

            <p className="text-sm text-white/80">
              {companyName ?? 'Entreprise inconnue'}
            </p>

            <p className="text-xs text-white/60">
              {formatted_places?.[0]?.place ?? 'Non précisé'}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 flex-col items-end gap-2">
          <button
            type="button"
            onClick={(e) => { void handleSave(e); }}
            className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
              isSaved
                ? 'border-[#58A6FF]/50 bg-[#151b2a] text-[#58A6FF]'
                : 'border-white/10 bg-[#15171b] text-white/60 hover:border-white/20 hover:text-white'
            }`}
          >
            <Bookmark size={12} className={isSaved ? 'fill-[#58A6FF]' : ''} />
            {isSaved ? 'Sauvegardé' : 'Sauvegarder'}
          </button>

          {role === 'ADMIN' && (
            <div className="flex items-center gap-2">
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
          )}
        </div>
      </div>
    </article>
  );
}

export default CardOffer;
