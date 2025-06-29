'use client';

import { useState, useEffect, useCallback } from 'react';
import ProductCard from './product-card';
import styles from './product-listing.module.css';
import Link from 'next/link';
import { ProductService } from '../services/product.service';
import { ProductType, UpdateProductType } from '../services/types/products';

// Define the product data structure
// export interface ProductType {
//     id: string;
//     product_code: string;
//     name: string;
//     price: number;
//     image: string;
//     isAvailable: boolean;
//     hasDeliveryFee: boolean;
//     country: string;
//     region: string[];
//     description?: string;
// }

export default function ProductListing() {
    const [products, setProducts] = useState<ProductType[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const fetchProducts = useCallback(async () => {
        setError(null);
        try {
            const productService = new ProductService();
            const data = await productService.getMyProduct();
            setProducts(data || []);
        } catch (error) {
            setError(
                (error as Error).message || 'Failed to load products. Please try again later.'
            );
        } finally {
            setIsLoading(false);
        }
    }, []);

    // Handle product status toggle (activate/deactivate)

    const handleUpdate = async (productId: string, data: { [key: string]: string | boolean }) => {
        setProducts((prevProducts) =>
            prevProducts.map((product) =>
                product._id === productId ? { ...product, ...data } : product
            )
        );
    };

    // Handle product deletion
    const handleDeleteProduct = (productId: string) => {
        setProducts((prevProducts) => prevProducts.filter((product) => product._id !== productId));
    };

    // Fetch products on component mount
    useEffect(() => {
        fetchProducts();
    }, [fetchProducts]);

    return (
        <div className={styles.productListing}>
            <div className={styles.header}>
                <h1 className={styles.title}>
                    Products {products.length ? `(${products.length})` : ''}
                </h1>
                <p className={styles.subtitle}>Manage your product listings</p>
                <Link href="/dashboard/products/add" className={styles.addButton}>
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                            d="M12 5v14M5 12h14"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                    Add New Product
                </Link>
            </div>

            {isLoading ? (
                <div className={styles.loadingContainer}>
                    <div className={styles.loadingSpinner}></div>
                    <p>Loading products...</p>
                </div>
            ) : error ? (
                <div className={styles.errorContainer}>
                    <p className={styles.errorMessage}>{error}</p>
                    <button className={styles.retryButton} onClick={fetchProducts}>
                        Retry
                    </button>
                </div>
            ) : (
                <div className={styles.productGrid}>
                    {products.length === 0 ? (
                        <div className={styles.emptyState}>
                            <p>No products found</p>
                            <Link href="/dashboard/products/add" className={styles.addButton}>
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        d="M12 5v14M5 12h14"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                                Add Your First Product
                            </Link>
                        </div>
                    ) : (
                        products.map((product) => (
                            <ProductCard
                                key={product._id}
                                product={product}
                                // onToggleStatus={() => handleToggleStatus(product._id)}
                                // onToggleDeliveryFee={() => handleToggleDeliveryFee(product._id)}
                                onDelete={handleDeleteProduct}
                                onUpdate={handleUpdate}
                                // updating={updating}
                                // updateError={updateError}
                            />
                        ))
                    )}
                </div>
            )}
        </div>
    );
}
