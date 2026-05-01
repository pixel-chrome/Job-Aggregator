import { useState } from 'react'
import Sidebar from '../components/Sidebar'
import Offers from '../components/offers'
import Detail from '../components/detail'
import PageHeader from '../components/PageHeader'
function PagePrincipale() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    Boolean(localStorage.getItem('token')),
  )

  const setAuthMode = (mode: boolean) => {
    if (mode) {
      localStorage.setItem('token', 'demo-session')
    } else {
      localStorage.removeItem('token')
    }
    setIsAuthenticated(mode)
  }

  return (
    <div className="relative min-h-screen bg-[#0b0d10] text-white">
      <div className="pointer-events-none absolute inset-0 opacity-70 z-0">
        <div className="absolute left-[-10%] top-20 h-72 w-72 rounded-full bg-[#f6d889]/10 blur-3xl" />
        <div className="absolute right-[-5%] top-40 h-96 w-96 rounded-full bg-[#f6d889]/5 blur-[120px]" />
        <div className="absolute right-10 top-[30rem] h-40 w-40 rounded-full bg-[#f6d889]/10 blur-3xl" />
      </div>
      <div className="gold-particles pointer-events-none absolute inset-0 z-0" />

      <div className="relative z-10 min-h-screen">
        <Sidebar isAuthenticated={isAuthenticated} />

        <main className="min-h-screen px-8 py-8 lg:pl-[120px]">
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-end">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#121318]/80 px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-white/70">
                <span>{isAuthenticated ? 'Mode connecté' : 'Mode invité'}</span>
                <div className="flex overflow-hidden rounded-full border border-white/10">
                  <button
                    type="button"
                    onClick={() => setAuthMode(false)}
                    className={`px-3 py-1 text-[0.58rem] transition ${
                      !isAuthenticated
                        ? 'bg-[#f6d889] text-[#141518]'
                        : 'text-white/70 hover:text-white'
                    }`}
                  >
                    Invité
                  </button>
                  <button
                    type="button"
                    onClick={() => setAuthMode(true)}
                    className={`px-3 py-1 text-[0.58rem] transition ${
                      isAuthenticated
                        ? 'bg-[#58A6FF] text-[#0b0d10]'
                        : 'text-white/70 hover:text-white'
                    }`}
                  >
                    Connecté
                  </button>
                </div>
              </div>
            </div>

            <PageHeader />
          </div>
            
          <section className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Offers />
            </div>
            <div className="lg:col-span-7">
              <Detail />
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}

export default PagePrincipale