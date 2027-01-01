import { z } from "zod";

export const categorySchema = z.object({
  name: z.string().min(1, "Name is required"),
  slug: z.string().optional(),
  image: z.string().url("Invalid URL").optional().or(z.literal("")),
  description: z.string().optional(),
  order: z.number().int("Order must be a whole number").min(0, "Order must be 0 or greater"),
  isFeatured: z.boolean(),
  isActive: z.boolean(),
});

export type CategorySchema = z.infer<typeof categorySchema>;
