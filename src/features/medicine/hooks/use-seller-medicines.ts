"use client";

import { revalidateMedicinesAction } from "@/actions/revalidate";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getSellerMedicines,
  medicineService,
} from "@/features/medicine/services/medicine.service";
import { toast } from "sonner";
import {
  IGetMedicinesParams,
  IMedicine,
  IStockOperation,
} from "../medicine.type";

export const useSellerMedicines = (params?: IGetMedicinesParams) => {
  return useQuery({
    queryKey: ["seller-medicines", params],
    queryFn: () => getSellerMedicines(params),
  });
};

export const useCreateMedicine = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: medicineService.create,
    onSuccess: () => {
      toast.success("Medicine created successfully");
      queryClient.invalidateQueries({ queryKey: ["seller-medicines"] });
      queryClient.invalidateQueries({ queryKey: ["medicines"] });
      void revalidateMedicinesAction();
    },
    onError: (error) => {
      toast.error(
        (error as { response?: { data?: { message?: string } } }).response?.data
          ?.message || "Failed to create medicine",
      );
    },
  });
};

export const useUpdateMedicine = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      payload = {},
      params,
    }: {
      id: string;
      payload?: Partial<IMedicine>;
      params?: {
        stockOperation?: IStockOperation;
        stockQuantity?: number;
        skipUpdateQuery?: boolean;
      };
    }) => medicineService.update(id, payload, params),
    onSuccess: (_data, variables) => {
      toast.success("Medicine updated successfully");
      queryClient.invalidateQueries({ queryKey: ["seller-medicines"] });
      queryClient.invalidateQueries({ queryKey: ["medicines"] });
      queryClient.invalidateQueries({ queryKey: ["medicine", variables.id] });
      void revalidateMedicinesAction(variables.id);
    },
    onError: (error) => {
      toast.error(
        (error as { response?: { data?: { message?: string } } }).response?.data
          ?.message || "Failed to update medicine",
      );
    },
  });
};

export const useDeleteMedicine = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: medicineService.delete,
    onSuccess: (_data, id) => {
      toast.success("Medicine deleted successfully");
      queryClient.invalidateQueries({ queryKey: ["seller-medicines"] });
      queryClient.invalidateQueries({ queryKey: ["medicines"] });
      queryClient.invalidateQueries({ queryKey: ["medicine", id] });
      void revalidateMedicinesAction(id);
    },
    onError: (error) => {
      toast.error(
        (error as { response?: { data?: { message?: string } } }).response?.data
          ?.message || "Failed to delete medicine",
      );
    },
  });
};
