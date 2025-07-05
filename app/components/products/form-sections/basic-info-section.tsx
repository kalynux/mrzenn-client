'use client';

import type React from 'react';

import { useState, useRef, type ChangeEvent } from 'react';
import WhatsAppRichEditor from '../whatsapp-rich-editor';
import styles from '../add-product-form.module.css';
import Image from 'next/image';
import { UserPlanLimitType } from '../../services/types/plans';
import { ProductFormDataType } from '../../services/types/products';
import { useLanguage } from '../../language-provider';

interface BasicInfoSectionProps {
    formData: ProductFormDataType;
    onChange: (field: keyof ProductFormDataType, value: any) => void;
    errors: Record<string, string>;
    planLimit: UserPlanLimitType;
}

export default function BasicInfoSection({
    formData,
    onChange,
    errors,
    planLimit,
}: BasicInfoSectionProps) {
    const { t } = useLanguage();
    const mainImageInputRef = useRef<HTMLInputElement>(null);
    const galleryInputRef = useRef<HTMLInputElement>(null);
    const [dragActive, setDragActive] = useState(false);
    const [internError, setInternError] = useState<string | null>(null);

    const maxLenthUploadable = planLimit.maxGalleryImages - formData.gallery.length;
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
        setInternError(null);
        const files = e.target.files;
        if (files && files.length > 0) {
            const isMax = files.length <= maxLenthUploadable;
            if (isMax) {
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
                            onChange('galleryPreviews', [
                                ...formData.galleryPreviews,
                                ...newPreviews,
                            ]);
                        }
                    };
                    reader.readAsDataURL(file);
                });
            } else {
                setInternError('images_left_to_upload');
                // setInternError(
                //     `You have ${maxLenthUploadable} image(s) left to upload out of ${planLimit.maxGalleryImages}`
                // );
            }
        }
    };

    // Handle removing a gallery image
    const handleRemoveGalleryImage = (index: number) => {
        setInternError(null);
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
            <h2 className={styles.sectionTitle}>{t('basic_info_title')}</h2>

            <div className={styles.formGroup}>
                <label htmlFor="name" className={styles.label}>
                    {t('product_name_label')} <span className={styles.required}>*</span>
                </label>
                <input
                    type="text"
                    id="name"
                    className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
                    value={formData.name}
                    onChange={(e) => onChange('name', e.target.value)}
                    placeholder={t('product_name_placeholder')}
                />
                {errors.name && <span className={styles.errorText}>{errors.name}</span>}
            </div>

            <div className={styles.formGroup}>
                <label htmlFor="price" className={styles.label}>
                    {t('price_label')}
                </label>
                <input
                    type="number"
                    id="price"
                    className={styles.input}
                    value={formData.price || ''}
                    onChange={(e) => onChange('price', e.target.value)}
                    placeholder={t('price_placeholder')}
                    min="10"
                />
                {errors.price && <span className={styles.errorText}>{errors.price}</span>}
                {/* <p className={styles.helpText}>Leave blank if price varies or is negotiable</p> */}
            </div>

            <div className={styles.formGroup}>
                <label className={styles.label}>
                    {t('main_image_label')} <span className={styles.required}>*</span>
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
                                alt={t('product_preview_alt')}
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
                            <span>{t('upload_instructions')}</span>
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
                <label className={styles.label}>{t('gallery_images_label')}</label>
                {!!maxLenthUploadable && (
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
                            <span>{t('gallery_upload_instructions')}</span>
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
                )}

                {formData.galleryPreviews.length > 0 && (
                    <div className={styles.galleryPreviewGrid}>
                        {formData.galleryPreviews.map((preview, index) => (
                            <div key={index} className={styles.galleryPreviewItem}>
                                <Image
                                    src={preview || '/placeholder.svg'}
                                    alt={t('gallery_image_alt').replace(
                                        '{{index}}',
                                        String(index + 1)
                                    )}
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
                {internError && (
                    <span className={styles.errorText}>
                        {t(internError)
                            .replace('{{maxLenthUploadable}}', String(maxLenthUploadable))
                            .replace(
                                '{{planLimit.maxGalleryImages}}',
                                String(planLimit.maxGalleryImages)
                            )}
                    </span>
                )}
            </div>

            <div className={styles.formGroup}>
                <label htmlFor="description" className={styles.label}>
                    {t('product_description_label')} <span className={styles.required}>*</span>
                </label>
                <WhatsAppRichEditor
                    value={formData.description}
                    onChange={(value) => onChange('description', value)}
                    placeholder={t('description_placeholder')}
                    error={!!errors.description}
                    rows={5}
                />
                {errors.description && (
                    <span className={styles.errorText}>{errors.description}</span>
                )}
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
                        {t('add_delivery_fee_label')}
                    </label>
                </div>
                <p className={styles.helpText}>{t('delivery_fee_help')}</p>
            </div>
        </div>
    );
}
