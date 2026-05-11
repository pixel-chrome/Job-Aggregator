import { useEffect, useState } from "react";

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

export const useOffers = () => {
  const [offers, setOffers] = useState<OfferApiItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOffers = async () => {
      const res = await fetch("http://localhost:3000/api/offers");
      const json = await res.json();
      setOffers(json.data ?? []);
      setLoading(false);
    };

    fetchOffers();
  }, []);

  return { offers, loading };
};