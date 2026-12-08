import OrderDetailView from "@/components/OrderDetailView";

export const metadata = { title: "Order detail · IndoSpark Admin" };

export default async function OrderDetailPage({ params }) {
  const { id } = await params;
  return <OrderDetailView id={id} />;
}
