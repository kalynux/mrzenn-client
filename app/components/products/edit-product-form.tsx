'use client';

import type React from 'react';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ProductData } from '@/app/dashboard/products/[id]/edit/page';
import EditBasicInfo from './edit-sections/edit-basic-info';
import EditDeliveryOptions from './edit-sections/edit-delivery-options';
import EditLocationInfo from './edit-sections/edit-location-info';
import EditFaqs from './edit-sections/edit-faqs';
import styles from './edit-product-form.module.css';

// Define the form data structure for editing
export interface EditFormData {
    name: string;
    price: string;
    description: string;
    isAvailable: boolean;
    hasDeliveryFee: boolean;
    image: File | null;
    currentImage: string;
    galleryImages: File[];
    currentGalleryImages: string[];
    delivery: {
        pickup: boolean;
        pickupAddress: string;
        homeDelivery: boolean;
        deliveryAgentId: string;
        deliveryAgentName: string;
    };
    payment: {
        cash: boolean;
        bankTransfer: boolean;
        mobileMoney: boolean;
    };
    country: string;
    region: string[];
    faqs: {
        question: string;
        answer: string;
        id?: string;
    }[];
}

interface EditProductFormProps {
    product: ProductData;
    onSuccess: () => void;
}

export default function EditProductForm({ product, onSuccess }: EditProductFormProps) {
    // Initialize form data from product
    const initialFormData: EditFormData = {
        name: product.name,
        price: product.price.toString(),
        description: product.description || '',
        isAvailable: product.isAvailable,
        hasDeliveryFee: product.hasDeliveryFee,
        image: null,
        currentImage: product.image,
        galleryImages: [],
        currentGalleryImages: product.gallery_images || [],
        delivery: {
            pickup: product.delivery_methods.pickup,
            pickupAddress: product.delivery_methods.pickup_address || '',
            homeDelivery: product.delivery_methods.home_delivery,
            deliveryAgentId: product.delivery_methods.delivery_agent?.id || '',
            deliveryAgentName: product.delivery_methods.delivery_agent?.name || '',
        },
        payment: {
            cash: product.payment_options.cash,
            bankTransfer: product.payment_options.bank_transfer,
            mobileMoney: product.payment_options.mobile_money,
        },
        country: product.country,
        region: product.region,
        faqs:
            product.faqs?.map((faq) => ({
                ...faq,
                id: Math.random().toString(36).substring(2, 9),
            })) || [],
    };

    const [formData, setFormData] = useState<EditFormData>(initialFormData);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [currentStep, setCurrentStep] = useState(1);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [hasChanges, setHasChanges] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');

    // Track if form data has changed
    const [formChangedData, setFormChangedData] = useState({
        name: product.name,
        price: product.price.toString(),
        description: product.description || '',
        isAvailable: product.isAvailable,
        hasDeliveryFee: product.hasDeliveryFee,
        image: null,
        currentImage: product.image,
        galleryImages: [],
        currentGalleryImages: product.gallery_images || [],
        delivery: {
            pickup: product.delivery_methods.pickup,
            pickupAddress: product.delivery_methods.pickup_address || '',
            homeDelivery: product.delivery_methods.home_delivery,
            deliveryAgentId: product.delivery_methods.delivery_agent?.id || '',
            deliveryAgentName: product.delivery_methods.delivery_agent?.name || '',
        },
        payment: {
            cash: product.payment_options.cash,
            bankTransfer: product.payment_options.bank_transfer,
            mobileMoney: product.payment_options.mobile_money,
        },
        country: product.country,
        region: product.region,
        faqs:
            product.faqs?.map((faq) => ({ ...faq, question: faq.question, answer: faq.answer })) ||
            [],
    });

    useEffect(() => {
        const hasFormChanged =
            JSON.stringify({
                name: formData.name,
                price: formData.price,
                description: formData.description,
                isAvailable: formData.isAvailable,
                hasDeliveryFee: formData.hasDeliveryFee,
                delivery: formData.delivery,
                payment: formData.payment,
                country: formData.country,
                region: formData.region,
                faqs: formData.faqs.map(({ question, answer }) => ({ question, answer })),
            }) !== JSON.stringify(formChangedData);

        const hasNewImages = formData.image !== null || formData.galleryImages.length > 0;
        const hasRemovedImages =
            formData.currentGalleryImages.length !== formChangedData.currentGalleryImages.length;

        setHasChanges(hasFormChanged || hasNewImages || hasRemovedImages);
    }, [formData, formChangedData]);

    useEffect(() => {
        setFormChangedData({
            name: product.name,
            price: product.price.toString(),
            description: product.description || '',
            isAvailable: product.isAvailable,
            hasDeliveryFee: product.hasDeliveryFee,
            image: null,
            currentImage: product.image,
            galleryImages: [],
            currentGalleryImages: product.gallery_images || [],
            delivery: {
                pickup: product.delivery_methods.pickup,
                pickupAddress: product.delivery_methods.pickup_address || '',
                homeDelivery: product.delivery_methods.home_delivery,
                deliveryAgentId: product.delivery_methods.delivery_agent?.id || '',
                deliveryAgentName: product.delivery_methods.delivery_agent?.name || '',
            },
            payment: {
                cash: product.payment_options.cash,
                bankTransfer: product.payment_options.bank_transfer,
                mobileMoney: product.payment_options.mobile_money,
            },
            country: product.country,
            region: product.region,
            faqs:
                product.faqs?.map((faq) => ({
                    ...faq,
                    question: faq.question,
                    answer: faq.answer,
                })) || [],
        });
    }, [product]);

    // Handle form field changes
    const handleChange = (field: keyof EditFormData, value: any) => {
        setFormData((prev) => ({
            ...prev,
            [field]: value,
        }));

        // Clear error for this field
        if (errors[field]) {
            setErrors((prev) => ({
                ...prev,
                [field]: '',
            }));
        }
    };

    // Handle nested field changes
    const handleNestedChange = (parent: 'delivery' | 'payment', field: string, value: any) => {
        setFormData((prev) => ({
            ...prev,
            [parent]: {
                ...prev[parent],
                [field]: value,
            },
        }));

        // Clear error for this field
        const errorKey = `${parent}.${field}`;
        if (errors[errorKey]) {
            setErrors((prev) => ({
                ...prev,
                [errorKey]: '',
            }));
        }
    };

    // Validate the form based on the current step
    const validateStep = (step: number): boolean => {
        const newErrors: Record<string, string> = {};

        if (step === 1) {
            // Validate basic info
            if (!formData.name.trim()) {
                newErrors.name = 'Product name is required';
            }

            if (!formData.description.trim()) {
                newErrors.description = 'Product description is required';
            }
        } else if (step === 2) {
            // Validate delivery and payment
            if (!formData.delivery.pickup && !formData.delivery.homeDelivery) {
                newErrors['delivery.methods'] = 'At least one delivery method must be selected';
            }

            if (formData.delivery.pickup && !formData.delivery.pickupAddress.trim()) {
                newErrors['delivery.pickupAddress'] =
                    'Pickup address is required when pickup is selected';
            }

            if (formData.delivery.homeDelivery && !formData.delivery.deliveryAgentId) {
                newErrors['delivery.deliveryAgentId'] =
                    'Delivery agent is required when home delivery is selected';
            }
        } else if (step === 3) {
            // Validate location
            if (formData.region.length === 0) {
                newErrors.region = 'At least one region must be selected';
            }
        } else if (step === 4) {
            // Validate FAQs
            formData.faqs.forEach((faq, index) => {
                if (faq.question.trim() && !faq.answer.trim()) {
                    newErrors[`faqs[${index}].answer`] =
                        'Answer is required when question is provided';
                }
                if (!faq.question.trim() && faq.answer.trim()) {
                    newErrors[`faqs[${index}].question`] =
                        'Question is required when answer is provided';
                }
            });
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    // Handle next step
    const handleNextStep = () => {
        if (validateStep(currentStep)) {
            setCurrentStep((prev) => prev + 1);
            window.scrollTo(0, 0);
        }
    };

    // Handle previous step
    const handlePrevStep = () => {
        setCurrentStep((prev) => prev - 1);
        window.scrollTo(0, 0);
    };

    // Handle form submission
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateStep(currentStep)) {
            return;
        }

        setIsSubmitting(true);

        try {
            // In a real app, this would be an API call to update the product
            // For demo purposes, we'll simulate a delay and success
            await new Promise((resolve) => setTimeout(resolve, 1500));

            // Show success message
            setSuccessMessage('Product updated successfully!');

            // Reset form state
            setHasChanges(false);

            // Wait a bit before redirecting
            setTimeout(() => {
                onSuccess();
            }, 1500);
        } catch (error) {
            console.error('Error updating product:', error);
            setErrors({
                submit: 'Failed to update product. Please try again.',
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className={styles.editProductContainer}>
            <div className={styles.header}>
                <div className={styles.titleContainer}>
                    <h1 className={styles.title}>Edit Product</h1>
                    <span className={styles.productCode}>{product.product_code}</span>
                </div>
                <div className={styles.breadcrumbs}>
                    <Link href="/dashboard/products">Products</Link>
                    <span className={styles.breadcrumbSeparator}>/</span>
                    <Link href={`/dashboard/products/${product.id}`}>{product.name}</Link>
                    <span className={styles.breadcrumbSeparator}>/</span>
                    <span className={styles.currentPage}>Edit</span>
                </div>
            </div>

            <div className={styles.formProgress}>
                <div className={styles.progressSteps}>
                    <div
                        className={`${styles.progressStep} ${
                            currentStep >= 1 ? styles.active : ''
                        }`}
                    >
                        <div className={styles.stepNumber}>1</div>
                        <span className={styles.stepLabel}>Basic Info</span>
                    </div>
                    <div className={styles.progressLine}></div>
                    <div
                        className={`${styles.progressStep} ${
                            currentStep >= 2 ? styles.active : ''
                        }`}
                    >
                        <div className={styles.stepNumber}>2</div>
                        <span className={styles.stepLabel}>Delivery & Payment</span>
                    </div>
                    <div className={styles.progressLine}></div>
                    <div
                        className={`${styles.progressStep} ${
                            currentStep >= 3 ? styles.active : ''
                        }`}
                    >
                        <div className={styles.stepNumber}>3</div>
                        <span className={styles.stepLabel}>Location</span>
                    </div>
                    <div className={styles.progressLine}></div>
                    <div
                        className={`${styles.progressStep} ${
                            currentStep >= 4 ? styles.active : ''
                        }`}
                    >
                        <div className={styles.stepNumber}>4</div>
                        <span className={styles.stepLabel}>Additional Info</span>
                    </div>
                </div>
            </div>

            {successMessage && (
                <div className={styles.successMessage}>
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className={styles.successIcon}
                    >
                        <path
                            d="M22 11.08V12a10 10 0 11-5.93-9.14"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                        <path
                            d="M22 4L12 14.01l-3-3"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                    <span>{successMessage}</span>
                </div>
            )}

            <form className={styles.form} onSubmit={handleSubmit}>
                {currentStep === 1 && (
                    <EditBasicInfo formData={formData} onChange={handleChange} errors={errors} />
                )}

                {currentStep === 2 && (
                    <EditDeliveryOptions
                        delivery={formData.delivery}
                        payment={formData.payment}
                        onChange={handleNestedChange}
                        errors={errors}
                    />
                )}

                {currentStep === 3 && (
                    <EditLocationInfo
                        country={formData.country}
                        region={formData.region}
                        onChange={handleChange}
                        errors={errors}
                    />
                )}

                {currentStep === 4 && (
                    <EditFaqs faqs={formData.faqs} onChange={handleChange} errors={errors} />
                )}

                {errors.submit && <div className={styles.errorMessage}>{errors.submit}</div>}

                <div className={styles.formActions}>
                    {currentStep <= 4 ? (
                        <button
                            type="button"
                            className={styles.nextButton}
                            onClick={handleNextStep}
                        >
                            Next
                        </button>
                    ) : (
                        <button
                            type="submit"
                            className={styles.submitButton}
                            disabled={isSubmitting || !hasChanges}
                        >
                            {isSubmitting ? 'Saving Changes...' : 'Save Changes'}
                        </button>
                    )}

                    {currentStep > 1 && (
                        <button
                            type="button"
                            className={styles.backButton}
                            onClick={handlePrevStep}
                            disabled={isSubmitting}
                        >
                            Back
                        </button>
                    )}
                </div>
            </form>

            <div className={styles.cancelButtonContainer}>
                <Link href={`/dashboard/products/${product.id}`} className={styles.cancelButton}>
                    Cancel
                </Link>
            </div>
        </div>
    );
}
