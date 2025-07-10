'use client';

import { useState, useEffect } from 'react';
import styles from './payment-confirmation-modal.module.css';
import {
    PAYMENT_STATUS,
    PaymentInfo,
    PaymentInfoResType,
    PaymentStatusCheckType,
} from '../services/types/plans';
import { PlanService } from '../services/plans.service';
import { GATEWAY_STATUS } from '../services/types/utils';
import { useLanguage } from '../language-provider';

interface PaymentConfirmationModalProps {
    onClose: () => void;
    data: {
        paymentResponse: PaymentInfoResType;
        paymentInfo: PaymentInfo;
    };
}

export default function PaymentConfirmationModal({ onClose, data }: PaymentConfirmationModalProps) {
    const { t } = useLanguage();
    const [countdown, setCountdown] = useState(30);
    const [isChecking, setIsChecking] = useState(false);
    const [canCheck, setCanCheck] = useState(false);
    const [statusMessage, setStatusMessage] = useState<PAYMENT_STATUS | null>(null);

    useEffect(() => {
        // Start countdown after component mounts
        const timer = setInterval(() => {
            setCountdown((prev) => {
                if (prev <= 1) {
                    setCanCheck(true);
                    return 30; // Reset to 30 for next cycle
                }
                return prev - 1;
            });
        }, 1000);

        // Enable button after 30 seconds initially
        const initialTimer = setTimeout(() => {
            setCanCheck(true);
        }, 30000);

        return () => {
            clearTimeout(initialTimer);
            clearInterval(timer);
        };

        // return () => clearInterval(timer);
    }, []);

    // useEffect(() => {
    //     // Enable button after 30 seconds initially
    //     const initialTimer = setTimeout(() => {
    //         setCanCheck(true);
    //     }, 30000);

    //     return () => clearTimeout(initialTimer);
    // }, []);

    const handlePaymentStatusCheck = async () => {
        setIsChecking(true);
        setCanCheck(false);
        setCountdown(30);

        try {
            const prepareData: PaymentStatusCheckType = {
                paymentId: data.paymentResponse._id,
            };

            const planService = new PlanService();
            const { data: paymentStatus, message } = await planService.checkPaymentStatus(
                prepareData
            );

            if (paymentStatus.status) {
                if (
                    paymentStatus.status.toUpperCase() ===
                    GATEWAY_STATUS[paymentStatus.gateway].FAILED_STATUS.toUpperCase()
                ) {
                    setStatusMessage('FAILED');
                    setTimeout(() => {
                        onClose();
                    }, 2500);
                    return;
                } else if (
                    paymentStatus.status.toUpperCase() ===
                    GATEWAY_STATUS[paymentStatus.gateway].COMPLETED_STATUS.toUpperCase()
                ) {
                    setStatusMessage('SUCCESS');
                    setTimeout(() => {
                        onClose();
                    }, 2500);
                    return;
                } else {
                    return setStatusMessage('PENDING');
                }
            } else {
                alert(t(message || 'AN_ERROR_OCCURRED'));
            }
        } catch (error) {
            alert(t((error as Error).message || 'AN_ERROR_OCCURRED'));
        } finally {
            setIsChecking(false);

            // Start new 30-second countdown
            setTimeout(() => {
                setCanCheck(true);
            }, 30000);
            setTimeout(() => {
                setStatusMessage(null);
            }, 5000);
        }
    };

    const handleDialCode = (dialCode: string) => {
        const telLink = `tel:${dialCode}`;
        if (navigator.userAgent.match(/Android|iPhone|iPad|iPod/i)) {
            window.location.href = telLink;
        } else {
            window.open(telLink, '_self');
        }
    };

    return (
        <div className={styles.modalOverlay} onClick={onClose}>
            <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
                <div className={styles.modalHeader}>
                    <h2>{t('payment_initiated_title')}</h2>
                    <button className={styles.closeButton} onClick={onClose}>
                        ×
                    </button>
                </div>

                <div className={styles.modalBody}>
                    <div className={styles.messageSection}>
                        <h3>{t('transaction_started_heading')}</h3>
                        <span>
                            {t('payment_request_message')
                                .replace(
                                    '{{amount}}',
                                    (data.paymentResponse.gateway === 'MYCOOLPAY'
                                        ? data.paymentResponse.amount +
                                          data.paymentResponse.amount * 0.02
                                        : data.paymentResponse.amount
                                    ).toString()
                                )
                                .replace('{{phone}}', data.paymentInfo.paymentInfo.phone)}
                        </span>
                        <span>{t('no_payment_message_prompt')}</span>
                    </div>

                    <div className={styles.actionSection}>
                        <button
                            className={`${styles.dialButton} ${isChecking ? styles.disabled : ''}`}
                            onClick={() => handleDialCode(data.paymentResponse.ussdCode)}
                            disabled={isChecking}
                        >
                            {t('dial_code_button').replace(
                                '{{code}}',
                                data.paymentResponse.ussdCode
                            )}
                        </button>
                    </div>

                    <div className={styles.statusSection}>
                        {statusMessage && (
                            <span
                                className={`${styles.statusMessage} ${
                                    styles[statusMessage.toLowerCase()]
                                }`}
                            >
                                {t(statusMessage)}
                            </span>
                        )}
                        <button
                            className={`${styles.statusButton} ${
                                !canCheck || isChecking ? styles.disabled : ''
                            }`}
                            onClick={handlePaymentStatusCheck}
                            disabled={!canCheck || isChecking}
                        >
                            {isChecking
                                ? t('checking_status')
                                : t('confirm_payment_button').replace(
                                      '{{countdown}}',
                                      !canCheck ? `(${countdown})` : ''
                                  )}
                        </button>

                        <p className={styles.processingNote}>{t('processing_note')}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
