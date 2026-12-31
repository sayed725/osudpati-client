import { CACHE_TAGS, REVALIDATE_SECONDS } from "@/lib/cache-tags";
import { fetchApi } from "@/lib/fetch-api";
import { CreateReviewResponse, ReviewsResponse } from "../review.type";
import { ICreateReviewSchema } from "../schemas/review.schema";

export const reviewService = {
  getAll: async () => {
    return fetchApi<ReviewsResponse>("/api/v1/reviews", {
      method: "GET",
      skipAuth: true,
      next: {
        revalidate: REVALIDATE_SECONDS,
        tags: [CACHE_TAGS.reviews],
      },
    });
  },
  create: async (payload: ICreateReviewSchema) => {
    return fetchApi<CreateReviewResponse>("/api/v1/reviews", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },
};
