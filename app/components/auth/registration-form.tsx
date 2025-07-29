'use client';

import type React from 'react';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
// import { useAuthStore } from "@/store/auth-store"
// import { validateRegistrationForm } from "@/utils/validation"
import styles from './registration-form.module.css';
import { useAuthStore } from '@/app/store/useAuthStore';
import utils from '../services/utils.service';
import { appInfo } from '@/app/data/appInfo';
import { RoleType } from '../services/types/auth';
import { useLanguage } from '../language-provider';
import { Eye, EyeOff } from 'lucide-react';

export default function RegistrationForm({
    setTab,
}: {
    setTab: React.Dispatch<React.SetStateAction<'login' | 'register'>>;
}) {
    const router = useRouter();
    const { register, isLoading, redirectPath, role, setRedirectPath } = useAuthStore();
    const { t, language } = useLanguage();
    const [formData, setFormData] = useState({
        name: '',
        shopName: '',
        primaryPhone: '',
        whatsapp: '',
        email: '',
        language: 'fr' as 'en' | 'fr',
        role: role || 'VENDOR',
        address: '',
        password: '',
        confirmPassword: '',
        agreeToTerms: false,
    });
    const [showPassword, setShowPassword] = useState({
        password: false,
        confirmPassword: false,
    });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [submitError, setSubmitError] = useState('');

    const handleInputChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) => {
        const { name, value, type } = e.target;
        const checked = type === 'checkbox' ? (e.target as HTMLInputElement).checked : undefined;
        const phoneType = ['primaryPhone', 'whatsapp'];
        setFormData((prev) => ({
            ...prev,
            [name]:
                type === 'checkbox'
                    ? checked
                    : phoneType.includes(name)
                    ? value.toString().startsWith('+')
                        ? value
                        : !value
                        ? ''
                        : `+${value}`
                    : value,
        }));

        // Clear error when user starts typing
        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: '' }));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitError('');

        const validation = utils.validateRegistrationForm(formData, language);

        if (!validation.isValid) {
            setErrors(validation.errors);
            return;
        }

        const result = await register({
            name: formData.name,
            shopName: formData.shopName,
            primaryPhone: formData.primaryPhone.trim(),
            whatsapp: formData.whatsapp.trim(),
            ...(formData.email ? { email: formData.email } : {}),
            language: formData.language,
            address: formData.address,
            password: formData.password,
            agreeToTerms: formData.agreeToTerms,
            role: formData.role,
            ...(formData.role === 'DELIVERY_AGENT'
                ? {
                      region: [],
                      delivery_fee: {
                          standard: 1000,
                      },
                  }
                : {}),
        });

        if (!result || !result.error) {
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
                typeof result.error === 'string' && result.error
                    ? result.error
                    : 'AN_ERROR_OCCURRED'
            );
        }
    };

    return (
        <form className={styles.registrationForm} onSubmit={handleSubmit}>
            <h2 className={styles.formTitle}>{t('create_account_title')}</h2>

            {submitError && <div className={styles.errorMessage}>{t(submitError)}</div>}

            <div className={styles.inputRow}>
                <div className={styles.inputGroup}>
                    <label htmlFor="name" className={styles.label}>
                        {t('full_name_label')} *
                    </label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
                        placeholder={t('name_placeholder')}
                        disabled={isLoading}
                    />
                    {errors.name && <span className={styles.fieldError}>{errors.name}</span>}
                </div>

                <div className={styles.inputGroup}>
                    <label htmlFor="shopName" className={styles.label}>
                        {t('label_shop_name')} *
                    </label>
                    <input
                        type="text"
                        id="shopName"
                        name="shopName"
                        value={formData.shopName}
                        onChange={handleInputChange}
                        className={`${styles.input} ${errors.shopName ? styles.inputError : ''}`}
                        placeholder={t('placeholder_shop_name')}
                        disabled={isLoading}
                    />
                    {errors.shopName && (
                        <span className={styles.fieldError}>{errors.shopName}</span>
                    )}
                </div>
                <div className={styles.inputGroup}>
                    <label htmlFor="language" className={styles.label}>
                        {t('language_label')} *
                    </label>
                    <select
                        id="language"
                        name="language"
                        value={formData.language}
                        onChange={handleInputChange}
                        className={styles.select}
                        disabled={isLoading}
                    >
                        <option className={styles.option} value="fr">
                            Français
                        </option>
                        <option className={styles.option} value="en">
                            English
                        </option>
                    </select>
                </div>
            </div>

            <div className={styles.inputRow}>
                <div className={styles.inputGroup}>
                    <label htmlFor="primaryPhone" className={styles.label}>
                        {t('primary_phone_label')} *
                    </label>
                    <input
                        type="tel"
                        id="primaryPhone"
                        name="primaryPhone"
                        value={formData.primaryPhone}
                        onChange={handleInputChange}
                        className={`${styles.input} ${
                            errors.primaryPhone ? styles.inputError : ''
                        }`}
                        placeholder={t('placeholder_phone')}
                        disabled={isLoading}
                    />
                    {errors.primaryPhone && (
                        <span className={styles.fieldError}>{errors.primaryPhone}</span>
                    )}
                </div>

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
            </div>

            <div className={styles.inputGroup}>
                <label htmlFor="email" className={styles.label}>
                    {t('email_label')}
                </label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
                    placeholder={t('email_placeholder')}
                    disabled={isLoading}
                />
                {errors.email && <span className={styles.fieldError}>{errors.email}</span>}
            </div>

            <div className={styles.inputGroup}>
                <label htmlFor="address" className={styles.label}>
                    {t('address_label')} *
                </label>
                <textarea
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    className={`${styles.textarea} ${errors.address ? styles.inputError : ''}`}
                    placeholder={t('address_placeholder')}
                    rows={3}
                    disabled={isLoading}
                />
                {errors.address && <span className={styles.fieldError}>{errors.address}</span>}
            </div>
            <div className={styles.inputGroup}>
                <label htmlFor="role" className={styles.label}>
                    {t('register_as_label')} *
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

            <div className={styles.inputRow}>
                <div className={styles.inputGroup}>
                    <label htmlFor="password" className={styles.label}>
                        {t('password_label')} *
                    </label>
                    <div className={styles.passwordInputWrapper}>
                        <input
                            type={showPassword.password ? 'text' : 'password'}
                            id="password"
                            name="password"
                            value={formData.password}
                            onChange={handleInputChange}
                            className={`${styles.input} ${
                                errors.password ? styles.inputError : ''
                            }`}
                            placeholder={t('register_password_placeholder')}
                            disabled={isLoading}
                        />
                        <button
                            type="button"
                            className={styles.passwordToggle}
                            onClick={() =>
                                setShowPassword((prev) => ({
                                    ...prev,
                                    password: !showPassword.password,
                                }))
                            }
                            tabIndex={-1}
                            aria-label={showPassword.password ? 'Hide password' : 'Show password'}
                        >
                            {showPassword.password ? (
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
                </div>

                <div className={styles.inputGroup}>
                    <label htmlFor="confirmPassword" className={styles.label}>
                        {t('confirm_password_label')} *
                    </label>
                    <div className={styles.passwordInputWrapper}>
                        <input
                            type={showPassword.confirmPassword ? 'text' : 'password'}
                            id="confirmPassword"
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleInputChange}
                            className={`${styles.input} ${
                                errors.confirmPassword ? styles.inputError : ''
                            }`}
                            placeholder={t('confirm_password_placeholder')}
                            disabled={isLoading}
                        />

                        <button
                            type="button"
                            className={styles.passwordToggle}
                            onClick={() =>
                                setShowPassword((prev) => ({
                                    ...prev,
                                    confirmPassword: !showPassword.confirmPassword,
                                }))
                            }
                            tabIndex={-1}
                            aria-label={
                                showPassword.confirmPassword ? 'Hide password' : 'Show password'
                            }
                        >
                            {showPassword.confirmPassword ? (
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
                    {errors.confirmPassword && (
                        <span className={styles.fieldError}>{errors.confirmPassword}</span>
                    )}
                </div>
            </div>

            <div className={styles.checkboxGroup}>
                <label className={styles.checkboxLabel}>
                    <input
                        type="checkbox"
                        name="agreeToTerms"
                        checked={formData.agreeToTerms}
                        onChange={handleInputChange}
                        className={styles.checkbox}
                        disabled={isLoading}
                    />
                    <span className={styles.checkboxText}>
                        {t('agree_to_terms_text')}{' '}
                        <a href={appInfo.link + '/privacy'} className={styles.link}>
                            {t('privacy_terms_link')}
                        </a>{' '}
                        *
                    </span>
                </label>
                {errors.agreeToTerms && (
                    <span className={styles.fieldError}>{errors.agreeToTerms}</span>
                )}
            </div>

            <button type="submit" className={styles.submitButton} disabled={isLoading}>
                {isLoading ? (
                    <span className={styles.buttonSpinner}></span>
                ) : (
                    t('create_account_button')
                )}
            </button>
            <div className={styles.createAccountLink}>
                {t('already_have_account_text')}{' '}
                <a href="#" className={styles.link} onClick={() => setTab('login')}>
                    {t('already_have_account_link')}
                </a>
            </div>
        </form>
    );
}
