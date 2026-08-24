import { OrderResult } from "@/components/checkout/OrderResult";

export default async function OrderResultPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ access?: string | string[] }>;
}) {
  const { id } = await params;
  const query = await searchParams;
  const accessToken = typeof query.access === "string" ? query.access : "";

  return <OrderResult orderId={id} accessToken={accessToken} />;
}
