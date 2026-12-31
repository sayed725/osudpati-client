import { ICategoriesResponse } from "@/features/medicine/medicine.type";
import { CACHE_TAGS, REVALIDATE_SECONDS } from "@/lib/cache-tags";
import { fetchApi } from "@/lib/fetch-api";

export const categoryService = {
  getAll: async (params?: {
    page?: number;
    limit?: number;
    search?: string;
    sortBy?: string;
    sortOrder?: "asc" | "desc";
  }) => {
    return fetchApi<ICategoriesResponse>("/api/v1/categories", {
      method: "GET",
      params,
      skipAuth: true,
      next: {
        revalidate: REVALIDATE_SECONDS,
        tags: [CACHE_TAGS.categories],
      },
    });
  },
};
