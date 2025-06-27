'use client';

import { useState, useEffect, useCallback } from 'react';
import ProductSummary from './product-summary';
import OrderForm from './order-form';
import styles from './delivery-form.module.css';
import { ProductType } from '../services/types/products';
import { ProductService } from '../services/product.service';
import { Language } from '@/app/types/language';
import { useLanguage } from '../language-provider';

interface DeliveryFormProps {
    productId: string;
    initialData: {
        code: string;
        tel: string;
        name: string;
        lang?: Language;
    };
}

export default function DeliveryForm({ productId, initialData }: DeliveryFormProps) {
     const { t } = useLanguage();
    const { setLanguage, language } = useLanguage();
    const [product, setProduct] = useState<ProductType | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchProduct = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);

            const productService = new ProductService();
            const productData = await productService.getProductById(productId);
            setProduct(productData);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An error occurred');
        } finally {
            setLoading(false);
        }
    }, [productId]);

    useEffect(() => {
        if (initialData.lang && language !== initialData.lang) {
            setLanguage(initialData.lang);
        }
        fetchProduct();
    }, [fetchProduct, initialData.lang, language, setLanguage]);

    if (loading) {
        return (
            <div className={styles.loadingContainer}>
                <div className={styles.loadingSpinner}></div>
                <p>{t('delivery.loading_product_details')}</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className={styles.errorContainer}>
                <div className={styles.errorIcon}>⚠️</div>
                <h3>{t('delivery.error_loading_product_title')}</h3>
                <p>{error}</p>
                <button onClick={fetchProduct} className={styles.retryButton}>
                    {t('delivery.try_again')}
                </button>
            </div>
        );
    }

    if (!product) {
        return (
            <div className={styles.errorContainer}>
                <div className={styles.errorIcon}>📦</div>
                <h3>{t('delivery.product_not_found_title')}</h3>
                <p>{t('delivery.product_not_found_message')}</p>
            </div>
        );
    }


    return (
        <div className={styles.container}>
            <ProductSummary product={product} />
            <OrderForm product={product} initialData={initialData} />
        </div>
    );
}
