'use client';

import { useRouter } from 'next/navigation';
import styles from './plan-subscription-modal.module.css';

export default function PlanSubscriptionModal() {
    const router = useRouter();
    return (
        <div className={styles.modalOverlay}>
            <div className={styles.modalContent}>
                <div className={styles.modalHeader}>
                    <h2>Plan Notice</h2>
                </div>
                <div className={styles.modalBody}>
                    <div className={styles.messageSection}>
                        You do not have an <b>ACTIVE</b> plan. Please subscribe to a plan to proceed
                    </div>

                    <div className={styles.statusSection}>
                        <button
                            className={styles.statusButton}
                            onClick={() => router.push('/#pricing')}
                        >
                            Start Trial
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
