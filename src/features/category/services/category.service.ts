import { ICategoriesResponse } from "@/features/medicine/medicine.type";
import { CACHE_TAGS, REVALIDATE_SECONDS } from "@/lib/cache-tags";
import { fetchApi } from "@/lib/fetch-api";
import { IGetCategoriesParams } from "../types/category.type";

export const categoryService = {
  getAll: async (params?: IGetCategoriesParams) => {
    return fetchApi<ICategoriesResponse>("/api/v1/categories", {
      method: "GET",
      params: params as Record<string, string | number | boolean | undefined>,
      skipAuth: true,
      next: {
        revalidate: REVALIDATE_SECONDS,
        tags: [CACHE_TAGS.categories],
      },
    });
  },
};
