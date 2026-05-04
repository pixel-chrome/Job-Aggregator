export type CardOfferProps = {
  title: string;
  company: string;
  meta: string;
  tags: string[];
  match: string;
  isActive?: boolean;
  isNew?: boolean;
};

function CardOffer({ title, company, meta, tags, match, isActive, isNew }: CardOfferProps) {
  return (
    <article
      className={`relative rounded-3xl border px-5 py-4 transition ${
        isActive
          ? "border-[#d8b25e]/60 bg-[#141318] shadow-[0_0_40px_rgba(216,178,94,0.12)]"
          : "border-white/10 bg-[#131417] hover:border-white/25"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-lg font-semibold text-white">{title}</h3>
            {isNew && (
              <span className="rounded-full border border-[#d8b25e]/40 bg-[#1f1a12] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#f6d889]">
                Nouveau
              </span>
            )}
          </div>
          <p className="text-sm text-white/60">{company}</p>
          <p className="text-xs text-white/40">{meta}</p>
        </div>
        <div className="text-right">
          <p className="text-lg font-semibold text-[#f6d889]">{match}</p>
          <p className="text-xs text-white/40">Match</p>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-2 text-xs">
        {tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-white/10 bg-[#101216] px-2.5 py-1 text-white/70"
          >
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}

export default CardOffer