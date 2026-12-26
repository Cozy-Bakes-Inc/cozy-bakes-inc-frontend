import "server-only";

import {
  getOrderingAvailability,
  type OrderingAvailability,
} from "@/lib/ordering-availability";

const TIME_ZONE_ENV_KEY = "BUSINESS_TIME_ZONE";

export function getBusinessTimeZone(): string {
  const timeZone = process.env[TIME_ZONE_ENV_KEY]?.trim();

  if (!timeZone) {
    throw new Error(
      `${TIME_ZONE_ENV_KEY} is required. Configure the bakery's IANA timezone (for example, America/Chicago) before deployment.`,
    );
  }

  try {
    new Intl.DateTimeFormat("en-US", { timeZone }).format();
  } catch {
    throw new Error(
      `${TIME_ZONE_ENV_KEY} must be a valid IANA timezone. Received: ${timeZone}`,
    );
  }

  return timeZone;
}

export function getServerOrderingAvailability(
  date = new Date(),
): OrderingAvailability {
  return getOrderingAvailability(date, getBusinessTimeZone());
}
