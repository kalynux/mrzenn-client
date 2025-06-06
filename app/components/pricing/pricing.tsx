'use client';

import { useState, useEffect, useCallback } from 'react';
import { useLanguage } from '../language-provider';
import PaymentModal from './payment-modal';
import styles from './pricing.module.css';
import { PlanType } from '../services/types/plans';
import { PlanService } from '../services/plans.service';
import utils from '../services/utils.service';
import { useAuthStore } from '@/app/store/useAuthStore';
import { useRouter } from 'next/navigation';

interface PricingPageProps {
    planId?: string;
}

export default function Pricing({ planId }: PricingPageProps) {
    const router = useRouter();
    const { t } = useLanguage();
    const [plans, setPlans] = useState<PlanType[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [selectedPlan, setSelectedPlan] = useState<PlanType | null>(null);
    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const { language } = useLanguage();
    const { user, isAuthenticated, setRedirectPath } = useAuthStore();

    const fetchPlans = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const planService = new PlanService();
            const planData = await planService.getPlans();
            console.log({ planData });
            setPlans(planData);
            console.log({ planId });
            if (planId) {
                setSelectedPlan(planData.filter((plan) => plan._id === planId)[0]);
                setShowPaymentModal(true);
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An error occurred');
        } finally {
            setLoading(false);
            console.log(selectedPlan);
        }
    }, [planId, selectedPlan]);

    const handleStartTrial = (plan: PlanType) => {
        if (user && isAuthenticated) {
            setSelectedPlan(plan);
            setShowPaymentModal(true);
        } else {
            console.log({ plan });
            const planId = plan?._id ?? '';
            const params = new URLSearchParams({ planId }).toString();
            setRedirectPath(`/?${params}`);
            router.push('/connect');
        }
    };

    const handleCloseModal = () => {
        setShowPaymentModal(false);
        setSelectedPlan(null);
        router.push('/dashboard');
    };

    const formatDuration = (duration: number) => {
        if (duration === 0) return 'Unlimited';
        return `${duration} days`;
    };

    const formatConversationLimit = (limit: number) => {
        if (limit === -1) return 'Unlimited';
        return `${limit} conversations`;
    };

    useEffect(() => {
        fetchPlans();
    }, [fetchPlans]);

    return (
        <section id="pricing" className={`section ${styles.pricing}`}>
            <div className="container">
                <h2 className={styles.pricingTitle}>{t('pricing.title')}</h2>
                <p className={styles.pricingDescription}>{t('pricing.description')}</p>

                {loading ? (
                    <section id="pricing" className={`section ${styles.pricing}`}>
                        <div className="container">
                            <div className={styles.loading}>
                                <div className={styles.spinner}></div>
                                <p>Loading plans...</p>
                            </div>
                        </div>
                    </section>
                ) : error ? (
                    <section id="pricing" className={`section ${styles.pricing}`}>
                        <div className="container">
                            <div className={styles.error}>
                                <p>Error loading plans: {error}</p>
                                <button onClick={fetchPlans} className={styles.retryButton}>
                                    Retry
                                </button>
                            </div>
                        </div>
                    </section>
                ) : (
                    <div className={styles.planWrapper}>
                        <div className={styles.plansGrid}>
                            {plans.map((plan) => (
                                <div
                                    key={plan._id}
                                    className={`${styles.planCard} ${
                                        plan.name === 'Zenn-Auto' ? styles.featured : ''
                                    }`}
                                >
                                    {/* {plan.name === 'Zenn-Auto' && (
                                        <div className={styles.featuredBadge}>Most Popular</div>
                                    )} */}
                                    <div className={styles.planHeader}>
                                        <h3 className={styles.planName}>{plan.name}</h3>
                                        {/* <div className={styles.planType}>{plan.type.replace('_', ' ')}</div> */}
                                    </div>
                                    <div className={styles.planPricing}>
                                        {plan.promotion ? (
                                            <>
                                                <div className={styles.promoBadge}>Promotion</div>
                                                <div className={styles.currentPrice}>
                                                    {utils.formatCurrency(
                                                        plan.promotion_price,
                                                        language
                                                    )}
                                                    {plan.name === 'Zenn-Auto' && (
                                                        <span className={styles.perConversation}>
                                                            /conversation
                                                        </span>
                                                    )}
                                                </div>
                                                <span className={styles.originalPrice}>
                                                    {utils.formatCurrency(
                                                        plan.actual_price,
                                                        language
                                                    )}
                                                </span>{' '}
                                                ●{' '}
                                                <span className={styles.savings}>
                                                    Save{' '}
                                                    {utils.formatCurrency(
                                                        plan.actual_price - plan.promotion_price,
                                                        language
                                                    )}
                                                </span>
                                            </>
                                        ) : (
                                            <div className={styles.currentPrice}>
                                                {utils.formatCurrency(plan.actual_price, language)}
                                                {plan.name === 'Zenn-Auto' && (
                                                    <span className={styles.perConversation}>
                                                        /conversation
                                                    </span>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                    <div className={styles.planDetails}>
                                        <div className={styles.planInfo}>
                                            <div className={styles.infoItem}>
                                                <span className={styles.infoLabel}>Duration:</span>
                                                <span className={styles.infoValue}>
                                                    {formatDuration(plan.duration)}
                                                </span>
                                            </div>
                                            <div className={styles.infoItem}>
                                                <span className={styles.infoLabel}>
                                                    Conversations:
                                                </span>
                                                <span className={styles.infoValue}>
                                                    {formatConversationLimit(
                                                        plan.conversation_limit
                                                    )}
                                                </span>
                                            </div>
                                            {Object.keys(plan.interaction).length &&
                                                Object.keys(plan.interaction).map((key) => (
                                                    <div key={key} className={styles.infoItem}>
                                                        <span className={styles.infoLabel}>
                                                            Interation:
                                                        </span>
                                                        <span
                                                            style={{
                                                                display: 'flex',
                                                                justifyContent: 'center',
                                                                alignItems: 'center',
                                                            }}
                                                        >
                                                            <details className={styles.infoTooltip}>
                                                                <summary
                                                                    aria-label="More info"
                                                                    style={{
                                                                        cursor: 'pointer',
                                                                        listStyle: 'none',
                                                                    }}
                                                                >
                                                                    ℹ️
                                                                </summary>
                                                                <p className={styles.moreInfoDesc}>
                                                                    Applied for an automated message
                                                                    send to a delivery agent when a
                                                                    customer places an home delivery
                                                                    order.
                                                                </p>
                                                            </details>
                                                            <span className={styles.infoValue}>
                                                                {utils.formatCurrency(
                                                                    plan.interaction?.[key] ?? 0,
                                                                    language
                                                                )}{' '}
                                                                / {key}
                                                            </span>
                                                        </span>
                                                    </div>
                                                ))}
                                        </div>
                                        <div className={styles.planFeatures}>
                                            <h4>Features:</h4>
                                            <ul>
                                                {plan.features.map((feature, index) => (
                                                    <li key={index}>
                                                        <span className={styles.checkmark}>✓</span>
                                                        {feature
                                                            .replace(
                                                                '[products]',
                                                                String(plan.options.products)
                                                            )
                                                            .replace(
                                                                '[imagesPerProduct]',
                                                                String(plan.options.imagesPerProduct)
                                                            )
                                                            .replace(
                                                                '[faqs]',
                                                                String(plan.options.faqs)
                                                            )}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                    <button
                                        className={styles.planButton}
                                        onClick={() => handleStartTrial(plan)}
                                    >
                                        {plan.name === 'Zenn-Auto'
                                            ? 'Start Pay-as-you-go'
                                            : 'Start Free Trial'}
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {showPaymentModal && selectedPlan && (
                    <PaymentModal plan={selectedPlan} onClose={handleCloseModal} />
                )}
            </div>
        </section>
    );
}
