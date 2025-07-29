'use client';

import type React from 'react';

import { ChangeEvent, useState } from 'react';
import { ChevronDown, ChevronUp, Save, X, Eye, EyeOff } from 'lucide-react';
import styles from './profile-forms.module.css';
import { useAuthStore } from '@/app/store/useAuthStore';
import utils from '../services/utils.service';
import { useLanguage } from '../language-provider';
import { UpdatePassword } from '../services/types/auth';

interface PasswordFormProps {
    onSubmit: (data: UpdatePassword) => Promise<{ error: boolean | string }>;
    isLoading: boolean;
}

export default function PasswordForm({ onSubmit, isLoading }: PasswordFormProps) {
    const { t, language } = useLanguage();
    const [passwordData, setPasswordData] = useState<UpdatePassword>({
        password: '',
        newPassword: '',
        confirmPassword: '',
    });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [showPasswords, setShowPasswords] = useState({
        password: false,
        newPassword: false,
        confirmPassword: false,
    });

    // Handle form input changes
    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setPasswordData({
            ...passwordData,
            [name]: value,
        });

        setErrors({
            ...errors,
            [name]: '',
            confirmPassword: '',
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrors({});
        const validation = utils.validateUpdatePasswordForm(
            {
                password: passwordData.password,
                newPassword: passwordData.newPassword,
                confirmPassword: passwordData.confirmPassword || '',
            },
            language
        );

        if (!validation.isValid) {
            setErrors(validation.errors);
            return;
        } else {
            const { error } = await onSubmit(passwordData);

            if (!error) {
                setPasswordData({
                    password: '',
                    newPassword: '',
                    confirmPassword: '',
                });
            }
        }
    };

    const togglePasswordVisibility = (field: 'password' | 'newPassword' | 'confirmPassword') => {
        setShowPasswords((prev) => ({ ...prev, [field]: !prev[field] }));
    };

    return (
        <div className={styles.formSection}>
            <div className={styles.sectionHeader}>
                <h3 className={styles.sectionTitle}>{t('change_password_title')}</h3>
            </div>

            <div className={styles.sectionContent}>
                <form onSubmit={handleSubmit} className={styles.form}>
                    <div className={styles.formGroup}>
                        <label className={styles.label}>{t('current_password_label')} *</label>
                        <div className={styles.passwordInput}>
                            <input
                                name="password"
                                type={showPasswords.password ? 'text' : 'password'}
                                value={passwordData.password}
                                onChange={handleChange}
                                required
                                className={styles.input}
                            />
                            <button
                                type="button"
                                onClick={() => togglePasswordVisibility('password')}
                                className={styles.passwordToggle}
                            >
                                {showPasswords.password ? <EyeOff size={16} /> : <Eye size={16} />}
                            </button>
                        </div>
                        {errors.password && (
                            <span className={styles.errorText}>{errors.password}</span>
                        )}
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>{t('new_password_label')} *</label>
                        <div className={styles.passwordInput}>
                            <input
                                name="newPassword"
                                type={showPasswords.newPassword ? 'text' : 'password'}
                                value={passwordData.newPassword}
                                onChange={handleChange}
                                required
                                className={styles.input}
                            />
                            <button
                                type="button"
                                onClick={() => togglePasswordVisibility('newPassword')}
                                className={styles.passwordToggle}
                            >
                                {showPasswords.newPassword ? (
                                    <EyeOff size={16} />
                                ) : (
                                    <Eye size={16} />
                                )}
                            </button>
                        </div>
                        {errors.newPassword && (
                            <span className={styles.errorText}>{errors.newPassword}</span>
                        )}
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>{t('confirm_password_label')} *</label>
                        <div className={styles.passwordInput}>
                            <input
                                name="confirmPassword"
                                type={showPasswords.confirmPassword ? 'text' : 'password'}
                                value={passwordData.confirmPassword}
                                onChange={handleChange}
                                required
                                className={styles.input}
                            />
                            <button
                                type="button"
                                onClick={() => togglePasswordVisibility('confirmPassword')}
                                className={styles.passwordToggle}
                            >
                                {showPasswords.confirmPassword ? (
                                    <EyeOff size={16} />
                                ) : (
                                    <Eye size={16} />
                                )}
                            </button>
                        </div>
                        {errors.confirmPassword && (
                            <span className={styles.errorText}>{errors.confirmPassword}</span>
                        )}
                    </div>

                    <div className={styles.formActions}>
                        <button type="submit" className={styles.saveButton} disabled={isLoading}>
                            {isLoading ? t('updating') : t('update_password')}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
