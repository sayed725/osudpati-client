"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import {
  useCreateCategory,
  useUpdateCategory,
} from "@/features/category/hooks/use-admin-categories";

import { Textarea } from "@/components/ui/textarea";
import {
  categorySchema,
  CategorySchema,
} from "@/features/category/schemas/category.schema";
import { ImageUploadField } from "@/components/form/image-upload-field";

interface CategoryFormProps {
  initialData?: {
    id: string;
    name: string;
    slug?: string;
    image?: string;
    description?: string;
    order?: number;
    isFeatured?: boolean;
    isActive?: boolean;
  };
  onSuccess: () => void;
}

export function CategoryForm({ initialData, onSuccess }: CategoryFormProps) {
  const createMutation = useCreateCategory();
  const updateMutation = useUpdateCategory();

  const form = useForm<CategorySchema>({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      name: initialData?.name || "",
      slug: initialData?.slug || "",
      image: initialData?.image || "",
      description: initialData?.description || "",
      order: initialData?.order ?? 0,
      isFeatured: initialData?.isFeatured ?? false,
      isActive: initialData?.isActive ?? true,
    },
  });

  useEffect(() => {
    form.reset({
      name: initialData?.name || "",
      slug: initialData?.slug || "",
      image: initialData?.image || "",
      description: initialData?.description || "",
      order: initialData?.order ?? 0,
      isFeatured: initialData?.isFeatured ?? false,
      isActive: initialData?.isActive ?? true,
    });
  }, [initialData, form]);

  async function onSubmit(values: CategorySchema) {
    const payload = {
      ...values,
      slug: values.slug?.trim() || undefined,
      image: values.image?.trim() || undefined,
      description: values.description?.trim() || undefined,
    };

    if (initialData) {
      updateMutation.mutate(
        { id: initialData.id, payload },
        {
          onSuccess: () => {
            onSuccess();
            form.reset();
          },
        },
      );
    } else {
      createMutation.mutate(payload, {
        onSuccess: () => {
          onSuccess();
          form.reset();
        },
      });
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Name</FormLabel>
                <FormControl>
                  <Input placeholder="e.g. Tablets, Syrups" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="slug"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Slug (optional)</FormLabel>
                <FormControl>
                  <Input placeholder="auto-generated if empty" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <ImageUploadField
          name="image"
          control={form.control}
          label="Category Image"
        />

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Describe this category..."
                  className="resize-none"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="order"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Display Order</FormLabel>
              <FormControl>
                <Input
                  type="number"
                  min={0}
                  step={1}
                  placeholder="0"
                  value={field.value}
                  onChange={(e) => {
                    const parsed = Number(e.target.value);
                    field.onChange(Number.isNaN(parsed) ? 0 : parsed);
                  }}
                />
              </FormControl>
              <FormDescription className="text-xs">
                Lower numbers appear first on the home page.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <FormField
            control={form.control}
            name="isFeatured"
            render={({ field }) => (
              <FormItem className="flex items-center justify-between rounded-lg border p-3 space-y-0">
                <div className="space-y-0.5 pr-2">
                  <FormLabel className="text-sm">Featured</FormLabel>
                  <FormDescription className="text-xs">
                    Highlight this category
                  </FormDescription>
                </div>
                <FormControl>
                  <Switch
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="isActive"
            render={({ field }) => (
              <FormItem className="flex items-center justify-between rounded-lg border p-3 space-y-0">
                <div className="space-y-0.5 pr-2">
                  <FormLabel className="text-sm">Active</FormLabel>
                  <FormDescription className="text-xs">
                    Visible on storefront
                  </FormDescription>
                </div>
                <FormControl>
                  <Switch
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
              </FormItem>
            )}
          />
        </div>

        <div className="flex justify-end pt-2">
          <Button
            type="submit"
            className="w-full md:w-auto"
            disabled={createMutation.isPending || updateMutation.isPending}
          >
            {createMutation.isPending || updateMutation.isPending
              ? "Saving..."
              : initialData
                ? "Update Category"
                : "Create Category"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
