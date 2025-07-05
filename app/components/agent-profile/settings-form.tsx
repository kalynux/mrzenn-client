'use client';

import type React from 'react';

import { useState } from 'react';
import { ChevronDown, ChevronUp, Save, X } from 'lucide-react';
import styles from './profile-forms.module.css';
import { DeliveryAgent, UpdateUser } from '../services/types/auth';
import { useAuthStore } from '@/app/store/useAuthStore';
import { useLanguage } from '../language-provider';

interface SettingsFormProps {
    data: DeliveryAgent;
    // onUpdate: (updates: Partial<DeliveryAgent>) => void;
    isActive: boolean;
    onToggle: () => void;
}

export default function SettingsForm({ data, isActive, onToggle }: SettingsFormProps) {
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
                <h3 className={styles.sectionTitle}>{t('account_settings_title')}</h3>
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
                        <div className={styles.settingsGrid}>
                            <div className={styles.settingItem}>
                                <div className={styles.settingInfo}>
                                    <h4 className={styles.settingTitle}>
                                        {t('public_profile_title')}
                                    </h4>
                                    <p className={styles.settingDescription}>
                                        {t('public_profile_description')}
                                    </p>
                                </div>
                                <label className={styles.toggle}>
                                    <input
                                        type="checkbox"
                                        checked={formData.isPublic}
                                        onChange={(e) =>
                                            setFormData({ ...formData, isPublic: e.target.checked })
                                        }
                                        disabled={!isEditing}
                                    />
                                    <span className={styles.toggleSlider}></span>
                                </label>
                            </div>

                            {/* <div className={styles.settingItem}>
                                <div className={styles.settingInfo}>
                                    <h4 className={styles.settingTitle}>
                                        {t('active_status_title')}
                                    </h4>
                                    <p className={styles.settingDescription}>
                                        {t('active_status_description')}
                                    </p>
                                </div>
                                <label className={styles.toggle}>
                                    <input
                                        type="checkbox"
                                        checked={formData.isActive}
                                        onChange={(e) =>
                                            setFormData({ ...formData, isActive: e.target.checked })
                                        }
                                        disabled
                                    />
                                    <span className={styles.toggleSlider}></span>
                                </label>
                            </div> */}
                        </div>

                        <div className={styles.formActions}>
                            {!isEditing ? (
                                <button
                                    type="button"
                                    onClick={() => setIsEditing(true)}
                                    className={styles.editButton}
                                >
                                    {t('edit_settings_button')}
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
