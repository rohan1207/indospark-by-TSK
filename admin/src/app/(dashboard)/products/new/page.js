import ProductForm from "@/components/ProductForm";

export const metadata = { title: "Add product · IndoSpark Admin" };

export default function NewProductPage() {
  return <ProductForm mode="create" />;
}
