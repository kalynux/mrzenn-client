'use client';

import { useState, useEffect, useCallback } from 'react';
import ProductCard from './product-card';
import styles from './product-listing.module.css';
import Link from 'next/link';
import { ProductService } from '../services/product.service';
import { ProductType } from '../services/types/products';
import { useLanguage } from '../language-provider';

export default function ProductListing() {
    const { t } = useLanguage();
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
            setError((error as Error).message || 'AN_ERROR_OCCURRED');
        } finally {
            setIsLoading(false);
        }
    }, []);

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
                    {t('products_title')} {products.length ? `(${products.length})` : ''}
                </h1>
                <p className={styles.subtitle}>{t('manage_products_subtitle')}</p>
                {products.length !== 0 && (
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
                        {t('add_product_button')}
                    </Link>
                )}
            </div>
            <hr />

            {isLoading ? (
                <div className={styles.loadingContainer}>
                    <div className={styles.loadingSpinner}></div>
                    <p>{t('loading_products_text')}</p>
                </div>
            ) : error ? (
                <div className={styles.errorContainer}>
                    <p className={styles.errorMessage}>{t(error)}</p>
                    <button className={styles.retryButton} onClick={fetchProducts}>
                        {t('retry')}
                    </button>
                </div>
            ) : (
                <div className={styles.productGrid}>
                    {products.length === 0 ? (
                        <div className={styles.emptyState}>
                            <div className={styles.errorIcon}>🛒</div>
                            <p>{t('no_products_text')}</p>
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
                                {t('add_first_product_button')}
                            </Link>
                        </div>
                    ) : (
                        products.map((product) => (
                            <ProductCard
                                key={product._id}
                                product={product}
                                onDelete={handleDeleteProduct}
                                onUpdate={handleUpdate}
                            />
                        ))
                    )}
                </div>
            )}
        </div>
    );
}
