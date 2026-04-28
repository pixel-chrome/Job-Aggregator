function Detail() {
  return (
    <section className="futuristic-surface h-full w-full rounded-3xl border-roseMist/45 p-4">
      <div className="mb-3 flex items-center justify-between border-b border-roseMist/45 pb-3">
        <h1 className="text-xl font-bold text-deepIris">Détails de l'offre</h1>
        <span className="rounded-full border border-peach/70 bg-peach/35 px-3 py-1 text-xs font-semibold text-[#b1703e]">Mise à jour il y a 2h</span>
      </div>

      <div className="space-y-1">
        <div className="rounded-2xl border border-iceBlue/40 bg-iceBlue/10 p-4">
          <h2 className="font-semibold text-deepIris">Poste</h2>
          <p className="pt-1 text-sm text-iris">Développeur Front-end React</p>
        </div>

        <div className="rounded-2xl border border-mint/45 bg-mint/10 p-4">
          <h2 className="font-semibold text-deepIris">Lieu</h2>
          <p className="pt-1 text-sm text-iris">Montpellier (34) • Hybride</p>
        </div>

        <div className="rounded-2xl border border-roseMist/60 bg-roseMist/20 p-4">
          <h2 className="font-semibold text-deepIris">Stack technique</h2>
          <p className="pt-1 text-sm text-iris">React, TypeScript, Tailwind, API REST</p>
        </div>

        <div className="rounded-2xl border border-peach/70 bg-peach/15 p-4">
          <h2 className="font-semibold text-deepIris">Description</h2>
          <p className="pt-1 text-sm leading-relaxed text-iris">
            Vous rejoignez une équipe produit pour créer des interfaces modernes,
            accessibles et performantes avec React et TypeScript.
          </p>
        </div>

        <button className="w-full rounded-2xl bg-gradient-to-r from-deepIris via-ultraViolet to-purple-400 px-4 py-3 text-sm font-semibold text-white transition hover:brightness-110">
          Postuler maintenant
        </button>
      </div>
    </section>
  )
}

export default Detail