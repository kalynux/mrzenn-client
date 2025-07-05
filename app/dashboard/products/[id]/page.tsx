'use client';

import { useState, useEffect, useCallback } from 'react';
import { useParams } from 'next/navigation';
// import ProductDetails from "@/components/products/product-details/product-details"
import styles from './product-page.module.css';
import ProductDetails from '@/app/components/products/product-details/product-details';
import { ProductType } from '@/app/components/services/types/products';
import { ProductService } from '@/app/components/services/product.service';
import { useLanguage } from '@/app/components/language-provider';

export default function ProductPage() {
    const params = useParams();
    const { t } = useLanguage();
    const productId = params.id as string;

    const [product, setProduct] = useState<ProductType | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchProductDetails = useCallback(async () => {
        setError(null);
        try {
            if (!productId) throw new Error('failed_to_get_product_id');
            const productService = new ProductService();
            const productData = await productService.getProductById(productId);
            setProduct(productData);
        } catch (error) {
            setError((error as Error).message || 'AN_ERROR_OCCURRED');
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
                <p>{t('loading_product_details')}...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className={styles.errorContainer}>
                <p className={styles.errorMessage}>{t(error)}</p>
                <button className={styles.retryButton} onClick={fetchProductDetails}>
                    {t('retry_button')}
                </button>
            </div>
        );
    }

    if (!product) {
        return (
            <div className={styles.errorContainer}>
                <p className={styles.errorMessage}>{t('product_not_found')}</p>
                <button className={styles.backButton} onClick={() => window.history.back()}>
                    {t('back_to_products_button')}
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
