import ProductEditLoader from "@/components/ProductEditLoader";

export const metadata = { title: "Edit product · IndoSpark Admin" };

export default async function EditProductPage({ params }) {
  const { id } = await params;
  return <ProductEditLoader id={id} />;
}
