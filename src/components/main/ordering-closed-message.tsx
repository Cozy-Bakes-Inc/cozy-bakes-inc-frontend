"use client";

import { CalendarDays } from "lucide-react";
import { useOrderingAvailability } from "@/provider/ordering-availability";

type OrderingClosedMessageProps = { fullPage?: boolean };

export default function OrderingClosedMessage({
  fullPage = false,
}: OrderingClosedMessageProps) {
  const { message } = useOrderingAvailability();
  if (!message) return null;

  return (
    <section
      className={
        fullPage
          ? "grid min-h-[55vh] place-items-center px-4 py-16"
          : "mb-5 rounded-2xl border border-primary/20 bg-bg-creamy p-4 text-center shadow-xs sm:p-5"
      }
      role="status"
    >
      <div
        className={
          fullPage
            ? "w-full max-w-2xl rounded-3xl border border-primary/20 bg-bg-creamy p-8 text-center shadow-sm sm:p-12"
            : ""
        }
      >
        <CalendarDays className="mx-auto mb-3 size-8 text-primary" />
        {fullPage && (
          <h1 className="text-2xl font-semibold text-dark sm:text-4xl">
            Online ordering is currently closed
          </h1>
        )}
        <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-gray sm:text-base">
          {message}
        </p>
      </div>
    </section>
  );
}
