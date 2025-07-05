'use client';

import type React from 'react';

import { useState } from 'react';
import TokenDisplay from './token-display';
import styles from './forgot-password-modal.module.css';
import utils from '../services/utils.service';
import { useAuthStore } from '@/app/store/useAuthStore';
import { RoleType } from '../services/types/auth';
import { useLanguage } from '../language-provider';
import { formValidationTranslation } from '@/app/data/translation';

interface ForgotPasswordModalProps {
    onClose: () => void;
}

export default function ForgotPasswordModal({ onClose }: ForgotPasswordModalProps) {
    const { resetPassword, role: userRole } = useAuthStore();
    const { t, language } = useLanguage();
    const [step, setStep] = useState<'input' | 'token'>('input');
    const [whatsappNumber, setWhatsappNumber] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [role, setRole] = useState<RoleType>(userRole || 'VENDOR');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (!utils.isValidPhoneNumber(whatsappNumber)) {
            setError(formValidationTranslation.whatsapp_invalid[language]);
            return;
        }

        setIsLoading(true);

        try {
            const { error } = await resetPassword(whatsappNumber.trim(), role);

            if (!error) {
                setStep('token');
            } else {
                setError(typeof error === 'string' && error ? error : 'AN_ERROR_OCCURRED');
            }
        } catch (err) {
            setError((err as Error).message || 'AN_ERROR_OCCURRED');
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
                        {step === 'input' ? t('reset_password_title') : t('reset_token_title')}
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
                            <p className={styles.description}>{t('reset_password_instructions')}</p>

                            {error && <div className={styles.error}>{t(error)}</div>}

                            <div className={styles.inputGroup}>
                                <label htmlFor="whatsappNumber" className={styles.label}>
                                    {t('whatsapp_number_label')} *
                                </label>
                                <input
                                    type="tel"
                                    id="whatsappNumber"
                                    value={whatsappNumber}
                                    onChange={(e) => {
                                        setError('')
                                        setWhatsappNumber(
                                            e.target.value.toString().startsWith('+')
                                                ? e.target.value
                                                : e.target.value
                                                ? `+${e.target.value}`
                                                : ''
                                        )
                                    }}
                                    className={styles.input}
                                    placeholder={t('placeholder_phone')}
                                    disabled={isLoading}
                                    required
                                />
                            </div>

                            <div className={styles.inputGroup}>
                                <label htmlFor="role" className={styles.label}>
                                    {t('role_label')} *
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
                                        {t('vendor_option')}
                                    </option>
                                    <option className={styles.option} value="DELIVERY_AGENT">
                                        {t('delivery_agent_option')}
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
                                    {t('cancel_button')}
                                </button>
                                <button
                                    type="submit"
                                    className={styles.submitButton}
                                    disabled={isLoading}
                                >
                                    {isLoading ? (
                                        <span className={styles.spinner}></span>
                                    ) : (
                                        t('get_token_button')
                                    )}
                                </button>
                            </div>
                        </form>
                    ) : (
                        <TokenDisplay whatsappNumber={whatsappNumber} onClose={onClose} />
                    )}
                </div>
            </div>
        </div>
    );
}
