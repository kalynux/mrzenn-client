'use client';

import type React from 'react';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
// import { useAuthStore } from "@/store/auth-store"
// import { validateLoginForm } from "@/utils/validation"
import styles from './login-form.module.css';
import { useAuthStore } from '@/app/store/useAuthStore';
import utils from '../services/utils.service';
import ForgotPasswordModal from './forgot-password-modal';
import { useLanguage } from '../language-provider';
import { Eye, EyeOff } from 'lucide-react';

export default function LoginForm({
    setTab,
}: {
    setTab: React.Dispatch<React.SetStateAction<'login' | 'register'>>;
}) {
    const router = useRouter();
    const { login, isLoading, redirectPath, role, setRedirectPath } = useAuthStore();
    const { t, language } = useLanguage();
    const [formData, setFormData] = useState({
        whatsapp: '',
        password: '',
        role: role || 'VENDOR',
    });
    const [showPassword, setShowPassword] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [submitError, setSubmitError] = useState('');
    const [showForgotPassword, setShowForgotPassword] = useState(false);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]:
                name === 'whatsapp'
                    ? value.toString().startsWith('+')
                        ? value
                        : !value
                        ? ''
                        : `+${value}`
                    : value,
        }));

        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: '' }));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitError('');

        const validation = utils.validateLoginForm(formData.whatsapp, formData.password, language);

        if (!validation.isValid) {
            setErrors(validation.errors);
            return;
        }

        const { error } = await login(formData.whatsapp.trim(), formData.password, formData.role);

        if (!error) {
            router.push(
                formData.role === 'DELIVERY_AGENT'
                    ? redirectPath?.includes('/agent')
                        ? redirectPath
                        : '/agent-dashboard'
                    : formData.role === 'VENDOR'
                    ? redirectPath && !redirectPath.includes('/agent')
                        ? redirectPath
                        : '/dashboard'
                    : '/dashboard'
            );
            setRedirectPath(null);
        } else {
            setSubmitError(
                typeof error === 'string' && error ? error : 'INVALID_WHATSAPP_PASSWORD'
            );
        }
    };

    const handleForgotPasswordClick = (e: React.MouseEvent) => {
        e.preventDefault();
        setShowForgotPassword(true);
    };

    return (
        <>
            <form className={styles.loginForm} onSubmit={handleSubmit}>
                <h2 className={styles.formTitle}>{t('login_form_title')}</h2>
                {submitError && <div className={styles.errorMessage}>{t(submitError)}</div>}
                <div className={styles.inputGroup}>
                    <label htmlFor="whatsapp" className={styles.label}>
                        {t('connect_whatsapp_label')} *
                    </label>
                    <input
                        type="tel"
                        id="whatsapp"
                        name="whatsapp"
                        value={formData.whatsapp}
                        onChange={handleInputChange}
                        className={`${styles.input} ${errors.whatsapp ? styles.inputError : ''}`}
                        placeholder={t('placeholder_phone')}
                        disabled={isLoading}
                    />
                    {errors.whatsapp && (
                        <span className={styles.fieldError}>{errors.whatsapp}</span>
                    )}
                </div>
                <div className={styles.inputGroup}>
                    <label htmlFor="role" className={styles.label}>
                        {t('role_label')} *
                    </label>
                    <select
                        id="role"
                        name="role"
                        value={formData.role}
                        onChange={handleInputChange}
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
                <div className={styles.inputGroup}>
                    <label htmlFor="password" className={styles.label}>
                        {t('password_label')} *
                    </label>
                    <div className={styles.passwordInputWrapper}>
                        <input
                            type={showPassword ? 'text' : 'password'}
                            id="password"
                            name="password"
                            value={formData.password}
                            onChange={handleInputChange}
                            className={`${styles.input} ${
                                errors.password ? styles.inputError : ''
                            }`}
                            placeholder={t('password_placeholder')}
                            disabled={isLoading}
                        />
                        <button
                            type="button"
                            className={styles.passwordToggle}
                            onClick={() => setShowPassword(!showPassword)}
                            tabIndex={-1}
                            aria-label={showPassword ? 'Hide password' : 'Show password'}
                        >
                            {showPassword ? (
                                // <svg
                                //     viewBox="0 0 24 24"
                                //     fill="none"
                                //     xmlns="http://www.w3.org/2000/svg"
                                // >
                                //     <path
                                //         d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24M1 1l22 22m-16.65-5.29A13.9 13.9 0 0 1 1 12s4-8 11-8c1.94 0 3.75.48 5.33 1.32"
                                //         stroke="currentColor"
                                //         strokeWidth="2"
                                //         strokeLinecap="round"
                                //         strokeLinejoin="round"
                                //     />
                                // </svg>
                                <EyeOff />
                            ) : (
                                <Eye />
                                // <svg
                                //     viewBox="0 0 24 24"
                                //     fill="none"
                                //     xmlns="http://www.w3.org/2000/svg"
                                // >
                                //     <path
                                //         d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"
                                //         stroke="currentColor"
                                //         strokeWidth="2"
                                //         strokeLinecap="round"
                                //         strokeLinejoin="round"
                                //     />
                                //     <path
                                //         d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"
                                //         stroke="currentColor"
                                //         strokeWidth="2"
                                //         strokeLinecap="round"
                                //         strokeLinejoin="round"
                                //     />
                                // </svg>
                            )}
                        </button>
                    </div>
                    {errors.password && (
                        <span className={styles.fieldError}>{errors.password}</span>
                    )}
                    <a href="#" className={styles.link} onClick={handleForgotPasswordClick}>
                        {t('forgot_password_link')}
                    </a>
                </div>
                <button type="submit" className={styles.submitButton} disabled={isLoading}>
                    {isLoading ? <span className={styles.buttonSpinner}></span> : t('login_button')}
                </button>
                <div className={styles.createAccountLink}>
                    {t('create_account_text')}{' '}
                    <a href="#" className={styles.link} onClick={() => setTab('register')}>
                        {t('create_account_link')}
                    </a>
                </div>
            </form>

            {showForgotPassword && (
                <ForgotPasswordModal onClose={() => setShowForgotPassword(false)} />
            )}
        </>
    );
}
