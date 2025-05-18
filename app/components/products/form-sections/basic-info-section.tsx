'use client';

import type React from 'react';

import { useState, useRef, type ChangeEvent } from 'react';
import type { ProductFormData } from '../add-product-form';
import WhatsAppRichEditor from "../whatsapp-rich-editor";
import styles from '../add-product-form.module.css';
import Image from "next/image";

interface BasicInfoSectionProps {
    formData: ProductFormData;
    onChange: (field: keyof ProductFormData, value: any) => void;
    errors: Record<string, string>;
}

export default function BasicInfoSection({ formData, onChange, errors }: BasicInfoSectionProps) {
    const mainImageInputRef = useRef<HTMLInputElement>(null);
    const galleryInputRef = useRef<HTMLInputElement>(null);
    const [dragActive, setDragActive] = useState(false);

    // Handle main image upload
    const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (files && files.length > 0) {
            const file = files[0];
            onChange('image', file);

            // Create preview URL
            const reader = new FileReader();
            reader.onload = () => {
                onChange('imagePreview', reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    // Handle gallery images upload
    const handleGalleryUpload = (e: ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (files && files.length > 0) {
            const newFiles = Array.from(files);
            const updatedGallery = [...formData.gallery, ...newFiles];
            onChange('gallery', updatedGallery);

            // Create preview URLs
            const newPreviews: string[] = [];
            newFiles.forEach((file) => {
                const reader = new FileReader();
                reader.onload = () => {
                    newPreviews.push(reader.result as string);
                    if (newPreviews.length === newFiles.length) {
                        onChange('galleryPreviews', [...formData.galleryPreviews, ...newPreviews]);
                    }
                };
                reader.readAsDataURL(file);
            });
        }
    };

    // Handle removing a gallery image
    const handleRemoveGalleryImage = (index: number) => {
        const updatedGallery = [...formData.gallery];
        const updatedPreviews = [...formData.galleryPreviews];
        updatedGallery.splice(index, 1);
        updatedPreviews.splice(index, 1);
        onChange('gallery', updatedGallery);
        onChange('galleryPreviews', updatedPreviews);
    };

    // Handle drag events for image upload
    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === 'dragenter' || e.type === 'dragover') {
            setDragActive(true);
        } else if (e.type === 'dragleave') {
            setDragActive(false);
        }
    };

    // Handle drop event for image upload
    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            const file = e.dataTransfer.files[0];
            onChange('image', file);

            // Create preview URL
            const reader = new FileReader();
            reader.onload = () => {
                onChange('imagePreview', reader.result as string);
            };
            reader.readAsDataURL(file);
        }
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
                <label className={styles.label}>
                    Main Product Image <span className={styles.required}>*</span>
                </label>
                <div
                    className={`${styles.imageUpload} ${dragActive ? styles.dragActive : ''} ${
                        errors.image ? styles.inputError : ''
                    }`}
                    onClick={() => mainImageInputRef.current?.click()}
                    onDragEnter={handleDrag}
                    onDragOver={handleDrag}
                    onDragLeave={handleDrag}
                    onDrop={handleDrop}
                >
                    {formData.imagePreview ? (
                        <div className={styles.imagePreviewContainer}>
                            <Image
                                src={formData.imagePreview || '/placeholder.svg'}
                                alt="Product preview"
                                className={styles.imagePreview}
                                width={100}
                                height={100}
                            />
                            <button
                                type="button"
                                className={styles.removeImageButton}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onChange('image', null);
                                    onChange('imagePreview', '');
                                }}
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
                    ) : (
                        <div className={styles.uploadPlaceholder}>
                            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path
                                    d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                            <span>Click or drag to upload main product image</span>
                        </div>
                    )}
                    <input
                        type="file"
                        ref={mainImageInputRef}
                        className={styles.fileInput}
                        onChange={handleImageUpload}
                        accept="image/*"
                    />
                </div>
                {errors.image && <span className={styles.errorText}>{errors.image}</span>}
            </div>

            <div className={styles.formGroup}>
                <label className={styles.label}>Gallery Images (Optional)</label>
                <div
                    className={styles.galleryUpload}
                    onClick={() => galleryInputRef.current?.click()}
                >
                    <div className={styles.uploadPlaceholder}>
                        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                        <span>Click to add more product images</span>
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

                {formData.galleryPreviews.length > 0 && (
                    <div className={styles.galleryPreviewGrid}>
                        {formData.galleryPreviews.map((preview, index) => (
                            <div key={index} className={styles.galleryPreviewItem}>
                                <Image
                                    src={preview || '/placeholder.svg'}
                                    alt={`Gallery ${index + 1}`}
                                    className={styles.galleryPreviewImage}
                                    width={100}
                                    height={100}
                                />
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
                    </div>
                )}
            </div>

            <div className={styles.formGroup}>
                <label htmlFor="description" className={styles.label}>
                    Product Description <span className={styles.required}>*</span>
                </label>
                {/* <textarea
          id="description"
          className={`${styles.textarea} ${errors.description ? styles.inputError : ""}`}
          value={formData.description}
          onChange={(e) => onChange("description", e.target.value)}
          placeholder="Enter detailed product description"
          rows={5}
        ></textarea> */}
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
                {/* <p className={styles.helpText}>
                    Format your text using WhatsApp styling: *bold*, _italic_, ~strikethrough~, and
                    more
                </p> */}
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
