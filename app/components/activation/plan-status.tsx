'use client';

import { useLanguage } from '../language-provider';
import { MyPlanType } from '../services/types/plans';
import utils from '../services/utils.service';
import styles from './plan-status.module.css';

interface PlanStatusProps {
    userPlan: MyPlanType;
    // onStatusToggle: (userPlan: MyPlanType) => void;
    // updating: boolean;
}

export default function PlanStatus({ userPlan }: PlanStatusProps) {
    const isActive = userPlan.status === 'ACTIVE';
    const isAutoPlan = userPlan.plan_type.toUpperCase() === 'AUTO';
    const usagePercentage = (userPlan.conversations / userPlan.planId.conversation_limit) * 100;
    const remainingConversations = userPlan.planId.conversation_limit - userPlan.conversations;
    const daysUntilExpiry =
        !isAutoPlan && userPlan.end_date
            ? Math.ceil(
                  (new Date(userPlan.end_date).getTime() - new Date().getTime()) /
                      (1000 * 60 * 60 * 24)
              )
            : null;

    const { t, language } = useLanguage();

    return (
        <div className={styles.planStatus}>
            <div className={styles.statusHeader}>
                <div className={styles.statusInfo}>
                    <h3>{userPlan.planId.name}</h3>
                    <div
                        className={`${styles.statusBadge} ${
                            isActive ? styles.active : styles.inactive
                        }`}
                    >
                        {t(userPlan.status)}
                    </div>
                </div>

                {/* <button
                    className={`${styles.toggleButton} ${
                        isActive ? styles.activeToggle : styles.inactiveToggle
                    }`}
                    onClick={() => onStatusToggle(userPlan)}
                    disabled={updating}
                >
                    {updating ? 'Updating...' : isActive ? 'Deactivate' : 'Activate'}
                </button> */}
            </div>

            <div className={styles.planDetails}>
                <div className={styles.detailRow}>
                    <span className={styles.label}>{t('label_price')}:</span>
                    <span className={styles.value}>
                        {utils.formatCurrency(userPlan.price, language)} /{' '}
                        {isAutoPlan ? t('unit_conversation') : t('unit_month')}
                    </span>
                </div>

                {isAutoPlan && userPlan.planId.interaction && (
                    <>
                        {Object.keys(userPlan.planId.interaction).length &&
                            Object.keys(userPlan.planId.interaction).map((key) => (
                                <div className={styles.detailRow} key={key}>
                                    <span className={styles.label}>{t('label_interaction')}:</span>
                                    <span className={styles.value}>
                                        {utils.formatCurrency(
                                            userPlan.planId.interaction?.[key] ?? 0,
                                            language
                                        )}{' '}
                                        / {key.replace('agent', t('delivery_agent') || '')}
                                    </span>
                                </div>
                            ))}

                        <div className={styles.detailRow}>
                            <span className={styles.label}>{t('label_balance')}:</span>
                            <span className={styles.value}>
                                {utils.formatCurrency(userPlan.balance, language)}
                            </span>
                        </div>
                    </>
                )}
                <div className={styles.detailRow}>
                    <span className={styles.label}>{t('label_products')}:</span>
                    <span className={styles.value}>{userPlan.planId.options.products}</span>
                </div>

                <div className={styles.detailRow}>
                    <span className={styles.label}>{t('label_conversations_used')}:</span>
                    <span className={styles.value}>
                        {userPlan.conversations} /{' '}
                        {userPlan.planId.conversation_limit > 0
                            ? userPlan.planId.conversation_limit
                            : t('value_infinite')}
                    </span>
                </div>

                {daysUntilExpiry !== null && (
                    <div className={styles.detailRow}>
                        <span className={styles.label}>{t('label_days_until_renewal')}:</span>
                        <span
                            className={`${styles.value} ${
                                daysUntilExpiry <= 7 ? styles.warning : ''
                            }`}
                        >
                            {daysUntilExpiry} {t('unit_days')}
                        </span>
                    </div>
                )}
            </div>

            {!isAutoPlan && (
                <div className={styles.usageBar}>
                    <div className={styles.usageLabel}>
                        <span>
                            {t('usage_label').replace('{{percentage}}', usagePercentage.toFixed(1))}
                        </span>
                        <span>
                            {t('remaining_label').replace(
                                '{{count}}',
                                String(remainingConversations)
                            )}
                        </span>
                    </div>
                    <div className={styles.progressBar}>
                        <div
                            className={styles.progressFill}
                            style={{ width: `${Math.min(usagePercentage, 100)}%` }}
                        />
                    </div>
                </div>
            )}
        </div>
    );
}
