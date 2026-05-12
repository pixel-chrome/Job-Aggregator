import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const getOffers = async (cursor?: string, limit = 8) => {
  const offers = await prisma.offer.findMany({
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

  const nextCursor =
    offers.length === limit ? offers[offers.length - 1].id : null;

  // total count of offers (no filters applied here)
  const total = await prisma.offer.count();

  return {
    offers,
    nextCursor,
    total,
  };
};