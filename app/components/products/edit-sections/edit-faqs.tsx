'use client';

import { useState } from 'react';
import { UserPlanLimitType } from '../../services/types/plans';
import {
    ProductFormDataType,
    UpdateProductFormDataType,
    UpdateProductType,
} from '../../services/types/products';
import styles from './edit-sections.module.css';
import { useLanguage } from '../../language-provider';

interface FAQ {
    question: string;
    answer: string;
    id?: string;
}

interface EditFaqsProps {
    formData: UpdateProductFormDataType;
    onChange: (field: keyof UpdateProductFormDataType, value: any) => void;
    errors: Record<string, string>;
    planLimit: UserPlanLimitType;
}

export default function EditFaqs({ formData, onChange, errors, planLimit }: EditFaqsProps) {
    const { t } = useLanguage();
    const [hasError, setHasError] = useState<string | null>(null);

    // Handle updating a FAQ
    const handleFaqChange = (index: number, field: 'question' | 'answer', value: string) => {
        setHasError(null);
        const updatedFaqs = [...(formData.faqs || [])];
        updatedFaqs[index] = {
            ...updatedFaqs[index],
            [field]: value,
        };
        onChange('faqs', updatedFaqs);
    };

    // Add a new FAQ
    const handleAddFaq = () => {
        if (formData.faqs && formData.faqs.length < planLimit.maxFaqs) {
            const newFaq = {
                question: '',
                answer: '',
                id: Math.random().toString(36).substring(2, 9),
            };
            onChange('faqs', [...(formData.faqs || []), newFaq]);
        } else {
            setHasError('max_faqs_reached');
        }
    };

    // Remove a FAQ
    const handleRemoveFaq = (index: number) => {
        const updatedFaqs = [...(formData.faqs || [])];
        updatedFaqs.splice(index, 1);
        onChange('faqs', updatedFaqs);
    };

    return (
        <div className={styles.formSection}>
            <h2 className={styles.sectionTitle}>{t('faq_title')}</h2>
            <p className={styles.sectionDescription}>{t('faq_description_desc')}</p>

            {formData.faqs &&
                formData.faqs.map((faq, index) => (
                    <div key={faq._id || index} className={styles.faqItem}>
                        <div className={styles.faqHeader}>
                            <h3 className={styles.faqNumber}>{`${t('faq_prefix')} #${
                                index + 1
                            }`}</h3>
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
                                <span>{t('remove_button')}</span>
                            </button>
                        </div>

                        <div className={styles.formGroup}>
                            <label htmlFor={`faq-question-${index}`} className={styles.label}>
                                {t('faq_question_label')}
                            </label>
                            <input
                                type="text"
                                id={`faq-question-${index}`}
                                className={`${styles.input} ${
                                    errors[`faqs[${index}].question`] ? styles.inputError : ''
                                }`}
                                value={faq.question}
                                onChange={(e) => handleFaqChange(index, 'question', e.target.value)}
                                placeholder={t('faq_question_placeholder')}
                            />
                            {errors[`faqs[${index}].question`] && (
                                <span className={styles.errorText}>
                                    {errors[`faqs[${index}].question`]}
                                </span>
                            )}
                        </div>

                        <div className={styles.formGroup}>
                            <label htmlFor={`faq-answer-${index}`} className={styles.label}>
                                {t('faq_answer_label')}
                            </label>
                            <textarea
                                id={`faq-answer-${index}`}
                                className={`${styles.textarea} ${
                                    errors[`faqs[${index}].answer`] ? styles.inputError : ''
                                }`}
                                value={faq.answer}
                                onChange={(e) => handleFaqChange(index, 'answer', e.target.value)}
                                placeholder={t('faq_answer_placeholder')}
                                rows={3}
                            ></textarea>
                            {errors[`faqs[${index}].answer`] && (
                                <span className={styles.errorText}>
                                    {errors[`faqs[${index}].answer`]}
                                </span>
                            )}
                        </div>
                    </div>
                ))}

            {hasError && typeof hasError === 'string' && (
                <span className={styles.errorText}>{t(hasError)}</span>
            )}

            {formData.faqs && formData.faqs.length < planLimit.maxFaqs && (
                <button type="button" className={styles.addFaqButton} onClick={handleAddFaq}>
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                            d="M12 5v14M5 12h14"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                    <span>{t('add_faq_button')}</span>
                </button>
            )}
        </div>
    );
}
