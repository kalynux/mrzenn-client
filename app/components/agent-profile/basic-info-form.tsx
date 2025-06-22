'use client';

import type React from 'react';

import { useState } from 'react';
import { ChevronDown, ChevronUp, Save, X } from 'lucide-react';
import styles from './profile-forms.module.css';
import { DeliveryAgent, UpdateUser, User } from '../services/types/auth';
import { useAuthStore } from '@/app/store/useAuthStore';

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
        setErrorMessage(null);
    };

    return (
        <div className={styles.formSection}>
            <div className={styles.sectionHeader} onClick={onToggle}>
                <h3 className={styles.sectionTitle}>Basic Information</h3>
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
                                <label className={styles.label}>Full Name *</label>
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
                                <label className={styles.label}>Email</label>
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
                                <label className={styles.label}>Agent Code</label>
                                <input
                                    type="text"
                                    value={formData.agent_code}
                                    disabled
                                    className={`${styles.input} ${styles.disabled}`}
                                />
                                <small className={styles.helpText}>
                                    Agent code cannot be changed
                                </small>
                            </div>
                            <div className={styles.formGroup}>
                                <label className={styles.label}>Language *</label>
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
                                    Edit Information
                                </button>
                            ) : (
                                <div className={styles.actionButtons}>
                                    <button
                                        type="submit"
                                        disabled={isLoading}
                                        className={styles.saveButton}
                                    >
                                        <Save size={16} />
                                        {isLoading ? 'Saving...' : 'Save Changes'}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleCancel}
                                        className={styles.cancelButton}
                                    >
                                        <X size={16} />
                                        Cancel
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
