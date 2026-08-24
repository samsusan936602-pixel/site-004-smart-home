"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import type {
  CreateOrderInput,
  Order,
  OrderRepository,
  PaymentAdapter,
  PaymentCapabilities,
} from "@/lib/commerce/types";
import type { CommerceMode } from "@/lib/commerce/config";
import { createLocalOrderRepository } from "@/lib/orders/local-repository";
import { createLocalPaymentAdapter } from "@/lib/payments/local-adapter";

interface OrderContextValue {
  capabilities: PaymentCapabilities | null;
  revision: number;
  createOrder(input: CreateOrderInput): Promise<Order>;
  getOrder(id: string, accessToken: string): Promise<Order | null>;
  listOrders(userId: string): Promise<Order[]>;
}

const OrderContext = createContext<OrderContextValue | null>(null);

export function OrderProvider({
  children,
  mode,
}: {
  children: React.ReactNode;
  mode: CommerceMode;
}) {
  const repositoryRef = useRef<OrderRepository | null>(null);
  const paymentRef = useRef<PaymentAdapter | null>(null);
  const [capabilities, setCapabilities] =
    useState<PaymentCapabilities | null>(null);
  const [revision, setRevision] = useState(0);

  const getServices = useCallback(() => {
    if (!repositoryRef.current) {
      repositoryRef.current = createLocalOrderRepository(
        window.localStorage,
      );
    }
    if (!paymentRef.current) {
      paymentRef.current = createLocalPaymentAdapter(mode);
    }
    return {
      repository: repositoryRef.current,
      payment: paymentRef.current,
    };
  }, [mode]);

  useEffect(() => {
    let active = true;
    getServices().payment.getCapabilities().then((next) => {
      if (active) setCapabilities(next);
    });
    return () => {
      active = false;
    };
  }, [getServices]);

  const createOrder = useCallback(async (input: CreateOrderInput) => {
    const { repository, payment } = getServices();
    const available = await payment.getCapabilities();
    if (!available.configured) {
      throw new Error("Checkout is temporarily unavailable.");
    }
    const order = await repository.create(input);
    await payment.start(order);
    setRevision((current) => current + 1);
    return order;
  }, [getServices]);

  const getOrder = useCallback(
    (id: string, accessToken: string) =>
      getServices().repository.getById(id, accessToken),
    [getServices],
  );

  const listOrders = useCallback(
    (userId: string) =>
      getServices().repository.listByUser(userId),
    [getServices],
  );

  return (
    <OrderContext.Provider
      value={{
        capabilities,
        revision,
        createOrder,
        getOrder,
        listOrders,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}

export function useOrders() {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error("useOrders must be used within OrderProvider");
  }
  return context;
}
