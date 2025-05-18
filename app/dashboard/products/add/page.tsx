import AddProductForm from '@/app/components/products/add-product-form';

export const metadata = {
    title: 'Add Product - MzZenn Bot Dashboard',
    description: 'Add a new product to your inventory',
};

export default function AddProductPage() {
    return (
        <div className="container">
            <AddProductForm />
        </div>
    );
}
