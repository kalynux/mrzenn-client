'use client';

import { useState, useEffect, useCallback, cache } from 'react';
import ProductSummary from './product-summary';
import OrderForm from './order-form';
import styles from './delivery-form.module.css';
import { ProductType } from '../services/types/products';
import { ProductService } from '../services/product.service';
import { Language } from '@/app/types/language';
import { useLanguage } from '../language-provider';
import { Metadata } from 'next';
import { appInfo } from '@/app/data/appInfo';

interface DeliveryFormProps {
    productId: string;
    initialData: {
        code: string;
        tel: string;
        name: string;
        lang?: Language;
    };
}

const getProduct = cache(async (productId: string) => {
    const productService = new ProductService();
    return await productService.getProductById(productId);
});

export async function generateMetadata({
    productId,
    initialData,
}: DeliveryFormProps): Promise<Metadata> {
    const product = await getProduct(productId);
    const url = new URL(`${appInfo.appLink}/user/delivery/${product._id}`);
    url.searchParams.set('code', product.product_code);
    url.searchParams.set('tel', initialData.tel);
    url.searchParams.set('name', initialData.name || '');
    url.searchParams.set('lang', initialData.lang || '');
    return {
        title: `Order - ${product.name}`,
        description: product.description,
        openGraph: {
            title: product.name,
            description: product.description,
            url: url.toString(),
            type: appInfo.type,
            images: [
                {
                    url: product.image[0],
                    width: 1200,
                    height: 630,
                },
            ],
        },
        twitter: {
            card: 'summary_large_image',
            title: product.name,
            description: product.description,
            images: [product.image[0]],
        },
    };
}

export default function DeliveryForm({ productId, initialData }: DeliveryFormProps) {
    const { setLanguage, language, t } = useLanguage();
    const [product, setProduct] = useState<ProductType | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchProduct = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);

            const productData = await getProduct(productId);

            if (!productData.isActive) throw new Error('PRODUCT_INACTIVE');
            if (!productData.isAvailable) throw new Error('PRODUCT_NOT_AVAILABLE');

            setProduct(productData);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'AN_ERROR_OCCURRED');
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
                <p>{t('loading_product_details')}...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className={styles.errorContainer}>
                <div className={styles.errorIcon}>⚠️</div>
                <h3>{t('error_loading_product_title')}</h3>
                <p>
                    {t('error_loading_product_title')}: {t(error)}
                </p>
                <button onClick={fetchProduct} className={styles.retryButton}>
                    {t('retry')}
                </button>
            </div>
        );
    }

    if (!product) {
        return (
            <div className={styles.errorContainer}>
                <div className={styles.errorIcon}>📦</div>
                <h3>{t('product_not_found_title')}</h3>
                <p>{t('product_not_found_message')}</p>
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
