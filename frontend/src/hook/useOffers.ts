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

export type OfferQueryParams = {
  q?: string;
  location?: string;
  salaryMin?: number | null;
  salaryMax?: number | null;
};

export const useOffers = (params?: OfferQueryParams) => {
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
      const qs = new URLSearchParams();
      qs.set('limit', String(PAGE_SIZE));
      qs.set('cursor', cursorRef.current ?? '');
      if (params?.q) qs.set('q', params.q);
      if (params?.location) qs.set('location', params.location);
      if (params?.salaryMin != null) qs.set('salaryMin', String(params.salaryMin));
      if (params?.salaryMax != null) qs.set('salaryMax', String(params.salaryMax));

      const res = await fetch(`http://localhost:3000/api/offers?${qs.toString()}`);

      const json = await res.json();

  const newOffers = json.data.offers ?? [];
      const apiTotal = typeof json.data.total === 'number' ? json.data.total : null;

      if (apiTotal !== null) {
        setTotal(apiTotal);
      }

      // If cursorRef is null we are fetching first page for the current params.
      // If we are fetching first page (fresh query), replace the list instead of merging
      // to avoid duplicates and ensure results reflect the query. This replacement
      // happens only after the new results arrive which prevents flicker while typing.
      if (!cursorRef.current) {
        setOffers(newOffers);
      } else {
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
      }

  cursorRef.current = json.data.nextCursor;

      if (!json.data.nextCursor) {
        hasMoreRef.current = false;
        setHasMore(false);
      }
    } finally {
      loadingRef.current = false;
      setLoading(false);
    }
  }, [params]);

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
    // reset when params change
    reset();
    fetchOffers();
  }, [fetchOffers]);

  return { offers, loading, fetchOffers, hasMore, reset, total };
};

export type UseOffersReturn = ReturnType<typeof useOffers> & { total: number | null };