import { useCallback, useEffect, useMemo, useState } from 'react';
import { useAuth } from '../context/useAuth';
import type { OfferApiItem } from './useOffers';
import { createApplication } from '../utils/applications';

const API_URL = (() => {
  if (typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_URL) return import.meta.env.VITE_API_URL as string;
  return 'http://localhost:3000';
})();

type Profile = {
  id: number;
  email: string;
  username: string | null;
  professional_status?: 'looking_for_work' | 'employed';
};

export type IaMatch = { offer: OfferApiItem; score: number };

const normalize = (s?: string | null) => (s ?? '').toLowerCase();

const splitUsername = (username: string | null, email: string | null) => {
  if (!username) {
    if (email && email.includes('@')) {
      const base = email.split('@')[0];
      return { firstName: base, lastName: '' };
    }
    return { firstName: '', lastName: '' };
  }
  const parts = username.replace(/[_-]+/g, ' ').trim().split(/\s+/g).filter(Boolean);
  if (parts.length === 0) return { firstName: '', lastName: '' };
  if (parts.length === 1) return { firstName: parts[0], lastName: '' };
  return { firstName: parts[0], lastName: parts.slice(1).join(' ') };
};

const score = (offer: OfferApiItem, profile: Profile | null) => {
  if (!profile) return 0;
  const title = normalize(offer.title);
  const company = normalize(offer.company_name ?? offer.small_company?.company_name ?? '');
  const location = normalize(offer.location ?? offer.formatted_places?.[0]?.place ?? '');
  const contract = normalize(offer.contract_type ?? offer.contract_types?.[0]?.contract_type ?? '');

  let s = 0;

  // boost if title/company contains parts of username
  const { firstName, lastName } = splitUsername(profile.username, profile.email);
  if (firstName && title.includes(firstName.toLowerCase())) s += 25;
  if (lastName && company.includes(lastName.toLowerCase())) s += 20;

  // preference based on professional status
  if (profile.professional_status === 'employed') {
    if (location.includes('remote') || title.includes('remote')) s += 10;
  }
  if (profile.professional_status === 'looking_for_work') {
    if (contract.includes('cdi') || contract.includes('cdd')) s += 8;
  }

  // small heuristics: keywords in title
  const keywords = ['developer', 'développeur', 'engineer', 'ingénieur', 'full-stack', 'frontend', 'backend'];
  for (const kw of keywords) if (title.includes(kw)) s += 2;

  return s;
};

export const useIaMatches = () => {
  const { token } = useAuth();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [offers, setOffers] = useState<OfferApiItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchProfile = useCallback(async () => {
    if (!token) return setProfile(null);
    try {
      const res = await fetch(`${API_URL}/api/auth/me`, { headers: { Authorization: `Bearer ${token}` } });
      if (!res.ok) throw new Error('Impossible de récupérer le profil');
      const json = await res.json();
      setProfile(json);
    } catch (err) {
      setProfile(null);
      // non-fatal: keep error for UI
    }
  }, [token]);

  const fetchOffers = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      // request a larger page to build matches client-side
      const res = await fetch(`${API_URL}/api/offers?limit=200`);
      if (!res.ok) throw new Error('Impossible de récupérer les offres');
      const json = await res.json();
      setOffers(json.data.offers ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchProfile();
  }, [fetchProfile]);

  useEffect(() => {
    void fetchOffers();
  }, [fetchOffers]);

  const matches = useMemo(() => {
    if (!offers || offers.length === 0) return [] as IaMatch[];
    const scored = offers.map((o) => ({ offer: o, score: score(o, profile) }));
    scored.sort((a, b) => b.score - a.score || new Date(b.offer.published_at ?? '').getTime() - new Date(a.offer.published_at ?? '').getTime());
    return scored;
  }, [offers, profile]);

  const autoApply = useCallback(async (opts?: { max?: number }) => {
    if (!token) throw new Error('Vous devez être connecté pour postuler automatiquement');
    const toApply = matches.filter((m) => m.score > 0).slice(0, opts?.max ?? 10);
    const results: { offerId: string; ok: boolean; error?: string }[] = [];

  const { firstName, lastName } = splitUsername(profile?.username ?? null, profile?.email ?? null);

  // Ensure we always send non-empty names (backend requires both firstName and lastName)
  const sendFirstName = (firstName && firstName.trim().length > 0) ? firstName : 'Candidat';
  const sendLastName = (lastName && lastName.trim().length > 0) ? lastName : 'Inconnu';

    for (const m of toApply) {
      try {
        await createApplication({
          offerId: m.offer.id,
          offerTitle: m.offer.title,
          companyName: m.offer.company_name ?? m.offer.small_company?.company_name ?? '',
          location: m.offer.location ?? m.offer.formatted_places?.[0]?.place ?? '',
          firstName: sendFirstName,
          lastName: sendLastName,
          // No upload storage yet: use the public sample CV endpoint so the application has a reachable PDF link
          cvUrl: `${API_URL}/api/cv/sample`,
        });
        results.push({ offerId: m.offer.id, ok: true });
      } catch (err) {
        results.push({ offerId: m.offer.id, ok: false, error: err instanceof Error ? err.message : 'Erreur' });
      }
    }

    return results;
  }, [matches, profile, token]);

  return { profile, offers, matches, loading, error, fetchOffers, fetchProfile, autoApply } as const;
};

export default useIaMatches;
