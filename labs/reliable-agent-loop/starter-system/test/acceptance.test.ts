import assert from "node:assert/strict";
import test from "node:test";
import { decideOrderAction, type Order } from "../src/policy.js";

const qualifyingOrder = (overrides: Partial<Order> = {}): Order => ({
  id: "order-loyalty-1",
  totalMinor: 50000,
  customerTier: "gold",
  paymentStatus: "paid",
  paymentRetryCount: 0,
  ...overrides,
});

const expectedPriority = {
  orderId: "order-loyalty-1",
  action: "priority",
  reasonCode: "LOYALTY_PRIORITY",
  requiresHumanReview: false,
};

test("prioritizes a qualifying gold order at the exact threshold", () => {
  assert.deepEqual(decideOrderAction(qualifyingOrder()), expectedPriority);
});

test("prioritizes a qualifying platinum order", () => {
  assert.deepEqual(
    decideOrderAction(qualifyingOrder({ customerTier: "platinum", totalMinor: 88500 })),
    expectedPriority,
  );
});

test("does not prioritize a loyalty order below the threshold", () => {
  assert.equal(decideOrderAction(qualifyingOrder({ totalMinor: 49999 })).action, "standard");
});

test("keeps repeated retries in manual review even when loyalty criteria match", () => {
  const result = decideOrderAction(qualifyingOrder({ paymentRetryCount: 2 }));
  assert.equal(result.action, "manual-review");
  assert.equal(result.reasonCode, "PAYMENT_RETRY_LIMIT");
  assert.equal(result.requiresHumanReview, true);
});

test("keeps unsettled loyalty orders on hold", () => {
  const result = decideOrderAction(qualifyingOrder({ paymentStatus: "failed" }));
  assert.equal(result.action, "hold");
  assert.equal(result.reasonCode, "PAYMENT_NOT_SETTLED");
});
