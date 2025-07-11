'use client';

import { useRouter } from 'next/navigation';
import styles from './plan-subscription-modal.module.css';
import { useLanguage } from '../language-provider';

interface PlanSubscriptionModalProps {
    onClose: () => void;
}

export default function PlanSubscriptionModal({ onClose }: PlanSubscriptionModalProps) {
    const router = useRouter();
    const { t } = useLanguage();
    return (
        <div className={styles.modalOverlay} onClick={() => onClose()}>
            <div className={styles.modalContent}>
                <div className={styles.modalHeader}>
                    <h2>{t('plan_notice_title')}</h2>
                    <button className={styles.closeButton} onClick={() => onClose()}>
                        ×
                    </button>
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
