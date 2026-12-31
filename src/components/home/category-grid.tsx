"use client";

import { Button } from "@/components/ui/button";
import { ICategory } from "@/features/medicine/medicine.type";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

export function CategoryGrid({ categories }: { categories: ICategory[] }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollButtons = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener("resize", updateScrollButtons);
    return () => window.removeEventListener("resize", updateScrollButtons);
  }, [categories, updateScrollButtons]);

  const scrollByDirection = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const distance = Math.max(el.clientWidth * 0.8, 240);
    el.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

  return (
    <section className="py-8 bg-white">
      <div>
        {/* Header Section */}
        <div className="flex items-end justify-between gap-4 mb-5">
          <div className="space-y-1">
            <h2 className="text-2xl md:text-3xl font-semibold text-slate-900 tracking-tight">
              Browse by Category
            </h2>
            <p className="text-lg font-medium text-slate-600">
              Find exactly what you need from our verified health essentials.
            </p>
          </div>

          {/* Slider Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => scrollByDirection("left")}
              disabled={!canScrollLeft}
              aria-label="Previous categories"
              className="h-9 w-9 rounded-full border-slate-200 hover:border-primary hover:text-primary disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => scrollByDirection("right")}
              disabled={!canScrollRight}
              aria-label="Next categories"
              className="h-9 w-9 rounded-full border-slate-200 hover:border-primary hover:text-primary disabled:opacity-40"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Horizontal Slider */}
        <div
          ref={scrollRef}
          onScroll={updateScrollButtons}
          className="flex gap-3 md:gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {categories.map((category) => {
            const itemCount = category._count?.medicines ?? 0;
            return (
              <Link
                key={category.id}
                href={`/medicines?categoryId=${category.id}`}
                className="group block shrink-0 snap-start w-[calc((100%-0.75rem)/2)] sm:w-[calc((100%-1.5rem)/3)] md:w-[calc((100%-3rem)/4)] lg:w-[calc((100%-5rem)/6)]"
              >
                <div className="relative h-28 md:h-32 w-full rounded-xl overflow-hidden border border-slate-200/70 bg-gradient-to-br from-emerald-900 to-emerald-700 shadow-xs hover:shadow-lg hover:shadow-primary/15 transition-all duration-300">
                  {/* Full-bleed background image */}
                  {category.image ? (
                    <Image
                      src={category.image}
                      alt={category.name}
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 17vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src =
                          "https://www.svgrepo.com/show/475127/healthcare.svg";
                      }}
                    />
                  ) : null}

                  {/* Gradient overlay for readable text */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/10 group-hover:from-black/85 transition-colors duration-300" />

                  {/* Text overlay */}
                  <div className="absolute inset-0 flex flex-col justify-end p-3 text-left">
                    <span className="block text-sm md:text-base font-semibold text-white leading-tight line-clamp-1 drop-shadow-xs">
                      {category.name}
                    </span>
                    <span className="text-xs font-medium text-white/85 mt-0.5">
                      {itemCount} {itemCount === 1 ? "item" : "items"}
                    </span>
                  </div>

                  {/* Subtle bottom hover accent */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
