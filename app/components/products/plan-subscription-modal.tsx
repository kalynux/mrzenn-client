'use client';

import { useRouter } from 'next/navigation';
import styles from './plan-subscription-modal.module.css';
import { useLanguage } from '../language-provider';

export default function PlanSubscriptionModal() {
    const router = useRouter();
    const { t } = useLanguage();
    return (
        <div className={styles.modalOverlay}>
            <div className={styles.modalContent}>
                <div className={styles.modalHeader}>
                    <h2>{t('plan_notice_title')}</h2>
                </div>
                <div className={styles.modalBody}>
                    <div
                        className={styles.messageSection}
                        dangerouslySetInnerHTML={{
                            __html: t('plan_notice_message').replace('{{status}}', t('ACTIVE')),
                        }}
                    />

                    {/* <div> */}

                    <div className={styles.statusSection}>
                        <button
                            className={styles.statusButton}
                            onClick={() => router.push('/#pricing')}
                        >
                            {t('start_trial')}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
