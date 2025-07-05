'use client';

import { useState, type FormEvent, type ChangeEvent } from 'react';
import styles from './password-form.module.css';
import { UpdatePassword } from '../services/types/auth';
import utils from '../services/utils.service';
import { useLanguage } from '../language-provider';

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
    const [showPassword, setShowPassword] = useState({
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

        // Clear error for this field when user starts typing
        if (errors[name]) {
            setErrors({
                ...errors,
                [name]: '',
            });
        }
    };

    // Toggle password visibility
    const togglePasswordVisibility = (field: 'password' | 'newPassword' | 'confirmPassword') => {
        setShowPassword({
            ...showPassword,
            [field]: !showPassword[field],
        });
    };

    // Handle form submission
    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();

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

    return (
        <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.formGroup}>
                <label htmlFor="password" className={styles.label}>
                    {t('label_current_password')} <span className={styles.required}>*</span>
                </label>
                <div className={styles.passwordInputWrapper}>
                    <input
                        type={showPassword.password ? 'text' : 'password'}
                        id="password"
                        name="password"
                        value={passwordData.password}
                        onChange={handleChange}
                        className={`${styles.input} ${errors.password ? styles.inputError : ''}`}
                        placeholder={t('placeholder_current_password')}
                        disabled={isLoading}
                    />
                    <button
                        type="button"
                        className={styles.passwordToggle}
                        onClick={() => togglePasswordVisibility('password')}
                        tabIndex={-1}
                        aria-label={t(
                            showPassword.password ? 'aria_hide_password' : 'aria_show_password'
                        )}
                    >
                        {showPassword.password ? (
                            /* eye-off icon */
                            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path
                                    d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24M1 1l22 22m-16.65-5.29A13.9 13.9 0 0 1 1 12s4-8 11-8c1.94 0 3.75.48 5.33 1.32"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        ) : (
                            /* eye icon */
                            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path
                                    d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                                <path
                                    d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        )}
                    </button>
                </div>
                {errors.password && <span className={styles.errorText}>{errors.password}</span>}
            </div>

            <div className={styles.formGroup}>
                <label htmlFor="newPassword" className={styles.label}>
                    {t('label_new_password')} <span className={styles.required}>*</span>
                </label>
                <div className={styles.passwordInputWrapper}>
                    <input
                        type={showPassword.newPassword ? 'text' : 'password'}
                        id="newPassword"
                        name="newPassword"
                        value={passwordData.newPassword}
                        onChange={handleChange}
                        className={`${styles.input} ${errors.newPassword ? styles.inputError : ''}`}
                        placeholder={t('placeholder_new_password')}
                        disabled={isLoading}
                    />
                    <button
                        type="button"
                        className={styles.passwordToggle}
                        onClick={() => togglePasswordVisibility('newPassword')}
                        tabIndex={-1}
                        aria-label={t(
                            showPassword.newPassword ? 'aria_hide_password' : 'aria_show_password'
                        )}
                    >
                        {showPassword.newPassword ? (
                            // Eye-off icon
                            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path
                                    d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24M1 1l22 22m-16.65-5.29A13.9 13.9 0 0 1 1 12s4-8 11-8c1.94 0 3.75.48 5.33 1.32"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        ) : (
                            // Eye icon
                            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path
                                    d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                                <path
                                    d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        )}
                    </button>
                </div>
                {errors.newPassword && (
                    <span className={styles.errorText}>{errors.newPassword}</span>
                )}
                {/* <p className={styles.helpText}>Password must be at least 8 characters long</p> */}
            </div>

            <div className={styles.formGroup}>
                <label htmlFor="confirmPassword" className={styles.label}>
                    {t('label_confirm_new_password')} <span className={styles.required}>*</span>
                </label>
                <div className={styles.passwordInputWrapper}>
                    <input
                        type={showPassword.confirmPassword ? 'text' : 'password'}
                        id="confirmPassword"
                        name="confirmPassword"
                        value={passwordData.confirmPassword}
                        onChange={handleChange}
                        className={`${styles.input} ${
                            errors.confirmPassword ? styles.inputError : ''
                        }`}
                        placeholder={t('placeholder_confirm_new_password')}
                        disabled={isLoading}
                    />
                    <button
                        type="button"
                        className={styles.passwordToggle}
                        onClick={() => togglePasswordVisibility('confirmPassword')}
                        tabIndex={-1}
                        aria-label={t(
                            showPassword.confirmPassword
                                ? 'aria_hide_password'
                                : 'aria_show_password'
                        )}
                    >
                        {showPassword.confirmPassword ? (
                            // Eye-off icon
                            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path
                                    d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24M1 1l22 22m-16.65-5.29A13.9 13.9 0 0 1 1 12s4-8 11-8c1.94 0 3.75.48 5.33 1.32"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        ) : (
                            // Eye icon
                            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path
                                    d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                                <path
                                    d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        )}
                    </button>
                </div>
                {errors.confirmPassword && (
                    <span className={styles.errorText}>{errors.confirmPassword}</span>
                )}
            </div>

            <div className={styles.formActions}>
                <button type="submit" className={styles.submitButton} disabled={isLoading}>
                    {isLoading ? t('updating') : t('update_password')}
                </button>
            </div>
        </form>
    );
}
