import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import Sidebar from '../components/Sidebar'
import Offers from '../components/offers'
import Detail from '../components/detail'
import PageHeader from '../components/PageHeader'
import { useAuth } from '../context/useAuth'
function PagePrincipale() {
  const navigate = useNavigate()
  const { isAuthenticated, role, isAdmin, clearSession } = useAuth()
  const resolvedRole = role ?? 'USER'
  const [selectedOfferId, setSelectedOfferId] = useState<string | null>(null)

  const shortcuts = isAdmin
    ? [
        { label: 'Analytics', helper: 'Statistiques admin', route: '/analytics' },
        { label: 'Profil', helper: 'Gérer le compte', route: '/profil' },
        { label: 'Mes emplois', helper: 'Suivre les candidatures', route: '/mes-emplois' },
        { label: 'Paramètres', helper: 'Préférences générales', route: '/parametres' },
      ]
    : [
        { label: 'Mes emplois', helper: 'Candidatures et favoris', route: '/mes-emplois' },
        { label: 'Profil', helper: 'Mon CV et mes infos', route: '/profil' },
        { label: 'IA', helper: 'Trouver plus vite', route: '/ia' },
        { label: 'Paramètres', helper: 'Configurer le compte', route: '/parametres' },
      ]

  return (
    <div className="relative min-h-screen bg-[#0b0d10] text-white">
      <div className="pointer-events-none absolute inset-0 opacity-70 z-0">
        <div className="absolute left-[-10%] top-20 h-72 w-72 rounded-full bg-[#f6d889]/10 blur-3xl" />
        <div className="absolute right-[-5%] top-40 h-96 w-96 rounded-full bg-[#f6d889]/5 blur-[120px]" />
        <div className="absolute right-10 top-[30rem] h-40 w-40 rounded-full bg-[#f6d889]/10 blur-3xl" />
      </div>
      <div className="gold-particles pointer-events-none absolute inset-0 z-0" />

      <div className="relative z-10 min-h-screen">
        <Sidebar />

        <main className="min-h-screen px-8 py-8 lg:pl-[120px]">
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="rounded-full border border-white/10 bg-[#121318]/80 px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-white/70">
                {isAuthenticated ? `Connecté · ${resolvedRole}` : 'Mode invité'}
              </div>
              <div className="flex items-center gap-2">
                {isAuthenticated ? (
                  <button
                    type="button"
                    onClick={clearSession}
                    className="rounded-full border border-white/10 bg-[#121318]/80 px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-white/70 transition hover:border-[#d8b25e]/40 hover:text-white"
                  >
                    Se déconnecter
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => navigate('/login')}
                    className="rounded-full border border-[#d8b25e]/40 bg-[#1a1a1a] px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-[#f6d889] transition hover:bg-[#222] hover:text-white"
                  >
                    Se connecter
                  </button>
                )}
              </div>
            </div>

            <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
              {shortcuts.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => navigate(item.route)}
                  className="rounded-2xl border border-white/10 bg-[#111217]/80 p-4 text-left transition hover:border-[#d8b25e]/40 hover:bg-[#15161b]"
                >
                  <p className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-white/40">{item.helper}</p>
                  <h3 className="mt-2 text-lg font-semibold text-white">{item.label}</h3>
                </button>
              ))}
            </div>

            <PageHeader />
          </div>
            
          <section className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Offers selectedOfferId={selectedOfferId} onSelectOffer={setSelectedOfferId} />
            </div>
            <div className="lg:col-span-7">
              <Detail selectedOfferId={selectedOfferId} />
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}

export default PagePrincipale
