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
    const { update, isLoading } = useAuthStore();
    const { t } = useLanguage();
    const [isEditing, setIsEditing] = useState(false);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [formData, setFormData] = useState<DeliveryAgent>(data);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrorMessage(null);

        const { error } = await update(formData);

        if (error) {
            setErrorMessage(typeof error === 'string' && error ? error : 'AN_ERROR_OCCURRED');
        } else {
            setIsEditing(false);
        }
    };

    const handleCancel = () => {
        setFormData(data);
        setIsEditing(false);
        setErrorMessage(null);
    };

    return (
        <div className={styles.formSection}>
            <div className={styles.sectionHeader} onClick={onToggle}>
                <h3 className={styles.sectionTitle}>{t('basic_information_title')}</h3>
                {isActive ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
            </div>
            {errorMessage && (
                <div className={styles.errorMessage}>
                    <span>{t(errorMessage)}</span>
                </div>
            )}
            {isActive && (
                <div className={styles.sectionContent}>
                    <form onSubmit={handleSubmit} className={styles.form}>
                        <div className={styles.formGroup}>
                            <label className={styles.label}>{t('company_name_label')}</label>
                            <input
                                type="text"
                                value={formData.shopName || ''}
                                onChange={(e) =>
                                    setFormData({ ...formData, shopName: e.target.value })
                                }
                                disabled={!isEditing}
                                className={styles.input}
                            />
                        </div>
                        <div className={styles.formGrid}>
                            <div className={styles.formGroup}>
                                <label className={styles.label}>{t('full_name_label')} *</label>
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
                                <label className={styles.label}>{t('email_label')}</label>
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
                                <label className={styles.label}>{t('agent_code_label')}</label>
                                <input
                                    type="text"
                                    value={formData.agent_code}
                                    disabled
                                    className={`${styles.input} ${styles.disabled}`}
                                />
                                <small className={styles.helpText}>{t('agent_code_help')}</small>
                            </div>
                            <div className={styles.formGroup}>
                                <label className={styles.label}>{t('language_label')} *</label>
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
                                    <option value="fr">Français</option>
                                    <option value="en">English</option>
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
                                    {t('edit_button')}
                                </button>
                            ) : (
                                <div className={styles.actionButtons}>
                                    <button
                                        type="submit"
                                        disabled={isLoading}
                                        className={styles.saveButton}
                                    >
                                        <Save size={16} />
                                        {isLoading ? `${t('saving_text')}...` : t('save_button')}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleCancel}
                                        className={styles.cancelButton}
                                    >
                                        <X size={16} />
                                        {t('cancel_button')}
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
