'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
// import type { ProductType } from './product-listing';
import styles from './product-card.module.css';
import Image from 'next/image';
import { ProductType, UpdateProductType } from '../services/types/products';
import utils from '../services/utils.service';
import { useLanguage } from '../language-provider';
import { ProductService } from '../services/product.service';
import { appInfo } from '@/app/data/appInfo';
import { cameroonRegionSpeudo } from '../constants/countries.constant';

interface ProductCardProps {
    product: ProductType;
    onUpdate: (productId: string, data: { [key: string]: string | boolean }) => void;
    onDelete: (productId: string) => void;
}

export default function ProductCard({ product, onUpdate, onDelete }: ProductCardProps) {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const deleteModalRef = useRef<HTMLDivElement>(null);
    const [updating, setUpdating] = useState<boolean>(false);
    const [copied, setCopied] = useState<boolean>(false);
    const [updateError, setUpdateError] = useState<string | null>(null);
    const [retryFunc, setRetryFunc] = useState<'status' | 'delivery' | 'delete' | null>(null);
    const { t, language } = useLanguage();

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsDropdownOpen(false);
            }
            if (deleteModalRef.current && !deleteModalRef.current.contains(event.target as Node)) {
                setShowDeleteConfirm(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const onToggleStatus = async (productId: string) => {
        setUpdating(true);
        setRetryFunc('status');
        try {
            const prepareData: UpdateProductType = {
                productId,
                isAvailable: !product.isAvailable,
            };

            const productService = new ProductService();
            const productData = await productService.updateProductState(prepareData);

            if (productData) {
                onUpdate(productData._id, { isAvailable: productData.isAvailable });
            }
        } catch (error) {
            setUpdateError((error as Error).message || 'AN_ERROR_OCCURRED');
        } finally {
            setUpdating(false);
        }
    };

    const onToggleDeliveryFee = async (productId: string) => {
        setUpdating(true);
        setRetryFunc('delivery');
        try {
            const prepareData: UpdateProductType = {
                productId,
                hasDeliveryFee: !product.hasDeliveryFee,
            };
            const productService = new ProductService();
            const productData = await productService.updateProductState(prepareData);

            if (productData) {
                onUpdate(productData._id, { hasDeliveryFee: productData.hasDeliveryFee });
            }
        } catch (error) {
            setUpdateError((error as Error).message || 'AN_ERROR_OCCURRED');
        } finally {
            setUpdating(false);
        }
    };

    const cancelDelete = () => {
        setShowDeleteConfirm(false);
    };

    const confirmDelete = async () => {
        setUpdating(true);
        setRetryFunc('delete');
        try {
            const productService = new ProductService();
            await productService.deleteProductById(product._id);

            onDelete(product._id);
        } catch (error) {
            setUpdateError((error as Error).message || 'AN_ERROR_OCCURRED');
        } finally {
            setUpdating(false);
            cancelDelete();
        }
    };

    // Toggle dropdown menu
    const toggleDropdown = () => {
        setIsDropdownOpen(!isDropdownOpen);
    };

    // Handle delete confirmation
    const handleDeleteClick = () => {
        setShowDeleteConfirm(true);
        setIsDropdownOpen(false);
    };
    // Handle delete confirmation
    const copyLinkToWhatsapp = () => {
        setUpdateError(null);
        try {
            const linkText = `https://wa.me/${appInfo.botTel}?text=${encodeURIComponent(
                `@product:${product.product_code}\n\n`
            )}`;
            navigator.clipboard.writeText(linkText);
            setCopied(true);
        } catch (error) {
            setUpdateError((error as Error).message || 'FAILED_TO_COPY_TO_CLIPBOARD');
        }
    };

    const onRetry = () => {
        if (retryFunc === 'status') return onToggleStatus(product._id);
        if (retryFunc === 'delivery') return onToggleDeliveryFee(product._id);
        if (retryFunc === 'delete') return confirmDelete();
    };

    return (
        <div className={styles.productCard}>
            {updating ? (
                <div className={styles.loadingContainer}>
                    <div className={styles.loadingSpinner}></div>
                    <p>{t('updating_product_text')}</p>
                </div>
            ) : updateError ? (
                <div className={styles.errorContainer}>
                    <p className={styles.errorMessage}>{t(updateError)}</p>
                    <button className={styles.retryButton} onClick={onRetry}>
                        {t('retry')}
                    </button>
                </div>
            ) : (
                <>
                    {/* Status Badge */}
                    <div className={styles.statusBadge}>
                        <div
                            className={`${styles.badge} ${
                                product.isAvailable ? styles.active : styles.inactive
                            }`}
                        >
                            <span
                                className={`${styles.badge} ${
                                    product.isActive ? styles.active : styles.inactive
                                }`}
                            >
                                {product.isActive ? t('active_status') : t('inactive_status')}
                            </span>
                        </div>
                        <div
                            className={`${styles.badge} ${
                                product.isAvailable ? styles.active : styles.inactive
                            }`}
                        >
                            {product.isAvailable
                                ? t('available_status')
                                : t('not_available_status')}
                        </div>
                    </div>
                    {/* Product Image */}
                    <div className={styles.productImageContainer}>
                        <Image
                            src={product.image[0] || '/placeholder.svg'}
                            alt={product.name}
                            className={styles.productImage}
                            width={100}
                            height={100}
                        />
                    </div>
                    {/* Product Info */}
                    <div className={styles.productInfo}>
                        <div className={styles.productHeader}>
                            <h3 className={styles.productName}>{product.name}</h3>
                            <div className={styles.optionsContainer} ref={dropdownRef}>
                                <button
                                    className={styles.optionsButton}
                                    onClick={toggleDropdown}
                                    aria-label="Product options"
                                    aria-expanded={isDropdownOpen}
                                >
                                    <svg
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path
                                            d="M12 13a1 1 0 100-2 1 1 0 000 2z"
                                            fill="currentColor"
                                            stroke="currentColor"
                                            strokeWidth="3"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                        <path
                                            d="M19 13a1 1 0 100-2 1 1 0 000 2z"
                                            fill="currentColor"
                                            stroke="currentColor"
                                            strokeWidth="3"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                        <path
                                            d="M5 13a1 1 0 100-2 1 1 0 000 2z"
                                            fill="currentColor"
                                            stroke="currentColor"
                                            strokeWidth="3"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </button>
                                {/* Dropdown Menu */}
                                {isDropdownOpen && (
                                    <div className={styles.dropdown}>
                                        <button
                                            className={styles.dropdownItem}
                                            onClick={() => {
                                                onToggleStatus(product._id);
                                                setIsDropdownOpen(false);
                                            }}
                                        >
                                            <span className={styles.dropdownIcon}>
                                                {product.isAvailable ? (
                                                    <svg
                                                        viewBox="0 0 24 24"
                                                        fill="none"
                                                        xmlns="http://www.w3.org/2000/svg"
                                                    >
                                                        <path
                                                            d="M18 6L6 18M6 6l12 12"
                                                            stroke="currentColor"
                                                            strokeWidth="2"
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                        />
                                                    </svg>
                                                ) : (
                                                    <svg
                                                        viewBox="0 0 24 24"
                                                        fill="none"
                                                        xmlns="http://www.w3.org/2000/svg"
                                                    >
                                                        <path
                                                            d="M5 13l4 4L19 7"
                                                            stroke="currentColor"
                                                            strokeWidth="2"
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                        />
                                                    </svg>
                                                )}
                                            </span>
                                            <div className={styles.dropdownText}>
                                                <span>
                                                    {product.isAvailable
                                                        ? t('deactivate_action')
                                                        : t('activate_action')}
                                                </span>
                                                <span className={styles.dropdownDescription}>
                                                    {product.isAvailable
                                                        ? t('deactivate_description')
                                                        : t('activate_description')}
                                                </span>
                                            </div>
                                        </button>
                                        <button
                                            className={styles.dropdownItem}
                                            onClick={() => {
                                                onToggleDeliveryFee(product._id);
                                                setIsDropdownOpen(false);
                                            }}
                                        >
                                            <span className={styles.dropdownIcon}>
                                                {product.hasDeliveryFee ? (
                                                    <svg
                                                        viewBox="0 0 24 24"
                                                        fill="none"
                                                        xmlns="http://www.w3.org/2000/svg"
                                                    >
                                                        <path
                                                            d="M18 6L6 18M6 6l12 12"
                                                            stroke="currentColor"
                                                            strokeWidth="2"
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                        />
                                                    </svg>
                                                ) : (
                                                    <svg
                                                        viewBox="0 0 24 24"
                                                        fill="none"
                                                        xmlns="http://www.w3.org/2000/svg"
                                                    >
                                                        <path
                                                            d="M5 13l4 4L19 7"
                                                            stroke="currentColor"
                                                            strokeWidth="2"
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                        />
                                                    </svg>
                                                )}
                                            </span>
                                            <div className={styles.dropdownText}>
                                                <span>{t('free_delivery_text')}</span>
                                                <span className={styles.dropdownDescription}>
                                                    {product.hasDeliveryFee
                                                        ? t('disable_free_delivery')
                                                        : t('enable_free_delivery')}
                                                </span>
                                            </div>
                                        </button>
                                        <button
                                            className={`${styles.dropdownItem} ${styles.deleteItem}`}
                                            onClick={handleDeleteClick}
                                        >
                                            <span className={styles.dropdownIcon}>
                                                <svg
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                >
                                                    <path
                                                        d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2M10 11v6M14 11v6"
                                                        stroke="currentColor"
                                                        strokeWidth="2"
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                    />
                                                </svg>
                                            </span>
                                            <div className={styles.dropdownText}>
                                                <span>{t('delete_action')}</span>
                                                <span className={styles.dropdownDescription}>
                                                    {t('delete_description')}
                                                </span>
                                            </div>
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                        <div className={styles.productHeader}>
                            <p className={styles.productCode}>
                                {t('code')}: {product.product_code}
                            </p>
                            <button
                                className={styles.optionsButton}
                                onClick={copyLinkToWhatsapp}
                                aria-label="Product options"
                                aria-expanded={isDropdownOpen}
                            >
                                {!copied ? (
                                    <svg
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path
                                            d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                        />
                                        <path
                                            d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                        />
                                        <path
                                            d="M3 5h4m-2 2v-4"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                        />
                                    </svg>
                                ) : (
                                    '✓'
                                )}
                            </button>
                        </div>

                        <div className={styles.productPrice}>
                            {utils.formatCurrency(Number(product.price), language)}
                        </div>
                        <div className={styles.productMeta}>
                            <div className={styles.productLocation}>
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                    <path
                                        d="M12 13a3 3 0 100-6 3 3 0 000 6z"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                                <span>{product.country}</span>
                            </div>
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
                                    <span>{t('free_delivery_text')}</span>
                                </div>
                            )}
                        </div>
                        <div className={styles.regionTags}>
                            {product.region.map((region, index) => (
                                <span key={index} className={styles.regionTag}>
                                    {cameroonRegionSpeudo[
                                        region as keyof typeof cameroonRegionSpeudo
                                    ]
                                        ? cameroonRegionSpeudo[
                                              region as keyof typeof cameroonRegionSpeudo
                                          ][language]
                                        : region}
                                </span>
                            ))}
                        </div>
                        <Link
                            href={`/dashboard/products/${product._id}`}
                            className={styles.viewDetailsButton}
                        >
                            {t('view_details')}
                        </Link>
                    </div>
                    {/* Delete Confirmation Modal */}
                    {showDeleteConfirm && (
                        <div className={styles.modalOverlay}>
                            <div className={styles.modal} ref={deleteModalRef}>
                                <h4 className={styles.modalTitle}>{t('delete_product_title')}</h4>
                                <p
                                    className={styles.modalText}
                                    dangerouslySetInnerHTML={{
                                        __html:
                                            t('delete_confirmation_message').replace(
                                                '{{productName}}',
                                                product.name
                                            ) || '',
                                    }}
                                ></p>
                                <div className={styles.modalActions}>
                                    <button className={styles.cancelButton} onClick={cancelDelete}>
                                        {t('cancel_button')}
                                    </button>
                                    <button className={styles.deleteButton} onClick={confirmDelete}>
                                        {t('delete_button')}
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </>
            )}
        </div>
    );
}
