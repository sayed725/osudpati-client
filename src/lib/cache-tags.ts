export const REVALIDATE_SECONDS = 600; // 10 minutes

export const CACHE_TAGS = {
  categories: "categories",
  medicines: "medicines",
  medicine: (id: string) => `medicine-${id}`,
  reviews: "reviews",
} as const;
