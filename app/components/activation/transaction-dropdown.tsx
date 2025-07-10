'use client';

import { useState } from 'react';
import TransactionCard from './transaction-card';
// import type { Transaction as TransactionType } from '@/types/transaction';
import styles from './transaction-dropdown.module.css';
import { PaymentStatusCheckType, TransactionType } from '../services/types/plans';
import { PlanService } from '../services/plans.service';
import { useLanguage } from '../language-provider';

interface TransactionDropdownProps {
    userPlanId: string;
}

export default function TransactionDropdown({ userPlanId }: TransactionDropdownProps) {
    const { t } = useLanguage();
    const [isOpen, setIsOpen] = useState(false);
    const [transactions, setTransactions] = useState<TransactionType[] | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [hasFetched, setHasFetched] = useState(false);

    const fetchTransactions = async () => {
        if (transactions) return;
        setLoading(true);
        setError(null);

        try {
            const planService = new PlanService();
            const transactionData = await planService.getPlanTransactions(userPlanId);
            setTransactions(transactionData || []);
        } catch (err) {
            setError((err as Error).message || 'AN_ERROR_OCCURRED');
        } finally {
            setLoading(false);
        }
    };

    const handleToggle = () => {
        if (!isOpen && !transactions) {
            fetchTransactions();
        }
        setIsOpen(!isOpen);
    };

    const handleTransactionUpdate = (transactionId: string, newStatus: string) => {
        setTransactions((prev) =>
            prev
                ? prev.map((transaction) =>
                      transaction._id === transactionId
                          ? { ...transaction, status: newStatus as any }
                          : transaction
                  )
                : prev
        );
    };

    const handleRetry = () => {
        setError(null);
        fetchTransactions();
    };

    return (
        <div className={styles.transactionDropdown}>
            <button
                className={styles.dropdownToggle}
                onClick={handleToggle}
                aria-expanded={isOpen}
                aria-controls="transaction-list"
            >
                <div className={styles.toggleContent}>
                    <span className={styles.toggleText}>{t('transaction_history_title')}</span>
                    {transactions && transactions.length > 0 && (
                        <span className={styles.transactionCount}>
                            {t('transaction_count').replace(
                                '{{count}}',
                                String(transactions.length)
                            )}
                        </span>
                    )}
                </div>

                <svg
                    className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ''}`}
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                >
                    <path
                        fillRule="evenodd"
                        d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                        clipRule="evenodd"
                    />
                </svg>
            </button>

            {isOpen && (
                <div
                    id="transaction-list"
                    className={`${styles.dropdownContent} ${isOpen ? styles.dropdownOpen : ''}`}
                >
                    {loading && (
                        <div className={styles.loadingState}>
                            <div className={styles.spinner}></div>
                            <p>{t('loading_transactions')}</p>
                        </div>
                    )}

                    {error && (
                        <div className={styles.errorState}>
                            <p className={styles.errorMessage}>{t(error)}</p>
                            <button className={styles.retryButton} onClick={handleRetry}>
                                {t('try_again')}
                            </button>
                        </div>
                    )}

                    {!loading && !error && transactions && transactions.length === 0 && (
                        <div className={styles.emptyState}>
                            <svg
                                className={styles.emptyIcon}
                                width="48"
                                height="48"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                            >
                                <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                                <line x1="8" y1="21" x2="16" y2="21"></line>
                                <line x1="12" y1="17" x2="12" y2="21"></line>
                            </svg>
                            <h3>{t('no_transactions_title')}</h3>
                            <p>{t('no_transactions_description')}</p>
                        </div>
                    )}

                    {!loading && !error && transactions && transactions.length > 0 && (
                        <div className={styles.transactionList}>
                            {transactions.map((transaction) => (
                                <TransactionCard
                                    key={transaction._id}
                                    transaction={transaction}
                                    onStatusUpdate={handleTransactionUpdate}
                                />
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
