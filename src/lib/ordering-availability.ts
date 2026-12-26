export const ORDERING_OPEN_ANNOUNCEMENT =
  "Online ordering is open! Order Sunday through Tuesday for Saturday pickup.";

export const ORDERING_CLOSED_ANNOUNCEMENT =
  "Online ordering is closed. Order Sunday through Tuesday for Saturday pickup.";

export const ORDERING_CLOSED_MESSAGE =
  "Our ovens are taking a little break! Online ordering reopens on Sunday for pickup the following Saturday. Feel free to explore our menu until then.";

export type OrderingAvailability = {
  isOpen: boolean;
  announcement: string;
  message: string | null;
};

const OPEN_WEEKDAYS = new Set(["Sun", "Mon", "Tue"]);

/** Sunday 00:00 through Wednesday 00:00 in the bakery's timezone. */
export function getOrderingAvailability(
  date: Date,
  businessTimeZone: string,
): OrderingAvailability {
  const weekday = new Intl.DateTimeFormat("en-US", {
    timeZone: businessTimeZone,
    weekday: "short",
  }).format(date);
  const isOpen = OPEN_WEEKDAYS.has(weekday);

  return {
    isOpen,
    announcement: isOpen
      ? ORDERING_OPEN_ANNOUNCEMENT
      : ORDERING_CLOSED_ANNOUNCEMENT,
    message: isOpen ? null : ORDERING_CLOSED_MESSAGE,
  };
}
