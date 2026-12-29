import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, LayoutGrid } from "lucide-react";
import { Image } from "@/components/ui/app-image";
import { useAllSubcategories } from "@/hooks/api/categories";
import { cn } from "@/lib/utils";

type FilterProps = {
  value: string;
  onChange: (slug: string) => void;
};

export default function SubcategoryFilter({ value, onChange }: FilterProps) {
  const { data, isPending, isError, refetch, isFetching } = useAllSubcategories();
  const options = [
    { slug: "", title: "All Products", image: "" },
    ...(data?.data.data ?? []),
  ];
  const container = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(1);
  const [first, setFirst] = useState(0);
  const last = Math.max(0, options.length - visible);

  useEffect(() => {
    const wrapper = container.current;
    if (!wrapper) return;
    const observer = new ResizeObserver(([entry]) => {
      const width = entry.contentRect.width;
      // Reserve room for the arrows only when the whole menu won't fit.
      const available = width >= options.length * 168 ? width : width - 88;
      const count = Math.max(1, Math.floor(available / 168));
      setVisible(count);
      setFirst((index) => Math.min(index, Math.max(0, options.length - count)));
    });
    observer.observe(wrapper);
    return () => observer.disconnect();
  }, [options.length]);

  function move(direction: number) {
    const row = rail.current;
    if (!row) return;
    row.scrollBy({ left: direction * (row.clientWidth + 10) / visible });
  }

  return (
    <div ref={container} className="mb-7 flex flex-wrap items-center gap-3 border-b border-secondary/15 pb-4">
      <div
        ref={rail}
        role="group"
        aria-label="Filter by subcategory"
        onScroll={({ currentTarget: row }) =>
          setFirst(Math.round(row.scrollLeft * visible / (row.clientWidth + 10)))
        }
        style={{ gridAutoColumns: `calc((100% + 10px) / ${visible} - 10px)` }}
        className="grid min-w-0 flex-1 snap-x snap-mandatory grid-flow-col gap-[10px] overflow-x-auto overscroll-x-contain py-1 motion-safe:scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {options.map((item) => (
          <button
            key={item.slug}
            type="button"
            aria-pressed={value === item.slug}
            onClick={() => onChange(item.slug)}
            className={cn(
              "flex min-w-0 snap-start cursor-pointer items-center gap-2 rounded-full border py-1.5 pr-3 pl-1.5 text-sm font-semibold shadow-sm transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary",
              value === item.slug
                ? "border-chocolate bg-chocolate text-white"
                : "border-secondary/15 bg-white text-chocolate hover:border-primary hover:bg-amber-50",
            )}
          >
            {item.slug ? (
              <Image
                src={item.image}
                alt=""
                width={36}
                height={36}
                className="size-9 shrink-0 rounded-full object-cover"
              />
            ) : (
              <span className="grid size-9 place-items-center rounded-full bg-amber-100 text-secondary">
                <LayoutGrid aria-hidden size={18} />
              </span>
            )}
            <span className="min-w-0 flex-1 text-left [overflow-wrap:anywhere]">
              {item.title}
            </span>
          </button>
        ))}
        {isPending && [1, 2, 3].map((key) => (
            <span key={key} aria-hidden className="h-12 animate-pulse rounded-full bg-secondary/10" />
        ))}
      </div>
      {last > 0 && (
        <div className="flex gap-1">
          {[-1, 1].map((direction) => {
            const back = direction < 0;
            const Icon = back ? ChevronLeft : ChevronRight;
            return (
              <button
                key={direction}
                type="button"
                aria-label={back ? "Previous subcategories" : "More subcategories"}
                disabled={back ? first === 0 : first >= last}
                onClick={() => move(direction)}
                className="grid size-9 cursor-pointer place-items-center rounded-full border border-secondary/20 bg-white text-secondary enabled:hover:border-primary disabled:cursor-default disabled:opacity-35"
              >
                <Icon aria-hidden size={18} />
              </button>
            );
          })}
        </div>
      )}
      {isError && (
        <button
          type="button"
          onClick={() => refetch()}
          disabled={isFetching}
          className="w-full text-left text-sm text-secondary underline"
        >
          Couldn’t load filters. Try again
        </button>
      )}
    </div>
  );
}
