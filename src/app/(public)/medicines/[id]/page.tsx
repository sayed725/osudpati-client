import { medicineService } from "@/features/medicine/services/medicine.service";
import { notFound } from "next/navigation";
import MedicineDetailsClient from "./medicine-details-client";

export const revalidate = 600; // 10 minutes (ISR)
export const dynamicParams = true;

export async function generateStaticParams() {
  try {
    const response = await medicineService.getAll({ limit: 100 });
    return (response.data ?? []).map((medicine) => ({
      id: medicine.id,
    }));
  } catch {
    // Allow build to succeed even if the backend API is unreachable at build time;
    // pages will be generated on first request and cached for 10 minutes.
    return [];
  }
}

export default async function MedicineDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  let medicineResponse;
  try {
    medicineResponse = await medicineService.getById(id);
  } catch {
    notFound();
  }

  if (!medicineResponse?.data) {
    notFound();
  }

  return (
    <MedicineDetailsClient id={id} initialMedicine={medicineResponse} />
  );
}
