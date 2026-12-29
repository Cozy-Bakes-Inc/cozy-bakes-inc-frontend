import type { Metadata } from "next";
import Image from "next/image";
import { Wheat } from "lucide-react";
import WeeklyProducts from "./weekly-products";

export const metadata: Metadata = {
  title: "Online Ordering",
  description: "Browse the Cozy Bakes weekly menu and order Sunday through Tuesday for Saturday pickup.",
  alternates: { canonical: "/online-ordering" },
};

export default function OnlineOrderingPage() {
  return (
    <div className="bg-bg-creamy">
      <div className="mx-auto max-w-7xl px-5 pt-6 pb-20 sm:px-10 sm:pt-10">
        <header className="relative isolate overflow-hidden rounded-3xl bg-chocolate text-white">
          <Image
            src="/images/artisan-sourdough.jpg"
            alt=""
            fill
            priority
            sizes="(min-width: 1280px) 1200px, 100vw"
            className="-z-20 object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-chocolate/80 md:bg-transparent md:bg-linear-to-r md:from-chocolate md:via-chocolate/80 md:to-transparent" />
          <div className="px-6 py-10 sm:px-12 sm:py-14">
            <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-amber-200 uppercase">
              <Wheat aria-hidden size={18} /> Online Ordering
            </p>
            <h1 className="mt-4 font-serif text-4xl tracking-tight sm:text-6xl">
              This Week’s Menu
            </h1>
            <p className="mt-4 max-w-md leading-relaxed text-bg-creamy">
              Here’s what we’re baking this week. Choose your favorites
              Sunday through Tuesday and pick them up fresh on Saturday.
            </p>
          </div>
        </header>
        <WeeklyProducts />
      </div>
    </div>
  );
}
