import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface CartItem {
  productId: string;
  variantId: string;
  variantTitle: string;
  title: string;
  price: number;
  image: string;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  add: (item: CartItem) => void;
  remove: (productId: string, variantKey: string) => void;
  updateQty: (
    productId: string,
    variantKey: string,
    quantity: number,
  ) => void;
  replaceAll: (items: CartItem[]) => void;
  clear: () => void;
}

function itemKey(item: Pick<CartItem, "variantId" | "variantTitle">) {
  return item.variantId || item.variantTitle;
}

export function migrateCartState(
  persisted: unknown,
  version: number,
): Pick<CartState, "items"> {
  const source = persisted as {
    items?: Array<Record<string, unknown>>;
  };
  const items = Array.isArray(source?.items) ? source.items : [];
  return {
    items: items.flatMap((item) => {
      const productId = String(item.productId ?? "");
      const title = String(item.title ?? "");
      const image = String(item.image ?? "");
      if (!productId || !title || !image) return [];
      return [{
        productId,
        variantId: version >= 2
          ? String(item.variantId ?? "")
          : "",
        variantTitle: String(
          item.variantTitle ?? item.variant ?? "Default",
        ),
        title,
        price: Number(item.price ?? 0),
        image,
        quantity: Math.min(
          10,
          Math.max(1, Number(item.quantity ?? item.qty ?? 1)),
        ),
      }];
    }),
  };
}

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      add: (item) => set((state) => {
        const key = itemKey(item);
        const existing = state.items.find(
          (candidate) =>
            candidate.productId === item.productId &&
            itemKey(candidate) === key,
        );
        if (existing) {
          return {
            items: state.items.map((candidate) =>
              candidate.productId === item.productId &&
              itemKey(candidate) === key
                ? {
                    ...candidate,
                    quantity: Math.min(
                      10,
                      candidate.quantity + item.quantity,
                    ),
                  }
                : candidate,
            ),
          };
        }
        return {
          items: [
            ...state.items,
            { ...item, quantity: Math.min(10, item.quantity) },
          ],
        };
      }),
      remove: (productId, variantKey) => set((state) => ({
        items: state.items.filter(
          (item) =>
            !(
              item.productId === productId &&
              itemKey(item) === variantKey
            ),
        ),
      })),
      updateQty: (productId, variantKey, quantity) => set((state) => ({
        items: quantity <= 0
          ? state.items.filter(
              (item) =>
                !(
                  item.productId === productId &&
                  itemKey(item) === variantKey
                ),
            )
          : state.items.map((item) =>
              item.productId === productId &&
              itemKey(item) === variantKey
                ? {
                    ...item,
                    quantity: Math.min(10, quantity),
                  }
                : item,
            ),
      })),
      replaceAll: (items) => set({ items }),
      clear: () => set({ items: [] }),
    }),
    {
      name: "nexus-cart",
      version: 2,
      migrate: migrateCartState,
    },
  ),
);

export function cartCount(items: CartItem[]) {
  return items.reduce((total, item) => total + item.quantity, 0);
}

export function cartTotal(items: CartItem[]) {
  return items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );
}
