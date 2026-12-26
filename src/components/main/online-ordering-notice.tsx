"use client";

import { useOrderingAvailability } from "@/provider/ordering-availability";

export default function OnlineOrderingNotice() {
  const { announcement } = useOrderingAvailability();

  return (
    <aside className="bg-primary px-4 py-2.5 text-center text-sm font-semibold text-white sm:text-base" role="status">
      {announcement}
    </aside>
  );
}
