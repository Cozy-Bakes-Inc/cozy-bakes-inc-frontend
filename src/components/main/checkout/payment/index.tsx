"use client";

import { getCheckoutUrlWithFulfillmentType } from "@/lib/utils/checkout";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useCartStore } from "@/store/cart-store";
import { useCartProductImages } from "@/hooks/use-cart-product-images";

import CheckoutCartSummary from "./checkout-cart-summary";
import CheckoutHero from "./checkout-breadcrumb";
import OrderDetailsList from "./order-details-list";
import PaymentCashOptions from "./payment-cash-options";
import PaymentChannelTabs from "./payment-channel-tabs";
import PaymentMethodOptions from "./payment-method-options";
import PaymentSelectionEmptyState from "./payment-selection-empty-state";
import ReceiverDetailsForm from "./receiver-details-form";
import ShippingLocationCard from "./shipping-location-card";
import {
  OrderLineItem,
  PaymentCardMethod,
  PaymentCashMethod,
  PaymentChannel,
} from "./types";
import { useOrderingAvailability } from "@/provider/ordering-availability";
import OrderingClosedMessage from "@/components/main/ordering-closed-message";

export default function CheckoutPaymentPage() {
  const orderingAvailability = useOrderingAvailability();
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  useCartProductImages();
  const cartItems = useCartStore((state) => state.items);
  const [paymentChannel, setPaymentChannel] = useState<PaymentChannel>("card");
  const [selectedMethod, setSelectedMethod] =
    useState<PaymentCardMethod | null>(null);
  const [selectedCashMethod, setSelectedCashMethod] =
    useState<PaymentCashMethod | null>(null);

  const orderItems = useMemo<OrderLineItem[]>(
    () =>
      cartItems.map((item) => ({
        id: item.id,
        title: item.title,
        priceLabel: item.priceLabel,
        price: item.price,
        quantity: item.quantity,
        image: item.image,
        flavors: item.flavors,
        packQuantity: item.packQuantity,
      })),
    [cartItems],
  );

  const isCheckoutEnabled =
    cartItems.length > 0 &&
    (paymentChannel === "card"
      ? Boolean(selectedMethod)
      : Boolean(selectedCashMethod));

  useEffect(() => {
    if (searchParams.get("fulfillment-type") === "delivery") return;
    if (searchParams.get("fulfillment-type") === "pickup") return;

    router.replace(
      getCheckoutUrlWithFulfillmentType(pathname, searchParams, "delivery"),
      { scroll: false },
    );
  }, [pathname, router, searchParams]);

  if (!orderingAvailability.isOpen) {
    return <OrderingClosedMessage fullPage />;
  }

  return (
    <>
      <CheckoutHero />

      <section className="bg-[#f7f7f7] py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-5 sm:px-10">
          <div className="grid gap-6 lg:grid-cols-[1.3fr_0.9fr] lg:items-start">
            <div className="space-y-4">
              <ShippingLocationCard />
              <ReceiverDetailsForm />
              <OrderDetailsList items={orderItems} />

              <PaymentChannelTabs
                value={paymentChannel}
                onChange={(next) => {
                  setPaymentChannel(next);
                  if (next === "cash") setSelectedMethod(null);
                  if (next === "card") setSelectedCashMethod(null);
                }}
              />

              {paymentChannel === "card" && (
                <PaymentMethodOptions
                  selectedMethod={selectedMethod}
                  onSelectMethod={setSelectedMethod}
                />
              )}

              {paymentChannel === "cash" && (
                <PaymentCashOptions
                  selectedMethod={selectedCashMethod}
                  onSelectMethod={setSelectedCashMethod}
                />
              )}

              {paymentChannel === "card" && (
                <PaymentSelectionEmptyState
                  selected={Boolean(selectedMethod)}
                />
              )}
            </div>

            <CheckoutCartSummary
              items={orderItems}
              isCheckoutEnabled={isCheckoutEnabled}
              paymentChannel={paymentChannel}
              selectedMethod={selectedMethod}
              selectedCashMethod={selectedCashMethod}
            />
          </div>
        </div>
      </section>
    </>
  );
}
