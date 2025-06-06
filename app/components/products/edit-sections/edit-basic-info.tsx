'use client';

import type React from 'react';

import { ChangeEvent, useEffect, useRef, useState } from 'react';
import WhatsAppRichEditor from '../whatsapp-rich-editor';
import styles from './edit-sections.module.css';
// import { UpdateProductType } from '../edit-product-form';
import Image from 'next/image';
import { UpdateProductFormDataType, UpdateProductType } from '../../services/types/products';
import { UserPlanLimitType } from '../../services/types/plans';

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

    // useEffect(() => {
    //     return () => {
    //         galleryPreviews.forEach((preview) => {
    //             URL.revokeObjectURL(preview);
    //         });
    //     };
    // }, [galleryPreviews]);

    // Handle gallery images upload
    // const handleGalleryUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    //     const files = e.target.files;
    //     if (files && files.length > 0) {
    //         const newFiles = Array.from(files);
    //         onChange('gallery', [...(formChangedData.gallery || []), ...newFiles]);
    //     }
    // };

    // // Handle removing a gallery image
    // const handleRemoveGalleryImage = (index: number) => {
    //     const updatedGallery = [...(formChangedData.gallery || [])];
    //     updatedGallery.splice(index, 1);
    //     onChange('gallery', updatedGallery);
    // };

    // // Handle removing a current gallery image
    // const handleRemoveCurrentGalleryImage = (index: number) => {
    //     const fullGallery = [...formData.currentGallery, ...(formChangedData.gallery || [])];
    //     const updatedGallery = [...formData.currentGallery];
    //     const removedImage = updatedGallery[index];
    //     updatedGallery.splice(index, 1);
    //     const imageAtIndex = updatedGallery[index];
    //     if (imageAtIndex && typeof imageAtIndex !== 'string') {
    //         onChange('imageToReplace', { index, removedImage });
    //     }
    //     setRemovedGalleryImages([...removedGalleryImages, removedImage]);
    // };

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
                setInternError(
                    `You have ${maxLenthUploadable} image(s) left to upload out of ${planLimit.maxGalleryImages}`
                );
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
        console.log('theIndex', index);
        console.log('galleryPreview', formData.galleryPreviews);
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

            console.log(
                'lengthOfURLIMAGEs',
                [...(formData.galleryPreviews || [])].filter((file) => file.includes('firebase'))
                    .length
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
                        src={formData.imagePreview || ''}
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
                        {/* {formChangedData.image && (
                            <button
                                type="button"
                                className={styles.cancelButton}
                                onClick={() => onChange('image', null)}
                            >
                                Cancel
                            </button>
                        )} */}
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
                    Gallery Images {isLoading && '| Loading images...'}
                </label>
                {/* {!!maxLenthUploadable && (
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
                )} */}

                {/* {formData.galleryPreviews.length > 0 && (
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
                )} */}
                {internError && <span className={styles.errorText}>{internError}</span>}

                <div className={styles.galleryContainer}>
                    {/* Current gallery images */}
                    {formData.galleryPreviews &&
                        formData.galleryPreviews.map((image, index) => (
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

                    {/* New gallery images */}
                    {/* {formData.galleryImages.map((image, index) => (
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
                    ))} */}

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
                            <span>Add Image</span>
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
                    Product Description <span className={styles.required}>*</span>
                </label>
                <WhatsAppRichEditor
                    value={formData.description || ''}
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
