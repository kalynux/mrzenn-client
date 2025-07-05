'use client';

import type React from 'react';

import { useState } from 'react';
import { ChevronDown, ChevronUp, Save, X } from 'lucide-react';
import styles from './profile-forms.module.css';
import { DeliveryAgent, UpdateUser } from '../services/types/auth';
import { useAuthStore } from '@/app/store/useAuthStore';
import { useLanguage } from '../language-provider';

// interface ContactInfoData {
//   primaryPhone: string
//   whatsapp: string
//   address: string
// }

interface ContactInfoFormProps {
    data: DeliveryAgent;
    // onUpdate: (updates: Partial<DeliveryAgent>) => void
    isActive: boolean;
    onToggle: () => void;
}

export default function ContactInfoForm({ data, isActive, onToggle }: ContactInfoFormProps) {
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
                <h3 className={styles.sectionTitle}>{t('contact_information_title')}</h3>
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
                        <div className={styles.formGrid}>
                            <div className={styles.formGroup}>
                                <label className={styles.label}>{t('primary_phone_label')} *</label>
                                <input
                                    type="tel"
                                    value={formData.primaryPhone}
                                    onChange={(e) =>
                                        setFormData({ ...formData, primaryPhone: e.target.value })
                                    }
                                    disabled={!isEditing}
                                    required
                                    className={styles.input}
                                    placeholder={t('placeholder_phone')}
                                />
                            </div>

                            <div className={styles.formGroup}>
                                <label className={styles.label}>
                                    {t('connect_whatsapp_label')} *
                                </label>
                                <input
                                    type="tel"
                                    value={formData.whatsapp}
                                    onChange={(e) =>
                                        setFormData({ ...formData, whatsapp: e.target.value })
                                    }
                                    disabled={!isEditing}
                                    required
                                    className={styles.input}
                                    placeholder={t('placeholder_phone')}
                                />
                            </div>
                        </div>
                        <div className={styles.formGroup}>
                            <label className={styles.label}>{t('address_label')} *</label>
                            <textarea
                                value={formData.address}
                                onChange={(e) =>
                                    setFormData({ ...formData, address: e.target.value })
                                }
                                disabled={!isEditing}
                                required
                                rows={3}
                                className={styles.textarea}
                                placeholder={t('address_placeholder')}
                            />
                        </div>

                        <div className={styles.formActions}>
                            {!isEditing ? (
                                <button
                                    type="button"
                                    onClick={() => setIsEditing(true)}
                                    className={styles.editButton}
                                >
                                    {t('edit_contact_button')}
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
