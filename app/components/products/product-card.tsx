'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import type { Product } from './product-listing';
import styles from './product-card.module.css';
import Image from "next/image";

interface ProductCardProps {
    product: Product;
    onToggleStatus: () => void;
    onToggleDeliveryFee: () => void;
    onDelete: () => void;
}

export default function ProductCard({
    product,
    onToggleStatus,
    onToggleDeliveryFee,
    onDelete,
}: ProductCardProps) {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const deleteModalRef = useRef<HTMLDivElement>(null);

    // Format price with currency symbol
    const formatPrice = (price: number): string => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'XAF',
        }).format(price);
    };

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

    // Toggle dropdown menu
    const toggleDropdown = () => {
        setIsDropdownOpen(!isDropdownOpen);
    };

    // Handle delete confirmation
    const handleDeleteClick = () => {
        setShowDeleteConfirm(true);
        setIsDropdownOpen(false);
    };

    const confirmDelete = () => {
        onDelete();
        setShowDeleteConfirm(false);
    };

    const cancelDelete = () => {
        setShowDeleteConfirm(false);
    };

    return (
        <div className={styles.productCard}>
            {/* Status Badge */}
            <div
                className={`${styles.statusBadge} ${
                    product.isAvailable ? styles.active : styles.inactive
                }`}
            >
                {product.isAvailable ? 'Active' : 'Inactive'}
            </div>

            {/* Product Image */}
            <div className={styles.productImageContainer}>
                <Image
                    src={product.image || '/placeholder.svg'}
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
                            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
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
                                        onToggleStatus();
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
                                            {product.isAvailable ? 'Deactivate' : 'Activate'}
                                        </span>
                                        <span className={styles.dropdownDescription}>
                                            {product.isAvailable
                                                ? 'Hide product from customers'
                                                : 'Make product visible to customers'}
                                        </span>
                                    </div>
                                </button>
                                <button
                                    className={styles.dropdownItem}
                                    onClick={() => {
                                        onToggleDeliveryFee();
                                        setIsDropdownOpen(false);
                                    }}
                                >
                                    <span className={styles.dropdownIcon}>
                                        {!product.hasDeliveryFee ? (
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
                                        <span>Free Delivery</span>
                                        <span className={styles.dropdownDescription}>
                                            {!product.hasDeliveryFee
                                                ? 'Disable free delivery'
                                                : 'Enable free delivery for this product'}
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
                                        <span>Delete</span>
                                        <span className={styles.dropdownDescription}>
                                            Remove this product permanently
                                        </span>
                                    </div>
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                <p className={styles.productCode}>{product.product_code}</p>
                <p className={styles.productPrice}>{formatPrice(product.price)}</p>

                <div className={styles.productMeta}>
                    <div className={styles.productLocation}>
                        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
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

                    {!product.hasDeliveryFee && (
                        <div className={styles.freeDelivery}>
                            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path
                                    d="M16 16v1a2 2 0 01-2 2H3a2 2 0 01-2-2v-7a2 2 0 012-2h2m3-4H9a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-1m-1 4l-3 3m0 0l-3-3m3 3V3"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                            <span>Free Delivery</span>
                        </div>
                    )}
                </div>

                <div className={styles.regionTags}>
                    {product.region.map((region, index) => (
                        <span key={index} className={styles.regionTag}>
                            {region}
                        </span>
                    ))}
                </div>

                <Link
                    href={`/dashboard/products/${product.id}`}
                    className={styles.viewDetailsButton}
                >
                    View Details
                </Link>
            </div>

            {/* Delete Confirmation Modal */}
            {showDeleteConfirm && (
                <div className={styles.modalOverlay}>
                    <div className={styles.modal} ref={deleteModalRef}>
                        <h4 className={styles.modalTitle}>Delete Product</h4>
                        <p className={styles.modalText}>
                            Are you sure you want to delete <strong>{product.name}</strong>? This
                            action cannot be undone.
                        </p>
                        <div className={styles.modalActions}>
                            <button className={styles.cancelButton} onClick={cancelDelete}>
                                Cancel
                            </button>
                            <button className={styles.deleteButton} onClick={confirmDelete}>
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
