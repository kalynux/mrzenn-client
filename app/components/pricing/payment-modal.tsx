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

interface PaymentModalProps {
    plan: PlanType;
    onClose: (e?: boolean) => void;
}

export default function PaymentModal({ plan, onClose }: PaymentModalProps) {
    const isAutoPlan = plan.type === 'AUTO';
    const { t } = useLanguage();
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
    const { language } = useLanguage();

    const validateForm = () => {
        const newErrors: Record<string, string> = {};

        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
        }

        if (!formData.phone.trim()) {
            newErrors.phone = 'Phone number is required';
        } else if (!/^\+?[1-9]\d{1,14}$/.test(formData.phone.replace(/\s/g, ''))) {
            newErrors.phone = 'Invalid phone number format';
        }

        if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Invalid email format';
        }

        if (formData.amount <= 999) {
            newErrors.amount = 'A valid payment amount is required (minimum 1000)';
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
                reason: `Payment for ${plan.name} plan`,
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
            alert((error as Error).message || 'Payment failed. Please try again.');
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
                    alert(
                        `Your Free-Trial to ZENN-${
                            data.plan_type
                        } has successfully been activated!${
                            data.end_date ? ' - End: ' + data.end_date : ''
                        }`
                    );
                    return onClose(true);
                }
            }
        } catch (error) {
            alert((error as Error).message || 'An error occured while subcribing. Try again');
        } finally {
            setLoading(false);
        }
    }, [onClose, plan._id]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]:
                name === 'amount'
                    ? Number(value)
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
                    <h2>Payment Information</h2>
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
                        <label htmlFor="paymentType">Payment Method</label>
                        <select
                            id="paymentType"
                            name="paymentType"
                            value={formData.paymentType}
                            onChange={handleInputChange}
                            className={styles.formControl}
                        >
                            <option value="MOMO">Mobile Money (MOMO)</option>
                            <option value="OM">Orange Money (OM)</option>
                            <option value="MOBILE">Mobile Payment</option>
                        </select>
                    </div> */}

                    <div className={styles.formGroup}>
                        <label htmlFor="name">Full Name *</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            className={`${styles.formControl} ${errors.name ? styles.error : ''}`}
                            placeholder="Enter your full name"
                        />
                        {errors.name && <span className={styles.errorText}>{errors.name}</span>}
                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="phone">Phone Number *</label>
                        <input
                            type="tel"
                            id="phone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            className={`${styles.formControl} ${errors.phone ? styles.error : ''}`}
                            placeholder="+237 6XX XXX XXX"
                        />
                        {errors.phone && <span className={styles.errorText}>{errors.phone}</span>}
                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="email">Email (Optional)</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            className={`${styles.formControl} ${errors.email ? styles.error : ''}`}
                            placeholder="your.email@example.com"
                        />
                        {errors.email && <span className={styles.errorText}>{errors.email}</span>}
                    </div>

                    {isAutoPlan && !isTrial && (
                        <div className={styles.formGroup}>
                            <label htmlFor="amount">Amount ({plan.currency || 'FCFA'}) *</label>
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
                                step="500"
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
                            Cancel
                        </button>
                        <button type="submit" className={styles.submitButton} disabled={loading}>
                            {loading ? 'Processing...' : isTrial ? 'Subscribe' : 'Process Payment'}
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
