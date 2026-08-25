export type CustomerTier = "standard" | "silver" | "gold" | "platinum";
export type PaymentStatus = "paid" | "pending" | "failed";
export type OrderAction = "standard" | "priority" | "hold" | "manual-review";

export type Order = {
  id: string;
  totalMinor: number;
  customerTier: CustomerTier;
  paymentStatus: PaymentStatus;
  paymentRetryCount: number;
};

export type OrderDecision = {
  orderId: string;
  action: OrderAction;
  reasonCode: string;
  requiresHumanReview: boolean;
};

export function decideOrderAction(order: Order): OrderDecision {
  if (!Number.isInteger(order.totalMinor) || order.totalMinor < 0) {
    throw new RangeError("totalMinor must be a non-negative integer");
  }

  if (!Number.isInteger(order.paymentRetryCount) || order.paymentRetryCount < 0) {
    throw new RangeError("paymentRetryCount must be a non-negative integer");
  }

  if (order.paymentStatus !== "paid") {
    return {
      orderId: order.id,
      action: "hold",
      reasonCode: "PAYMENT_NOT_SETTLED",
      requiresHumanReview: false,
    };
  }

  if (order.paymentRetryCount >= 2) {
    return {
      orderId: order.id,
      action: "manual-review",
      reasonCode: "PAYMENT_RETRY_LIMIT",
      requiresHumanReview: true,
    };
  }

  const loyaltyTier = order.customerTier === "gold" || order.customerTier === "platinum";
  if (loyaltyTier && order.totalMinor >= 50000) {
    return {
      orderId: order.id,
      action: "priority",
      reasonCode: "LOYALTY_PRIORITY",
      requiresHumanReview: false,
    };
  }

  return {
    orderId: order.id,
    action: "standard",
    reasonCode: "STANDARD_FULFILMENT",
    requiresHumanReview: false,
  };
}
