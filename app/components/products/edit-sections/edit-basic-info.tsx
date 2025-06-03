'use client';

import type React from 'react';

import { useRef, useState } from 'react';
import WhatsAppRichEditor from '../whatsapp-rich-editor';
import styles from './edit-sections.module.css';
import { UpdateProductType } from '../edit-product-form';
import Image from 'next/image';

interface EditBasicInfoProps {
    formData: {
        name: string;
        price: string;
        description: string;
        isAvailable: boolean;
        hasDeliveryFee: boolean;
        image: File | null;
        currentImage: string;
        galleryImages: File[];
        currentGalleryImages: string[];
    };
    onChange: (field: keyof UpdateProductType, value: any) => void;
    errors: Record<string, string>;
}

export default function EditBasicInfo({ formData, onChange, errors }: EditBasicInfoProps) {
    const [removedGalleryImages, setRemovedGalleryImages] = useState<string[]>([]);
    const mainImageInputRef = useRef<HTMLInputElement>(null);
    const galleryInputRef = useRef<HTMLInputElement>(null);

    // Handle main image upload
    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (files && files.length > 0) {
            onChange('image', files[0]);
        }
    };

    // Handle gallery images upload
    const handleGalleryUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (files && files.length > 0) {
            const newFiles = Array.from(files);
            onChange('galleryImages', [...formData.galleryImages, ...newFiles]);
        }
    };

    // Handle removing a gallery image
    const handleRemoveGalleryImage = (index: number) => {
        const updatedGallery = [...formData.galleryImages];
        updatedGallery.splice(index, 1);
        onChange('galleryImages', updatedGallery);
    };

    // Handle removing a current gallery image
    const handleRemoveCurrentGalleryImage = (index: number) => {
        const updatedGallery = [...formData.currentGalleryImages];
        const removedImage = updatedGallery[index];
        updatedGallery.splice(index, 1);
        onChange('currentGalleryImages', updatedGallery);
        setRemovedGalleryImages([...removedGalleryImages, removedImage]);
    };

    return (
        <div className={styles.formSection}>
            <h2 className={styles.sectionTitle}>Basic Information</h2>

            <div className={styles.formGroup}>
                <label htmlFor="name" className={styles.label}>
                    Product Name <span className={styles.required}>*</span>
                </label>
                <input
                    type="text"
                    id="name"
                    className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
                    value={formData.name}
                    onChange={(e) => onChange('name', e.target.value)}
                    placeholder="Enter product name"
                />
                {errors.name && <span className={styles.errorText}>{errors.name}</span>}
            </div>

            <div className={styles.formGroup}>
                <label htmlFor="price" className={styles.label}>
                    Price (FCFA)
                </label>
                <input
                    type="number"
                    id="price"
                    className={styles.input}
                    value={formData.price}
                    onChange={(e) => onChange('price', e.target.value)}
                    placeholder="Enter price in FCFA"
                    min="0"
                    step="1"
                />
                <p className={styles.helpText}>Leave blank if price varies or is negotiable</p>
            </div>

            <div className={styles.formGroup}>
                <label className={styles.label}>Main Product Image</label>
                <div className={styles.currentImageContainer}>
                    <Image
                        src={
                            formData.image
                                ? URL.createObjectURL(formData.image)
                                : formData.currentImage
                        }
                        alt="Current product image"
                        className={styles.currentImage}
                        width={100}
                        height={100}
                    />
                    <div className={styles.imageActions}>
                        <button
                            type="button"
                            className={styles.changeImageButton}
                            onClick={() => mainImageInputRef.current?.click()}
                        >
                            Change Image
                        </button>
                        {formData.image && (
                            <button
                                type="button"
                                className={styles.cancelButton}
                                onClick={() => onChange('image', null)}
                            >
                                Cancel
                            </button>
                        )}
                    </div>
                </div>
                <input
                    type="file"
                    ref={mainImageInputRef}
                    className={styles.fileInput}
                    onChange={handleImageUpload}
                    accept="image/*"
                />
            </div>

            <div className={styles.formGroup}>
                <label className={styles.label}>Gallery Images</label>
                <div className={styles.galleryContainer}>
                    {/* Current gallery images */}
                    {formData.currentGalleryImages.map((image, index) => (
                        <div key={`current-${index}`} className={styles.galleryItem}>
                            <Image
                                width={100}
                                height={100}
                                src={image || '/placeholder.svg'}
                                alt={`Gallery ${index + 1}`}
                                className={styles.galleryImage}
                            />
                            <button
                                type="button"
                                className={styles.removeGalleryButton}
                                onClick={() => handleRemoveCurrentGalleryImage(index)}
                            >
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
                            </button>
                        </div>
                    ))}

                    {/* New gallery images */}
                    {formData.galleryImages.map((image, index) => (
                        <div key={`new-${index}`} className={styles.galleryItem}>
                            <Image
                                src={URL.createObjectURL(image) || '/placeholder.svg'}
                                alt={`New gallery ${index + 1}`}
                                className={styles.galleryImage}
                                width={100}
                                height={100}
                            />
                            <div className={styles.newImageBadge}>New</div>
                            <button
                                type="button"
                                className={styles.removeGalleryButton}
                                onClick={() => handleRemoveGalleryImage(index)}
                            >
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
                            </button>
                        </div>
                    ))}

                    <div
                        className={styles.addGalleryImage}
                        onClick={() => galleryInputRef.current?.click()}
                    >
                        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M12 5v14M5 12h14"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                        <span>Add Image</span>
                    </div>
                </div>
                <input
                    type="file"
                    ref={galleryInputRef}
                    className={styles.fileInput}
                    onChange={handleGalleryUpload}
                    accept="image/*"
                    multiple
                />
            </div>

            <div className={styles.formGroup}>
                <label htmlFor="description" className={styles.label}>
                    Product Description <span className={styles.required}>*</span>
                </label>
                <WhatsAppRichEditor
                    value={formData.description}
                    onChange={(value) => onChange('description', value)}
                    placeholder="Enter detailed product description with WhatsApp formatting"
                    error={!!errors.description}
                    rows={5}
                />
                {errors.description && (
                    <span className={styles.errorText}>{errors.description}</span>
                )}
                <p className={styles.helpText}>
                    Format your text using WhatsApp styling: *bold*, _italic_, ~strikethrough~, and
                    more
                </p>
            </div>

            <div className={styles.formGroup}>
                <div className={styles.checkboxGroup}>
                    <input
                        type="checkbox"
                        id="isAvailable"
                        checked={formData.isAvailable}
                        onChange={(e) => onChange('isAvailable', e.target.checked)}
                        className={styles.checkbox}
                    />
                    <label htmlFor="isAvailable" className={styles.checkboxLabel}>
                        Product is available for purchase
                    </label>
                </div>
            </div>

            <div className={styles.formGroup}>
                <div className={styles.checkboxGroup}>
                    <input
                        type="checkbox"
                        id="hasDeliveryFee"
                        checked={formData.hasDeliveryFee}
                        onChange={(e) => onChange('hasDeliveryFee', e.target.checked)}
                        className={styles.checkbox}
                    />
                    <label htmlFor="hasDeliveryFee" className={styles.checkboxLabel}>
                        Price includes delivery fee
                    </label>
                </div>
                <p className={styles.helpText}>
                    If checked, the price includes delivery. If unchecked, delivery fee will be
                    charged separately.
                </p>
            </div>
        </div>
    );
}
