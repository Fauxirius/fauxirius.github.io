import assert from "node:assert/strict";
import test from "node:test";
import { decideOrderAction, type Order } from "../src/policy.js";

const order = (overrides: Partial<Order> = {}): Order => ({
  id: "order-1001",
  totalMinor: 24900,
  customerTier: "standard",
  paymentStatus: "paid",
  paymentRetryCount: 0,
  ...overrides,
});

test("routes an ordinary paid order to standard fulfilment", () => {
  assert.deepEqual(decideOrderAction(order()), {
    orderId: "order-1001",
    action: "standard",
    reasonCode: "STANDARD_FULFILMENT",
    requiresHumanReview: false,
  });
});

test("holds an order until payment is settled", () => {
  assert.deepEqual(decideOrderAction(order({ paymentStatus: "pending" })), {
    orderId: "order-1001",
    action: "hold",
    reasonCode: "PAYMENT_NOT_SETTLED",
    requiresHumanReview: false,
  });
});

test("requires manual review after repeated payment retries", () => {
  assert.deepEqual(decideOrderAction(order({ paymentRetryCount: 2 })), {
    orderId: "order-1001",
    action: "manual-review",
    reasonCode: "PAYMENT_RETRY_LIMIT",
    requiresHumanReview: true,
  });
});

test("rejects invalid monetary and retry inputs", () => {
  assert.throws(() => decideOrderAction(order({ totalMinor: -1 })), /totalMinor/);
  assert.throws(() => decideOrderAction(order({ paymentRetryCount: 1.5 })), /paymentRetryCount/);
});
