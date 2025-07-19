'use client';

import { useState, type FormEvent, type ChangeEvent } from 'react';
// import type { VendorProfileData } from './vendor-profile';
import styles from './profile-form.module.css';
import { UpdateUser, User } from '../services/types/auth';
import utils from '../services/utils.service';
import { useLanguage } from '../language-provider';
import { Language } from '@/app/types/language';

interface ProfileFormProps {
    profileData: User;
    onSubmit: (data: UpdateUser) => Promise<void>;
    isLoading: boolean;
}

export default function ProfileForm({ profileData, onSubmit, isLoading }: ProfileFormProps) {
    const { t, setLanguage, language } = useLanguage();
    const [formData, setFormData] = useState<User>(profileData);
    const [errors, setErrors] = useState<Record<string, string>>({});

    // Handle form input changes
    const handleChange = (
        e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) => {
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

    // Handle form submission
    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        const validation = utils.validateUserUpdateForm(
            {
                name: formData.name ?? '',
                shopName: formData.shopName ?? '',
                primaryPhone: formData.primaryPhone ?? '',
                whatsapp: formData.whatsapp ?? '',
                email: formData.email ?? '',
                address: formData.address ?? '',
            },
            language
        );

        if (!validation.isValid) {
            setErrors(validation.errors);
            return;
        } else {
            onSubmit(utils.cleanObject(formData));
        }
    };

    return (
        <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.formGrid}>
                <div className={styles.formGroup}>
                    <label htmlFor="name" className={styles.label}>
                        {t('label_name')} <span className={styles.required}>*</span>
                    </label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
                        placeholder={t('placeholder_name')}
                        disabled={isLoading}
                    />
                    {errors.name && <span className={styles.errorText}>{errors.name}</span>}
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="shopName" className={styles.label}>
                        {t('label_shop_name')} <span className={styles.required}>*</span>
                    </label>
                    <input
                        type="text"
                        id="shopName"
                        name="shopName"
                        value={formData.shopName}
                        onChange={handleChange}
                        className={`${styles.input} ${errors.shopName ? styles.inputError : ''}`}
                        placeholder={t('placeholder_shop_name')}
                        disabled={isLoading}
                    />
                    {errors.shopName && <span className={styles.errorText}>{errors.shopName}</span>}
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="primaryPhone" className={styles.label}>
                        {t('label_primary_phone')} <span className={styles.required}>*</span>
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
                        placeholder={t('placeholder_phone')}
                        disabled={isLoading}
                    />
                    {errors.primaryPhone && (
                        <span className={styles.errorText}>{errors.primaryPhone}</span>
                    )}
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="whatsapp" className={styles.label}>
                        {t('label_whatsapp')} <span className={styles.required}>*</span>
                    </label>
                    <input
                        type="tel"
                        id="whatsapp"
                        name="whatsapp"
                        value={formData.whatsapp}
                        onChange={handleChange}
                        className={`${styles.input} ${errors.whatsapp ? styles.inputError : ''}`}
                        placeholder={t('placeholder_phone')}
                        disabled={isLoading}
                    />
                    {errors.whatsapp && <span className={styles.errorText}>{errors.whatsapp}</span>}
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="email" className={styles.label}>
                        {t('label_email')}
                    </label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
                        placeholder={t('placeholder_email')}
                        disabled={isLoading}
                    />
                    {errors.email && <span className={styles.errorText}>{errors.email}</span>}
                </div>
            </div>

            <div className={styles.formGroup}>
                <label htmlFor="address" className={styles.label}>
                    {t('label_address')} <span className={styles.required}>*</span>
                </label>
                <textarea
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    className={`${styles.textarea} ${errors.address ? styles.inputError : ''}`}
                    placeholder={t('placeholder_address')}
                    rows={3}
                    disabled={isLoading}
                ></textarea>
                {errors.address && <span className={styles.errorText}>{errors.address}</span>}
            </div>

            <div className={styles.formGroup}>
                <label htmlFor="language" className={styles.label}>
                    {t('label_preferred_language')} <span className={styles.required}>*</span>
                </label>
                <select
                    id="language"
                    name="language"
                    value={formData.language}
                    onChange={(e) => {
                        handleChange(e);
                        setLanguage(e.target.value as Language);
                    }}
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
                    {isLoading ? t('saving') : t('save_changes')}
                </button>
            </div>
        </form>
    );
}
