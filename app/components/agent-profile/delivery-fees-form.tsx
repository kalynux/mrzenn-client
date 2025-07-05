'use client';

import type React from 'react';

import { useState } from 'react';
import { ChevronDown, ChevronUp, Save, X } from 'lucide-react';
import styles from './profile-forms.module.css';
import { DeliveryAgent, DeliveryFeeType, UpdateUser } from '../services/types/auth';
import { useAuthStore } from '@/app/store/useAuthStore';
import utils from '../services/utils.service';
import { useLanguage } from '../language-provider';

interface DeliveryFeesFormProps {
    data: DeliveryAgent;
    // onUpdate: (updates: Partial<DeliveryAgent>) => void
    isActive: boolean;
    onToggle: () => void;
}

export default function DeliveryFeesForm({ data, isActive, onToggle }: DeliveryFeesFormProps) {
    const { language, t } = useLanguage();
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

    const updateFee = (type: 'standard' | 'express', value: string) => {
        const numValue = Number.parseFloat(value);
        setFormData({
            ...formData,
            delivery_fee: {
                ...formData.delivery_fee,
                [type]: numValue,
            },
        });
    };

    return (
        <div className={styles.formSection}>
            <div className={styles.sectionHeader} onClick={onToggle}>
                <h3 className={styles.sectionTitle}>{t('delivery_fees_title')}</h3>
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
                                <label className={styles.label}>
                                    {t('standard_delivery_label')} *
                                </label>
                                <div className={styles.inputGroup}>
                                    <input
                                        type="number"
                                        value={formData.delivery_fee.standard}
                                        onChange={(e) => updateFee('standard', e.target.value)}
                                        disabled={!isEditing}
                                        required
                                        min="500"
                                        className={styles.input}
                                        lang={language}
                                    />
                                </div>
                                <small className={styles.helpText}>
                                    {t('standard_delivery_help')}
                                </small>
                            </div>

                            <div className={styles.formGroup}>
                                <label className={styles.label}>
                                    {t('express_delivery_label')}
                                </label>
                                <div className={styles.inputGroup}>
                                    <input
                                        type="number"
                                        value={formData.delivery_fee.express}
                                        onChange={(e) => updateFee('express', e.target.value)}
                                        disabled={!isEditing}
                                        required
                                        min="1000"
                                        className={styles.input}
                                    />
                                </div>
                                <small className={styles.helpText}>
                                    {t('express_delivery_help')}
                                </small>
                            </div>
                        </div>

                        <div className={styles.formActions}>
                            {!isEditing ? (
                                <button
                                    type="button"
                                    onClick={() => setIsEditing(true)}
                                    className={styles.editButton}
                                >
                                    {t('edit_delivery_button')}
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
