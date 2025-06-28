import ProductListing from "@/app/components/products/product-listing"

export const metadata = {
  title: "Products - MrZenn Bot Dashboard",
  description: "Manage your product listings",
}

export default function ProductsPage() {
  return (
    <div className="container">
      <ProductListing />
    </div>
  )
}
