import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export type OfferFilters = {
  q?: string;
  location?: string;
  locations?: string[];
  contractTypes?: string[];
  salaryMin?: number;
  salaryMax?: number;
  experience?: string;
  sort?: string;
};

export const getAvailableCities = async (): Promise<string[]> => {
  const results = await prisma.offerFormattedPlace.groupBy({
    by: ['place'],
    _count: { place: true },
    orderBy: { _count: { place: 'desc' } },
  });
  return results.map((r) => r.place).filter(Boolean);
};

export const getOffers = async (cursor?: string, limit = 8, filters?: OfferFilters) => {
  // build where clause from filters
  const where: any = {};
  if (filters) {
    const { q, location, salaryMin, salaryMax, experience, sort } = filters;
    if (q) {
      where.OR = [
        { title: { contains: q } },
        { description: { contains: q } },
        { small_company: { company_name: { contains: q } } },
        // match contract types (e.g. "stage", "CDI", "CDD")
        { contract_types: { some: { contract_type: { contains: q } } } },
        // tags (custom labels)
        { tags: { some: { tag: { contains: q } } } },
        // skills
        { skills: { some: { skill_name: { contains: q } } } },
        // AI keywords or profession keywords
        { ai_data: { keywords: { contains: q } } },
        { profession: { algolia_keyword: { contains: q } } },
      ];
    }
    if (location) {
      where.formatted_places = { some: { place: { contains: location } } };
    }

    if (filters.locations && filters.locations.length) {
      where.AND = where.AND ?? [];
      where.AND.push({
        OR: filters.locations.map((l: string) => ({ formatted_places: { some: { place: { contains: l } } } })),
      });
    }

    if (filters.contractTypes && filters.contractTypes.length) {
      where.AND = where.AND ?? [];
      where.AND.push({
        OR: filters.contractTypes.map((ct: string) => ({
          contract_types: { some: { contract_type: { contains: ct } } },
        })),
      });
    }
    if (salaryMin != null || salaryMax != null) {
      where.details = {};
      if (salaryMin != null) where.details.salary_min = { gte: salaryMin };
      if (salaryMax != null) where.details.salary_max = { lte: salaryMax };
    }

    // experience filter: match keywords like 'Junior'/'Senior' in relevant text fields
    if (experience) {
      where.AND = where.AND ?? [];
      where.AND.push({
        OR: [
          { title: { contains: experience } },
          { description: { contains: experience } },
          { skills: { some: { skill_name: { contains: experience } } } },
          { profession: { algolia_keyword: { contains: experience } } },
        ],
      });
    }
  }

  const offers = await prisma.offer.findMany({
    where,
    take: limit,
    ...(cursor
      ? {
          skip: 1,
          cursor: {
            id: cursor,
          },
        }
      : {}),

    orderBy: {
      published_at: "desc",
    },

    select: {
      id: true,
      title: true,
      published_at: true,

      small_company: {
        select: {
          company_name: true,
          fallback_gallery_url: true,
        },
      },

      details: {
        select: {
          salary_min: true,
          salary_max: true,
          salary_currency: true,
        },
      },

      formatted_places: {
        select: {
          place: true,
        },
      },

      contract_types: {
        select: {
          contract_type: true,
        },
      },
    },
  });

  const nextCursor = offers.length === limit ? offers[offers.length - 1].id : null;

  // total count with same filters
  const total = await prisma.offer.count({ where });

  return {
    offers,
    nextCursor,
    total,
  };
};