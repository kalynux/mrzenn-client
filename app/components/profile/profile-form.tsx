'use client';

import { useState, type FormEvent, type ChangeEvent } from 'react';
// import type { VendorProfileData } from './vendor-profile';
import styles from './profile-form.module.css';
import { UpdateUser, User } from '../services/types/auth';
import utils from '../services/utils.service';

interface ProfileFormProps {
    profileData: User;
    onSubmit: (data: UpdateUser) => Promise<void>;
    isLoading: boolean;
}

export default function ProfileForm({ profileData, onSubmit, isLoading }: ProfileFormProps) {
    const [formData, setFormData] = useState<User>(profileData);
    const [errors, setErrors] = useState<Record<string, string>>({});

    // Handle form input changes
    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target;
        const phoneType = ['primaryPhone', 'whatsapp'];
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
                [name]: phoneType.includes(name)
                    ? value.toString().startsWith('+')
                        ? value
                        : !value
                        ? ''
                        : `+${value}`
                    : value,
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
    // const validateForm = (): boolean => {
    //     const newErrors: Record<string, string> = {};

    //     // Required fields validation
    //     if (!formData.name.trim()) {
    //         newErrors.name = 'Name is required';
    //     }

    //     if (!formData.primaryPhone.trim()) {
    //         newErrors.primaryPhone = 'Primary phone number is required';
    //     } else if (!/^\+?[0-9]{10,15}$/.test(formData.primaryPhone.trim())) {
    //         newErrors.primaryPhone = 'Enter a valid phone number';
    //     }

    //     if (!formData.whatsapp.trim()) {
    //         newErrors.whatsapp = 'WhatsApp number is required';
    //     } else if (!/^\+?[0-9]{10,15}$/.test(formData.whatsapp.trim())) {
    //         newErrors.whatsapp = 'Enter a valid WhatsApp number';
    //     }

    //     if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
    //         newErrors.email = 'Enter a valid email address';
    //     }

    //     if (!formData.address.trim()) {
    //         newErrors.address = 'Address is required';
    //     }

    //     setErrors(newErrors);
    //     return Object.keys(newErrors).length === 0;
    // };

    // Handle form submission
    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        const validation = utils.validateUserUpdateForm({
            name: formData.name ?? '',
            primaryPhone: formData.primaryPhone ?? '',
            whatsapp: formData.whatsapp ?? '',
            email: formData.email ?? '',
            address: formData.address ?? '',
        });

        if (!validation.isValid) {
            setErrors(validation.errors);
            return;
        } else {
            onSubmit(formData);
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
                    <label htmlFor="whatsapp" className={styles.label}>
                        WhatsApp Number <span className={styles.required}>*</span>
                    </label>
                    <input
                        type="tel"
                        id="whatsapp"
                        name="whatsapp"
                        value={formData.whatsapp}
                        onChange={handleChange}
                        className={`${styles.input} ${errors.whatsapp ? styles.inputError : ''}`}
                        placeholder="e.g. +1234567890"
                        disabled={isLoading}
                    />
                    {errors.whatsapp && <span className={styles.errorText}>{errors.whatsapp}</span>}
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

            <div className={styles.formGroup}>
                <label htmlFor="language" className={styles.label}>
                    Preferred Language *
                </label>
                <select
                    id="language"
                    name="language"
                    value={formData.language}
                    onChange={handleChange}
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

            <div className={styles.formActions}>
                <button type="submit" className={styles.submitButton} disabled={isLoading}>
                    {isLoading ? 'Saving...' : 'Save Changes'}
                </button>
            </div>
        </form>
    );
}
