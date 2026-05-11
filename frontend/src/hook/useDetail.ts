import { useEffect, useState } from "react";

export type DetailApiItem = {
  id: string;
  title: string;
  company_name: string;
  company_logo_url: string | null;
  company_website_url: string | null;
  description: string;
  raw_description: string | null;
  location: string;
  contract_type: string | null;
  contract_types: string[];
  salary_min: number | null;
  salary_max: number | null;
  salary_currency: string | null;
  salary_recurrence: string | null;
  skills: string[];
  published_at: string;
  original_url: string | null;
};

type DetailState = {
  detail: DetailApiItem | null;
  loading: boolean;
  error: string | null;
};

const getApiBaseUrl = () => {
  if (typeof import.meta !== "undefined" && import.meta.env?.VITE_API_URL) {
    return import.meta.env.VITE_API_URL as string;
  }
  return "http://localhost:3000";
};

export const useDetail = (id: string | null) => {
  const [state, setState] = useState<DetailState>({
    detail: null,
    loading: Boolean(id),
    error: null,
  });

  useEffect(() => {
    let isMounted = true;
    const fetchDetails = async () => {
      try {
        setState((prev) => ({ ...prev, loading: true, error: null }));
        const res = await fetch(`${getApiBaseUrl()}/api/details/${id}`);
        const json = await res.json();
        if (!res.ok) {
          throw new Error(json?.error ?? "Erreur lors du chargement");
        }
        if (isMounted) {
          setState({ detail: json.data ?? null, loading: false, error: null });
        }
      } catch (error) {
        if (isMounted) {
          setState({
            detail: null,
            loading: false,
            error: error instanceof Error ? error.message : "Erreur inconnue",
          });
        }
      }
    };

    if (id) {
      fetchDetails();
    }

    return () => {
      isMounted = false;
    };
  }, [id]);

  if (!id) {
    return { detail: null, loading: false, error: null };
  }

  return state;
};