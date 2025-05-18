'use client';

import { useState, useEffect } from 'react';
import ProductCard from './product-card';
import styles from './product-listing.module.css';
import Link from 'next/link';

// Define the product data structure
export interface Product {
    id: string;
    product_code: string;
    name: string;
    price: number;
    image: string;
    isAvailable: boolean;
    hasDeliveryFee: boolean;
    country: string;
    region: string[];
    description?: string;
}

export default function ProductListing() {
    const [products, setProducts] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Fetch products on component mount
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                // In a real app, this would be an API call
                // For demo purposes, we'll simulate a delay and return mock data
                await new Promise((resolve) => setTimeout(resolve, 1000));

                const mockProducts: Product[] = [
                    {
                        id: '1',
                        product_code: 'SHIRT-001',
                        name: 'Premium Cotton T-Shirt',
                        price: 19.99,
                        image: '/placeholder.svg?height=300&width=300',
                        isAvailable: true,
                        hasDeliveryFee: true,
                        country: 'United States',
                        region: ['New York', 'California', 'Texas'],
                        description:
                            'High-quality cotton t-shirt available in multiple colors and sizes.',
                    },
                    {
                        id: '2',
                        product_code: 'JEANS-002',
                        name: 'Slim Fit Jeans',
                        price: 49.99,
                        image: '/placeholder.svg?height=300&width=300',
                        isAvailable: true,
                        hasDeliveryFee: false,
                        country: 'Canada',
                        region: ['Ontario', 'Quebec', 'British Columbia'],
                        description:
                            'Comfortable slim fit jeans with stretch fabric for maximum comfort.',
                    },
                    {
                        id: '3',
                        product_code: 'SHOES-003',
                        name: 'Running Shoes',
                        price: 79.99,
                        image: '/placeholder.svg?height=300&width=300',
                        isAvailable: false,
                        hasDeliveryFee: true,
                        country: 'United Kingdom',
                        region: ['London', 'Manchester', 'Birmingham'],
                        description:
                            'Lightweight running shoes with cushioned soles for better performance.',
                    },
                    {
                        id: '4',
                        product_code: 'WATCH-004',
                        name: 'Smart Watch',
                        price: 129.99,
                        image: '/placeholder.svg?height=300&width=300',
                        isAvailable: true,
                        hasDeliveryFee: true,
                        country: 'Australia',
                        region: ['Sydney', 'Melbourne', 'Brisbane'],
                        description:
                            'Feature-rich smart watch with heart rate monitor and GPS tracking.',
                    },
                    {
                        id: '5',
                        product_code: 'BAG-005',
                        name: 'Leather Backpack',
                        price: 89.99,
                        image: '/placeholder.svg?height=300&width=300',
                        isAvailable: true,
                        hasDeliveryFee: false,
                        country: 'Germany',
                        region: ['Berlin', 'Munich', 'Hamburg'],
                        description:
                            'Durable leather backpack with multiple compartments and laptop sleeve.',
                    },
                    {
                        id: '6',
                        product_code: 'PHONE-006',
                        name: 'Smartphone Case',
                        price: 24.99,
                        image: '/placeholder.svg?height=300&width=300',
                        isAvailable: false,
                        hasDeliveryFee: false,
                        country: 'France',
                        region: ['Paris', 'Lyon', 'Marseille'],
                        description:
                            'Protective smartphone case compatible with the latest models.',
                    },
                ];

                setProducts(mockProducts);
                setIsLoading(false);
            } catch (err) {
                console.error('Error fetching products:', err);
                setError('Failed to load products. Please try again later.');
                setIsLoading(false);
            }
        };

        fetchProducts();
    }, []);

    // Handle product status toggle (activate/deactivate)
    const handleToggleStatus = (productId: string) => {
        setProducts((prevProducts) =>
            prevProducts.map((product) =>
                product.id === productId
                    ? { ...product, isAvailable: !product.isAvailable }
                    : product
            )
        );
    };

    // Handle delivery fee toggle
    const handleToggleDeliveryFee = (productId: string) => {
        setProducts((prevProducts) =>
            prevProducts.map((product) =>
                product.id === productId
                    ? { ...product, hasDeliveryFee: !product.hasDeliveryFee }
                    : product
            )
        );
    };

    // Handle product deletion
    const handleDeleteProduct = (productId: string) => {
        // In a real app, you would make an API call to delete the product
        // For demo purposes, we'll just filter it out from the state
        setProducts((prevProducts) => prevProducts.filter((product) => product.id !== productId));
    };

    return (
        <div className={styles.productListing}>
            <div className={styles.header}>
                <h1 className={styles.title}>Products</h1>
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
                    <button className={styles.retryButton} onClick={() => window.location.reload()}>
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
                                key={product.id}
                                product={product}
                                onToggleStatus={() => handleToggleStatus(product.id)}
                                onToggleDeliveryFee={() => handleToggleDeliveryFee(product.id)}
                                onDelete={() => handleDeleteProduct(product.id)}
                            />
                        ))
                    )}
                </div>
            )}
        </div>
    );
}
