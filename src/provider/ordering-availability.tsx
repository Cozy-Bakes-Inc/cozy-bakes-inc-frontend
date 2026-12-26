"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  getOrderingAvailability,
  type OrderingAvailability,
} from "@/lib/ordering-availability";

const REFRESH_INTERVAL_MS = 1_000;
const OrderingAvailabilityContext = createContext<OrderingAvailability | null>(
  null,
);

type OrderingAvailabilityProviderProps = {
  businessTimeZone: string;
  initialAvailability: OrderingAvailability;
  children: ReactNode;
};

export function OrderingAvailabilityProvider({
  businessTimeZone,
  initialAvailability,
  children,
}: OrderingAvailabilityProviderProps) {
  const [availability, setAvailability] = useState(initialAvailability);

  useEffect(() => {
    const refresh = () => {
      const nextAvailability = getOrderingAvailability(
        new Date(),
        businessTimeZone,
      );
      setAvailability((currentAvailability) =>
        currentAvailability.isOpen === nextAvailability.isOpen
          ? currentAvailability
          : nextAvailability,
      );
    };

    refresh();
    const intervalId = window.setInterval(refresh, REFRESH_INTERVAL_MS);
    return () => window.clearInterval(intervalId);
  }, [businessTimeZone]);

  const value = useMemo(() => availability, [availability]);

  return (
    <OrderingAvailabilityContext.Provider value={value}>
      {children}
    </OrderingAvailabilityContext.Provider>
  );
}

export function useOrderingAvailability(): OrderingAvailability {
  const availability = useContext(OrderingAvailabilityContext);
  if (!availability) {
    throw new Error(
      "useOrderingAvailability must be used within OrderingAvailabilityProvider.",
    );
  }
  return availability;
}
