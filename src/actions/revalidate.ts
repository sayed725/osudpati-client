"use server";

import { CACHE_TAGS } from "@/lib/cache-tags";
import { revalidatePath, revalidateTag } from "next/cache";

export async function revalidateCategoriesAction() {
  revalidateTag(CACHE_TAGS.categories, { expire: 0 });
  revalidatePath("/", "layout");
  revalidatePath("/medicines");
}

export async function revalidateMedicinesAction(id?: string) {
  revalidateTag(CACHE_TAGS.medicines, { expire: 0 });
  if (id) {
    revalidateTag(CACHE_TAGS.medicine(id), { expire: 0 });
    revalidatePath(`/medicines/${id}`);
  }
  revalidatePath("/");
  revalidatePath("/medicines");
}
