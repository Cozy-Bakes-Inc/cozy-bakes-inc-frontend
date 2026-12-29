"use client";

import { useState } from "react";
import { CalendarDays } from "lucide-react";
import LoadMoreButton from "@/components/ui/load-more-button";
import SelectionCard from "@/components/ui/selection-card";
import { GridShimmer } from "@/components/ui/shimmer";
import SubcategoryFilter from "./subcategory-filter";
import { useProductsBySubcategory } from "@/hooks/api/categories";
import { useProductsInfinite } from "@/hooks/api/products";
import { useOrderingAvailability } from "@/provider/ordering-availability";

export default function WeeklyProducts() {
  const { isOpen } = useOrderingAvailability();
  const [slug, setSlug] = useState("");
  const allProducts = useProductsInfinite("latest", !slug);
  const filteredProducts = useProductsBySubcategory(slug);
  const {
    data, isPending, isError, refetch, hasNextPage, fetchNextPage,
    isFetching, isFetchingNextPage, isFetchNextPageError,
  } = slug ? filteredProducts : allProducts;
  const products = data?.pages.flatMap((page) => page.data.data) ?? [];

  return (
    <section aria-labelledby="weekly-bakes">
      <div className="mt-10 mb-6 flex flex-wrap items-center justify-between gap-3">
        <h2 id="weekly-bakes" className="text-2xl font-bold text-chocolate">
          Shop the weekly menu
        </h2>
        <p className="flex items-center gap-2 text-sm font-medium text-secondary">
          <CalendarDays aria-hidden size={18} />
          {isOpen ? "Orders open · Saturday pickup" : "Orders reopen on Sunday"}
        </p>
      </div>
      <SubcategoryFilter value={slug} onChange={setSlug} />
      {isPending ? (
        <GridShimmer count={3} cardClassName="bg-background" />
      ) : products.length ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <SelectionCard
              key={product.slug ?? product.id}
              item={{
                ...product,
                id: product.id ?? product.slug,
                actionLabel: isOpen ? "Order now" : "View details",
              }}
            />
          ))}
        </div>
      ) : !isError && (
        <p className="py-12 text-center text-warm-brown">
          {slug
            ? "No products in this subcategory this week. Try another one."
            : "We’re preparing our next menu. Check back soon!"}
        </p>
      )}
      {isError && (
        <p role="alert" className="mt-8 text-center text-secondary">
          {isFetchNextPageError ? "We couldn’t load more bakes." : "We couldn’t load the weekly menu."}
        </p>
      )}
      {(hasNextPage || isError) && (
        <div className="mt-6 flex justify-center">
          <LoadMoreButton
            label="Products"
            loading={isFetchingNextPage}
            retry={isError}
            disabled={isFetching}
            onClick={() =>
              isError && !isFetchNextPageError ? refetch() : fetchNextPage()
            }
          />
        </div>
      )}
    </section>
  );
}
