'use client';

import { useState, type FormEvent, type ChangeEvent } from 'react';
import type { VendorProfileData } from './vendor-profile';
import styles from './profile-form.module.css';

interface ProfileFormProps {
    profileData: VendorProfileData;
    onSubmit: (data: VendorProfileData) => Promise<void>;
    isLoading: boolean;
}

export default function ProfileForm({ profileData, onSubmit, isLoading }: ProfileFormProps) {
    const [formData, setFormData] = useState<VendorProfileData>(profileData);
    const [errors, setErrors] = useState<Record<string, string>>({});

    // Handle form input changes
    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target;

        // Handle checkbox inputs
        if (type === 'checkbox') {
            const checkbox = e.target as HTMLInputElement;
            setFormData({
                ...formData,
                [name]: checkbox.checked,
            });
        } else {
            setFormData({
                ...formData,
                [name]: value,
            });
        }

        // Clear error for this field when user starts typing
        if (errors[name]) {
            setErrors({
                ...errors,
                [name]: '',
            });
        }
    };

    // Validate form data
    const validateForm = (): boolean => {
        const newErrors: Record<string, string> = {};

        // Required fields validation
        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
        }

        if (!formData.primaryPhone.trim()) {
            newErrors.primaryPhone = 'Primary phone number is required';
        } else if (!/^\+?[0-9]{10,15}$/.test(formData.primaryPhone.trim())) {
            newErrors.primaryPhone = 'Enter a valid phone number';
        }

        if (!formData.whatsappNumber.trim()) {
            newErrors.whatsappNumber = 'WhatsApp number is required';
        } else if (!/^\+?[0-9]{10,15}$/.test(formData.whatsappNumber.trim())) {
            newErrors.whatsappNumber = 'Enter a valid WhatsApp number';
        }

        if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Enter a valid email address';
        }

        if (!formData.address.trim()) {
            newErrors.address = 'Address is required';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    // Handle form submission
    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();

        if (validateForm()) {
            await onSubmit(formData);
        }
    };

    return (
        <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.formGrid}>
                <div className={styles.formGroup}>
                    <label htmlFor="name" className={styles.label}>
                        Name <span className={styles.required}>*</span>
                    </label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
                        placeholder="Enter your full name"
                        disabled={isLoading}
                    />
                    {errors.name && <span className={styles.errorText}>{errors.name}</span>}
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="primaryPhone" className={styles.label}>
                        Primary Phone <span className={styles.required}>*</span>
                    </label>
                    <input
                        type="tel"
                        id="primaryPhone"
                        name="primaryPhone"
                        value={formData.primaryPhone}
                        onChange={handleChange}
                        className={`${styles.input} ${
                            errors.primaryPhone ? styles.inputError : ''
                        }`}
                        placeholder="e.g. +1234567890"
                        disabled={isLoading}
                    />
                    {errors.primaryPhone && (
                        <span className={styles.errorText}>{errors.primaryPhone}</span>
                    )}
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="whatsappNumber" className={styles.label}>
                        WhatsApp Number <span className={styles.required}>*</span>
                    </label>
                    <input
                        type="tel"
                        id="whatsappNumber"
                        name="whatsappNumber"
                        value={formData.whatsappNumber}
                        onChange={handleChange}
                        className={`${styles.input} ${
                            errors.whatsappNumber ? styles.inputError : ''
                        }`}
                        placeholder="e.g. +1234567890"
                        disabled={isLoading}
                    />
                    {errors.whatsappNumber && (
                        <span className={styles.errorText}>{errors.whatsappNumber}</span>
                    )}
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="email" className={styles.label}>
                        Email Address
                    </label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
                        placeholder="your.email@example.com"
                        disabled={isLoading}
                    />
                    {errors.email && <span className={styles.errorText}>{errors.email}</span>}
                </div>
            </div>

            <div className={styles.formGroup}>
                <label htmlFor="address" className={styles.label}>
                    Address <span className={styles.required}>*</span>
                </label>
                <textarea
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    className={`${styles.textarea} ${errors.address ? styles.inputError : ''}`}
                    placeholder="Enter your full address"
                    rows={3}
                    disabled={isLoading}
                ></textarea>
                {errors.address && <span className={styles.errorText}>{errors.address}</span>}
            </div>

            <div className={styles.formActions}>
                <button type="submit" className={styles.submitButton} disabled={isLoading}>
                    {isLoading ? 'Saving...' : 'Save Changes'}
                </button>
            </div>
        </form>
    );
}
