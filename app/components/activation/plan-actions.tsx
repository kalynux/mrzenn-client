'use client';

import { useLanguage } from '../language-provider';
import { MyPlanType } from '../services/types/plans';
import styles from './plan-actions.module.css';

interface PlanData {
    planId: {
        _id: string;
        plan_name: string;
        conversation_limit: number;
        price: number;
        interaction: {
            [key: string]: number;
        };
        duration: string;
    };
    plan_name: string;
    balance: number;
    conversations_consume: number;
    status: string;
    start_date: Date;
    end_date: Date;
    availability: boolean;
    last_charged: Date;
}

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
    <h4>{t('activation.plan_management')}</h4>

    <div className={styles.actionButtons}>
        {isAutoPlan ? (
            <button
                className={`${styles.actionButton} ${styles.topUpButton}`}
                onClick={onTopUp}
            >
                <span className={styles.buttonIcon}>💳</span>
                {t('activation.top_up_account')}
            </button>
        ) : (
            <button
                disabled={true}
                className={`${styles.actionButton} ${styles.renewButton}`}
                // onClick={onRenew}
            >
                <span className={styles.buttonIcon}>🔄</span>
                {t('activation.renew_plan')}
            </button>
        )}

        {/* <button
            disabled={true}
            className={`${styles.actionButton} ${styles.changePlanButton}`}
            onClick={onChangePlan}
        >
            <span className={styles.buttonIcon}>📋</span>
            {t('activation.change_plan')}
        </button> */}
    </div>

    <div className={styles.actionInfo}>
        {isAutoPlan ? (
            <p>
                {t('activation.top_up_info')}
            </p>
        ) : (
            <p>{t('activation.renew_info')}</p>
        )}
    </div>
</div>

    );
}
