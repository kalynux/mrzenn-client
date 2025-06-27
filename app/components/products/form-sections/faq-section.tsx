'use client';

import { useState } from 'react';
import { UserPlanLimitType } from '../../services/types/plans';
import type { FAQError } from '../add-product-form';
import styles from '../add-product-form.module.css';
import { ProductFormDataType } from "../../services/types/products";
import { useLanguage } from '../../language-provider';

interface FaqSectionProps {
    formData: ProductFormDataType;
    onChange: (field: keyof ProductFormDataType, value: any) => void;
    errors: Record<string, string>;
    planLimit: UserPlanLimitType;
}

export default function FaqSection({ formData, onChange, errors, planLimit }: FaqSectionProps) {
    const [hasError, setHasError] = useState<string | FAQError[] | null>(null);
     const { t } = useLanguage();
    // Handle FAQ input changes
    const handleFaqChange = (index: number, field: 'question' | 'answer', value: string) => {
        setHasError(null);
        const updatedFaqs = [...formData.faqs];
        updatedFaqs[index] = {
            ...updatedFaqs[index],
            [field]: value,
        };
        onChange('faqs', updatedFaqs);
    };

    // Add a new FAQ
    const handleAddFaq = () => {
        if (formData.faqs.length < planLimit.maxFaqs) {
            setHasError(null);
            onChange('faqs', [...formData.faqs, { question: '', answer: '' }]);
        } else {
            setHasError('You have reach the max number of FAQs your plan allow per product');
        }
    };

    const parseFAQErrors = (errorString: string): (string | null)[] => {
        // Split combined errors by "|" and trim each part
        const errorEntries = errorString.split('|').map((err) => err.trim());

        // Initialize an array filled with null (no errors by default)
        const maxIndex = errorEntries.reduce((max, entry) => {
            const match = entry.match(/FAQ #(\d+):/);
            return match ? Math.max(max, parseInt(match[1], 10)) : max;
        }, -1);
        const errors: (string | null)[] = Array(maxIndex + 1).fill(null);

        // Populate errors at their respective indexes
        errorEntries.forEach((entry) => {
            const match = entry.match(/FAQ #(\d+): (.+)/);
            if (match) {
                const index = parseInt(match[1], 10);
                errors[index - 1] = match[2].trim(); // Store only the error message
            }
        });

        return errors;
    };

    // Remove an FAQ
    const handleRemoveFaq = (index: number) => {
        setHasError(null);
        const updatedFaqs = [...formData.faqs];
        updatedFaqs.splice(index, 1);
        onChange('faqs', updatedFaqs);
    };

    return (
    <div className={styles.formSection}>
        <h2 className={styles.sectionTitle}>
            {t('products.form-sections.faq-section.title')}
        </h2>

        <div className={styles.formGroup}>
            <label className={styles.label}>
                {t('products.form-sections.faq-section.faqs.label')}
            </label>
            <p className={styles.helpText}>
                {t('products.form-sections.faq-section.faqs.helpText')}
            </p>

            {formData.faqs.map((faq, index) => (
                <div key={index} className={styles.faqItem}>
                    <div className={styles.faqHeader}>
                        <span className={styles.faqNumber}>
                            {t('products.form-sections.faq-section.faqs.faqNumber')} {index + 1}
                        </span>
                        {index > 0 && (
                            <button
                                type="button"
                                className={styles.removeFaqButton}
                                onClick={() => handleRemoveFaq(index)}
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
                                {t('products.form-sections.faq-section.faqs.remove')}
                            </button>
                        )}
                    </div>

                    <div className={styles.faqInputGroup}>
                        <input
                            type="text"
                            className={styles.input}
                            value={faq.question}
                            onChange={(e) => handleFaqChange(index, 'question', e.target.value)}
                            placeholder={t('products.form-sections.faq-section.faqs.placeholderQuestion')}
                        />
                        <textarea
                            className={styles.textarea}
                            value={faq.answer}
                            onChange={(e) => handleFaqChange(index, 'answer', e.target.value)}
                            placeholder={t('products.form-sections.faq-section.faqs.placeholderAnswer')}
                            rows={3}
                        ></textarea>
                    </div>
                    {errors.faqs && (
                        <span className={styles.errorText}>
                            {parseFAQErrors(errors.faqs)[index] || t('products.form-sections.faq-section.errors.faq')}
                        </span>
                    )}
                </div>
            ))}
            {hasError && typeof hasError === 'string' && (
                <span className={styles.errorText}>{hasError}</span>
            )}

            {formData.faqs.length < planLimit.maxFaqs && (
                <button type="button" className={styles.addButton} onClick={handleAddFaq}>
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                            d="M12 5v14M5 12h14"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                    {t('products.form-sections.faq-section.addButton')}
                </button>
            )}
        </div>
    </div>
);

}
