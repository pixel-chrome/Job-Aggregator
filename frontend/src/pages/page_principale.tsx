import Header from '../components/header'
import Search from '../components/search'
import Offers from '../components/offers'
import Detail from '../components/detail'



function PagePrincipale() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-white via-[#f8f4ff] to-lavender">
      <div className="pointer-events-none absolute -left-24 top-32 h-56 w-56 rounded-full bg-brightLilac/25 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 top-40 h-64 w-64 rounded-full bg-ultraViolet/15 blur-3xl" />
      <div className="pointer-events-none absolute right-20 top-[30rem] h-52 w-52 rounded-full bg-iceBlue/20 blur-3xl" />
      <div className="pointer-events-none absolute left-[30%] top-[22rem] h-44 w-44 rounded-full bg-mint/20 blur-3xl" />

      <div className="fixed left-0 top-0 z-20 w-full">
        <Header />
      </div>

      <main className="relative z-10 mx-auto flex min-h-screen flex-col gap-6 px-6 pb-8 pt-28">
        <section className="flex items-center justify-center pt-2">
          <Search />
        </section>

        <section className="grid min-h-[52vh] grid-cols-1 gap-6 md:grid-cols-5">
          <div className="h-full col-span-2">
            <Offers />
          </div>
          <div className="h-full col-span-3">
            <Detail />
          </div>
        </section>
      </main>
    </div>
  )
}

export default PagePrincipale