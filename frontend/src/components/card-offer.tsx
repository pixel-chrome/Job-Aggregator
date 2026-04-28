function CardOffer() {
  return (
  <article className="rounded-2xl border border-iris/20 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-iceBlue/60 hover:shadow-lg hover:shadow-iceBlue/20">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="mb-1 text-base font-bold text-deepIris">Développeur Front-end React</h3>
          <p className="text-sm text-iris">CDI • Montpellier • Télétravail partiel</p>
        </div>
        <span className="rounded-full bg-mint/35 px-2 py-1 text-xs font-semibold text-[#2f7764]">42k€</span>
      </div>

      <div className="mt-3 flex flex-wrap gap-2 text-xs">
        <span className="rounded-full border border-iceBlue/40 bg-iceBlue/20 px-2 py-1 text-[#4475b1]">TypeScript</span>
        <span className="rounded-full border border-roseMist/60 bg-roseMist/35 px-2 py-1 text-[#905f93]">React</span>
        <span className="rounded-full border border-peach/70 bg-peach/35 px-2 py-1 text-[#b1703e]">UI/UX</span>
      </div>

      <button className="mt-3 inline-flex rounded-full border border-mint/60 bg-mint/30 px-3 py-1 text-xs font-semibold text-[#2f7764] transition hover:bg-mint/45">
        Voir le détail
      </button>
    </article>
  )
}

export default CardOffer