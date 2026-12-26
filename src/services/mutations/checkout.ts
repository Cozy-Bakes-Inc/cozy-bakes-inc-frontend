"use server";

import {
  CheckoutApiResponse,
  DeliveryFeePayload,
  ShippingFeeApiResponse,
} from "@/interfaces";
import { CheckoutSchemaValues } from "@/schemas";
import { safeApi } from "..";
import { getServerOrderingAvailability } from "@/lib/ordering-availability.server";
import { ORDERING_CLOSED_MESSAGE } from "@/lib/ordering-availability";
import type { ApiResult } from "@/types";

export const listDeliveryFee = async (payload: DeliveryFeePayload) =>
  await safeApi<ShippingFeeApiResponse>("POST", "/delivery-fee/list", payload);

export const checkoutAPI = async (
  payload: CheckoutSchemaValues,
): Promise<ApiResult<CheckoutApiResponse>> => {
  if (!getServerOrderingAvailability().isOpen) {
    return {
      ok: false,
      status: 403,
      message: ORDERING_CLOSED_MESSAGE,
    };
  }

  return await safeApi<CheckoutApiResponse>("POST", "/cart/checkout", payload);
};
