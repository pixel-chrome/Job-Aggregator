export type SavedOffer = {
  id: string;
  title: string;
  company: string;
  location: string;
  savedAt: string;
};

const STORAGE_KEY = "savedOffers";

const safelyParse = (value: string | null): SavedOffer[] => {
  if (!value) return [];
  try {
    const parsed = JSON.parse(value) as SavedOffer[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const loadSavedOffers = (): SavedOffer[] => {
  if (typeof window === "undefined") return [];
  return safelyParse(window.localStorage.getItem(STORAGE_KEY));
};

export const saveSavedOffers = (offers: SavedOffer[]) => {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(offers));
};

export const isOfferSaved = (id: string) =>
  loadSavedOffers().some((offer) => offer.id === id);

export const toggleSavedOffer = (offer: SavedOffer) => {
  const current = loadSavedOffers();
  const exists = current.some((item) => item.id === offer.id);
  const next = exists
    ? current.filter((item) => item.id !== offer.id)
    : [{ ...offer, savedAt: new Date().toISOString() }, ...current];
  saveSavedOffers(next);
  return { offers: next, saved: !exists };
};

export const removeSavedOffer = (id: string) => {
  const current = loadSavedOffers();
  const next = current.filter((item) => item.id !== id);
  saveSavedOffers(next);
  return next;
};
