'use client';

import type React from 'react';

import { useState } from 'react';
import { ChevronDown, ChevronUp, Save, X } from 'lucide-react';
import styles from './profile-forms.module.css';
import { DeliveryAgent, UpdateUser, User } from '../services/types/auth';
import { useAuthStore } from '@/app/store/useAuthStore';
import { useLanguage } from '../language-provider';

// interface BasicInfoData {
//   name: string
//   email: string
//   language: "en" | "fr"
//   agent_code: string
// }

interface BasicInfoFormProps {
    data: DeliveryAgent;
    // onUpdate: (updates: Partial<DeliveryAgent>) => void;
    isActive: boolean;
    onToggle: () => void;
}

export default function BasicInfoForm({ data, isActive, onToggle }: BasicInfoFormProps) {
     const { t } = useLanguage();
    const [isEditing, setIsEditing] = useState(false);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const { update, isLoading } = useAuthStore();
    const [formData, setFormData] = useState<DeliveryAgent>(data);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrorMessage(null);

        const { error } = await update(formData);

        if (error) {
            setErrorMessage(
                typeof error === 'string' && error
                    ? error
                    : 'Failed to update profile. Please try again.'
            );
        } else {
            setIsEditing(false);
        }
    };

    const handleCancel = () => {
        setFormData(data);
        setIsEditing(false);
    };

   return (
    <div className={styles.formSection}>
        <div className={styles.sectionHeader} onClick={onToggle}>
            <h3 className={styles.sectionTitle}>{t('agent-profile.basic_information')}</h3>
            {isActive ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </div>
        {errorMessage && (
            <div className={styles.errorMessage}>
                <span>{errorMessage}</span>
            </div>
        )}
        {isActive && (
            <div className={styles.sectionContent}>
                <form onSubmit={handleSubmit} className={styles.form}>
                    <div className={styles.formGrid}>
                        <div className={styles.formGroup}>
                            <label className={styles.label}>{t('agent-profile.full_name')} *</label>
                            <input
                                type="text"
                                value={formData.name}
                                onChange={(e) =>
                                    setFormData({ ...formData, name: e.target.value })
                                }
                                disabled={!isEditing}
                                required
                                className={styles.input}
                            />
                        </div>

                        <div className={styles.formGroup}>
                            <label className={styles.label}>{t('agent-profile.email')}</label>
                            <input
                                type="email"
                                value={formData.email}
                                onChange={(e) =>
                                    setFormData({ ...formData, email: e.target.value })
                                }
                                disabled={!isEditing}
                                className={styles.input}
                            />
                        </div>
                    </div>
                    <div className={styles.formGrid}>
                        <div className={styles.formGroup}>
                            <label className={styles.label}>{t('agent-profile.agent_code')}</label>
                            <input
                                type="text"
                                value={formData.agent_code}
                                disabled
                                className={`${styles.input} ${styles.disabled}`}
                            />
                            <small className={styles.helpText}>
                                {t('agent-profile.agent_code_help')}
                            </small>
                        </div>
                        <div className={styles.formGroup}>
                            <label className={styles.label}>{t('agent-profile.language')} *</label>
                            <select
                                value={formData.language}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        language: e.target.value as 'en' | 'fr',
                                    })
                                }
                                disabled={!isEditing}
                                required
                                className={styles.select}
                            >
                                <option value="fr">{t('agent-profile.language_french')}</option>
                                <option value="en">{t('agent-profile.language_english')}</option>
                            </select>
                        </div>
                    </div>

                    <div className={styles.formActions}>
                        {!isEditing ? (
                            <button
                                type="button"
                                onClick={() => setIsEditing(true)}
                                className={styles.editButton}
                            >
                                {t('agent-profile.edit_information')}
                            </button>
                        ) : (
                            <div className={styles.actionButtons}>
                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className={styles.saveButton}
                                >
                                    <Save size={16} />
                                    {isLoading ? t('agent-profile.saving') : t('agent-profile.save_changes')}
                                </button>
                                <button
                                    type="button"
                                    onClick={handleCancel}
                                    className={styles.cancelButton}
                                >
                                    <X size={16} />
                                    {t('agent-profile.cancel')}
                                </button>
                            </div>
                        )}
                    </div>
                </form>
            </div>
        )}
    </div>
);

}
