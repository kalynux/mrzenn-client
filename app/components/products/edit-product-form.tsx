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
import PlanSubscriptionModal from './plan-subscription-modal';
import { useLanguage } from '../language-provider';
import { formValidationTranslation } from '@/app/data/translation';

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
    const [showPlanNotice, setShowPlanNotice] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const [userPlanLimit, setUserPlanLimit] = useState<UserPlanLimitType>({
        maxGalleryImages: 12,
        maxFaqs: 10,
        maxProducts: 25,
    });

    const { getPlan } = useUserPlanStore();
    const { user } = useAuthStore();
    const { t, language } = useLanguage();

    const fetchUserPlan = useCallback(async () => {
        const userPlan = await getPlan();
        console.log({ userPlan });
        if (
            !userPlan ||
            (typeof userPlan === 'object' && 'error' in userPlan) ||
            !user ||
            (userPlan && 'vendorId' in userPlan && userPlan.vendorId !== user._id)
        ) {
            setShowPlanNotice(true);
        } else {
            setUserPlanLimit({
                maxGalleryImages: Number(userPlan.planId.options.imagesPerProduct),
                maxFaqs: Number(userPlan.planId.options.faqs),
                maxProducts: Number(userPlan.planId.options.products),
            });
        }
    }, [getPlan, user]);

    useEffect(() => {
        fetchUserPlan();
    }, [fetchUserPlan]);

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
            if (!(formData.name || '').trim()) {
                newErrors.name = formValidationTranslation.product_name_required[language];
            }

            if ((formData.price || 0) < 10) {
                newErrors.price = formValidationTranslation.price_min[language];
            }

            if (!formData.imagePreview && !formData.image) {
                newErrors.image = formValidationTranslation.image_required[language];
            }

            if (!(formData.description || '').trim()) {
                newErrors.description =
                    formValidationTranslation.product_description_required[language];
            } else if ((formData.description?.length || 0) < 10) {
                newErrors.description =
                    formValidationTranslation.product_description_too_short[language];
            }
        } else if (step === 2) {
            if ((formData.deliveryMethods?.length || 0) === 0) {
                newErrors.deliveryMethods =
                    formValidationTranslation.delivery_method_required[language];
            }
        } else if (step === 3) {
            if ((formData.region?.length || 0) === 0) {
                newErrors.region = formValidationTranslation.region_required[language];
            }

            if (
                (formData.deliveryMethods?.includes('pickup') || false) &&
                !(formData.pickupAddress || '').trim()
            ) {
                newErrors.pickupAddress =
                    formValidationTranslation.pickup_address_required[language];
            } else if (
                (formData.deliveryMethods?.includes('pickup') || false) &&
                (formData.pickupAddress?.length || 0) < 10
            ) {
                newErrors.pickupAddress =
                    formValidationTranslation.pickup_address_too_short[language];
            }

            if (
                (formData.deliveryMethods?.includes('home_delivery') || false) &&
                !(formData.deliveryAgentId || '').trim()
            ) {
                newErrors.deliveryAgentId =
                    formValidationTranslation.delivery_agent_required[language];
            }
        } else if (step === 4) {
            (formData.faqs || []).forEach((faq, index) => {
                if ((faq.question || '').trim() && !(faq.answer || '').trim()) {
                    newErrors[`faqs[${index}].answer`] =
                        formValidationTranslation.faq_answer_required[language];
                } else if (!(faq.question || '').trim() && (faq.answer || '').trim()) {
                    newErrors[`faqs[${index}].question`] =
                        formValidationTranslation.faq_question_required[language];
                } else if (!(faq.question || '').trim() && !(faq.answer || '').trim()) {
                    newErrors[`faqs[${index}].question`] =
                        formValidationTranslation.faq_both_or_none[language];
                    newErrors[`faqs[${index}].answer`] =
                        formValidationTranslation.faq_both_or_none[language];
                } else {
                    if ((faq.question || '').trim().length < 3) {
                        newErrors[`faqs[${index}].question`] =
                            formValidationTranslation.faq_question_too_short[language];
                    }
                    if ((faq.answer || '').trim().length < 3) {
                        newErrors[`faqs[${index}].answer`] =
                            formValidationTranslation.faq_answer_too_short[language];
                    }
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
            setSuccessMessage('product_updated_successfully');

            // Wait a bit before redirecting
            setTimeout(() => {
                onSuccess();
            });
        } catch (error) {
            setErrors({
                submit: (error as Error).message || 'AN_ERROR_OCCURRED',
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    if (showPlanNotice) return <PlanSubscriptionModal onClose={()=> setShowPlanNotice(false)} />;

    return (
        <div className={styles.editProductContainer}>
            <div className={styles.header}>
                <div className={styles.titleContainer}>
                    <h1 className={styles.title}>{t('edit_product')}</h1>
                    <span className={styles.productCode}>{product.product_code}</span>
                </div>
                <div className={styles.breadcrumbs}>
                    <Link href="/dashboard/products">{t('products')}</Link>
                    <span className={styles.breadcrumbSeparator}>/</span>
                    <Link href={`/dashboard/products/${product._id}`}>{product.name}</Link>
                    <span className={styles.breadcrumbSeparator}>/</span>
                    <span className={styles.currentPage}>{t('edit')}</span>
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
                        <span className={styles.stepLabel}>{t('step_basic_info')}</span>
                    </div>
                    <div className={styles.progressLine}></div>
                    <div
                        className={`${styles.progressStep} ${
                            currentStep >= 2 ? styles.active : ''
                        }`}
                    >
                        <div className={styles.stepNumber}>2</div>
                        <span className={styles.stepLabel}>{t('step_delivery_payment')}</span>
                    </div>
                    <div className={styles.progressLine}></div>
                    <div
                        className={`${styles.progressStep} ${
                            currentStep >= 3 ? styles.active : ''
                        }`}
                    >
                        <div className={styles.stepNumber}>3</div>
                        <span className={styles.stepLabel}>{t('step_location')}</span>
                    </div>
                    <div className={styles.progressLine}></div>
                    <div
                        className={`${styles.progressStep} ${
                            currentStep >= 4 ? styles.active : ''
                        }`}
                    >
                        <div className={styles.stepNumber}>4</div>
                        <span className={styles.stepLabel}>{t('step_additional_info')}</span>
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
                    <span>{t(successMessage)}</span>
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

                {errors.submit && <div className={styles.errorMessage}>{t(errors.submit)}</div>}
                {isSubmitting && <UploadAnimation />}

                <div className={styles.formActions}>
                    {currentStep <= 4 ? (
                        <button
                            type="button"
                            className={styles.nextButton}
                            onClick={handleNextStep}
                        >
                            {t('next_button')}
                        </button>
                    ) : (
                        <button
                            type="submit"
                            className={styles.submitButton}
                            disabled={isSubmitting || !hasChanges}
                        >
                            {isSubmitting
                                ? t('saving_changes_button')
                                : !hasChanges
                                ? t('no_change_to_save')
                                : t('save_changes_button')}
                        </button>
                    )}

                    {currentStep > 1 && (
                        <button
                            type="button"
                            className={styles.backButton}
                            onClick={handlePrevStep}
                            disabled={isSubmitting}
                        >
                            {t('back_button')}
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
                        {t('cancel_button')}
                    </Link>
                </div>
            )}
        </div>
    );
}
