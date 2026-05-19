import { useEffect, useState } from 'react';
import PageShell from '../components/PageShell';
import PdfPreview from '../components/PdfPreview';
import { useAuth } from '../context/useAuth';
import useIaMatches from '../hook/useIaMatches';

const API_URL = 'http://localhost:3000';

function Ia() {
  const { token } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [templateHtml, setTemplateHtml] = useState<string | null>(null);
  const [templateError, setTemplateError] = useState<string | null>(null);
  const [sampleUrl, setSampleUrl] = useState<string | null>(null);
  const { profile, matches, loading: matchesLoading, autoApply } = useIaMatches();
  const [applying, setApplying] = useState(false);
  const [applyResults, setApplyResults] = useState<{ offerId: string; ok: boolean; error?: string }[] | null>(null);

  useEffect(() => {
    if (downloadUrl) {
      return () => {
        URL.revokeObjectURL(downloadUrl);
      };
    }
  }, [downloadUrl]);

  useEffect(() => {
    if (sampleUrl) {
      return () => {
        URL.revokeObjectURL(sampleUrl);
      };
    }
  }, [sampleUrl]);

  useEffect(() => {
    const loadTemplate = async () => {
      try {
        const response = await fetch(`${API_URL}/api/cv/template`);
        if (!response.ok) {
          throw new Error('Impossible de charger le template.');
        }
        const html = await response.text();
        setTemplateHtml(html);
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Impossible de charger le template.';
        setTemplateError(message);
      }
    };

    const loadSamplePdf = async () => {
      try {
        const response = await fetch(`${API_URL}/api/cv/sample`);
        if (!response.ok) {
          throw new Error('Impossible de charger le CV exemple.');
        }
        const blob = await response.blob();
        const url = URL.createObjectURL(blob);
        setSampleUrl(url);
      } catch {
        // Ignore sample errors; template and generation still work.
      }
    };

    loadTemplate();
    loadSamplePdf();
  }, []);

  const handleGenerateCv = async () => {
    if (!token) {
      setError('Vous devez être connecté pour générer votre CV.');
      setSuccess(null);
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const response = await fetch(`${API_URL}/api/cv/generate`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.status === 401) {
        throw new Error('Votre session a expiré. Veuillez vous reconnecter.');
      }

      if (!response.ok) {
        const payload = await response.json().catch(() => null);
        throw new Error(payload?.message || 'Impossible de générer le CV pour le moment.');
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      setDownloadUrl(url);
      setSuccess('CV généré avec succès. Le téléchargement a démarré.');

      const link = document.createElement('a');
      link.href = url;
      link.download = 'cv.pdf';
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Une erreur est survenue.';
      setError(message);
    } finally {
      setLoading(false);
    }
  };
  return (
    <PageShell
      title="IA"
      subtitle="Signal Engine"
      description="Des outils intelligents pour accélérer la recherche et la candidature."
    >
      <section className="flex justify-center">
        <div className="w-full max-w-5xl rounded-2xl border border-white/10 bg-[#111217]/80 p-10 text-center shadow-[0_0_40px_rgba(88,166,255,0.12)]">
          <p className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-white/40">CV IA</p>
          <h3 className="mt-3 text-2xl font-semibold text-white">Générer mon CV personnalisé</h3>
          <p className="mt-2 text-sm text-white/60">
            L’IA utilise les informations de ton profil (compétences, expériences, email) pour produire un PDF prêt à envoyer.
            {profile && (
              <span className="block mt-2 text-xs text-white/40">Profil: {profile.username ?? profile.email}</span>
            )}
          </p>

          {!token && (
            <p className="mt-4 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs text-red-200">
              Connecte-toi pour générer ton CV automatiquement.
            </p>
          )}

          {error && (
            <p className="mt-4 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs text-red-200">
              {error}
            </p>
          )}

          {success && (
            <p className="mt-4 rounded-xl border border-emerald-400/40 bg-emerald-400/10 px-4 py-3 text-xs text-emerald-100">
              {success}
            </p>
          )}

          {downloadUrl && (
            <a
              className="mt-3 block text-xs font-semibold uppercase tracking-[0.24em] text-[#58A6FF] hover:text-white"
              href={downloadUrl}
              download="cv.pdf"
            >
              Télécharger à nouveau
            </a>
          )}

          <button
            className="mt-6 rounded-full border border-[#58A6FF]/50 px-6 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#58A6FF] transition hover:bg-[#58A6FF] hover:text-[#0b0d10] disabled:cursor-not-allowed disabled:opacity-60"
            onClick={handleGenerateCv}
            disabled={loading}
          >
            {loading ? 'Génération en cours...' : 'Générer mon CV'}
          </button>
        </div>
      </section>

      <section className="mt-10 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-[#111217]/80 p-6 text-left shadow-[0_0_30px_rgba(216,178,94,0.08)]">
          <p className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-white/40">Template</p>
          <h4 className="mt-2 text-lg font-semibold text-white">Modèle utilisé</h4>
          <p className="mt-2 text-sm text-white/60">
            Voici le template HTML qui sera utilisé pour générer ton CV.
          </p>

          {templateError && (
            <p className="mt-4 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs text-red-200">
              {templateError}
            </p>
          )}

          {sampleUrl && (
            <div className="mt-4 overflow-hidden rounded-xl bg-white shadow-[0_0_24px_rgba(0,0,0,0.08)]">
              <PdfPreview blobUrl={sampleUrl} className="w-full" alt="Template CV" />
            </div>
          )}

          {!sampleUrl && templateHtml && (
            <div className="mt-4 overflow-hidden rounded-xl border border-white/10 bg-white">
              <iframe
                title="Template CV"
                className="h-[520px] w-full"
                sandbox=""
                srcDoc={templateHtml}
              />
            </div>
          )}
        </div>
        <div className="rounded-2xl border border-white/10 bg-[#111217]/80 p-6 text-left shadow-[0_0_30px_rgba(216,178,94,0.08)]">
          <p className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-white/40">Matching</p>
          <h4 className="mt-2 text-lg font-semibold text-white">Offres correspondant à mon profil</h4>
          <p className="mt-2 text-sm text-white/60">L'IA propose des offres triées selon ton profil. Tu peux postuler automatiquement sur les meilleures correspondances.</p>

          <div className="mt-4">
            {matchesLoading ? (
              <div className="text-sm text-white/60">Chargement des correspondances...</div>
            ) : (
              <ul className="space-y-3">
                {matches.slice(0, 6).map((m) => (
                  <li key={m.offer.id} className="flex items-center justify-between rounded-xl border border-white/5 px-3 py-2">
                    <div className="text-sm">
                      <div className="font-semibold">{m.offer.title}</div>
                      <div className="text-xs text-white/50">{m.offer.company_name} • {m.offer.location ?? m.offer.formatted_places?.[0]?.place}</div>
                    </div>
                    <div className="text-xs text-white/40">Score: {m.score}</div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="mt-4 flex items-center gap-3">
            <button
              disabled={applying || matchesLoading || !(matches && matches.length > 0)}
              onClick={async () => {
                setApplying(true);
                setApplyResults(null);
                try {
                  const res = await autoApply({ max: 10 });
                  setApplyResults(res);
                } catch (err) {
                  setApplyResults([{ offerId: 'error', ok: false, error: err instanceof Error ? err.message : 'Erreur' }]);
                } finally {
                  setApplying(false);
                }
              }}
              className="rounded-full border border-[#58A6FF]/50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#58A6FF] transition hover:bg-[#58A6FF] hover:text-[#0b0d10] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {applying ? 'Candidature en cours...' : 'Postuler automatiquement'}
            </button>

            {applyResults && (
              <div className="text-sm text-white/60">
                {applyResults.length === 0 ? 'Aucune candidature envoyée' : `${applyResults.filter(r => r.ok).length} envoyées, ${applyResults.filter(r => !r.ok).length} échouées`}
              </div>
            )}
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#111217]/80 p-6 text-left shadow-[0_0_30px_rgba(216,178,94,0.08)]">
          <p className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-white/40">PDF</p>
          <h4 className="mt-2 text-lg font-semibold text-white">Dernier CV généré</h4>
          <p className="mt-2 text-sm text-white/60">
            Le PDF généré apparaît ici après la création.
          </p>

          {!downloadUrl && (
            <p className="mt-4 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-xs text-white/50">
              Aucun CV généré pour le moment.
            </p>
          )}

          {downloadUrl && (
            <div className="mt-4 overflow-hidden rounded-xl bg-white shadow-[0_0_24px_rgba(0,0,0,0.08)]">
              <PdfPreview blobUrl={downloadUrl} className="w-full" alt="Dernier CV" />
            </div>
          )}

        </div>
      </section>
    </PageShell>
  );
}

export default Ia;
