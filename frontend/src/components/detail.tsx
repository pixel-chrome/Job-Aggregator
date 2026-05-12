import { Bookmark, Briefcase, Building2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useDetail } from "../hook/useDetail";

type DetailProps = {
  selectedOfferId: string | null;
  onHeaderCollapseChange?: (collapsed: boolean) => void;
};

const formatSalary = (
  salaryMin: number | null,
  salaryMax: number | null,
  currency: string | null,
  recurrence: string | null,
) => {
  const unit = currency ? ` ${currency}` : " €";
  const period = recurrence ? ` / ${recurrence}` : "";
  if (salaryMin !== null && salaryMax !== null) {
    return `${salaryMin} - ${salaryMax}${unit}${period}`;
  }
  if (salaryMin !== null) {
    return `À partir de ${salaryMin}${unit}${period}`;
  }
  if (salaryMax !== null) {
    return `Jusqu'à ${salaryMax}${unit}${period}`;
  }
  return "Non précisé";
};

const formatDate = (isoDate: string) =>
  new Date(isoDate).toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

const getCompanyInitial = (name: string) => name.trim().slice(0, 2).toUpperCase();
const getHighlights = (text: string) =>
  text
    .split(/\.|!|\?/)
    .map((sentence) => sentence.trim())
    .filter(Boolean)
    .slice(0, 4);

function Detail({ selectedOfferId, onHeaderCollapseChange }: DetailProps) {
  const { detail, loading, error } = useDetail(selectedOfferId);
  const [animatedPercent, setAnimatedPercent] = useState(0);
  const skillMatchPercent = detail
    ? Math.min((detail.skills?.length ?? 0) * 12, 100)
    : 0;

  useEffect(() => {
    setAnimatedPercent(0);
    const frame = requestAnimationFrame(() => setAnimatedPercent(skillMatchPercent));
    return () => cancelAnimationFrame(frame);
  }, [skillMatchPercent]);

  if (!selectedOfferId) {
    return (
      <section className="flex h-full w-full items-center justify-center rounded-[32px] border border-white/10 bg-[#121316] p-6 text-center text-sm text-white/60">
        Sélectionne une offre pour voir les détails.
      </section>
    );
  }

  if (loading) {
    return (
      <section className="flex h-full w-full items-center justify-center rounded-[32px] border border-white/10 bg-[#121316] p-6 text-center text-sm text-white/60">
        Chargement du détail...
      </section>
    );
  }

  if (error || !detail) {
    return (
      <section className="flex h-full w-full items-center justify-center rounded-[32px] border border-white/10 bg-[#121316] p-6 text-center text-sm text-red-200">
        {error ?? "Impossible de charger l'offre."}
      </section>
    );
  }

  const salaryLabel = formatSalary(
    detail.salary_min,
    detail.salary_max,
    detail.salary_currency,
    detail.salary_recurrence,
  );
  const contractTags = detail.contract_types.length > 0 ? detail.contract_types : [];
  const description = detail.description || detail.raw_description || "Description indisponible.";
  const descriptionPreview = detail.description_preview ?? description;
  const missionHighlights = getHighlights(description);
  const infoItems = [
    { label: "Localisation", value: detail.location },
    { label: "Salaire", value: salaryLabel },
    { label: "Publié le", value: formatDate(detail.published_at) },
  ];
  const detailItems = [
    { label: "Type de contrat", value: detail.contract_type ?? "Non précisé" },
    {
      label: "Formats",
      value: contractTags.length > 0 ? contractTags.join(" • ") : "Non précisé",
    },
    { label: "Télétravail", value: detail.accept_remote ?? "Non précisé" },
    {
      label: "Rythme remote",
      value:
        detail.remote_policy_days_per_week !== null
          ? `${detail.remote_policy_days_per_week} jours/sem.`
          : detail.remote_policy_frequency ?? "Non précisé",
    },
    { label: "Prise de poste", value: detail.start ?? "Non précisé" },
    { label: "Langue", value: detail.locale ?? "Non précisé" },
    {
      label: "Salaire max annuel",
      value: detail.salary_max_per_year ? `${detail.salary_max_per_year} €` : "Non précisé",
    },
  ];


  return (
  <section className="flex h-full w-full flex-col gap-8 rounded-[32px] border border-white/10 bg-[#121316] p-6 text-white shadow-[0_0_60px_rgba(0,0,0,0.35)] sm:p-8">
      {/* wrapper ensures this panel can shrink and inner area becomes scrollable */}
      <div className="flex min-h-0 w-full flex-col">
        {/* sticky mini header for detail (title, salary, company) */}
        <div className="sticky top-0 z-20 mb-4 bg-transparent">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#15161b]/80 px-5 py-4 backdrop-blur">
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-white/10 text-sm font-semibold text-white">
                {detail.company_logo_url ? (
                  <img src={detail.company_logo_url} alt={detail.company_name} className="h-full w-full object-cover" />
                ) : (
                  <span>{getCompanyInitial(detail.company_name)}</span>
                )}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <div className="text-base font-semibold">{detail.title}</div>
                  {detail.contract_type ? (
                    <span className="rounded-full border border-[#d8b25e]/50 bg-[#1f1a12] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#f6d889]">
                      {detail.contract_type}
                    </span>
                  ) : null}
                </div>
                <div className="text-xs text-white/60">
                  {detail.company_name} • {detail.location}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="rounded-full border border-[#d8b25e]/40 bg-[#1f1a12] px-3 py-1 text-xs font-semibold text-[#f6d889]">
                {salaryLabel}
              </span>
              <button className="gold-particle-hover flex items-center gap-2 rounded-full border border-white/10 bg-[#15171b] px-3 py-2 text-sm text-white/70">
                <Bookmark size={14} /> Sauvegarder
              </button>
              {detail.original_url ? (
                <a
                  href={detail.original_url}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-[#f6d889] px-3 py-2 text-sm font-semibold text-[#1a1203]"
                >
                  Postuler
                </a>
              ) : (
                <button
                  className="cursor-not-allowed rounded-full bg-[#f6d889]/50 px-3 py-2 text-sm font-semibold text-[#1a1203]"
                  disabled
                >
                  Postuler
                </button>
              )}
            </div>
          </div>
        </div>

        <div onScroll={(e) => {
          const target = e.currentTarget as HTMLDivElement;
          const collapsed = target.scrollTop > 10;
          if (typeof onHeaderCollapseChange === 'function') onHeaderCollapseChange(collapsed);
        }} className="overflow-y-auto pr-2 pb-6">
      <div className="space-y-8">
      <div className="flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-white/10 text-black">
          {detail.company_logo_url ? (
            <img
              src={detail.company_logo_url}
              alt={detail.company_name}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          ) : (
            <span className="text-lg font-bold text-white">
              {getCompanyInitial(detail.company_name)}
            </span>
          )}
        </div>
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <h2 className="text-3xl font-semibold">{detail.title}</h2>
            {detail.contract_type ? (
              <span className="rounded-full border border-[#d8b25e]/50 bg-[#1f1a12] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#f6d889]">
                {detail.contract_type}
              </span>
            ) : null}
          </div>
          <p className="text-sm text-white/60">
            {detail.company_name} • {detail.location}
          </p>
          <p className="text-xs text-white/40">
            {formatDate(detail.published_at)} • {salaryLabel}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-6">
        <div
          className="relative flex h-28 w-28 items-center justify-center rounded-full"
          style={{
            background: `conic-gradient(#f6d889 ${animatedPercent * 3.6}deg, #58A6FF ${animatedPercent * 3.6}deg, rgba(255,255,255,0.08) 0deg)`,
            transition: "background 700ms ease",
          }}
        >
          <div className="absolute inset-1.5 rounded-full border border-white/10 bg-[#121316]" />
          <div className="relative z-10 text-center">
            <span className="text-2xl font-semibold text-[#f6d889]">{animatedPercent}%</span>
            <p className="mt-1 text-[0.6rem] uppercase tracking-[0.3em] text-white/50">Match</p>
          </div>
        </div>
        <div className="grid flex-1 gap-4 sm:grid-cols-2">
          {infoItems.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-white/10 bg-[#15161b] px-4 py-4"
            >
              <p className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-white/40">
                {item.label}
              </p>
              <p className="mt-2 text-base font-semibold text-white/90">{item.value}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="space-y-6">
          <div>
            <h3 className="text-sm font-semibold text-white">Résumé du poste</h3>
            <p className="mt-2 text-sm text-white/60 leading-relaxed">{descriptionPreview}</p>
          </div>
          {detail.tags.length > 0 ? (
            <div>
              <h4 className="text-sm font-semibold text-white">Mots-clés</h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {detail.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 bg-[#101116] px-3 py-1 text-xs text-white/70"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ) : null}
          <div className="rounded-3xl border border-white/10 bg-[#15161b] p-4">
            <h4 className="text-sm font-semibold text-white">Entreprise</h4>
            <p className="mt-2 text-sm text-white/60">{detail.company_name}</p>
            {detail.company_type ? (
              <p className="mt-1 text-xs text-white/50">{detail.company_type}</p>
            ) : null}
            <p className="mt-1 text-xs text-white/50">{detail.location}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {contractTags.length > 0 ? (
                contractTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#d8b25e]/40 bg-[#1f1a12] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#f6d889]"
                  >
                    {tag}
                  </span>
                ))
              ) : (
                <span className="text-xs text-white/50">Contrat non précisé</span>
              )}
            </div>
            {detail.company_website_url ? (
              <a
                href={detail.company_website_url}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#15161b] px-4 py-2 text-xs text-white/70 transition hover:border-[#d8b25e]/50 hover:text-white"
              >
                <Briefcase size={14} className="text-[#f6d889]" />
                Site de l'entreprise
              </a>
            ) : null}
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white">Missions clés</h4>
            <ul className="mt-3 space-y-2 text-sm text-white/60">
              {missionHighlights.length > 0 ? (
                missionHighlights.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <Briefcase size={14} className="text-[#f6d889]" />
                    {item}
                  </li>
                ))
              ) : (
                <li className="text-white/50">Non précisé</li>
              )}
            </ul>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-3xl border border-white/10 bg-[#15161b] p-4">
            <h4 className="text-sm font-semibold text-white">Compétences clés</h4>
            {detail.skills.length > 0 ? (
              <div className="mt-3 flex flex-wrap gap-2">
                {detail.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/10 bg-[#101116] px-3 py-1 text-xs text-white/70"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            ) : (
              <div className="mt-3 text-sm text-white/50">Non précisé</div>
            )}
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#15161b] p-4">
            <h4 className="text-sm font-semibold text-white">Détails du poste</h4>
            <ul className="mt-3 space-y-2 text-xs text-white/60">
              {detailItems.map((item) => (
                <li key={item.label} className="flex items-start gap-2">
                  <Building2 size={14} className="mt-0.5 text-[#f6d889]" />
                  <div>
                    <p className="text-[0.55rem] uppercase tracking-[0.3em] text-white/40">
                      {item.label}
                    </p>
                    <p className="text-sm text-white/80">{item.value}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

        </div>
        </div>
        </div>
      </div>
    </div>

    </section>
    
  );
}

export default Detail