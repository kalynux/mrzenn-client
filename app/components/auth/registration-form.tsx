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

export default function RegistrationForm() {
    const router = useRouter();
    const { register, isLoading, redirectPath, role } = useAuthStore();
    const [formData, setFormData] = useState({
        name: '',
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
        password: true,
        confirmPassword: true,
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

        const validation = utils.validateRegistrationForm(formData);

        if (!validation.isValid) {
            setErrors(validation.errors);
            return;
        }

        const result = await register({
            name: formData.name,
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
        } else {
            setSubmitError(
                typeof result.error === 'string' && result.error
                    ? result.error
                    : 'Registration failed. Please check your information and try again.'
            );
        }
    };

    return (
        <form className={styles.registrationForm} onSubmit={handleSubmit}>
            <h2 className={styles.formTitle}>Create Your Account</h2>

            {submitError && <div className={styles.errorMessage}>{submitError}</div>}

            <div className={styles.inputRow}>
                <div className={styles.inputGroup}>
                    <label htmlFor="name" className={styles.label}>
                        Full Name *
                    </label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
                        placeholder="Enter your full name"
                        disabled={isLoading}
                    />
                    {errors.name && <span className={styles.fieldError}>{errors.name}</span>}
                </div>

                <div className={styles.inputGroup}>
                    <label htmlFor="language" className={styles.label}>
                        Preferred Language *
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
                        Primary Phone *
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
                        placeholder="+1234567890"
                        disabled={isLoading}
                    />
                    {errors.primaryPhone && (
                        <span className={styles.fieldError}>{errors.primaryPhone}</span>
                    )}
                </div>

                <div className={styles.inputGroup}>
                    <label htmlFor="whatsapp" className={styles.label}>
                        WhatsApp Number *
                    </label>
                    <input
                        type="tel"
                        id="whatsapp"
                        name="whatsapp"
                        value={formData.whatsapp}
                        onChange={handleInputChange}
                        className={`${styles.input} ${errors.whatsapp ? styles.inputError : ''}`}
                        placeholder="+1234567890"
                        disabled={isLoading}
                    />
                    {errors.whatsapp && (
                        <span className={styles.fieldError}>{errors.whatsapp}</span>
                    )}
                </div>
            </div>

            <div className={styles.inputGroup}>
                <label htmlFor="email" className={styles.label}>
                    Email (Optional)
                </label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
                    placeholder="your.email@example.com"
                    disabled={isLoading}
                />
                {errors.email && <span className={styles.fieldError}>{errors.email}</span>}
            </div>

            <div className={styles.inputGroup}>
                <label htmlFor="address" className={styles.label}>
                    Address *
                </label>
                <textarea
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    className={`${styles.textarea} ${errors.address ? styles.inputError : ''}`}
                    placeholder="Enter your complete address"
                    rows={3}
                    disabled={isLoading}
                />
                {errors.address && <span className={styles.fieldError}>{errors.address}</span>}
            </div>
            <div className={styles.inputGroup}>
                <label htmlFor="role" className={styles.label}>
                    Register as a*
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
                        Vendor
                    </option>
                    <option className={styles.option} value="DELIVERY_AGENT">
                        Delivery agent
                    </option>
                </select>
            </div>

            <div className={styles.inputRow}>
                <div className={styles.inputGroup}>
                    <label htmlFor="password" className={styles.label}>
                        Password *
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
                            placeholder="Enter password"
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
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24M1 1l22 22m-16.65-5.29A13.9 13.9 0 0 1 1 12s4-8 11-8c1.94 0 3.75.48 5.33 1.32"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            ) : (
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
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
                    {errors.password && (
                        <span className={styles.fieldError}>{errors.password}</span>
                    )}
                </div>

                <div className={styles.inputGroup}>
                    <label htmlFor="confirmPassword" className={styles.label}>
                        Confirm Password *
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
                            placeholder="Retype password"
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
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24M1 1l22 22m-16.65-5.29A13.9 13.9 0 0 1 1 12s4-8 11-8c1.94 0 3.75.48 5.33 1.32"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            ) : (
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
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
                        I agree to the{' '}
                        <a href={appInfo.link + '/privacy'} className={styles.link}>
                            Privacy Terms
                        </a>{' '}
                        *
                    </span>
                </label>
                {errors.agreeToTerms && (
                    <span className={styles.fieldError}>{errors.agreeToTerms}</span>
                )}
            </div>

            <button type="submit" className={styles.submitButton} disabled={isLoading}>
                {isLoading ? <span className={styles.buttonSpinner}></span> : 'Create Account'}
            </button>
        </form>
    );
}
