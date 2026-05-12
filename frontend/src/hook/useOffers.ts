import { useCallback, useEffect, useRef, useState } from "react";

export type OfferApiItem = {
  id: string;
  title: string;
  company_name: string;
  company_logo_url?: string | null;
  location: string;
  salary_min?: number | null;
  salary_max?: number | null;
  contract_type?: string | null;
};

const PAGE_SIZE = 8;

export const useOffers = () => {
  const [offers, setOffers] = useState<OfferApiItem[]>([]);
  const [loading, setLoading] = useState(false);
  // cursor state is kept in cursorRef (avoid duplicate source of truth)
  const [hasMore, setHasMore] = useState(true);
  const [total, setTotal] = useState<number | null>(null);

  // 🔥 évite stale state + double calls
  const cursorRef = useRef<string | null>(null);
  const loadingRef = useRef(false);
  const hasMoreRef = useRef(true);

  const fetchOffers = useCallback(async () => {
    if (loadingRef.current || !hasMoreRef.current) return;

    loadingRef.current = true;
    setLoading(true);

    try {
      const res = await fetch(
        `http://localhost:3000/api/offers?limit=${PAGE_SIZE}&cursor=${cursorRef.current ?? ""}`
      );

      const json = await res.json();

      const newOffers = json.data.offers ?? [];
      const apiTotal = typeof json.data.total === 'number' ? json.data.total : null;

      if (apiTotal !== null) {
        setTotal(apiTotal);
      }

      // merge while preventing duplicates (by id)
      setOffers((prev) => {
        const seen = new Set(prev.map((o) => o.id));
        const merged = [...prev];
        for (const o of newOffers) {
          if (!seen.has(o.id)) {
            merged.push(o);
            seen.add(o.id);
          }
        }
        return merged;
      });

  cursorRef.current = json.data.nextCursor;

      if (!json.data.nextCursor) {
        hasMoreRef.current = false;
        setHasMore(false);
      }
    } finally {
      loadingRef.current = false;
      setLoading(false);
    }
  }, []);

  const reset = useCallback(() => {
    // reset internal refs and state
  cursorRef.current = null;
  hasMoreRef.current = true;
  loadingRef.current = false;
  setOffers([]);
  setHasMore(true);
  setLoading(false);
    setTotal(null);
  }, []);

  useEffect(() => {
    fetchOffers();
  }, [fetchOffers]);

  return { offers, loading, fetchOffers, hasMore, reset, total };
};

export type UseOffersReturn = ReturnType<typeof useOffers> & { total: number | null };