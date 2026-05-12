import { Navigate, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Trash2 } from 'lucide-react';
import PageShell from '../components/PageShell';
import { useAuth } from '../context/useAuth';

type User = {
  id: number;
  email: string;
  username: string;
  role: string;
  is_active: boolean;
  created_at: string;
};

type Stats = {
  users: number;
  offers: number;
  activeUsers: number;
};

function Analytics() {
  const { isAdmin, token } = useAuth();
  const navigate = useNavigate();
  const [users, setUsers] = useState<User[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [banningId, setBanningId] = useState<number | null>(null);

  useEffect(() => {
    if (!isAdmin) return;

    const fetchData = async () => {
      try {
        setLoading(true);
        const [usersRes, statsRes] = await Promise.all([
          fetch('http://localhost:3000/api/analytics/users', {
            headers: { Authorization: `Bearer ${token}` },
          }),
          fetch('http://localhost:3000/api/analytics/stats', {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ]);

        if (usersRes.ok) {
          setUsers(await usersRes.json());
        } else {
          setError('Impossible de charger la liste des utilisateurs');
        }

        if (statsRes.ok) {
          setStats(await statsRes.json());
        }
      } catch (err) {
        setError('Erreur de connexion au serveur');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [isAdmin, token]);

  if (!isAdmin) {
    return <Navigate to="/" replace />;
  }

  const handleBanUser = async (userId: number) => {
    if (!window.confirm('Êtes-vous sûr de vouloir bannir cet utilisateur ?')) {
      return;
    }

    try {
      setBanningId(userId);
      const response = await fetch(`http://localhost:3000/api/moderation/users/${userId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });

      if (response.ok) {
        setUsers(users.map((u) => (u.id === userId ? { ...u, is_active: false } : u)));
      } else {
        setError("Erreur lors du bannissement de l'utilisateur");
      }
    } catch (err) {
      setError('Erreur de connexion');
    } finally {
      setBanningId(null);
    }
  };

  return (
    <PageShell
      title="Analytics"
      subtitle="Administration"
      description="Vue d'ensemble réservée aux administrateurs pour suivre l'activité et les performances."
    >
      <div className="mx-auto w-full max-w-6xl space-y-6">
        <div className="grid gap-6 lg:grid-cols-3">
          {stats && [
            { label: 'Utilisateurs totaux', value: stats.users },
            { label: 'Offres publiées', value: stats.offers },
            { label: 'Utilisateurs actifs', value: stats.activeUsers },
          ].map((item) => (
            <div key={item.label} className="rounded-2xl border border-white/10 bg-[#111217]/80 p-6 shadow-[0_0_30px_rgba(216,178,94,0.08)]">
              <p className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-white/40">{item.label}</p>
              <h3 className="mt-3 text-3xl font-semibold text-white">{item.value}</h3>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#111217]/80 p-6 shadow-[0_0_30px_rgba(216,178,94,0.08)]">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-white/40">Utilisateurs</p>
              <h3 className="mt-2 text-lg font-semibold text-white">Gestion des utilisateurs</h3>
            </div>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="rounded-xl border border-[#58A6FF]/50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#58A6FF] transition hover:bg-[#58A6FF] hover:text-[#0b0d10]"
            >
              Retour accueil
            </button>
          </div>

          {error && (
            <div className="mb-4 rounded-lg border border-red-500/50 bg-red-500/10 p-3 text-sm text-red-300">
              {error}
            </div>
          )}

          {loading ? (
            <p className="text-center text-white/60">Chargement des utilisateurs...</p>
          ) : users.length === 0 ? (
            <p className="text-center text-white/60">Aucun utilisateur pour l'instant</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.2em] text-white/60">Email</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.2em] text-white/60">Utilisateur</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.2em] text-white/60">Rôle</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.2em] text-white/60">Statut</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.2em] text-white/60">Inscrit</th>
                    <th className="px-4 py-3 text-center text-xs font-semibold uppercase tracking-[0.2em] text-white/60">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id} className="border-b border-white/5 hover:bg-white/5">
                      <td className="px-4 py-3 text-white">{user.email}</td>
                      <td className="px-4 py-3 text-white/70">{user.username}</td>
                      <td className="px-4 py-3">
                        <span className={`inline-block rounded-full px-2 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.1em] ${
                          user.role === 'admin' ? 'bg-purple-500/20 text-purple-300' : 'bg-blue-500/20 text-blue-300'
                        }`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`inline-block rounded-full px-2 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.1em] ${
                          user.is_active ? 'bg-green-500/20 text-green-300' : 'bg-red-500/20 text-red-300'
                        }`}>
                          {user.is_active ? 'Actif' : 'Banni'}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-white/60">{new Date(user.created_at).toLocaleDateString('fr-FR')}</td>
                      <td className="px-4 py-3">
                        {!user.is_active ? (
                          <span className="text-[0.65rem] text-white/40">Banni</span>
                        ) : (
                          <button
                            type="button"
                            disabled={banningId === user.id}
                            onClick={() => handleBanUser(user.id)}
                            className="inline-flex items-center gap-1 rounded-md border border-red-500/50 bg-red-500/10 px-2 py-1 text-[0.65rem] text-red-400 transition hover:border-red-400 hover:bg-red-500/20 disabled:opacity-50"
                          >
                            <Trash2 size={12} />
                            Bannir
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </PageShell>
  );
}

export default Analytics;
