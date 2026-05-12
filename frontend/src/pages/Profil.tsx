import { useEffect, useMemo, useRef, useState, type ChangeEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import ReactCrop, {
  centerCrop,
  makeAspectCrop,
  type Crop,
  type PixelCrop,
} from 'react-image-crop';
import 'react-image-crop/dist/ReactCrop.css';
import PageShell from '../components/PageShell';
import { useAuth } from '../context/useAuth';

/** Public subset of a user used by the profile page */
type ProfileUser = {
  id: number;
  email: string;
  username: string;
  role: string;
  is_active: boolean;
  avatar_url: string | null;
  banner_url: string | null;
  createdAt: string;
  updatedAt: string;
};

type MediaField = 'avatar_url' | 'banner_url';

type CropState = {
  field: MediaField;
  sourceUrl: string;
  mimeType: string;
  crop: Crop;
  aspect?: number;
  cropPixels: PixelCrop | null;
};

// Configuration
const API_URL = 'http://localhost:3000';
const MAX_FILE_SIZE = 1_500_000; // 1.5 MB
const ALLOWED_TYPES = new Set(['image/png', 'image/jpeg', 'image/webp', 'image/gif']);

const defaultAvatar = 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=320&q=80';
const defaultBanner =
  'linear-gradient(135deg, rgba(246,216,137,0.18) 0%, rgba(88,166,255,0.16) 40%, rgba(17,18,23,0.92) 100%)';

const BANNER_CROP_ASPECT = 4 / 1;
const AVATAR_OUTPUT_WIDTH = 512;
const BANNER_OUTPUT_WIDTH = 1400;

const getCropAspect = (field: MediaField) => (field === 'avatar_url' ? 1 : BANNER_CROP_ASPECT);

/**
 * Compute a good initial crop given the image dimensions and optional aspect.
 * For avatars we prefer a 1:1 crop; for banners we prefer a wide crop.
 */
const getInitialCrop = (imageWidth: number, imageHeight: number, aspect?: number) => {
  if (aspect) {
    const crop = makeAspectCrop({ unit: '%', width: aspect === 1 ? 88 : 96 }, aspect, imageWidth, imageHeight);
    return centerCrop(crop, imageWidth, imageHeight);
  }

  const width = 86;
  const height = Math.min(70, Math.max(28, Math.round((width * imageHeight) / imageWidth)));

  return centerCrop(
    {
      unit: '%',
      width,
      height,
    },
    imageWidth,
    imageHeight,
  );
};

/**
 * Produce a data URL from the selected pixel crop.
 * Always exports WebP for better compression/consistency.
 */
const getCroppedMedia = async (
  image: HTMLImageElement,
  cropPixels: PixelCrop,
  outputWidth: number,
) => {
  const scaleX = image.naturalWidth / image.width;
  const scaleY = image.naturalHeight / image.height;
  const canvas = document.createElement('canvas');
  const targetWidth = outputWidth;
  const targetHeight = Math.round((cropPixels.height * scaleY * targetWidth) / (cropPixels.width * scaleX));

  canvas.width = targetWidth;
  canvas.height = targetHeight;

  const context = canvas.getContext('2d');

  if (!context) {
    throw new Error('Impossible de préparer le recadrage.');
  }

  context.imageSmoothingQuality = 'high';
  context.drawImage(
    image,
    cropPixels.x * scaleX,
    cropPixels.y * scaleY,
    cropPixels.width * scaleX,
    cropPixels.height * scaleY,
    0,
    0,
    targetWidth,
    targetHeight,
  );

  // WebP at reasonable quality to stay under backend size limits
  return canvas.toDataURL('image/webp', 0.86);
};

function Profil() {
  const { role, token } = useAuth();
  const navigate = useNavigate();
  const avatarInputRef = useRef<HTMLInputElement | null>(null);
  const bannerInputRef = useRef<HTMLInputElement | null>(null);
  const cropImageRef = useRef<HTMLImageElement | null>(null);
  const resetFileInputs = () => {
    if (avatarInputRef.current) {
      avatarInputRef.current.value = '';
    }

    if (bannerInputRef.current) {
      bannerInputRef.current.value = '';
    }
  };
  const [profile, setProfile] = useState<ProfileUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<string | null>(null);
  const [savingField, setSavingField] = useState<MediaField | null>(null);
  const [cropState, setCropState] = useState<CropState | null>(null);
  const [localPreview, setLocalPreview] = useState<Record<MediaField, string | null>>({
    avatar_url: null,
    banner_url: null,
  });
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editFormData, setEditFormData] = useState({ username: '', email: '' });
  const [editErrors, setEditErrors] = useState<{ username?: string; email?: string }>({});
  const [editSaving, setEditSaving] = useState(false);

  useEffect(() => {
    if (!token) {
      navigate('/login', { replace: true });
      return;
    }

    const loadProfile = async () => {
      try {
        setLoading(true);
        const response = await fetch(`${API_URL}/api/auth/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'Impossible de charger le profil');
        }

        setProfile(data);
      } catch (error) {
        setMessage(error instanceof Error ? error.message : 'Impossible de charger le profil');
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, [navigate, token]);

  const bannerStyle = useMemo(() => {
    const bannerValue = localPreview.banner_url ?? profile?.banner_url;

    if (!bannerValue) {
      return { backgroundImage: defaultBanner };
    }

    return { backgroundImage: `url(${bannerValue})`, backgroundSize: 'cover', backgroundPosition: 'center' };
  }, [localPreview.banner_url, profile?.banner_url]);

  const avatarSrc = localPreview.avatar_url ?? profile?.avatar_url ?? defaultAvatar;
  const profileStatusLabel = loading
    ? 'Chargement...'
    : profile
      ? profile.is_active
        ? 'Compte actif'
        : 'Compte suspendu'
      : 'Profil indisponible';

  useEffect(() => {
    return () => {
      if (cropState?.sourceUrl) {
        URL.revokeObjectURL(cropState.sourceUrl);
      }
    };
  }, [cropState?.sourceUrl]);

  useEffect(() => {
    cropImageRef.current = null;
  }, [cropState?.sourceUrl]);

  const saveProfileMedia = async (field: MediaField, imageDataUrl: string) => {
    if (!token || !profile) {
      return;
    }

    setSavingField(field);
    setMessage(null);

    try {
      const response = await fetch(`${API_URL}/api/auth/me/media`, {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(field === 'avatar_url' ? { avatar_url: imageDataUrl } : { banner_url: imageDataUrl }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Impossible d’enregistrer l’image');
      }

      setProfile(data);
      setLocalPreview((current) => ({ ...current, [field]: null }));
      setMessage(field === 'avatar_url' ? 'Photo de profil enregistrée.' : 'Bannière enregistrée.');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Impossible d’enregistrer l’image');
      throw error;
    } finally {
      setSavingField(null);
    }
  };

  const finalizeCrop = async () => {
    if (!cropState) return;

    if (!cropState.cropPixels) {
      setMessage('Place et recadre l’image avant de valider.');
      return;
    }

    const image = cropImageRef.current;

    if (!image) {
      setMessage('L’image n’est pas encore prête.');
      return;
    }

    try {
      const outputWidth = cropState.field === 'avatar_url' ? AVATAR_OUTPUT_WIDTH : BANNER_OUTPUT_WIDTH;
      const croppedDataUrl = await getCroppedMedia(image, cropState.cropPixels, outputWidth);

      URL.revokeObjectURL(cropState.sourceUrl);
      setCropState(null);
      resetFileInputs();

      await saveProfileMedia(cropState.field, croppedDataUrl);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Impossible de rogner l’image');
    }
  };

  const handleFileChange = (field: MediaField) => (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;
    if (!file) {
      return;
    }

    if (!ALLOWED_TYPES.has(file.type)) {
      setMessage('Format d’image non autorisé. Utilise PNG, JPEG, WEBP ou GIF.');
      event.target.value = '';
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setMessage('Image trop lourde. Taille maximale: 1,5 Mo.');
      event.target.value = '';
      return;
    }

    if (cropState) {
      URL.revokeObjectURL(cropState.sourceUrl);
      setCropState(null);
    }

    setCropState({
      field,
      sourceUrl: URL.createObjectURL(file),
      mimeType: file.type,
      crop: { unit: '%', x: 10, y: 10, width: 80, height: 80 },
      aspect: getCropAspect(field),
      cropPixels: null,
    });
    event.target.value = '';
  };

  const openEditModal = () => {
    if (profile) {
      setEditFormData({ username: profile.username, email: profile.email });
      setEditErrors({});
      setEditModalOpen(true);
    }
  };

  const closeEditModal = () => {
    setEditModalOpen(false);
    setEditErrors({});
  };

  const validateEditForm = (): boolean => {
    const errors: { username?: string; email?: string } = {};

    if (!editFormData.username.trim()) {
      errors.username = 'Le nom d\'utilisateur est requis';
    } else if (editFormData.username.trim().length < 3) {
      errors.username = 'Le nom d\'utilisateur doit contenir au moins 3 caractères';
    } else if (editFormData.username.trim().length > 30) {
      errors.username = 'Le nom d\'utilisateur ne peut pas dépasser 30 caractères';
    } else if (!/^[a-zA-Z0-9_-]+$/.test(editFormData.username.trim())) {
      errors.username = 'Le nom d\'utilisateur ne peut contenir que des lettres, chiffres, tirets et underscores';
    }

    if (!editFormData.email.trim()) {
      errors.email = 'L\'email est requis';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(editFormData.email.trim().toLowerCase())) {
      errors.email = 'Email invalide';
    }

    setEditErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSaveProfile = async () => {
    if (!validateEditForm()) {
      return;
    }

    if (!token || !profile) {
      setMessage('Authentification requise');
      return;
    }

    setEditSaving(true);
    setMessage(null);

    try {
      const response = await fetch(`${API_URL}/api/auth/me`, {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: editFormData.username,
          email: editFormData.email,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Mise à jour impossible');
      }

      setProfile(data);
      setMessage('Profil mis à jour avec succès.');
      closeEditModal();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Mise à jour impossible');
    } finally {
      setEditSaving(false);
    }
  };

  return (
    <PageShell
      title="Profil"
      subtitle="Identité"
      description="Complète ton profil pour booster ta visibilité et recevoir des recommandations plus précises."
    >
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-10">
        <section className="flex justify-center">
          <div className="w-full max-w-3xl overflow-hidden rounded-2xl border border-white/10 bg-[#111217]/80 shadow-[0_0_30px_rgba(216,178,94,0.08)]">
            <div className="relative h-48 border-b border-white/10" style={bannerStyle}>
              <div className="absolute inset-0 bg-gradient-to-t from-[#111217] via-[#111217]/20 to-transparent" />
              <div className="absolute left-6 top-6 flex gap-2 text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-white/55">
                <span className="rounded-full border border-white/10 bg-black/20 px-3 py-1 backdrop-blur-sm">{profile?.role ?? 'user'}</span>
                <span className="rounded-full border border-[#f6d889]/30 bg-[#f6d889]/10 px-3 py-1 text-[#f6d889] backdrop-blur-sm">
                  {profileStatusLabel}
                </span>
              </div>
              <button
                type="button"
                onClick={() => bannerInputRef.current?.click()}
                className="absolute right-6 top-6 rounded-xl border border-white/10 bg-black/25 px-4 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-white/75 backdrop-blur-sm transition hover:border-[#58A6FF]/60 hover:text-white"
              >
                {savingField === 'banner_url' ? 'Enregistrement...' : 'Changer la bannière'}
              </button>
              <input ref={bannerInputRef} type="file" accept="image/png,image/jpeg,image/webp,image/gif" className="hidden" onChange={handleFileChange('banner_url')} />
              <div className="absolute -bottom-12 left-8">
                <div className="relative h-24 w-24 overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#0b0d10] shadow-[0_0_25px_rgba(0,0,0,0.35)]">
                  <img src={avatarSrc} alt="Photo de profil" className="h-full w-full object-cover" />
                  <button
                    type="button"
                    onClick={() => avatarInputRef.current?.click()}
                    className="absolute inset-x-0 bottom-0 bg-black/55 px-2 py-2 text-[0.55rem] font-semibold uppercase tracking-[0.2em] text-white/90 transition hover:bg-black/75"
                  >
                    {savingField === 'avatar_url' ? '...' : 'Changer'}
                  </button>
                </div>
                <input ref={avatarInputRef} type="file" accept="image/png,image/jpeg,image/webp,image/gif" className="hidden" onChange={handleFileChange('avatar_url')} />
              </div>
            </div>

            <div className="px-6 pb-6 pt-16">
              <div className="flex flex-col gap-2 text-left sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-white/40">Avancement</p>
                  <h3 className="mt-2 text-2xl font-semibold text-white">{profile?.username ?? 'Profil utilisateur'}</h3>
                  <p className="mt-2 text-sm text-white/60">{profile?.email ?? 'Chargement du profil...'}</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#1a1a1f] px-4 py-3 text-right text-xs text-white/60">
                  <p className="uppercase tracking-[0.24em] text-white/35">Dernière mise à jour</p>
                  <p className="mt-1 text-white/80">{profile ? new Date(profile.updatedAt).toLocaleString('fr-FR') : '—'}</p>
                </div>
              </div>

              <div className="mt-6 h-2 w-full overflow-hidden rounded-full bg-white/5">
                <div className="h-full w-[72%] rounded-full bg-gradient-to-r from-[#f6d889] to-[#58A6FF]" />
              </div>

              <div className="mt-4 flex flex-wrap gap-3 text-[0.7rem] text-white/55">
                <span className="rounded-full border border-white/10 px-3 py-1">Photo synchronisée</span>
                <span className="rounded-full border border-white/10 px-3 py-1">Bannière synchronisée</span>
                <span className="rounded-full border border-white/10 px-3 py-1">Validation sécurité</span>
                <span className="rounded-full border border-white/10 px-3 py-1">Accès instantané</span>
              </div>

              {message ? <p className="mt-4 text-sm text-[#f6d889]">{message}</p> : null}

              <div className="mt-6 flex flex-wrap gap-3 text-[0.7rem] text-white/55">
                <span className="rounded-full border border-white/10 px-3 py-1">Expériences</span>
                <span className="rounded-full border border-white/10 px-3 py-1">Compétences</span>
                <span className="rounded-full border border-white/10 px-3 py-1">Localisation</span>
                <span className="rounded-full border border-white/10 px-3 py-1">Disponibilités</span>
              </div>

              {role === 'ADMIN' ? (
                <button
                  type="button"
                  onClick={() => navigate('/analytics')}
                  className="mt-5 rounded-xl border border-[#58A6FF]/50 bg-[#151b2a] px-5 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#58A6FF] transition hover:bg-[#58A6FF] hover:text-[#0b0d10]"
                >
                  Accéder aux Analytics
                </button>
              ) : null}
            </div>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="flex flex-col gap-6">
            <div className="rounded-2xl border border-white/10 bg-[#111217]/80 p-6 shadow-[0_0_30px_rgba(216,178,94,0.08)]">
              <p className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-white/40">Identité</p>
              <h3 className="mt-2 text-lg font-semibold text-white">Profil visible</h3>
              <div className="mt-3 space-y-2 text-sm text-white/60">
                <div className="flex items-center justify-between gap-4">
                  <span>Nom d’utilisateur</span>
                  <span className="text-white/40">{profile?.username ?? '—'}</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span>Email</span>
                  <span className="text-white/40">{profile?.email ?? '—'}</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span>Statut compte</span>
                  <span className="text-white/40">{profile ? (profile.is_active ? 'Actif' : 'Suspendu') : 'Indisponible'}</span>
                </div>
              </div>
              <button type="button" onClick={openEditModal} className="mt-5 w-full rounded-xl border border-[#d8b25e]/40 px-4 py-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#f6d889] transition hover:bg-[#f6d889] hover:text-[#141518]">
                Modifier les informations publiques
              </button>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#111217]/80 p-6 shadow-[0_0_30px_rgba(216,178,94,0.08)]">
              <p className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-white/40">Compétences</p>
              <h3 className="mt-2 text-lg font-semibold text-white">Stack principale</h3>
              <div className="mt-3 flex flex-wrap gap-2 text-xs text-white/70">
                {['React', 'Node.js', 'TypeScript', 'SQL', 'AWS', 'CI/CD'].map((skill) => (
                  <span key={skill} className="rounded-full border border-white/10 px-3 py-1">
                    {skill}
                  </span>
                ))}
              </div>
              <button className="mt-5 w-full rounded-xl border border-white/10 bg-[#1a1a1f] px-4 py-3 text-xs font-semibold uppercase tracking-[0.24em] text-white/70 transition hover:border-[#58A6FF]/60 hover:text-white">
                Modifier les compétences
              </button>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#111217]/80 p-6 shadow-[0_0_30px_rgba(216,178,94,0.08)]">
              <p className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-white/40">Expériences</p>
              <h3 className="mt-2 text-lg font-semibold text-white">Parcours récent</h3>
              <div className="mt-3 space-y-3 text-sm text-white/60">
                <div className="flex items-center justify-between">
                  <span>Senior React Engineer · NovaTech</span>
                  <span className="text-white/40">2023 — Aujourd’hui</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Lead Node.js Developer · Orion Labs</span>
                  <span className="text-white/40">2021 — 2023</span>
                </div>
              </div>
              <button className="mt-5 w-full rounded-xl border border-white/10 bg-[#1a1a1f] px-4 py-3 text-xs font-semibold uppercase tracking-[0.24em] text-white/70 transition hover:border-[#58A6FF]/60 hover:text-white">
                Gérer les expériences
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#111217]/80 p-6 shadow-[0_0_30px_rgba(216,178,94,0.08)]">
            <div className="space-y-6">
              <div>
                <p className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-white/40">Statut</p>
                <h3 className="mt-2 text-lg font-semibold text-white">À l'écoute</h3>
                <p className="mt-2 text-sm text-white/60">Indique aux recruteurs que tu es ouvert aux opportunités.</p>
                <button className="mt-5 w-full rounded-xl border border-white/10 bg-[#1a1a1f] px-4 py-3 text-xs font-semibold uppercase tracking-[0.24em] text-white/70 transition hover:border-[#58A6FF]/60 hover:text-white">
                  Mettre à jour le statut
                </button>
              </div>

              <div className="h-px w-full bg-white/10" />

              <div>
                <p className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-white/40">Disponibilités</p>
                <h3 className="mt-2 text-lg font-semibold text-white">Horaires & rythme</h3>
                <div className="mt-3 space-y-2 text-sm text-white/60">
                  <div className="flex items-center justify-between">
                    <span>Temps de travail</span>
                    <span className="text-white/40">Temps plein</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Mobilité</span>
                    <span className="text-white/40">Remote / Hybrid</span>
                  </div>
                </div>
                <button className="mt-5 w-full rounded-xl border border-white/10 bg-[#1a1a1f] px-4 py-3 text-xs font-semibold uppercase tracking-[0.24em] text-white/70 transition hover:border-[#58A6FF]/60 hover:text-white">
                  Ajuster les horaires
                </button>
              </div>

              <div className="h-px w-full bg-white/10" />

              <div>
                <p className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-white/40">Localisation</p>
                <h3 className="mt-2 text-lg font-semibold text-white">Zones recherchées</h3>
                <ul className="mt-3 space-y-2 text-sm text-white/60">
                  <li>• Paris · Île-de-France</li>
                  <li>• Lyon · Rhône-Alpes</li>
                  <li>• 100% Remote</li>
                </ul>
                <button className="mt-5 w-full rounded-xl border border-white/10 bg-[#1a1a1f] px-4 py-3 text-xs font-semibold uppercase tracking-[0.24em] text-white/70 transition hover:border-[#58A6FF]/60 hover:text-white">
                  Modifier les lieux
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>

      {cropState ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 py-8 backdrop-blur-sm">
          <div className="w-full max-w-4xl overflow-hidden rounded-3xl border border-white/10 bg-[#111217] shadow-[0_30px_120px_rgba(0,0,0,0.55)]">
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <div>
                <p className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-white/40">Rogner l'image</p>
                <h3 className="mt-1 text-lg font-semibold text-white">Ajuste le cadrage avant validation</h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  URL.revokeObjectURL(cropState.sourceUrl);
                  setCropState(null);
                  resetFileInputs();
                }}
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/70 transition hover:border-white/20 hover:text-white"
              >
                Annuler
              </button>
            </div>

            <div className="grid gap-6 px-6 py-6 lg:grid-cols-[1.4fr_0.6fr]">
              <div className="space-y-4">
                <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b0d10] p-4">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <div>
                      <p className="text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-white/40">Prévisualisation</p>
                      <p className="mt-1 text-sm text-white/70">Glisse l’image et tire sur les coins pour définir la zone exacte.</p>
                    </div>
                    <span className="rounded-full border border-white/10 px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-white/50">
                      {cropState.field === 'avatar_url' ? 'Avatar' : 'Bannière'}
                    </span>
                  </div>

                  <div className="mt-4 flex justify-center overflow-hidden rounded-2xl bg-black/30 p-2">
                    <ReactCrop
                      crop={cropState.crop}
                      aspect={cropState.aspect}
                      minWidth={cropState.field === 'avatar_url' ? 120 : 420}
                      keepSelection
                      onChange={(_, percentCrop) => setCropState((current) => (current ? { ...current, crop: percentCrop } : current))}
                      onComplete={(croppedAreaPixels) =>
                        setCropState((current) => (current ? { ...current, cropPixels: croppedAreaPixels } : current))
                      }
                      className={cropState.field === 'avatar_url' ? 'profile-avatar-crop' : 'profile-banner-crop'}
                    >
                      <img
                        ref={cropImageRef}
                        src={cropState.sourceUrl}
                        alt="Prévisualisation du recadrage"
                        className="max-h-[560px] w-full select-none object-contain"
                        onLoad={(event) => {
                          const { naturalWidth, naturalHeight } = event.currentTarget;

                          if (!cropState.cropPixels) {
                            setCropState((current) =>
                              current
                                ? {
                                    ...current,
                                    crop: getInitialCrop(naturalWidth, naturalHeight, current.aspect),
                                  }
                                : current,
                            );
                          }
                        }}
                        draggable={false}
                      />
                    </ReactCrop>
                  </div>
                </div>
                <p className="text-xs text-white/45">
                  Le cadre se redimensionne avec les poignées et suit un vrai comportement de sélection.
                </p>
              </div>

              <div className="space-y-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="rounded-xl border border-white/10 bg-[#0b0d10] px-4 py-3 text-xs text-white/55">
                  <p className="font-semibold uppercase tracking-[0.24em] text-white/40">Sécurité</p>
                  <p className="mt-2">Le fichier est contrôlé avant envoi: format autorisé, taille limitée, puis recadré côté client.</p>
                </div>

                <button
                  type="button"
                  onClick={() => void finalizeCrop()}
                  disabled={savingField !== null}
                  className="w-full rounded-xl border border-[#d8b25e]/40 bg-[#f6d889] px-4 py-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#141518] transition hover:bg-[#ffe59d] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {savingField ? 'Enregistrement...' : 'Valider le cadrage'}
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {editModalOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 py-8 backdrop-blur-sm">
          <div className="w-full max-w-2xl overflow-hidden rounded-3xl border border-white/10 bg-[#111217] shadow-[0_30px_120px_rgba(0,0,0,0.55)]">
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <div>
                <p className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-white/40">Édition du profil</p>
                <h3 className="mt-1 text-lg font-semibold text-white">Modifie tes informations publiques</h3>
              </div>
              <button
                type="button"
                onClick={closeEditModal}
                disabled={editSaving}
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/70 transition hover:border-white/20 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
              >
                Annuler
              </button>
            </div>

            <div className="space-y-6 px-6 py-6">
              <div className="space-y-2">
                <label htmlFor="username" className="block text-sm font-semibold text-white/70">
                  Nom d'utilisateur
                </label>
                <input
                  type="text"
                  id="username"
                  value={editFormData.username}
                  onChange={(e) => setEditFormData((prev) => ({ ...prev, username: e.target.value }))}
                  className="w-full rounded-xl border border-white/10 bg-[#0b0d10] px-4 py-3 text-sm text-white placeholder-white/30 transition focus:border-[#58A6FF] focus:outline-none focus:ring-1 focus:ring-[#58A6FF]/30"
                  placeholder="Entrez votre nom d'utilisateur"
                  disabled={editSaving}
                />
                {editErrors.username && <p className="text-xs text-red-400">{editErrors.username}</p>}
                <p className="text-xs text-white/40">Min 3, max 30 caractères. Lettres, chiffres, tirets et underscores uniquement.</p>
              </div>

              <div className="space-y-2">
                <label htmlFor="email" className="block text-sm font-semibold text-white/70">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={editFormData.email}
                  onChange={(e) => setEditFormData((prev) => ({ ...prev, email: e.target.value }))}
                  className="w-full rounded-xl border border-white/10 bg-[#0b0d10] px-4 py-3 text-sm text-white placeholder-white/30 transition focus:border-[#58A6FF] focus:outline-none focus:ring-1 focus:ring-[#58A6FF]/30"
                  placeholder="Entrez votre email"
                  disabled={editSaving}
                />
                {editErrors.email && <p className="text-xs text-red-400">{editErrors.email}</p>}
              </div>

              <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-xs text-white/55">
                <p className="font-semibold uppercase tracking-[0.24em] text-white/40">Sécurité</p>
                <p className="mt-2">Tes données sont validées côté serveur et sécurisées. Ne partage jamais ton token d'authentification.</p>
              </div>

              {message && message.toLowerCase().includes('succès') ? (
                <p className="rounded-lg bg-[#f6d889]/10 px-4 py-2 text-sm text-[#f6d889]">{message}</p>
              ) : null}
            </div>

            <div className="flex gap-3 border-t border-white/10 px-6 py-4">
              <button
                type="button"
                onClick={closeEditModal}
                disabled={editSaving}
                className="flex-1 rounded-xl border border-white/10 bg-[#1a1a1f] px-4 py-3 text-xs font-semibold uppercase tracking-[0.24em] text-white/70 transition hover:border-white/20 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
              >
                Annuler
              </button>
              <button
                type="button"
                onClick={() => void handleSaveProfile()}
                disabled={editSaving}
                className="flex-1 rounded-xl border border-[#d8b25e]/40 bg-[#f6d889] px-4 py-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#141518] transition hover:bg-[#ffe59d] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {editSaving ? 'Enregistrement...' : 'Enregistrer'}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </PageShell>
  );
}

export default Profil;
