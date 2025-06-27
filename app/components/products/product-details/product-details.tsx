'use client';

import Link from 'next/link';
// import type { ProductType } from '@/app/dashboard/products/[id]/page';
import ImageGallery from './image-gallery';
import FormattedDescription from './formatted-description';
import DeliveryInfo from './delivery-info';
import LocationInfo from './location-info';
import FaqSection from './faq-section';
import styles from './product-details.module.css';
import { useLanguage } from '../../language-provider';
import utils from '../../services/utils.service';
import { appInfo } from '@/app/data/appInfo';
import { useState } from 'react';
import { ProductType } from '../../services/types/products';

interface ProductDetailsProps {
    product: ProductType;
}

export default function ProductDetails({ product }: ProductDetailsProps) {
     const { t } = useLanguage();
    const [isCopied, setIsCopied] = useState(false);
    const { language } = useLanguage();

    const copyWhatsAppLink = () => {
        const text = `@product:${product.product_code}`;
        const link = `https://wa.me/${appInfo.botTel}?text=${encodeURIComponent(text)}`;
        navigator.clipboard.writeText(link);
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 5000);
    };

    return (
    <div className={styles.productDetails}>
        {/* <div className={styles.breadcrumbs}>
            <Link href="/dashboard/products">Products</Link>
            <span className={styles.breadcrumbSeparator}>/</span>
            <span className={styles.currentPage}>{product.name}</span>
        </div> */}

        <div className={styles.productHeader}>
            <div className={styles.productTitleContainer}>
                <h1 className={styles.productTitle}>
                   {product.name}
                </h1>
                <div
                    className={`${styles.statusBadge} ${
                        product.isAvailable ? styles.active : styles.inactive
                    }`}
                >
                    {product.isAvailable 
                        ? t('products.product-details.productHeader.status.active') 
                        : t('products.product-details.productHeader.status.inactive')}
                </div>
            </div>
            <p className={styles.productCode}>
               {product.product_code}
            </p>
        </div>

        <div className={styles.productContent}>
            <div className={styles.productGallery}>
                <ImageGallery mainImage={product.image} galleryImages={product.gallery || []} />
            </div>

            <div className={styles.productInfo}>
                <div className={styles.priceContainer}>
                    <h2 className={styles.price}>
                        {utils.formatCurrency(Number(product.price), language)}
                    </h2>
                    {!product.hasDeliveryFee && (
                        <div className={styles.freeDelivery}>
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M16 16v1a2 2 0 01-2 2H3a2 2 0 01-2-2v-7a2 2 0 012-2h2m3-4H9a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-1m-1 4l-3 3m0 0l-3-3m3 3V3"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                            <span>{t('products.product-details.freeDelivery')}</span>
                        </div>
                    )}
                </div>

                <div className={styles.section}>
                    <h3 className={styles.sectionTitle}>{t('products.product-details.description.title')}</h3>
                    <FormattedDescription description={product.description || ''} />
                </div>

                <div className={styles.section}>
                    <h3 className={styles.sectionTitle}>{t('products.product-details.deliveryPayment.title')}</h3>
                    <DeliveryInfo
                        deliveryMethods={product.deliveryMethods}
                        paymentOptions={product.paymentOptions}
                        deliveryAgentId={product.deliveryAgentId}
                        pickupAddress={product.pickupAddress}
                    />
                </div>

                <div className={styles.section}>
                    <h3 className={styles.sectionTitle}>{t('products.product-details.location.title')}</h3>
                    <LocationInfo country={product.country} regions={product.region} />
                </div>

                {product.faqs && product.faqs.length > 0 && (
                    <div className={styles.section}>
                        <h3 className={styles.sectionTitle}>{t('products.product-details.faq.title')}</h3>
                        <FaqSection faqs={product.faqs} />
                    </div>
                )}

                <div className={styles.actions}>
                    <Link
                        href={`/dashboard/products/${product._id}/edit`}
                        className={styles.editButton}
                    >
                        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                            <path
                                d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                        {t('products.product-details.actions.edit')}
                    </Link>
                    <button onClick={copyWhatsAppLink} className={styles.shareButton}>
                        {isCopied ? (
                            t('products.product-details.actions.copied')
                        ) : (
                            <>
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        d="M18 8a3 3 0 100-6 3 3 0 000 6zM6 15a3 3 0 100-6 3 3 0 000 6zM18 22a3 3 0 100-6 3 3 0 000 6zM8.59 13.51l6.83 3.98M15.41 6.51l-6.82 3.98"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                                {t('products.product-details.actions.copyWhatsAppLink')}
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    </div>
);

}
