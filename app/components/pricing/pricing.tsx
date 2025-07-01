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
    const { t, language } = useLanguage();
    const [plans, setPlans] = useState<PlanType[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [selectedPlan, setSelectedPlan] = useState<PlanType | null>(null);
    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const { user, isAuthenticated, setRedirectPath } = useAuthStore();

    const fetchPlans = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const planService = new PlanService();
            const planData = await planService.getPlans();
            setPlans(planData);
            if (planId) {
                setSelectedPlan(planData.filter((plan) => plan._id === planId)[0]);
                setShowPaymentModal(true);
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'AN_ERROR_OCCURRED');
        } finally {
            setLoading(false);
        }
    }, [planId]);

    const handleStartTrial = (plan: PlanType) => {
        if (user && isAuthenticated && user.role === 'VENDOR') {
            setSelectedPlan(plan);
            setShowPaymentModal(true);
        } else {
            const planId = plan?._id ?? '';
            const params = new URLSearchParams({ planId }).toString();
            setRedirectPath(`/?${params}`);
            router.push('/connect');
        }
    };

    const handleCloseModal = (e?: boolean) => {
        setShowPaymentModal(false);
        setSelectedPlan(null);
        if (e) router.push('/dashboard');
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
                <h2 className={styles.pricingTitle}>{t('pricing_title')}</h2>
                <p className={styles.pricingDescription}>{t('pricing_description')}</p>

                {loading ? (
                    <section id="pricing" className={`section ${styles.pricing}`}>
                        <div className="container">
                            <div className={styles.loading}>
                                <div className={styles.spinner}></div>
                                <p>{t('loading_plans')}...</p>
                            </div>
                        </div>
                    </section>
                ) : error ? (
                    <section id="pricing" className={`section ${styles.pricing}`}>
                        <div className="container">
                            <div className={styles.error}>
                                <p>
                                    {t('error_loading_plans')}: {t(error)}
                                </p>
                                <button onClick={fetchPlans} className={styles.retryButton}>
                                    {t('retry')}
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
                                                <div className={styles.promoBadge}>
                                                    {t('promotion')}
                                                </div>
                                                <div className={styles.currentPrice}>
                                                    {utils.formatCurrency(
                                                        plan.promotion_price,
                                                        language
                                                    )}
                                                    {plan.name === 'Zenn-Auto' && (
                                                        <span className={styles.perConversation}>
                                                            /{t('conversation')}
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
                                                    {t('epargnez')}{' '}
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
                                                        /{t('conversation')}
                                                    </span>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                    <div className={styles.planDetails}>
                                        <div className={styles.planInfo}>
                                            <div className={styles.infoItem}>
                                                <span className={styles.infoLabel}>
                                                    {t('duration')}:
                                                </span>
                                                <span className={styles.infoValue}>
                                                    {formatDuration(plan.duration)
                                                        .replace('Unlimited', t('unlimited') || '')
                                                        .replace('days', t('days') || '')}
                                                </span>
                                            </div>
                                            <div className={styles.infoItem}>
                                                <span className={styles.infoLabel}>
                                                    {t('conversations')}:
                                                </span>
                                                <span className={styles.infoValue}>
                                                    {formatConversationLimit(
                                                        plan.conversation_limit
                                                    )
                                                        .replace('Unlimited', t('unlimited') || '')
                                                        .replace(
                                                            'conversations',
                                                            t('conversations')?.toLowerCase() || ''
                                                        )}
                                                </span>
                                            </div>
                                            {Object.keys(plan.interaction).length &&
                                                Object.keys(plan.interaction).map((key) => (
                                                    <div key={key} className={styles.infoItem}>
                                                        <span className={styles.infoLabel}>
                                                            {t('interaction')}:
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
                                                                    {t('interaction_description')}
                                                                </p>
                                                            </details>
                                                            <span className={styles.infoValue}>
                                                                {utils.formatCurrency(
                                                                    plan.interaction?.[key] ?? 0,
                                                                    language
                                                                )}{' '}
                                                                /{' '}
                                                                {key.replace(
                                                                    'agent',
                                                                    t('delivery_agent') || ''
                                                                )}
                                                            </span>
                                                        </span>
                                                    </div>
                                                ))}
                                        </div>
                                        <div className={styles.planFeatures}>
                                            <h4>{t('features')}:</h4>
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
                                                                String(
                                                                    plan.options.imagesPerProduct
                                                                )
                                                            )
                                                            .replace(
                                                                '[faqs]',
                                                                String(plan.options.faqs)
                                                            )
                                                            .replace(
                                                                /AI Assistance/i,
                                                                t('ai_assistance') || ''
                                                            )
                                                            .replace(
                                                                /Online Payment/i,
                                                                t('online_payment') || ''
                                                            )
                                                            .replace(
                                                                /In-WhatsApp Purchase/i,
                                                                t('in_whatsapp_purchase') || ''
                                                            )
                                                            .replace(
                                                                /On-Website Purchase/i,
                                                                t('on_website_purchase') || ''
                                                            )
                                                            .replace(
                                                                /Automated Response/i,
                                                                t('automated_response') || ''
                                                            )
                                                            .replace(
                                                                /French & English/i,
                                                                t('french_english') || ''
                                                            )
                                                            .replace(
                                                                /Products/i,
                                                                t('products') || ''
                                                            )
                                                            .replace(
                                                                /Images per Product/i,
                                                                t('image_per_product') || ''
                                                            )
                                                            .replace(
                                                                /FAQs per Product/i,
                                                                t('faq_per_product') || ''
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
                                        {t('start_3_day_trial')}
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
