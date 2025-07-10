'use client';

import type React from 'react';

import { useCallback, useEffect, useState } from 'react';
import styles from './payment-modal.module.css';
import { PaymentInfo, PlanType } from '../services/types/plans';
import utils from '../services/utils.service';
import { useLanguage } from '../language-provider';
import { useAuthStore } from '@/app/store/useAuthStore';
import PaymentConfirmationModal from './payment-confirmation-modal';
import { PlanService } from '../services/plans.service';
import { formValidationTranslation } from '@/app/data/translation';

interface PaymentModalProps {
    plan: PlanType;
    onClose: (e?: boolean) => void;
}

export default function PaymentModal({ plan, onClose }: PaymentModalProps) {
    const isAutoPlan = plan.type === 'AUTO';
    const { t, language } = useLanguage();
    const { user } = useAuthStore();
    const [formData, setFormData] = useState({
        paymentType: 'MOBILE' as 'MOMO' | 'OM' | 'MOBILE',
        phone: user?.primaryPhone || user?.whatsapp || '',
        name: user?.name || '',
        email: user?.email || '',
        amount: isAutoPlan ? 5000 : plan.promotion ? plan.promotion_price : plan.actual_price,
    });
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [showConfirmation, setShowConfirmation] = useState(false);
    const [transactionData, setTransactionData] = useState<any>(null);
    const [isTrial, setIsTrial] = useState(false);

    const validateForm = () => {
        const newErrors: Record<string, string> = {};

        if (!formData.name.trim()) {
            newErrors.name = formValidationTranslation.name_required[language];
        }

        if (!formData.phone.trim()) {
            newErrors.phone = formValidationTranslation.primary_phone_required[language];
        } else if (!/^\+?[1-9]\d{1,14}$/.test(formData.phone.replace(/\s/g, ''))) {
            newErrors.phone = formValidationTranslation.phone_invalid[language];
        }

        if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = formValidationTranslation.email_invalid[language];
        }

        if (formData.amount < 1000) {
            newErrors.amount = formValidationTranslation.payment_amount_min[language];
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        setLoading(true);

        const paymentData: PaymentInfo = {
            planId: plan._id,
            paymentType: 'MOBILE',
            paymentInfo: {
                amount: formData.amount,
                phone: formData.phone,
                name: formData.name,
                // currency: plan.currency,
                reason: t('payment_for_plan').replace('{{plan.name}}', plan.name),
                email: formData.email || undefined,
            },
        };

        try {
            const planService = new PlanService();
            const data = await planService.initMobilePayment(paymentData);
            setTransactionData({
                paymentResponse: data,
                paymentInfo: paymentData,
            });
            setShowConfirmation(true);
        } catch (error) {
            alert(t((error as Error).message || 'AN_ERROR_OCCURRED'));
        } finally {
            setLoading(false);
        }
    };

    const checkUserPlan = useCallback(async () => {
        try {
            setLoading(true);
            const planService = new PlanService();
            const data = await planService.getMyPlans();
            if (!data) {
                setIsTrial(true);
                const data = await planService.startFreeTrial(plan._id);
                if (data) {
                    let endDateText = '';
                    if (data.end_date) {
                        endDateText = t('free_trial_end_date').replace(
                            '{{end_date}}',
                            String(data.end_date)
                        );
                    }

                    alert(
                        t('free_trial_activated')
                            .replace('{{plan_type}}', data.plan_type)
                            .replace('{{end_date}}', endDateText)
                    );
                    return onClose(true);
                }
            }
        } catch (error) {
            alert(t((error as Error).message || 'AN_ERROR_OCCURRED'));
        } finally {
            setLoading(false);
        }
    }, [onClose, plan._id, t]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]:
                name === 'amount'
                    ? value
                        ? Number(value)
                        : ''
                    : name === 'phone'
                    ? value.toString().startsWith('+')
                        ? value
                        : !value
                        ? ''
                        : `+${value}`
                    : value,
        }));

        // Clear error when user starts typing
        if (errors[name]) {
            setErrors((prev) => ({
                ...prev,
                [name]: '',
            }));
        }
    };

    useEffect(() => {
        checkUserPlan();
    }, [checkUserPlan]);

    return (
        <div
            className={styles.modalOverlay}
            onClick={() => !loading && !showConfirmation && onClose()}
        >
            <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
                <div className={styles.modalHeader}>
                    <h2>{t('payment_information_title')}</h2>
                    <button
                        className={styles.closeButton}
                        onClick={() => !loading && !showConfirmation && onClose()}
                    >
                        ×
                    </button>
                </div>

                <div className={styles.planSummary}>
                    <span>{plan.name}</span> ●{' '}
                    <span className={styles.planPrice}>
                        {utils.formatCurrency(
                            plan.promotion ? plan.promotion_price : plan.actual_price,
                            language
                        )}
                        {plan.name === 'Zenn-Auto' && (
                            <span className={styles.perConversation}>/{t('conversation')}</span>
                        )}
                    </span>
                </div>

                <form onSubmit={handleSubmit} className={styles.paymentForm}>
                    {/* <div className={styles.formGroup}>
                        <label htmlFor="paymentType">{t('label_payment_method')}</label>
                        <select
                            id="paymentType"
                            name="paymentType"
                            value={formData.paymentType}
                            onChange={handleInputChange}
                            className={styles.formControl}
                        >
                            <option value="MOMO">{t('option_momo')}</option>
                            <option value="OM">{t('option_om')}</option>
                            <option value="MOBILE">{t('option_mobile_payment')}</option>
                        </select>
                    </div> */}

                    <div className={styles.formGroup}>
                        <label htmlFor="name">{t('label_full_name')} *</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            className={`${styles.formControl} ${errors.name ? styles.error : ''}`}
                            placeholder={t('placeholder_full_name')}
                        />
                        {errors.name && <span className={styles.errorText}>{errors.name}</span>}
                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="phone">{t('label_phone_number')} *</label>
                        <input
                            type="tel"
                            id="phone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            className={`${styles.formControl} ${errors.phone ? styles.error : ''}`}
                            placeholder={t('placeholder_phone')}
                        />
                        {errors.phone && <span className={styles.errorText}>{errors.phone}</span>}
                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="email">{t('label_email_optional')}</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            className={`${styles.formControl} ${errors.email ? styles.error : ''}`}
                            placeholder={t('placeholder_email')}
                        />
                        {errors.email && <span className={styles.errorText}>{errors.email}</span>}
                    </div>

                    {isAutoPlan && !isTrial && (
                        <div className={styles.formGroup}>
                            <label htmlFor="amount">
                                {t('label_amount')} ({plan.currency || 'FCFA'}) *
                            </label>
                            <input
                                type="number"
                                id="amount"
                                name="amount"
                                value={formData.amount}
                                onChange={handleInputChange}
                                className={`${styles.formControl} ${
                                    errors.amount ? styles.error : ''
                                }`}
                                min="1000"
                                disabled={!isAutoPlan}
                            />
                            {errors.amount && (
                                <span className={styles.errorText}>{errors.amount}</span>
                            )}
                        </div>
                    )}

                    <div className={styles.formActions}>
                        <button
                            type="button"
                            onClick={() => !loading && !showConfirmation && onClose()}
                            className={styles.cancelButton}
                            disabled={loading}
                        >
                            {t('button_cancel')}
                        </button>
                        <button type="submit" className={styles.submitButton} disabled={loading}>
                            {loading
                                ? t('button_processing')
                                : isTrial
                                ? t('button_subscribe')
                                : t('button_process_payment')}
                        </button>
                    </div>
                </form>
            </div>
            {showConfirmation && transactionData && (
                <PaymentConfirmationModal
                    onClose={() => {
                        setShowConfirmation(false);
                        onClose(true);
                    }}
                    data={transactionData}
                />
            )}
        </div>
    );
}
