import type {
  CreateOrderInput,
  Order,
  OrderRepository,
} from "@/lib/commerce/types";
import { storedOrdersSchema } from "@/lib/commerce/schemas";

const STORAGE_KEY = "nexus-orders";

interface OrderState {
  version: 1;
  orders: Order[];
}

export function createLocalOrderRepository(
  storage: Storage,
): OrderRepository {
  function read(): OrderState {
    try {
      const raw = storage.getItem(STORAGE_KEY);
      if (!raw) return { version: 1, orders: [] };
      const parsed = storedOrdersSchema.safeParse(JSON.parse(raw));
      if (parsed.success) return parsed.data;
      storage.removeItem(STORAGE_KEY);
      return { version: 1, orders: [] };
    } catch {
      try {
        storage.removeItem(STORAGE_KEY);
      } catch {
        // Return a safe empty state if storage is inaccessible.
      }
      return { version: 1, orders: [] };
    }
  }

  function write(state: OrderState) {
    storage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  return {
    async create(input: CreateOrderInput) {
      const order: Order = {
        id: crypto.randomUUID(),
        accessToken: crypto.randomUUID(),
        userId: input.userId,
        status: "awaiting_payment",
        contact: { ...input.contact },
        shippingAddress: { ...input.shippingAddress },
        shippingMethod: input.quote.shippingMethod,
        lines: input.quote.lines.map((line) => ({ ...line })),
        subtotal: input.quote.subtotal,
        shipping: input.quote.shipping,
        tax: null,
        totalBeforeTax: input.quote.totalBeforeTax,
        paymentReference: null,
        createdAt: new Date().toISOString(),
      };
      const state = read();
      write({
        version: 1,
        orders: [...state.orders, order],
      });
      return order;
    },

    async getById(id: string, accessToken: string) {
      return read().orders.find(
        (order) =>
          order.id === id &&
          order.accessToken === accessToken,
      ) || null;
    },

    async listByUser(userId: string) {
      return read().orders
        .filter((order) => order.userId === userId)
        .sort((left, right) =>
          right.createdAt.localeCompare(left.createdAt),
        );
    },
  };
}
