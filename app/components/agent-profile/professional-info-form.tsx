'use client';

import type React from 'react';

import { useState } from 'react';
import { ChevronDown, ChevronUp, Save, X, Plus, Minus } from 'lucide-react';
import styles from './profile-forms.module.css';
import { DeliveryAgent, RegisterDeliveryAgent, UpdateUser } from '../services/types/auth';
import { useAuthStore } from '@/app/store/useAuthStore';
import { cameroonRegionSpeudo } from '../constants/countries.constant';
import { useLanguage } from '../language-provider';

// interface ProfessionalInfoData {
//   region: string[]
//   bio: string
// }

interface ProfessionalInfoFormProps {
    data: DeliveryAgent;
    // onUpdate: (updates: Partial<DeliveryAgent>) => void
    isActive: boolean;
    onToggle: () => void;
}

export default function ProfessionalInfoForm({
    data,
    isActive,
    onToggle,
}: ProfessionalInfoFormProps) {
    const { t, language } = useLanguage();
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

    const addRegion = () => {
        setErrorMessage(null);
        if (formData.region.every((region) => region.trim().length > 0)) {
            setFormData({ ...formData, region: [...(formData.region || []), ''] });
        } else {
            setErrorMessage('can_not_add_more_empty_region');
        }
    };

    const removeRegion = (index: number) => {
        setErrorMessage(null);
        const newRegions = (formData.region || []).filter((_, i) => i !== index);
        setFormData({ ...formData, region: newRegions });
    };

    const updateRegion = (index: number, value: string) => {
        setErrorMessage(null);
        const newRegions = [...formData.region];
        newRegions[index] = value;
        setFormData({ ...formData, region: newRegions });
    };

    return (
        <div className={styles.formSection}>
            <div className={styles.sectionHeader} onClick={onToggle}>
                <h3 className={styles.sectionTitle}>{t('professional_info_title')}</h3>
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
                            <label className={styles.label}>{t('service_regions_label')} *</label>
                            {formData.region.map((region, index) => (
                                <div key={index} className={styles.regionInput}>
                                    <select
                                        value={region}
                                        onChange={(e) => updateRegion(index, e.target.value)}
                                        disabled={!isEditing}
                                        required
                                        className={styles.select}
                                    >
                                        <option value="">{t('select_region_placeholder')}</option>
                                        {Object.keys(cameroonRegionSpeudo).map((reg) => (
                                            <option
                                                key={reg}
                                                value={reg}
                                                disabled={
                                                    formData.region.includes(reg) &&
                                                    formData.region[index] !== reg
                                                }
                                            >
                                                {
                                                    cameroonRegionSpeudo[
                                                        reg as keyof typeof cameroonRegionSpeudo
                                                    ][language]
                                                }
                                            </option>
                                        ))}
                                    </select>
                                    {isEditing && formData.region.length > 1 && (
                                        <button
                                            type="button"
                                            onClick={() => removeRegion(index)}
                                            className={styles.removeButton}
                                        >
                                            <Minus size={16} />
                                        </button>
                                    )}
                                </div>
                            ))}
                            {isEditing && (
                                <button
                                    type="button"
                                    onClick={addRegion}
                                    className={styles.addButton}
                                >
                                    <Plus size={16} />
                                    {t('add_region_button')}
                                </button>
                            )}
                        </div>

                        <div className={styles.formGroup}>
                            <label className={styles.label}>{t('bio_label')}</label>
                            <textarea
                                value={formData.bio}
                                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                                disabled={!isEditing}
                                rows={4}
                                className={styles.textarea}
                                placeholder={t('bio_placeholder')}
                            />
                        </div>

                        <div className={styles.formActions}>
                            {!isEditing ? (
                                <button
                                    type="button"
                                    onClick={() => setIsEditing(true)}
                                    className={styles.editButton}
                                >
                                    {t('edit_professional_button')}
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
