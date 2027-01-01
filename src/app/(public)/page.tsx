import { CategoryGrid } from "@/components/home/category-grid";
import { HeroBanner } from "@/components/home/hero-banner";
import { ProductShowcase } from "@/components/home/product-showcase";
import { ReviewsSection } from "@/components/home/reviews";
import { Sidebar } from "@/components/home/sidebar";
import { categoryService } from "@/features/category/services/category.service";
import { medicineService } from "@/features/medicine/services/medicine.service";
import { reviewService } from "@/features/review/services/review.service";

export const revalidate = 600; // 10 minutes (ISR)

const SHOWCASE_STYLES = [
  {
    barBgColor: "bg-blue-500",
    actionButtonClassname: "bg-blue-500 text-white hover:text-white",
    medicineCardColor: "oklch(62.3% 0.214 259.815)",
  },
  {
    barBgColor: "bg-primary",
    actionButtonClassname: "bg-primary text-white hover:text-white",
    medicineCardColor: "oklch(0.58 0.23 145)",
  },
  {
    barBgColor: "bg-pink-500",
    actionButtonClassname: "bg-pink-500 text-white hover:text-white",
    medicineCardColor: "oklch(65.6% 0.241 354.308)",
  },
  {
    barBgColor: "bg-teal-500",
    actionButtonClassname: "bg-teal-500 text-white hover:text-white",
    medicineCardColor: "oklch(0.6 0.14 185)",
  },
];

export default async function Home() {
  const [categories, reviews, featuredMedicines] = await Promise.all([
    categoryService.getAll({ limit: 50, sortBy: "order", sortOrder: "asc" }),
    reviewService.getAll(),
    medicineService.getAll({
      isFeatured: true,
      isActive: true,
      limit: 10,
    }),
  ]);

  const sortedCategories = [...categories.data].sort(
    (a, b) => (a.order ?? 0) - (b.order ?? 0),
  );

  const featuredCategories = sortedCategories.filter(
    (category) => category.isFeatured,
  );

  const featuredCategorySections = await Promise.all(
    featuredCategories.map(async (category) => {
      const products = await medicineService.getAll({
        categoryId: category.id,
        isActive: true,
        limit: 20,
      });

      return {
        category,
        products: products.data,
      };
    }),
  );

  return (
    <div className="container mx-auto flex-1 items-start md:grid md:grid-cols-[240px_minmax(0,1fr)] lg:grid-cols-[250px_minmax(0,1fr)] md:gap-10 px-6 md:px-0">
      <Sidebar
        categories={sortedCategories}
        className="hidden md:block sticky top-20 self-start"
      />
      <main className="mx-auto md:px-6 w-full overflow-hidden">
        <HeroBanner />
        <CategoryGrid categories={sortedCategories} />

        {featuredMedicines.data.length > 0 && (
          <ProductShowcase
            title="Featured Medicines"
            products={featuredMedicines.data}
            linkHref="/medicines?isFeatured=true"
            className="mt-4"
            barBgColor="bg-pink-500"
            actionButtonClassname="bg-pink-500 text-white hover:text-white"
            medicineCardColor="oklch(65.6% 0.241 354.308)"
          />
        )}

        {featuredCategorySections.map(({ category, products }, index) => {
          if (products.length === 0) return null;
          const style = SHOWCASE_STYLES[index % SHOWCASE_STYLES.length];
          return (
            <ProductShowcase
              key={category.id}
              title={category.name}
              subtitle={category.description}
              products={products}
              linkHref={`/medicines?categoryId=${category.id}`}
              className="mt-4"
              barBgColor={style.barBgColor}
              actionButtonClassname={style.actionButtonClassname}
              medicineCardColor={style.medicineCardColor}
            />
          );
        })}

        <ReviewsSection reviews={reviews.data} />
      </main>
    </div>
  );
}
