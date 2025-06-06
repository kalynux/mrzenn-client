'use client';

import { useState, useEffect, useCallback } from 'react';
import { useParams } from 'next/navigation';
// import ProductDetails from "@/components/products/product-details/product-details"
import styles from './product-page.module.css';
import ProductDetails from '@/app/components/products/product-details/product-details';
import { ProductType } from '@/app/components/services/types/products';
import { ProductService } from '@/app/components/services/product.service';

export default function ProductPage() {
    const params = useParams();
    const productId = params.id as string;

    const [product, setProduct] = useState<ProductType | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchProductDetails = useCallback(async () => {
        setError(null);
        try {
            if (!productId)
                throw new Error(
                    'Failed to get the product ID. Please make sure the url is correct and try again'
                );
            const productService = new ProductService();
            const productData = await productService.getProductById(productId);
            setProduct(productData);
        } catch (error) {
            setError(
                (error as Error).message ||
                    'Failed to load product details. Please try again later.'
            );
        } finally {
            setIsLoading(false);
        }
    }, [productId]);

    useEffect(() => {
        fetchProductDetails();
    }, [fetchProductDetails]);

    if (isLoading) {
        return (
            <div className={styles.loadingContainer}>
                <div className={styles.loadingSpinner}></div>
                <p>Loading product details...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className={styles.errorContainer}>
                <p className={styles.errorMessage}>{error}</p>
                <button className={styles.retryButton} onClick={fetchProductDetails}>
                    Retry
                </button>
            </div>
        );
    }

    if (!product) {
        return (
            <div className={styles.errorContainer}>
                <p className={styles.errorMessage}>Product not found</p>
                <button className={styles.backButton} onClick={() => window.history.back()}>
                    Back to Products
                </button>
            </div>
        );
    }

    return (
        <div className={styles.productPage}>
            <ProductDetails product={product} />
        </div>
    );
}
