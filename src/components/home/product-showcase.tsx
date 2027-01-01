"use client";

import { Button } from "@/components/ui/button";
import { MedicineCard } from "@/features/medicine/components/medicine-card";
import { IMedicine } from "@/features/medicine/medicine.type";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

interface ProductShowcaseProps {
  title: string;
  subtitle?: string;
  products: IMedicine[];
  linkHref?: string;
  linkText?: string;
  barBgColor?: string;
  actionButtonClassname?: string;
  className?: string;
  medicineCardColor?: string;
}

export function ProductShowcase({
  title,
  subtitle,
  products,
  linkHref = "/medicines",
  linkText = "See All",
  barBgColor = "bg-primary",
  actionButtonClassname,
  className,
  medicineCardColor = "oklch(0.58 0.23 145)",
}: ProductShowcaseProps) {
  const isSlider = products.length > 5;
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
    if (!isSlider) return;
    updateScrollButtons();
    window.addEventListener("resize", updateScrollButtons);
    return () => window.removeEventListener("resize", updateScrollButtons);
  }, [isSlider, products, updateScrollButtons]);

  const scrollByDirection = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const distance = Math.max(el.clientWidth * 0.8, 280);
    el.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

  return (
    <section className={cn("py-10", className)}>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-4">
        {/* Title Group */}
        <div className="relative pl-4">
          {/* Medical Accent Bar */}
          <div
            className={`absolute left-0 top-0 bottom-0 w-1 ${barBgColor} rounded-full`}
          />

          <h2 className="text-2xl font-black text-slate-900 sm:text-3xl">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-1.5 text-slate-500 text-sm font-medium uppercase tracking-wider">
              {subtitle}
            </p>
          )}
        </div>

        {/* Controls & Action Button */}
        <div className="flex items-center gap-2.5 shrink-0">
          {isSlider && (
            <div className="flex items-center gap-1.5">
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={() => scrollByDirection("left")}
                disabled={!canScrollLeft}
                aria-label={`Previous ${title}`}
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
                aria-label={`Next ${title}`}
                className="h-9 w-9 rounded-full border-slate-200 hover:border-primary hover:text-primary disabled:opacity-40"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          )}

          <Link
            href={linkHref}
            className={cn(
              "group flex items-center gap-1 text-sm font-bold text-teal-600 hover:text-teal-700 transition-colors bg-teal-50 px-4 py-2 rounded-full w-fit",
              barBgColor,
              actionButtonClassname,
            )}
          >
            {linkText}
            <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>

      {/* Slider when > 5 products, otherwise 5-column grid */}
      {isSlider ? (
        <div
          ref={scrollRef}
          onScroll={updateScrollButtons}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {products.map((product) => (
            <div
              key={`product-showcase-${product.id}`}
              className="shrink-0 snap-start w-[82%] sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-5rem)/5)]"
            >
              <MedicineCard
                medicine={product}
                primaryColor={medicineCardColor}
              />
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {products.map((product) => (
            <MedicineCard
              key={`product-showcase-${product.id}`}
              medicine={product}
              primaryColor={medicineCardColor}
            />
          ))}
        </div>
      )}
    </section>
  );
}
