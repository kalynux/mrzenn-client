'use client';

import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import PlanStatus from './plan-status';
import PlanActions from './plan-actions';
import styles from './plan-management.module.css';
import { PlanService } from '../services/plans.service';
import { MyPlanType, PLAN_STATUS } from '../services/types/plans';
import PaymentModal from '../pricing/payment-modal';
import TransactionDropdown from './transaction-dropdown';

export default function PlanManagement() {
    const [userPlan, setUserPlan] = useState<MyPlanType | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [showTopUpModal, setShowTopUpModal] = useState(false);
    // const [updating, setUpdating] = useState(false);
    const router = useRouter();

    const fetchUserPlan = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);

            const planService = new PlanService();
            const planData = await planService.getMyPlans();
            setUserPlan(planData);
        } catch (err) {
            setError(
                err instanceof Error ? err.message : 'An error occurred. Please try again later'
            );
        } finally {
            setLoading(false);
        }
    }, []);

    const handlePlanUpdateStatus = async (userPlanId: string, newStatus: PLAN_STATUS) => {
        try {
            setError(null);

            const planService = new PlanService();
            const planData = await planService.changePlanStatus(userPlanId, newStatus);
            console.log({ planData });

            setUserPlan((prev) => (prev && planData ? { ...prev, status: planData.status } : prev));
        } catch (err) {
            setError(
                err instanceof Error ? err.message : 'An error occurred. Please try again later'
            );
        }
    };

    // const handleStatusToggle = async (userPlan: MyPlanType) => {
    //     setUpdating(true);
    //     try {
    //         const newStatus = userPlan.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';
    //         if (userPlan.status === 'ACTIVE') {
    //             const isConfirmed = window.confirm(
    //                 'Are you sure you want to de-activate your plan?'
    //             );
    //             if (isConfirmed) {
    //                 await handlePlanUpdateStatus(userPlan._id, newStatus);
    //             }
    //         } else {
    //             await handlePlanUpdateStatus(userPlan._id, newStatus);
    //         }
    //     } catch (error) {
    //         console.error('Error updating plan status:', error);
    //     } finally {
    //         setUpdating(false);
    //     }
    // };

    const handleChangePlan = () => {
        router.push('/#pricing');
    };

    useEffect(() => {
        fetchUserPlan();
    }, [fetchUserPlan]);

    if (loading) {
        return (
            <div className={styles.planManagement}>
                <div className={styles.loadingState}>
                    <div className={styles.spinner}></div>
                    <p>Loading plan information...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className={styles.errorContainer}>
                <div className={styles.errorIcon}>⚠️</div>
                <h3>Error Loading Product</h3>
                <p>{error}</p>
                <button onClick={fetchUserPlan} className={styles.retryButton}>
                    Try Again
                </button>
            </div>
        );
    }

    if (!userPlan) {
        return (
            <div className={styles.errorContainer}>
                <div className={styles.errorIcon}>🔖</div>
                <h3>No Active Plans</h3>
                <p>Please select a plan</p>
                <button onClick={handleChangePlan} className={styles.retryButton}>
                    Select a plan
                </button>
            </div>
        );
    }

    return (
        <div className={styles.planManagement}>
            <div className={styles.header}>
                <h1 className={styles.title}>Current Plan</h1>
                <p className={styles.subtitle}>Manage your plans</p>
                {/* <div className={styles.planBadge}>{userPlan.plan_name}</div> */}
            </div>

            <div className={styles.planContent}>
                <PlanStatus
                    userPlan={userPlan}
                    // onStatusToggle={handleStatusToggle}
                    // updating={updating}
                />

                <PlanActions
                    userPlan={userPlan}
                    onTopUp={() => setShowTopUpModal(true)}
                    // onRenew={handleRenew}
                    onChangePlan={handleChangePlan}
                />
            </div>
            <TransactionDropdown userPlanId={userPlan._id} />

            {showTopUpModal && (
                <PaymentModal
                    plan={userPlan.planId}
                    onClose={() => {
                        setShowTopUpModal(false);
                        fetchUserPlan();
                    }}
                />
            )}
        </div>
    );
}
