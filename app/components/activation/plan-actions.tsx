'use client';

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
    const isAutoPlan = userPlan.plan_type.toUpperCase() === 'AUTO';

    return (
        <div className={styles.planActions}>
            <h4>Plan Management</h4>

            <div className={styles.actionButtons}>
                {isAutoPlan ? (
                    <button
                        className={`${styles.actionButton} ${styles.topUpButton}`}
                        onClick={onTopUp}
                    >
                        <span className={styles.buttonIcon}>💳</span>
                        Top Up Account
                    </button>
                ) : (
                    <button
                        disabled={true}
                        className={`${styles.actionButton} ${styles.renewButton}`}
                        // onClick={onRenew}
                    >
                        <span className={styles.buttonIcon}>🔄</span>
                        Renew Plan
                    </button>
                )}

                {/* <button
                    disabled={true}
                    className={`${styles.actionButton} ${styles.changePlanButton}`}
                    onClick={onChangePlan}
                >
                    <span className={styles.buttonIcon}>📋</span>
                    Change Plan
                </button> */}
            </div>

            <div className={styles.actionInfo}>
                {isAutoPlan ? (
                    <p>
                        Top up your account to continue using the service. Pay only for what you
                        use.
                    </p>
                ) : (
                    <p>Renew your plan to continue enjoying all features without interruption.</p>
                )}
            </div>
        </div>
    );
}
