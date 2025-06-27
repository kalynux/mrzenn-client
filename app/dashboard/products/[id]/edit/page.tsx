'use client';

import { useState, useEffect, useCallback } from 'react';
import { useParams, useRouter } from 'next/navigation';
import EditProductForm from '@/app/components/products/edit-product-form';
import styles from './edit-product-page.module.css';
import { ProductService } from '@/app/components/services/product.service';
import { ProductType } from '@/app/components/services/types/products';
import { useLanguage } from '@/app/components/language-provider';

// Define the product data structure (same as in product details page)
interface ProductData {
    id: string;
    product_code: string;
    name: string;
    price: number;
    image: string;
    gallery_images?: string[];
    isAvailable: boolean;
    hasDeliveryFee: boolean;
    country: string;
    region: string[];
    description?: string;
    delivery_methods: {
        pickup: boolean;
        pickup_address?: string;
        home_delivery: boolean;
        delivery_agent?: {
            id: string;
            name: string;
            phone: string;
            whatsapp: string;
        };
    };
    payment_options: {
        cash: boolean;
        bank_transfer: boolean;
        mobile_money: boolean;
    };
    faqs?: {
        question: string;
        answer: string;
    }[];
}

export default function EditProductPage() {
     const { t } = useLanguage();
    const params = useParams();
    const router = useRouter();
    const productId = params.id as string;

    const [product, setProduct] = useState<ProductType | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchProductDetails = useCallback(async () => {
        setError(null);
        try {
            if (!productId) throw new Error('Failed to get the product ID. Please make sure the url is correct and try again');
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
            <p>{t('dashboard.products.id.edit.loading')}</p>
        </div>
    );
}

if (error) {
    return (
        <div className={styles.errorContainer}>
            <p className={styles.errorMessage}>{t('dashboard.products.id.edit.error')}</p>
            <button className={styles.retryButton} onClick={fetchProductDetails}>
                {t('dashboard.products.id.edit.retry')}
            </button>
        </div>
    );
}

if (!product) {
    return (
        <div className={styles.errorContainer}>
            <p className={styles.errorMessage}>{t('dashboard.products.id.edit.notFound')}</p>
            <button className={styles.backButton} onClick={() => router.back()}>
                {t('dashboard.products.id.edit.backToProducts')}
            </button>
        </div>
    );
}


    return (
        <div className={styles.editProductPage}>
            <EditProductForm
                product={product}
                onSuccess={() => router.push(`/dashboard/products/${productId}`)}
            />
        </div>
    );
}
