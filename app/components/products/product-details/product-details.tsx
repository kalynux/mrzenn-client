'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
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
    const router = useRouter();
    const { t, language } = useLanguage();
    const [isCopied, setIsCopied] = useState(false);

    const copyWhatsAppLink = () => {
        const text = `@product:${product.product_code}`;
        const link = `https://wa.me/${appInfo.botTel}?text=${encodeURIComponent(text)}`;
        navigator.clipboard.writeText(link);
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 5000);
    };

    return (
        <div className={styles.productDetails}>
            <div className={styles.productHeader}>
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className={styles.arrowBack}
                    onClick={() => router.push('/dashboard/products')}
                >
                    <path
                        d="m15 18-6-6 6-6"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
                <div className={styles.headerTitle}>
                    <div className={styles.productTitleContainer}>
                        <div className={styles.productTitle}>{product.name}</div>
                        <div
                            className={`${styles.statusBadge} ${
                                product.isActive ? styles.active : styles.inactive
                            }`}
                        >
                            {product.isActive ? t('active_status') : t('inactive_status')}
                        </div>
                        <div
                            className={`${styles.statusBadge} ${
                                product.isAvailable ? styles.active : styles.inactive
                            }`}
                        >
                            {product.isAvailable
                                ? t('available_status')
                                : t('not_available_status')}
                        </div>
                    </div>
                    <div className={styles.productCode}>{product.product_code}</div>
                </div>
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
                        {product.hasDeliveryFee && (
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
                                <span>{t('free_delivery')}</span>
                            </div>
                        )}
                    </div>

                    <div className={styles.section}>
                        <h3 className={styles.sectionTitle}>{t('description_section')}</h3>
                        <FormattedDescription description={product.description || ''} />
                    </div>

                    <div className={styles.section}>
                        <h3 className={styles.sectionTitle}>{t('delivery_payment_section')}</h3>
                        <DeliveryInfo
                            deliveryMethods={product.deliveryMethods}
                            paymentOptions={product.paymentOptions}
                            deliveryAgentId={product.deliveryAgentId}
                            pickupAddress={product.pickupAddress}
                        />
                    </div>

                    <div className={styles.section}>
                        <h3 className={styles.sectionTitle}>{t('location_section')}</h3>
                        <LocationInfo country={product.country} regions={product.region} />
                    </div>

                    {product.faqs && product.faqs.length > 0 && (
                        <div className={styles.section}>
                            <h3 className={styles.sectionTitle}>{t('faq_section')}</h3>
                            <FaqSection faqs={product.faqs} />
                        </div>
                    )}

                    <div className={styles.actions}>
                        <div
                            onClick={() => router.push(`/dashboard/products/${product._id}/edit`)}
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
                            {t('edit_product_button')}
                        </div>
                        <button onClick={copyWhatsAppLink} className={styles.shareButton}>
                            {isCopied ? (
                                t('copied_confirmation')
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
                                    {t('copy_whatsapp_link')}
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
