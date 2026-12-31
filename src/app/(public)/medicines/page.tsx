import { PageLoader } from "@/components/layout/loader";
import { Suspense } from "react";
import MedicinesClientPage from "./client-page";

export const revalidate = 600; // 10 minutes (ISR)

export default function MedicinesPage() {
  return (
    <Suspense fallback={<PageLoader />}>
      <MedicinesClientPage />
    </Suspense>
  );
}
