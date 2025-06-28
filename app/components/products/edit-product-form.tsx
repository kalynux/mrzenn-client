'use client';

import type React from 'react';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
// import { ProductData } from '@/app/dashboard/products/[id]/edit/page';
import EditBasicInfo from './edit-sections/edit-basic-info';
import EditDeliveryOptions from './edit-sections/edit-delivery-options';
import EditLocationInfo from './edit-sections/edit-location-info';
import EditFaqs from './edit-sections/edit-faqs';
import styles from './edit-product-form.module.css';
import {
    ProductFormDataType,
    ProductType,
    UpdateProductFormDataType,
    UpdateProductType,
} from '../services/types/products';
import { UserPlanLimitType } from '../services/types/plans';
import { useUserPlanStore } from '@/app/store/useUserPlan';
import { ProductService } from '../services/product.service';
import { UploadAnimation } from './utils/upload-animation';
import utils from '../services/utils.service';
import { useAuthStore } from '@/app/store/useAuthStore';

// Define the form data structure for editing
// export interface UpdateProductType {
//     name: string;
//     price: string;
//     description: string;
//     isAvailable: boolean;
//     hasDeliveryFee: boolean;
//     image: File | null;
//     currentImage: string;
//     galleryImages: File[];
//     currentGalleryImages: string[];
//     delivery: {
//         pickup: boolean;
//         pickupAddress: string;
//         homeDelivery: boolean;
//         deliveryAgentId: string;
//         deliveryAgentName: string;
//     };
//     payment: {
//         cash: boolean;
//         bankTransfer: boolean;
//         mobileMoney: boolean;
//     };
//     country: string;
//     region: string[];
//     faqs: {
//         question: string;
//         answer: string;
//         id?: string;
//     }[];
// }

interface EditProductFormProps {
    product: ProductType;
    onSuccess: () => void;
}

export default function EditProductForm({ product, onSuccess }: EditProductFormProps) {
    // Initialize form data from product
    const initialFormData: UpdateProductFormDataType = {
        productId: product._id,
        name: product.name,
        price: Number(product.price),
        description: product.description,
        isAvailable: product.isAvailable,
        hasDeliveryFee: product.hasDeliveryFee,
        image: null,
        imagePreview: product.image[0],
        gallery: [],
        galleryPreviews: product.gallery,
        category: '',
        deliveryMethods: product.deliveryMethods,
        paymentOptions: product.paymentOptions,
        country: product.country,
        region: product.region,
        pickupAddress: product.pickupAddress || '',
        faqs: product.faqs,
        deliveryAgentId:
            typeof product.deliveryAgentId === 'string'
                ? product.deliveryAgentId
                : product.deliveryAgentId?._id || '',
        deliveryAgentRegion:
            typeof product.deliveryAgentId === 'string'
                ? []
                : product.deliveryAgentId?.region || [],
        deliveryAgentName:
            typeof product.deliveryAgentId === 'string' ? '' : product.deliveryAgentId?.name || '',
    };

    const [formData, setFormData] = useState<UpdateProductFormDataType>(initialFormData);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [currentStep, setCurrentStep] = useState(1);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [hasChanges, setHasChanges] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const [userPlanLimit, setUserPlanLimit] = useState<UserPlanLimitType>({
        maxGalleryImages: 12,
        maxFaqs: 10,
        maxProducts: 25,
    });

    const { getPlan } = useUserPlanStore();
    const { user } = useAuthStore();

    const fetchUserPlan = useCallback(async () => {
        const userPlan = await getPlan();
        console.log({ userPlan });
        if (
            'error' in userPlan ||
            !user ||
            ('vendorId' in userPlan && userPlan.vendorId !== user._id)
        ) {
            if ('error' in userPlan) {
                console.error('Failed to fetch plan:', userPlan.error);
            } else {
                console.error('Failed to fetch plan');
            }
        } else {
            setUserPlanLimit({
                maxGalleryImages: Number(userPlan.planId.options.imagesPerProduct),
                maxFaqs: Number(userPlan.planId.options.faqs),
                maxProducts: Number(userPlan.planId.options.products),
            });
        }
    }, [getPlan]);

    useEffect(() => {
        fetchUserPlan();
    }, [fetchUserPlan]);

    // useEffect(() => {
    //     setFormChangedData({
    //         name: product.name,
    //         price: product.price.toString(),
    //         description: product.description || '',
    //         isAvailable: product.isAvailable,
    //         hasDeliveryFee: product.hasDeliveryFee,
    //         image: null,
    //         currentImage: product.image,
    //         galleryImages: [],
    //         currentGalleryImages: product.gallery_images || [],
    //         delivery: {
    //             pickup: product.delivery_methods.pickup,
    //             pickupAddress: product.delivery_methods.pickup_address || '',
    //             homeDelivery: product.delivery_methods.home_delivery,
    //             deliveryAgentId: product.delivery_methods.delivery_agent?.id || '',
    //             deliveryAgentName: product.delivery_methods.delivery_agent?.name || '',
    //         },
    //         payment: {
    //             cash: product.payment_options.cash,
    //             bankTransfer: product.payment_options.bank_transfer,
    //             mobileMoney: product.payment_options.mobile_money,
    //         },
    //         country: product.country,
    //         region: product.region,
    //         faqs:
    //             product.faqs?.map((faq) => ({
    //                 ...faq,
    //                 question: faq.question,
    //                 answer: faq.answer,
    //             })) || [],
    //     });
    // }, [product]);

    // Handle form field changes

    // const handleChange = (field: keyof UpdateProductType, value: any) => {
    //     setFormData((prev) => ({
    //         ...prev,
    //         [field]: value,
    //     }));

    //     // Clear error for this field
    //     if (errors[field]) {
    //         setErrors((prev) => ({
    //             ...prev,
    //             [field]: '',
    //         }));
    //     }
    // };

    const handleChange = (
        field: keyof UpdateProductFormDataType,
        value: string | boolean | string[] | File | File[] | { question: string; answer: string }[]
    ) => {
        setHasChanges(true);
        setFormData((prev) => ({
            ...prev,
            [field]: value,
        }));

        // Clear error for this field when user makes a change
        if (field === 'faqs') {
            setErrors((prev) => {
                const newErrors = { ...prev };
                Object.keys(newErrors).forEach((key) => {
                    if (key.startsWith(`faqs`)) {
                        delete newErrors[key];
                    }
                });

                console.log({ newErrors });
                return newErrors;
            });
        } else if (errors[field]) {
            setErrors((prev) => ({
                ...prev,
                [field]: '',
            }));
        }
    };

    // Validate the form based on the current step
    const validateStep = (step: number): boolean => {
        const newErrors: Record<string, string> = {};

        if (step === 1) {
            // Validate basic info
            if (!(formData.name || '').trim()) {
                newErrors.name = 'Product name is required';
            }

            if ((formData.price || 0) < 9) {
                newErrors.price = 'Please enter a valid price. (Should not be less than 10)';
            }

            if (!formData.imagePreview && !formData.image) {
                newErrors.image = 'Main product image is required';
            }

            if (!(formData.description || '').trim()) {
                newErrors.description = 'Product description is required';
            } else if ((formData.description?.length || 0) < 10) {
                newErrors.description =
                    'Product description is too short, should be atleast 10 characters';
            }
        } else if (step === 2) {
            // Validate delivery and payment
            if ((formData.deliveryMethods?.length || 0) === 0) {
                newErrors.deliveryMethods = 'At least one delivery method must be selected';
            }
        } else if (step === 3) {
            // Validate location
            if ((formData.region?.length || 0) === 0) {
                newErrors.region = 'At least one region must be selected';
            }

            if (
                (formData.deliveryMethods?.includes('pickup') || false) &&
                !(formData.pickupAddress || '').trim()
            ) {
                newErrors.pickupAddress = 'Pickup address is required when pickup is selected';
            } else if (
                (formData.deliveryMethods?.includes('pickup') || false) &&
                (formData.pickupAddress?.length || 0) < 10
            ) {
                newErrors.pickupAddress =
                    'Pickup address is too short, should be atleast 10 characters';
            }

            if (
                (formData.deliveryMethods?.includes('home_delivery') || false) &&
                !(formData.deliveryAgentId || '').trim()
            ) {
                newErrors.deliveryAgentId =
                    'Delivery agent is required when home delivery is selected';
            }
        } else if (step === 4) {
            // Validate FAQs
            (formData.faqs || []).forEach((faq, index) => {
                if ((faq.question || '').trim() && !(faq.answer || '').trim()) {
                    newErrors[`faqs[${index}].answer`] =
                        'Answer is required when question is provided';
                }
                if (!(faq.question || '').trim() && (faq.answer || '').trim()) {
                    newErrors[`faqs[${index}].question`] =
                        'Question is required when answer is provided';
                }
            });
        } else if (step === 5) {
            // Validate category
            // if (!(formData.category || '').trim()) {
            //     newErrors.category = 'Product category is required';
            // }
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
            const productService = new ProductService();
            await productService.updateProduct(
                utils.cleanObject(formData) as UpdateProductFormDataType
            );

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
                submit: (error as Error).message || 'Failed to update product. Please try again.',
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
                    <Link href={`/dashboard/products/${product._id}`}>{product.name}</Link>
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
                    <EditBasicInfo
                        formData={formData}
                        onChange={handleChange}
                        errors={errors}
                        planLimit={userPlanLimit}
                    />
                )}

                {currentStep === 2 && (
                    <EditDeliveryOptions
                        formData={formData}
                        onChange={handleChange}
                        errors={errors}
                    />
                )}

                {currentStep === 3 && (
                    <EditLocationInfo formData={formData} onChange={handleChange} errors={errors} />
                )}

                {currentStep === 4 && (
                    <EditFaqs
                        formData={formData}
                        onChange={handleChange}
                        errors={errors}
                        planLimit={userPlanLimit}
                    />
                )}

                {errors.submit && <div className={styles.errorMessage}>{errors.submit}</div>}
                {isSubmitting && <UploadAnimation />}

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

            {!isSubmitting && (
                <div className={styles.cancelButtonContainer}>
                    <Link
                        href={`/dashboard/products/${product._id}`}
                        className={styles.cancelButton}
                    >
                        Cancel
                    </Link>
                </div>
            )}
        </div>
    );
}
