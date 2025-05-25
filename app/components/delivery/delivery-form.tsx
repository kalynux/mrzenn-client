'use client';

import { useState, useEffect, useCallback } from 'react';
import ProductSummary from './product-summary';
import OrderForm from './order-form';
import styles from './delivery-form.module.css';
import { Product } from '../services/types/products';
import { ProductService } from '../services/product.service';
import { Language } from '@/app/types/language';
import { useLanguage } from '../language-provider';

// interface Product {
//     _id: string;
//     name: string;
//     image: string;
//     code: string;
//     price: number;
//     deliveryAgent: {
//         _id: string;
//         name: string;
//         delivery_fee: number;
//     };
//     vendor: {
//         _id: string;
//         name: string;
//     };
// }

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
    const { setLanguage, language } = useLanguage();
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    if (initialData.lang) setLanguage(initialData.lang);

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
                <p>Loading product details...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className={styles.errorContainer}>
                <div className={styles.errorIcon}>⚠️</div>
                <h3>Error Loading Product</h3>
                <p>{error}</p>
                <button onClick={fetchProduct} className={styles.retryButton}>
                    Try Again
                </button>
            </div>
        );
    }

    if (!product) {
        return (
            <div className={styles.errorContainer}>
                <div className={styles.errorIcon}>📦</div>
                <h3>Product Not Found</h3>
                <p>The requested product could not be found.</p>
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
