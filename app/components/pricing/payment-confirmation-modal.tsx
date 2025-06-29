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

interface PaymentConfirmationModalProps {
    onClose: () => void;
    data: {
        paymentResponse: PaymentInfoResType;
        paymentInfo: PaymentInfo;
    };
}

export default function PaymentConfirmationModal({ onClose, data }: PaymentConfirmationModalProps) {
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
                alert(
                    message || 'An error occured, while checking the status, please try again later'
                );
            }
        } catch (error) {
            alert((error as Error).message || 'Error checking payment status. Please try again.');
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
                    <h2>Payment initiated</h2>
                    <button className={styles.closeButton} onClick={onClose}>
                        ×
                    </button>
                </div>

                <div className={styles.modalBody}>
                    <div className={styles.messageSection}>
                        <h3>Your transaction has been initiated!</h3>
                        <span>
                            You will receive a payment request of{' '}
                            {data.paymentResponse.gateway === 'MYCOOLPAY'
                                ? data.paymentResponse.amount + data.paymentResponse.amount * 0.02
                                : data.paymentResponse.amount}{' '}
                            on the phone # {data.paymentInfo.paymentInfo.phone}.
                        </span>
                        <span>
                            If you do not receive a payment message, please hit button below
                        </span>
                    </div>

                    <div className={styles.actionSection}>
                        <button
                            className={`${styles.dialButton} ${isChecking ? styles.disabled : ''}`}
                            onClick={() => handleDialCode(data.paymentResponse.ussdCode)}
                            disabled={isChecking}
                        >
                            Dial {data.paymentResponse.ussdCode}
                        </button>
                    </div>

                    <div className={styles.statusSection}>
                        {statusMessage && (
                            <span
                                className={`${styles.statusMessage} ${
                                    styles[statusMessage.toLowerCase()]
                                }`}
                            >
                                {statusMessage}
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
                                ? 'Checking...'
                                : `I have paid ${!canCheck ? `(${countdown})` : ''}`}
                        </button>

                        <p className={styles.processingNote}>
                            It may take up to 5 minutes to process your payment.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
