'use client';

import { useState } from 'react';
import styles from './transaction-card.module.css';
import { PAYMENT_STATUS, PaymentStatusCheckType, TransactionType } from '../services/types/plans';
import { PlanService } from '../services/plans.service';

interface TransactionCardProps {
    transaction: TransactionType;
    onStatusUpdate: (transactionId: string, newStatus: string) => void;
}

export default function TransactionCard({ transaction, onStatusUpdate }: TransactionCardProps) {
    const [checking, setChecking] = useState(false);
    const [lastChecked, setLastChecked] = useState<Date | null>(null);

    const canCheckStatus =
        transaction.status !== 'FAILED' &&
        transaction.status !== 'COMPLETE' &&
        transaction.status !== 'SUCCESS';

    const handleCheckStatus = async () => {
        if (!canCheckStatus || checking) return;

        setChecking(true);
        try {
            const prepareData: PaymentStatusCheckType = {
                paymentId: transaction._id,
            };
            const planService = new PlanService();
            const { data, message } = await planService.checkPaymentStatus(prepareData);

            if (data.status && data.status !== transaction.status) {
                onStatusUpdate(transaction._id, data.status);
            } else {
                alert(
                    message || 'An error occured, while checking the status, please try again later'
                );
            }
            setLastChecked(new Date());
        } catch (error) {
            alert((error as Error).message || 'Error checking payment status. Please try again.');
        } finally {
            setChecking(false);
        }
    };

    const getStatusColor = (status: PAYMENT_STATUS) => {
        switch (status) {
            case 'SUCCESS':
                return styles.statusSuccess;
            case 'FAILED':
                return styles.statusFailed;
            case 'PENDING':
                return styles.statusPending;
            case 'PROCESSING':
                return styles.statusProcessing;
            // case 'CANCELLED':
            //     return styles.statusCancelled;
            default:
                return styles.statusDefault;
        }
    };

    const formatAmount = (amount: number) => {
        return new Intl.NumberFormat('fr-FR', {
            style: 'currency',
            currency: 'XAF',
            minimumFractionDigits: 0,
        }).format(amount);
    };

    const formatDate = (date: Date) => {
        return new Intl.DateTimeFormat('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        }).format(new Date(date));
    };

    return (
        <div className={styles.transactionCard}>
            <div className={styles.cardHeader}>
                <div className={styles.transactionInfo}>
                    <div className={styles.transactionDate}>
                        {formatDate(transaction.createdAt)}
                        <span
                            className={`${styles.status} ${
                                styles[transaction.status.toLowerCase()]
                            }`}
                        >
                            {transaction.status}
                        </span>
                    </div>
                    <div className={styles.transactionId}>
                        <span className={styles.label}>Transaction ID:</span>
                        <span className={styles.value}>{transaction.transactionId}</span>
                    </div>
                </div>
            </div>

            <div className={styles.cardBody}>
                <div className={styles.amountSection}>
                    <span className={styles.paymentMethod}>{transaction.paymentMethod}</span> •{' '}
                    <span className={styles.amount}>{formatAmount(transaction.amount)}</span>
                </div>

                {canCheckStatus && (
                    <div className={styles.statusCheck}>
                        <button
                            className={styles.checkButton}
                            onClick={handleCheckStatus}
                            disabled={checking}
                        >
                            {checking ? (
                                <>
                                    <div className={styles.spinner}></div>
                                    Checking...
                                </>
                            ) : (
                                'Check Status'
                            )}
                        </button>
                        {lastChecked && (
                            <span className={styles.lastChecked}>
                                Last checked: {formatDate(lastChecked)}
                            </span>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
