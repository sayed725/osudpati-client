"use client";

import { revalidateCategoriesAction } from "@/actions/revalidate";
import { fetchApi } from "@/lib/fetch-api";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export interface ICategoryPayload {
  name?: string;
  slug?: string;
  image?: string;
  description?: string;
  order?: number;
  isFeatured?: boolean;
  isActive?: boolean;
}

export const useCreateCategory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (payload: ICategoryPayload & { name: string }) => {
      return fetchApi("/api/v1/categories", {
        method: "POST",
        body: JSON.stringify(payload),
      });
    },
    onSuccess: () => {
      toast.success("Category created");
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      void revalidateCategoriesAction();
    },
    onError: (error) =>
      toast.error(
        (error as { message?: string; response?: { data?: { message?: string } } })
          .response?.data?.message ||
          (error as Error).message ||
          "Failed to create",
      ),
  });
};

export const useUpdateCategory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      payload,
    }: {
      id: string;
      payload: ICategoryPayload;
    }) => {
      return fetchApi(`/api/v1/categories/${id}`, {
        method: "PATCH",
        body: JSON.stringify(payload),
      });
    },
    onSuccess: () => {
      toast.success("Category updated");
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      void revalidateCategoriesAction();
    },
    onError: (error) =>
      toast.error(
        (error as { message?: string; response?: { data?: { message?: string } } })
          .response?.data?.message ||
          (error as Error).message ||
          "Failed to update",
      ),
  });
};

export const useDeleteCategory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      return fetchApi(`/api/v1/categories/${id}`, {
        method: "DELETE",
      });
    },
    onSuccess: () => {
      toast.success("Category deleted");
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      void revalidateCategoriesAction();
    },
    onError: (error) =>
      toast.error(
        (error as { message?: string; response?: { data?: { message?: string } } })
          .response?.data?.message ||
          (error as Error).message ||
          "Failed to delete",
      ),
  });
};
