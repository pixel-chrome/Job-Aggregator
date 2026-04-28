import CardOffer from "./card-offer"

function Offers() {
  return (
    <section className="futuristic-surface flex h-full w-full flex-col rounded-3xl border-iceBlue/30 p-4">
      <div className="mb-3 flex items-center justify-between border-b border-iceBlue/30 pb-3">
        <h2 className="text-lg font-bold text-deepIris">Offres d'emploi</h2>
        <span className="rounded-full border border-iceBlue/50 bg-iceBlue/20 px-3 py-1 text-xs font-semibold text-[#4475b1]">
          128 résultats
        </span>
      </div>
      <div className="custom-scrollbar flex flex-1 flex-col gap-3 overflow-y-auto pr-1">
        <CardOffer />
        <CardOffer />
        <CardOffer />
        <CardOffer />
      </div>
    </section>
  )
}

export default Offers