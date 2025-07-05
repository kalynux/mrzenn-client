'use client';

import type React from 'react';

import { ChangeEvent, useEffect, useRef, useState } from 'react';
import WhatsAppRichEditor from '../whatsapp-rich-editor';
import styles from './edit-sections.module.css';
// import { UpdateProductType } from '../edit-product-form';
import Image from 'next/image';
import { UpdateProductFormDataType, UpdateProductType } from '../../services/types/products';
import { UserPlanLimitType } from '../../services/types/plans';
import { useLanguage } from '../../language-provider';

interface EditBasicInfoProps {
    formData: UpdateProductFormDataType;
    onChange: (field: keyof UpdateProductFormDataType, value: any) => void;
    errors: Record<string, string>;
    planLimit: UserPlanLimitType;
}

export default function EditBasicInfo({
    formData,
    onChange,
    errors,
    planLimit,
}: EditBasicInfoProps) {
    const { t } = useLanguage();
    const mainImageInputRef = useRef<HTMLInputElement>(null);
    const galleryInputRef = useRef<HTMLInputElement>(null);
    const [internError, setInternError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    // const [galleryPreviews, setGalleryPreviews] = useState<string[]>([
    //     ...formData.currentGallery,
    //     ...(formChangedData.galleryPreviews || []),
    // ]);

    const maxLenthUploadable =
        planLimit.maxGalleryImages - [...(formData.galleryPreviews || [])].length;

    // Handle main image upload
    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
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
        setIsLoading(true);
        const files = e.target.files;
        if (files && files.length > 0) {
            const isMax = files.length <= maxLenthUploadable;
            if (isMax) {
                const newFiles = Array.from(files);
                const updatedGallery = [...(formData.gallery || []), ...newFiles];
                onChange('gallery', updatedGallery);

                // Create preview URLs
                const newPreviews: string[] = [];
                newFiles.forEach((file) => {
                    const objectUrl = URL.createObjectURL(file);
                    newPreviews.push(objectUrl);
                    if (newPreviews.length === newFiles.length) {
                        onChange('galleryPreviews', [
                            ...(formData.galleryPreviews || []),
                            ...newPreviews,
                        ]);
                    }
                });
            } else {
                setInternError('images_left_to_upload');
            }
        }
        setTimeout(() => {
            setIsLoading(false);
        }, 0);
    };

    const handleRemoveGalleryImage = (index: number) => {
        setInternError(null);
        setIsLoading(true);
        const updatedPreviews = [...(formData.galleryPreviews || [])];
        updatedPreviews.splice(index, 1);

        // record the image to be delete if old or just delete if new
        if (formData.galleryPreviews && formData.galleryPreviews[index].includes('firebase')) {
            // old image is been deleted
            onChange('imagesToRemove', [
                ...(formData.imagesToRemove || []),
                formData.galleryPreviews[index],
            ]);
        } else {
            const remainigImages = formData.gallery?.filter(
                (_, i) =>
                    i !==
                    index -
                        [...(formData.galleryPreviews || [])].filter((file) =>
                            file.includes('firebase')
                        ).length
            );

            onChange('gallery', remainigImages);
        }
        onChange('galleryPreviews', updatedPreviews);

        setTimeout(() => {
            setIsLoading(false);
        }, 0);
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
                    value={formData.price}
                    onChange={(e) => onChange('price', e.target.value)}
                    placeholder={t('price_placeholder')}
                    min="10"
                />
                {errors.price && <span className={styles.errorText}>{errors.price}</span>}
                {/* <p className={styles.helpText}>Leave blank if price varies or is negotiable</p> */}
            </div>

            <div className={styles.formGroup}>
                <label className={styles.label}>{t('main_image_label')} *</label>
                <div className={styles.currentImageContainer}>
                    <Image
                        src={formData.imagePreview || ''}
                        alt={t('current_product_image')}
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
                            {t('change_image_button')}
                        </button>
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
                <label className={styles.label}>
                    {t('gallery_images')} {isLoading && `| ${t('loading_images')}`}
                </label>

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

                <div className={styles.galleryContainer}>
                    {/* Current gallery images */}
                    {formData.galleryPreviews &&
                        formData.galleryPreviews.map((image, index) => (
                            <div key={`current-${index}`} className={styles.galleryItem}>
                                <Image
                                    width={100}
                                    height={100}
                                    src={image || '/placeholder.svg'}
                                    alt={t('gallery_image_alt').replace(
                                        '{{index}}',
                                        String(index + 1)
                                    )}
                                    className={styles.galleryImage}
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

                    {!!maxLenthUploadable && !isLoading && (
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
                            <span>{t('add_image_button')}</span>
                        </div>
                    )}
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
                    {t('product_description_label')} <span className={styles.required}>*</span>
                </label>
                <WhatsAppRichEditor
                    value={formData.description || ''}
                    onChange={(value) => onChange('description', value)}
                    placeholder={t('description_placeholder')}
                    error={!!errors.description}
                    rows={5}
                />
                {errors.description && (
                    <span className={styles.errorText}>{errors.description}</span>
                )}
                <p className={styles.helpText}>{t('whatsapp_styling_help')}</p>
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
                        {t('product_available')}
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
                        {t('add_delivery_fee_label')}
                    </label>
                </div>
                <p className={styles.helpText}>{t('delivery_fee_help')}</p>
            </div>
        </div>
    );
}
