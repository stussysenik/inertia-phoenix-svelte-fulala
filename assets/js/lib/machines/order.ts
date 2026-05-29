/**
 * Order Lifecycle Machine
 *
 * Models the complete lifecycle of a restaurant order:
 *   idle → pending → confirmed → preparing → ready → delivered
 *
 * Uses XState v5 statechart for:
 * - Visual state debugging via Stately inspector
 * - Impossible-state elimination (can't "deliver" from "idle")
 * - Explicit event-driven transitions
 */
import { setup, assign } from "xstate";

/** Events the order machine responds to */
type OrderEvent =
  | { type: "PLACE" }
  | { type: "CONFIRM" }
  | { type: "START_PREPARING" }
  | { type: "MARK_READY" }
  | { type: "DELIVER" }
  | { type: "CANCEL"; reason: string };

/** Context (extended state) for the order */
interface OrderContext {
  orderId: string | null;
  items: Array<{ name: string; quantity: number; price: number }>;
  cancelReason: string | null;
  timestamps: {
    placed?: number;
    confirmed?: number;
    preparingStarted?: number;
    ready?: number;
    delivered?: number;
    cancelled?: number;
  };
}

export const orderMachine = setup({
  types: {
    context: {} as OrderContext,
    events: {} as OrderEvent,
  },
}).createMachine({
  id: "order",
  initial: "idle",
  context: {
    orderId: null,
    items: [],
    cancelReason: null,
    timestamps: {},
  },
  states: {
    idle: {
      on: {
        PLACE: {
          target: "pending",
          actions: assign({
            timestamps: ({ context }) => ({
              ...context.timestamps,
              placed: Date.now(),
            }),
          }),
        },
      },
    },
    pending: {
      on: {
        CONFIRM: {
          target: "confirmed",
          actions: assign({
            timestamps: ({ context }) => ({
              ...context.timestamps,
              confirmed: Date.now(),
            }),
          }),
        },
        CANCEL: {
          target: "cancelled",
          actions: assign({
            cancelReason: ({ event }) => event.reason,
            timestamps: ({ context }) => ({
              ...context.timestamps,
              cancelled: Date.now(),
            }),
          }),
        },
      },
    },
    confirmed: {
      on: {
        START_PREPARING: {
          target: "preparing",
          actions: assign({
            timestamps: ({ context }) => ({
              ...context.timestamps,
              preparingStarted: Date.now(),
            }),
          }),
        },
        CANCEL: {
          target: "cancelled",
          actions: assign({
            cancelReason: ({ event }) => event.reason,
            timestamps: ({ context }) => ({
              ...context.timestamps,
              cancelled: Date.now(),
            }),
          }),
        },
      },
    },
    preparing: {
      on: {
        MARK_READY: {
          target: "ready",
          actions: assign({
            timestamps: ({ context }) => ({
              ...context.timestamps,
              ready: Date.now(),
            }),
          }),
        },
      },
    },
    ready: {
      on: {
        DELIVER: {
          target: "delivered",
          actions: assign({
            timestamps: ({ context }) => ({
              ...context.timestamps,
              delivered: Date.now(),
            }),
          }),
        },
      },
    },
    delivered: {
      type: "final",
    },
    cancelled: {
      type: "final",
    },
  },
});
