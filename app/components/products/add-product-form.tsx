'use client';

import { useState, useEffect, type FormEvent, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import BasicInfoSection from './form-sections/basic-info-section';
import DeliverySection from './form-sections/delivery-section';
import LocationSection from './form-sections/location-section';
import FaqSection from './form-sections/faq-section';
import CategorySection from './form-sections/category-section';
import SuccessScreen from './success-screen';
import styles from './add-product-form.module.css';
import { useUserPlanStore } from '@/app/store/useUserPlan';
import { MyPlanType, UserPlanLimitType } from '../services/types/plans';
import { ProductFormDataType, ProductType } from '../services/types/products';
import { ProductService } from '../services/product.service';
import { UploadAnimation } from './utils/upload-animation';
import utils from '../services/utils.service';
import { useAuthStore } from '@/app/store/useAuthStore';
import PlanSubscriptionModal from './plan-subscription-modal';
import { useLanguage } from '../language-provider';
import { formValidationTranslation } from '@/app/data/translation';

// Define the initial form state
const initialFormData: ProductFormDataType = {
    name: '',
    price: 0,
    image: null,
    imagePreview: '',
    gallery: [],
    galleryPreviews: [],
    description: '',
    category: '',
    isAvailable: false,
    hasDeliveryFee: false,
    deliveryMethods: [],
    paymentOptions: ['cash_payment'],
    country: 'Cameroon',
    region: [],
    pickupAddress: '',
    deliveryAgentId: '',
    deliveryAgentName: '',
    deliveryAgentRegion: [],
    faqs: [{ question: '', answer: '' }],
};

export interface FAQError {
    index: number;
    message: string;
}

export default function AddProductForm() {
    const router = useRouter();
    const { t, language } = useLanguage();
    const [formDataState, setFormDataState] = useState<ProductFormDataType>(initialFormData);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [currentStep, setCurrentStep] = useState(1);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [showPlanNotice, setShowPlanNotice] = useState(false);
    const [savedProduct, setSavedProduct] = useState<ProductType>();
    const [userPlanLimit, setUserPlanLimit] = useState<UserPlanLimitType>({
        maxGalleryImages: 12,
        maxFaqs: 10,
        maxProducts: 25,
    });
    const { getPlan } = useUserPlanStore();
    const { user } = useAuthStore();

    const fetchUserPlan = useCallback(async () => {
        const userPlan = await getPlan();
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

    // Check if all required fields are filled to determine if the product is available
    useEffect(() => {
        const requiredFieldsFilled =
            formDataState.name.trim() !== '' &&
            formDataState.image !== null &&
            formDataState.description.trim() !== '' &&
            formDataState.deliveryMethods.length > 0 &&
            formDataState.region.length > 0 &&
            formDataState.category.trim() !== '' &&
            (formDataState.deliveryMethods.includes('pickup')
                ? formDataState.pickupAddress.trim() !== ''
                : true) &&
            (formDataState.deliveryMethods.includes('home_delivery')
                ? formDataState.deliveryAgentId.trim() !== ''
                : true);

        setFormDataState((prev) => ({
            ...prev,
            isAvailable: requiredFieldsFilled,
        }));
    }, [
        formDataState.name,
        formDataState.image,
        formDataState.description,
        formDataState.deliveryMethods,
        formDataState.region,
        formDataState.pickupAddress,
        formDataState.deliveryAgentId,
        formDataState.category,
    ]);

    useEffect(() => {
        fetchUserPlan();
    }, [fetchUserPlan]);

    // Handle form field changes
    const handleChange = (
        field: keyof ProductFormDataType,
        value: string | boolean | string[] | File | File[] | { question: string; answer: string }[]
    ) => {
        setFormDataState((prev) => ({
            ...prev,
            [field]: value,
        }));

        // Clear error for this field when user makes a change
        if (errors[field]) {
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
            if (!formDataState.name.trim()) {
                newErrors.name = formValidationTranslation.product_name_required[language];
            }

            if (formDataState.price < 10) {
                newErrors.price = formValidationTranslation.price_min[language];
            }

            if (!formDataState.image) {
                newErrors.image = formValidationTranslation.image_required[language];
            }

            if (!formDataState.description.trim()) {
                newErrors.description =
                    formValidationTranslation.product_description_required[language];
            } else if (formDataState.description.length < 10) {
                newErrors.description =
                    formValidationTranslation.product_description_too_short[language];
            }
        } else if (step === 2) {
            if (formDataState.deliveryMethods.length === 0) {
                newErrors.deliveryMethods =
                    formValidationTranslation.delivery_method_required[language];
            }
        } else if (step === 3) {
            if (formDataState.region.length === 0) {
                newErrors.region = formValidationTranslation.region_required[language];
            }

            if (
                formDataState.deliveryMethods.includes('pickup') &&
                !formDataState.pickupAddress.trim()
            ) {
                newErrors.pickupAddress =
                    formValidationTranslation.pickup_address_required[language];
            } else if (
                formDataState.deliveryMethods.includes('pickup') &&
                formDataState.pickupAddress.length < 10
            ) {
                newErrors.pickupAddress =
                    formValidationTranslation.pickup_address_too_short[language];
            }

            if (
                formDataState.deliveryMethods.includes('home_delivery') &&
                !formDataState.deliveryAgentId.trim()
            ) {
                newErrors.deliveryAgentId =
                    formValidationTranslation.delivery_agent_required[language];
            }
        } else if (step === 4) {
            const errors: FAQError[] = [];
            const oneEmptyFaq =
                formDataState.faqs.length === 1 &&
                !formDataState.faqs[0].question &&
                !formDataState.faqs[0].answer;
            if (!oneEmptyFaq) {
                formDataState.faqs.forEach((faq, index) => {
                    const hasQuestion = !!faq.question?.trim();
                    const hasAnswer = !!faq.answer?.trim();

                    if (hasQuestion && !hasAnswer) {
                        errors.push({
                            index,
                            message: formValidationTranslation.faq_answer_required[language],
                        });
                    } else if (!hasQuestion && hasAnswer) {
                        errors.push({
                            index,
                            message: formValidationTranslation.faq_question_required[language],
                        });
                    } else if (!hasQuestion && !hasAnswer) {
                        errors.push({
                            index,
                            message: formValidationTranslation.faq_both_or_none[language],
                        });
                    } else {
                        if (faq.question.length < 3) {
                            errors.push({
                                index,
                                message: formValidationTranslation.faq_question_too_short[language],
                            });
                        }
                        if (faq.answer.length < 3) {
                            errors.push({
                                index,
                                message: formValidationTranslation.faq_answer_too_short[language],
                            });
                        }
                    }
                });
            } else {
                setFormDataState((prev) => ({
                    ...prev,
                    faqs: [],
                }));
            }

            if (errors.length > 0) {
                newErrors.faqs = errors.map((e) => `FAQ #${e.index + 1}: ${e.message}`).join(' | ');
            }
        } else if (step === 5) {
            if (!formDataState.category.trim()) {
                newErrors.category = formValidationTranslation.product_category_required[language];
            }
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
    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();

        if (!validateStep(currentStep)) {
            return;
        }

        setIsSubmitting(true);
        try {
            const productService = new ProductService();
            const product = await productService.addProduct(
                utils.cleanObject(formDataState) as ProductFormDataType
            );
            setSavedProduct(product);
            // Show success screen
            setIsSubmitted(true);
        } catch (error) {
            setErrors({
                submit: (error as Error).message || 'AN_ERROR_OCCURRED',
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    if (showPlanNotice) return <PlanSubscriptionModal onClose={() => setShowPlanNotice(false)} />;

    // If the product was successfully submitted, show the success screen
    if (isSubmitted) {
        return (
            <SuccessScreen
                productCode={savedProduct?.product_code}
                productName={formDataState.name}
                onViewDetails={() => router.push(`/dashboard/products/${savedProduct?._id}`)}
            />
        );
    }

    return (
        <div className={styles.addProductContainer}>
            <div className={styles.header}>
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className={styles.arrowBack}
                    onClick={() => router.push('/dashboard/products')}
                >
                    <path
                        d="m15 18-6-6 6-6"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
                <div className={styles.headerTitle}>
                    <div className={styles.title}>{t('add_product_title')}</div>
                    <span className={styles.subtitle}>{t('add_product_subtitle')}</span>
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
                        <span className={styles.stepLabel}>{t('basic_info')}</span>
                    </div>
                    <div className={styles.progressLine}></div>
                    <div
                        className={`${styles.progressStep} ${
                            currentStep >= 2 ? styles.active : ''
                        }`}
                    >
                        <div className={styles.stepNumber}>2</div>
                        <span className={styles.stepLabel}>{t('delivery_and_payment')}</span>
                    </div>
                    <div className={styles.progressLine}></div>
                    <div
                        className={`${styles.progressStep} ${
                            currentStep >= 3 ? styles.active : ''
                        }`}
                    >
                        <div className={styles.stepNumber}>3</div>
                        <span className={styles.stepLabel}>{t('location')}</span>
                    </div>
                    <div className={styles.progressLine}></div>
                    <div
                        className={`${styles.progressStep} ${
                            currentStep >= 4 ? styles.active : ''
                        }`}
                    >
                        <div className={styles.stepNumber}>4</div>
                        <span className={styles.stepLabel}>{t('additional_info')}</span>
                    </div>
                </div>
            </div>

            <form className={styles.form} onSubmit={handleSubmit}>
                {currentStep === 1 && (
                    <BasicInfoSection
                        planLimit={userPlanLimit}
                        formData={formDataState}
                        onChange={handleChange}
                        errors={errors}
                    />
                )}

                {currentStep === 2 && (
                    <DeliverySection
                        planLimit={userPlanLimit}
                        formData={formDataState}
                        onChange={handleChange}
                        errors={errors}
                    />
                )}

                {currentStep === 3 && (
                    <LocationSection
                        planLimit={userPlanLimit}
                        formData={formDataState}
                        onChange={handleChange}
                        errors={errors}
                    />
                )}

                {currentStep === 4 && (
                    <FaqSection
                        planLimit={userPlanLimit}
                        formData={formDataState}
                        onChange={handleChange}
                        errors={errors}
                    />
                )}

                {currentStep === 5 && (
                    <CategorySection
                        planLimit={userPlanLimit}
                        formData={formDataState}
                        onChange={handleChange}
                        errors={errors}
                    />
                )}

                {errors.submit && <div className={styles.errorMessage}>{t(errors.submit)}</div>}
                {isSubmitting && <UploadAnimation />}

                <div className={styles.formActions}>
                    {currentStep <= 5 ? (
                        <button
                            type="button"
                            className={styles.nextButton}
                            onClick={handleNextStep}
                        >
                            {currentStep === 5 ? t('upload_product_button') : t('next_button')}
                        </button>
                    ) : (
                        <button
                            type="submit"
                            className={styles.submitButton}
                            disabled={isSubmitting}
                        >
                            {isSubmitting
                                ? `${t('adding_product_button')}...`
                                : errors.submit
                                ? t('try_again')
                                : t('upload_product_button')}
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
        </div>
    );
}
