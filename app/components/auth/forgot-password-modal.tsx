'use client';

import type React from 'react';

import { useState } from 'react';
import TokenDisplay from './token-display';
import styles from './forgot-password-modal.module.css';
import utils from '../services/utils.service';
import { useAuthStore } from '@/app/store/useAuthStore';
import { RoleType } from '../services/types/auth';

interface ForgotPasswordModalProps {
    onClose: () => void;
}

export default function ForgotPasswordModal({ onClose }: ForgotPasswordModalProps) {
    const { resetPassword, role: userRole } = useAuthStore();
    const [step, setStep] = useState<'input' | 'token'>('input');
    const [whatsappNumber, setWhatsappNumber] = useState('');
    const [token, setToken] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [role, setRole] = useState<RoleType>(userRole || 'VENDOR');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (!utils.isValidPhoneNumber(whatsappNumber)) {
            setError('Please enter a valid WhatsApp number');
            return;
        }

        setIsLoading(true);

        try {
            const { error } = await resetPassword(whatsappNumber.trim(), role);

            if (!error) {
                setStep('token');
            } else {
                setError(
                    typeof error === 'string' && error ? error : 'Failed to generate reset token'
                );
            }
        } catch (err) {
            setError((err as Error).message || 'Network error. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleOverlayClick = (e: React.MouseEvent) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    return (
        <div className={styles.overlay} onClick={handleOverlayClick}>
            <div className={styles.modal}>
                <div className={styles.header}>
                    <h2 className={styles.title}>
                        {step === 'input' ? 'Reset Password' : 'Password Reset Token'}
                    </h2>
                    <button
                        className={styles.closeButton}
                        onClick={onClose}
                        aria-label="Close modal"
                    >
                        ×
                    </button>
                </div>

                <div className={styles.content}>
                    {step === 'input' ? (
                        <form onSubmit={handleSubmit} className={styles.form}>
                            <p className={styles.description}>
                                Enter your WhatsApp number to receive a password reset token.
                            </p>

                            {error && <div className={styles.error}>{error}</div>}

                            <div className={styles.inputGroup}>
                                <label htmlFor="whatsappNumber" className={styles.label}>
                                    WhatsApp Number
                                </label>
                                <input
                                    type="tel"
                                    id="whatsappNumber"
                                    value={whatsappNumber}
                                    onChange={(e) =>
                                        setWhatsappNumber(
                                            e.target.value.toString().startsWith('+')
                                                ? e.target.value
                                                : e.target.value
                                                ? `+${e.target.value}`
                                                : ''
                                        )
                                    }
                                    className={styles.input}
                                    placeholder="+1234567890"
                                    disabled={isLoading}
                                    required
                                />
                            </div>

                            <div className={styles.inputGroup}>
                                <label htmlFor="role" className={styles.label}>
                                    Role*
                                </label>
                                <select
                                    id="role"
                                    name="role"
                                    value={role}
                                    onChange={(e) => setRole(e.target.value as RoleType)}
                                    className={styles.select}
                                    disabled={isLoading}
                                >
                                    <option className={styles.option} value="VENDOR">
                                        Vendor
                                    </option>
                                    <option className={styles.option} value="DELIVERY_AGENT">
                                        Delivery agent
                                    </option>
                                </select>
                            </div>

                            <div className={styles.actions}>
                                <button
                                    type="button"
                                    onClick={onClose}
                                    className={styles.cancelButton}
                                    disabled={isLoading}
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className={styles.submitButton}
                                    disabled={isLoading}
                                >
                                    {isLoading ? (
                                        <span className={styles.spinner}></span>
                                    ) : (
                                        'Get Reset Token'
                                    )}
                                </button>
                            </div>
                        </form>
                    ) : (
                        <TokenDisplay
                            whatsappNumber={whatsappNumber}
                            onClose={onClose}
                        />
                    )}
                </div>
            </div>
        </div>
    );
}
