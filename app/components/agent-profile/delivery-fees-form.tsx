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
    const [isEditing, setIsEditing] = useState(false);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const { update, isLoading } = useAuthStore();
    const [formData, setFormData] = useState<DeliveryAgent>(data);
    const { language } = useLanguage();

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

    const updateFee = (type: 'standard' | 'express', value: string) => {
        const numValue = Number.parseFloat(value) || 0;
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
                <h3 className={styles.sectionTitle}>Delivery Fees</h3>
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
                                <label className={styles.label}>
                                    Standard Delivery Fee (FCFA)*
                                </label>
                                <div className={styles.inputGroup}>
                                    <input
                                        type="number"
                                        value={formData.delivery_fee.standard || 1000}
                                        onChange={(e) => updateFee('standard', e.target.value)}
                                        disabled={!isEditing}
                                        required
                                        min="500"
                                        step="100"
                                        className={styles.input}
                                    />
                                </div>
                                <small className={styles.helpText}>
                                    Minimum fee for standard delivery
                                </small>
                            </div>

                            <div className={styles.formGroup}>
                                <label className={styles.label}>Express Delivery Fee (FCFA)</label>
                                <div className={styles.inputGroup}>
                                    <input
                                        type="number"
                                        value={formData.delivery_fee.express}
                                        onChange={(e) => updateFee('express', e.target.value)}
                                        disabled={!isEditing}
                                        required
                                        min="1000"
                                        step="100"
                                        className={styles.input}
                                    />
                                </div>
                                <small className={styles.helpText}>
                                    Fee for express delivery service
                                </small>
                            </div>
                        </div>

                        {/* <div className={styles.feeComparison}>
                            <div className={styles.comparisonCard}>
                                <h4>Standard Delivery</h4>
                                <p className={styles.feeAmount}>
                                    {utils.formatCurrency(formData.delivery_fee.standard, language)}
                                </p>
                                <p className={styles.feeDescription}>
                                    Regular delivery within 2-3 business days
                                </p>
                            </div>
                            <div className={styles.comparisonCard}>
                                <h4>Express Delivery</h4>
                                <p className={styles.feeAmount}>
                                    {utils.formatCurrency(formData.delivery_fee.express, language)}
                                </p>
                                <p className={styles.feeDescription}>
                                    Fast delivery within 24 hours
                                </p>
                            </div>
                        </div> */}

                        <div className={styles.formActions}>
                            {!isEditing ? (
                                <button
                                    type="button"
                                    onClick={() => setIsEditing(true)}
                                    className={styles.editButton}
                                >
                                    Edit Delivery Fees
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
