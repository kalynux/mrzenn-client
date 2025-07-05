'use client';

import { useLanguage } from '../language-provider';
import { MyPlanType } from '../services/types/plans';
import styles from './plan-actions.module.css';

interface PlanActionsProps {
    userPlan: MyPlanType;
    onTopUp: () => void;
    // onRenew: () => void;
    onChangePlan: () => void;
}

export default function PlanActions({
    userPlan,
    onTopUp,
    // onRenew,
    onChangePlan,
}: PlanActionsProps) {
    const { t } = useLanguage();
    const isAutoPlan = userPlan.plan_type.toUpperCase() === 'AUTO';

    return (
        <div className={styles.planActions}>
            <h4>{t('plan_management_title')}</h4>

            <div className={styles.actionButtons}>
                {isAutoPlan ? (
                    <button
                        className={`${styles.actionButton} ${styles.topUpButton}`}
                        onClick={onTopUp}
                    >
                        <span className={styles.buttonIcon}>💳</span>
                        {t('button_top_up')}
                    </button>
                ) : (
                    <button
                        disabled={true}
                        className={`${styles.actionButton} ${styles.renewButton}`}
                        // onClick={onRenew}
                    >
                        <span className={styles.buttonIcon}>🔄</span>
                        {t('button_renew')}
                    </button>
                )}

                {/* <button
                    disabled={true}
                    className={`${styles.actionButton} ${styles.changePlanButton}`}
                    onClick={onChangePlan}
                >
                    <span className={styles.buttonIcon}>📋</span>
                    {t('button_change_plan')}
                </button> */}
            </div>

            <div className={styles.actionInfo}>
                {isAutoPlan ? <p>{t('info_top_up')}</p> : <p>{t('info_renew')}</p>}
            </div>
        </div>
    );
}
