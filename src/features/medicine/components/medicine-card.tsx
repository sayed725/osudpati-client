"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { UserRole } from "@/features/auth/schemas/auth.schema";
import { IMedicine } from "@/features/medicine/medicine.type";
import { cn } from "@/lib/utils";
import { useCartStore } from "@/store/cart.store";
import { ShoppingCart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface MedicineCardProps {
  medicine: IMedicine;
  primaryColor?: string; // Dynamic color prop
}

export function MedicineCard({
  medicine,
  primaryColor = "oklch(0.58 0.23 145)",
}: MedicineCardProps) {
  const { user } = useAuth();
  const addItem = useCartStore((state) => state.addItem);

  const canAddToCart = !user || user.role === UserRole.CUSTOMER;
  const isOutOfStock = medicine.stockQuantity <= 0;

  return (
    <Link href={`/medicines/${medicine.slug}`} className="block h-full">
      <Card
        style={{ "--brand-primary": primaryColor } as React.CSSProperties}
        className="group relative h-full flex flex-col gap-0 py-0 border-slate-100 bg-white rounded-xl hover:border-(--brand-primary) hover:shadow-lg hover:shadow-(--brand-primary)/10 transition-all duration-300 overflow-hidden"
      >
        {/* Full-Width Compact Image Section */}
        <div className="relative h-36 sm:h-40 w-full overflow-hidden bg-slate-50">
          <Image
            src={medicine.image || "/placeholder-medicine.png"}
            alt={medicine.brandName}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />

          <div className="absolute top-2 left-2 flex items-center gap-1.5">
            {medicine.dosageForm && (
              <Badge
                variant="secondary"
                className="bg-white/90 backdrop-blur-sm px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-slate-600 border-none shadow-xs"
              >
                {medicine.dosageForm}
              </Badge>
            )}
          </div>

          {!isOutOfStock && (
            <div className="absolute top-2 right-2">
              <span
                className={cn(
                  "inline-flex items-center gap-1 rounded-full bg-white/90 backdrop-blur-sm px-2 py-0.5 text-[10px] font-semibold shadow-xs",
                  medicine.stockQuantity < 10
                    ? "text-amber-600"
                    : "text-slate-600",
                )}
              >
                <span
                  style={
                    medicine.stockQuantity < 10
                      ? undefined
                      : { backgroundColor: "var(--brand-primary)" }
                  }
                  className={cn(
                    "h-1.5 w-1.5 rounded-full",
                    medicine.stockQuantity < 10
                      ? "bg-amber-400 animate-pulse"
                      : "",
                  )}
                />
                {medicine.stockQuantity < 10
                  ? `${medicine.stockQuantity} left`
                  : "In Stock"}
              </span>
            </div>
          )}

          {isOutOfStock && (
            <div className="absolute inset-0 bg-slate-900/20 backdrop-blur-[1px] flex items-center justify-center z-10">
              <Badge className="bg-rose-500 hover:bg-rose-500 text-white border-none shadow-lg">
                Out of Stock
              </Badge>
            </div>
          )}
        </div>

        {/* Compact Content Section */}
        <CardContent className="flex flex-col flex-1 px-3.5 py-3">
          <div className="space-y-0.5 mb-2">
            <p className="text-[11px] font-semibold text-(--brand-primary) line-clamp-1">
              {medicine.manufacturer}
            </p>
            <h3 className="font-bold text-slate-800 text-[15px] leading-snug group-hover:text-(--brand-primary) transition-colors line-clamp-1">
              {medicine.brandName}
            </h3>
            <p className="text-xs italic text-slate-400 line-clamp-1">
              {medicine.genericName} • {medicine.strength}
            </p>
          </div>

          <div className="mt-auto pt-2.5 flex items-center justify-between border-t border-slate-100">
            <div className="flex items-baseline gap-1">
              <span className="text-lg font-extrabold text-slate-900 leading-none">
                ৳{medicine.price}
              </span>
              <span className="text-[10px] text-slate-400 font-medium uppercase tracking-tight">
                / {medicine.unit || "Pack"}
              </span>
            </div>

            {canAddToCart && !isOutOfStock && (
              <Button
                size="icon"
                style={{ backgroundColor: "var(--brand-primary)" }}
                className="h-8 w-8 rounded-full hover:opacity-90 shadow-xs transition-all active:scale-95"
                onClick={(e) => {
                  e.preventDefault(); // Safety
                  e.stopPropagation(); // CRITICAL: Stops Link navigation
                  addItem(medicine);
                }}
              >
                <ShoppingCart className="h-3.5 w-3.5 text-white" />
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
