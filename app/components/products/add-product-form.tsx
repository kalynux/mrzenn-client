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
    }, [fetchUserPlan])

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
            // Validate basic info
            if (!formDataState.name.trim()) {
                newErrors.name = 'Product name is required';
            }

            if (formDataState.price < 9) {
                newErrors.price = 'Please enter a valid price. (Should not be less than 10)';
            }

            if (!formDataState.image) {
                newErrors.image = 'Main product image is required';
            }

            if (!formDataState.description.trim()) {
                newErrors.description = 'Product description is required';
            } else if (formDataState.description.length < 10) {
                newErrors.description =
                    'Product description is too short, should be atleast 10 characters';
            }
        } else if (step === 2) {
            // Validate delivery and payment
            if (formDataState.deliveryMethods.length === 0) {
                newErrors.deliveryMethods = 'At least one delivery method must be selected';
            }
        } else if (step === 3) {
            // Validate location
            if (formDataState.region.length === 0) {
                newErrors.region = 'At least one region must be selected';
            }

            if (
                formDataState.deliveryMethods.includes('pickup') &&
                !formDataState.pickupAddress.trim()
            ) {
                newErrors.pickupAddress = 'Pickup address is required when pickup is selected';
            } else if (
                formDataState.deliveryMethods.includes('pickup') &&
                formDataState.pickupAddress.length < 10
            ) {
                newErrors.pickupAddress =
                    'Pickup address is too short, should be atleast 10 characters';
            }

            if (
                formDataState.deliveryMethods.includes('home_delivery') &&
                !formDataState.deliveryAgentId.trim()
            ) {
                newErrors.deliveryAgentId =
                    'Delivery agent is required when home delivery is selected';
            }
        } else if (step === 4) {
            // Validate FAQs
            const errors: FAQError[] = [];
            const oneEmptyFaq =
                formDataState.faqs.length === 1 &&
                !formDataState.faqs[0].question &&
                !formDataState.faqs[0].answer;
            if (!oneEmptyFaq) {
                formDataState.faqs.forEach((faq, index) => {
                    const hasQuestion = !!faq.question?.trim();
                    const hasAnswer = !!faq.answer?.trim();

                    // Case: Question without answer
                    if (hasQuestion && !hasAnswer) {
                        errors.push({
                            index,
                            message: 'Answer is required when a question exists',
                        });
                    }
                    // Case: Answer without question
                    else if (!hasQuestion && hasAnswer) {
                        errors.push({
                            index,
                            message: 'Question is required when an answer exists',
                        });
                    }
                    // Case: Neither question nor answer (only allowed for first item if it's the only item)
                    else if (!hasQuestion && !hasAnswer) {
                        errors.push({
                            index,
                            message: 'FAQ must have either both question and answer or neither',
                        });
                    } else if (faq.question.length < 3) {
                        errors.push({
                            index,
                            message: 'Question is too short, should be atleast 3 characters',
                        });
                    } else if (faq.answer.length < 3) {
                        errors.push({
                            index,
                            message: 'Answer is too short, should be atleast 3 characters',
                        });
                    }
                });
            } else {
                // clear the faq
                setFormDataState((prev) => ({
                    ...prev,
                    faqs: [],
                }));
            }
            if (errors.length > 0) {
                newErrors.faqs = errors.map((e) => `FAQ #${e.index + 1}: ${e.message}`).join(' | ');
            }
        } else if (step === 5) {
            // Validate category
            if (!formDataState.category.trim()) {
                newErrors.category = 'Product category is required';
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
                submit: (error as Error).message || 'Failed to add product. Please try again.',
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    if (showPlanNotice) return <PlanSubscriptionModal />;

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
                    onClick={() => router.back()}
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
                    <div className={styles.title}>Add New Product</div>
                    <span className={styles.subtitle}>
                        Fill in the details to add a new product to your inventory
                    </span>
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

                {errors.submit && <div className={styles.errorMessage}>{errors.submit}</div>}
                {isSubmitting && <UploadAnimation />}

                <div className={styles.formActions}>
                    {currentStep <= 5 ? (
                        <button
                            type="button"
                            className={styles.nextButton}
                            onClick={handleNextStep}
                        >
                            {currentStep === 5 ? 'Upload Product' : 'Next'}
                        </button>
                    ) : (
                        <button
                            type="submit"
                            className={styles.submitButton}
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? 'Adding Product...' : 'Upload Product'}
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
        </div>
    );
}
