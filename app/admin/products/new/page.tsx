import ProductForm  from "@/app/components/admin/ProductForm";


export default function NewProductPage() {
    return (
      <>
       <h1 className="mb-6 font-serif text-2xl sm:text-3xl">Add product</h1>
       <ProductForm />
      </>
    );
}