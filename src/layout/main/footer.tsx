"use client";

import { Facebook, Instagram, Phone, Mail, ChevronsRight } from "lucide-react";
import { Image } from "@/components/ui/app-image";
import Link from "next/link";
import type { SVGProps } from "react";
import { Button } from "@/components/ui/button";
import { Shimmer } from "@/components/ui/shimmer";
import { useContact, useUpcomingMarkets } from "@/hooks";
import { formatMarketSchedule } from "@/lib/utils/market-date";

const links = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Our Menu" },
  { href: "/categories", label: "Our Categories" },
  { href: "/story", label: "Our Story" },
  { href: "/contact", label: "Contact us" },
];

function TikTokIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M14.25 3c.2 1.72 1.16 3.27 2.58 4.18.97.62 2.1.96 3.24.98v3.17a8.77 8.77 0 0 1-4.16-1.07v5.95a6.21 6.21 0 1 1-6.22-6.21c.33 0 .66.03.98.08v3.22a3.08 3.08 0 1 0 2.48 3.02V3h3.1Z" />
    </svg>
  );
}

function MarketDaysShimmer() {
  return (
    <>
      {Array.from({ length: 2 }).map((_, index) => (
        <div key={index} className="space-y-2">
          <Shimmer className="h-4 w-32 rounded-md bg-white/20" />
          <Shimmer className="h-4 w-44 rounded-md bg-white/20" />
        </div>
      ))}
    </>
  );
}

export default function Footer() {
  const { data, isLoading, isError } = useUpcomingMarkets();
  const { data: contactData, isLoading: contactLoading } = useContact();
  const markets = data?.data ?? [];
  const contactSection = contactData?.data?.contact_section;
  const phoneNumber = contactSection?.phone_number ?? "";
  const contactEmail = contactSection?.contact_email ?? "";
  const phoneHref = phoneNumber ? `tel:${phoneNumber.replace(/\D/g, "")}` : "";
  const emailHref = contactEmail ? `mailto:${contactEmail}` : "";

  return (
    <footer className="relative overflow-hidden">
      <Image
        src="/images/footer.png"
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-linear-to-br from-chocolate/80 to-chocolate/70" />
      <div className="absolute inset-0 bg-chocolate/90" />
      <div className="relative mx-auto max-w-7xl px-5 py-12 text-white sm:px-10 sm:py-16">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <div className="relative h-12 w-12 rounded-full overflow-hidden bg-background/90 ring-2 ring-primary/40">
              <Image src="/images/logo.png" alt="logo" fill />
            </div>
            <div>
              <p className="text-sm uppercase tracking-wide text-white/70">
                Cozy Bakes Inc.
              </p>
              <p className="text-xs text-white/55">Crafted with love.</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button
              asChild
              size="icon"
              variant="ghost"
              className="h-10 w-10 rounded-md bg-background/10 text-white/80 ring-1 ring-white/10 hover:bg-primary hover:text-white"
            >
              <a
                href="https://www.facebook.com/share/1D1wAyKCKV/?mibextid=wwXIfr"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Cozy Bakes Inc. on Facebook"
              >
                <Facebook className="h-4 w-4" />
              </a>
            </Button>
            <Button
              asChild
              size="icon"
              className="h-10 w-10 rounded-md bg-primary text-white shadow-sm hover:bg-primary/90"
            >
              <a
                href="https://www.tiktok.com/@cozybakesinc?_r=1&_t=ZS-95gOMNgVwG5"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Cozy Bakes Inc. on TikTok"
              >
                <TikTokIcon className="h-4 w-4" />
              </a>
            </Button>
            <Button
              asChild
              size="icon"
              variant="ghost"
              className="h-10 w-10 rounded-md bg-background/10 text-white/80 ring-1 ring-white/10 hover:bg-primary hover:text-white"
            >
              <a
                href="https://www.instagram.com/cozybakesinc?igsh=ZTR3bHFxZWlycHJ5"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Cozy Bakes Inc. on Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>

        <div className="my-8 h-px bg-background/15" />

        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <h3 className="text-xl font-semibold text-primary">
              Cozy Bakes Inc.
            </h3>
            <p className="mt-3 text-sm text-white/70">By Marwa</p>
            <p className="mt-2 text-sm text-white/70">
              Handcrafted with love, baked to perfection. Experience the warmth
              of artisan baking since 2024.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-primary">Quick Links</h4>
            <ul className="mt-3 space-y-2 text-sm text-white/70">
              {links.map((item) => (
                <li key={item.href} className="flex items-center gap-2">
                  <ChevronsRight />
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-primary">Market Days</h4>
            <div className="mt-3 space-y-4 text-sm text-white/70">
              {isLoading ? (
                <MarketDaysShimmer />
              ) : markets.length === 0 ? (
                <div className="max-w-60 space-y-2">
                  <p className="leading-relaxed">
                    {isError
                      ? "We couldn’t load our market dates. Please check back later."
                      : "No market dates yet. Check back soon to see where we’ll be baking next!"}
                  </p>
                  <Link
                    href="/online-ordering"
                    className="inline-flex items-center gap-1 font-medium text-white hover:text-primary"
                  >
                    Browse this week’s menu
                    <ChevronsRight aria-hidden size={18} />
                  </Link>
                </div>
              ) : (
                markets.map((market) => (
                  <div key={market.market_name}>
                    <p className="font-semibold text-white">
                      {market.market_name}
                    </p>
                    <p className="mt-1">
                      {formatMarketSchedule({
                        day: market.day,
                        date: market.date,
                        endDate: market.end_date,
                        time: market.time,
                        endTime: market.end_time,
                      })}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-primary">Get in Touch</h4>
            <div className="mt-3 space-y-3 text-sm text-white/70">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-background/16 flex items-center justify-center rounded-full overflow-hidden">
                  <Phone className="h-4 w-4 shrink-0" />
                </div>
                {contactLoading ? (
                  <Shimmer className="h-4 w-32 rounded-md bg-white/20" />
                ) : phoneHref ? (
                  <a
                    href={phoneHref}
                    className="transition-colors hover:text-white"
                    aria-label={`Call Cozy Bakes Inc. at ${phoneNumber}`}
                  >
                    {phoneNumber}
                  </a>
                ) : null}
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-background/16 flex items-center justify-center rounded-full overflow-hidden">
                  <Mail className="h-4 w-4 shrink-0" />
                </div>
                {contactLoading ? (
                  <Shimmer className="h-4 w-44 rounded-md bg-white/20" />
                ) : emailHref ? (
                  <a
                    href={emailHref}
                    className="transition-colors hover:text-white"
                    aria-label={`Email Cozy Bakes Inc. at ${contactEmail}`}
                  >
                    {contactEmail}
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-6 text-xs text-white/60 sm:flex-row">
          <p>
            © 2026 Cozy Bakes Inc. All rights reserved. Made with love by Marwa.
          </p>
          <div className="flex gap-4">
            <Link
              href="/privacy-policy"
              className="cursor-pointer transition-colors hover:text-white hover:underline"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-of-service"
              className="cursor-pointer transition-colors hover:text-white hover:underline"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

