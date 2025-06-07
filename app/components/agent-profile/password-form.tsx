'use client';

import type React from 'react';

import { ChangeEvent, useState } from 'react';
import { ChevronDown, ChevronUp, Save, X, Eye, EyeOff } from 'lucide-react';
import styles from './profile-forms.module.css';
import { useAuthStore } from '@/app/store/useAuthStore';
import utils from '../services/utils.service';

interface PasswordFormProps {
    isActive: boolean;
    onToggle: () => void;
}

export default function PasswordForm({ isActive, onToggle }: PasswordFormProps) {
    const { updatePassword, isLoading } = useAuthStore();
    const [formData, setFormData] = useState({
        password: '',
        newPassword: '',
        confirmPassword: '',
    });
    const [showPasswords, setShowPasswords] = useState({
        current: false,
        new: false,
        confirm: false,
    });
    const [isEditing, setIsEditing] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});

    // Handle form input changes
    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value,
        });

        // Clear error for this field when user starts typing
        if (errors[name]) {
            setErrors({
                ...errors,
                [name]: '',
            });
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrors({});

        const validation = utils.validateUpdatePasswordForm({
            password: formData.password,
            newPassword: formData.newPassword,
            confirmPassword: formData.confirmPassword || '',
        });

        if (!validation.isValid) {
            setErrors(validation.errors);
            return;
        }
        const { error } = await updatePassword(formData);

        if (!error) {
            setFormData({
                password: '',
                newPassword: '',
                confirmPassword: '',
            });
        }
    };

    const handleCancel = () => {
        setFormData({ password: '', newPassword: '', confirmPassword: '' });
        setErrors({});
        setIsEditing(false);
    };

    const togglePasswordVisibility = (field: 'current' | 'new' | 'confirm') => {
        setShowPasswords((prev) => ({ ...prev, [field]: !prev[field] }));
    };

    return (
        <div className={styles.formSection}>
            <div className={styles.sectionHeader} onClick={onToggle}>
                <h3 className={styles.sectionTitle}>Change Password</h3>
                {isActive ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
            </div>

            {isActive && (
                <div className={styles.sectionContent}>
                    <form onSubmit={handleSubmit} className={styles.form}>
                        {/* {errors && <div className={styles.errorMessage}>{errors}</div>} */}

                        <div className={styles.formGroup}>
                            <label className={styles.label}>Current Password *</label>
                            <div className={styles.passwordInput}>
                                <input
                                    type={showPasswords.current ? 'text' : 'password'}
                                    value={formData.password}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            password: e.target.value,
                                        })
                                    }
                                    disabled={!isEditing}
                                    required
                                    className={styles.input}
                                />
                                <button
                                    type="button"
                                    onClick={() => togglePasswordVisibility('current')}
                                    className={styles.passwordToggle}
                                    disabled={!isEditing}
                                >
                                    {showPasswords.current ? (
                                        <EyeOff size={16} />
                                    ) : (
                                        <Eye size={16} />
                                    )}
                                </button>
                            </div>
                            {errors.password && (
                                <span className={styles.errorText}>{errors.password}</span>
                            )}
                        </div>

                        <div className={styles.formGroup}>
                            <label className={styles.label}>New Password *</label>
                            <div className={styles.passwordInput}>
                                <input
                                    type={showPasswords.new ? 'text' : 'password'}
                                    value={formData.newPassword}
                                    onChange={(e) =>
                                        setFormData({ ...formData, newPassword: e.target.value })
                                    }
                                    disabled={!isEditing}
                                    required
                                    minLength={8}
                                    className={styles.input}
                                />
                                <button
                                    type="button"
                                    onClick={() => togglePasswordVisibility('new')}
                                    className={styles.passwordToggle}
                                    disabled={!isEditing}
                                >
                                    {showPasswords.new ? <EyeOff size={16} /> : <Eye size={16} />}
                                </button>
                            </div>
                            <small className={styles.helpText}>
                                Password must be at least 8 characters long
                            </small>
                            {errors.newPassword && (
                                <span className={styles.errorText}>{errors.newPassword}</span>
                            )}
                        </div>

                        <div className={styles.formGroup}>
                            <label className={styles.label}>Confirm New Password *</label>
                            <div className={styles.passwordInput}>
                                <input
                                    type={showPasswords.confirm ? 'text' : 'password'}
                                    value={formData.confirmPassword}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            confirmPassword: e.target.value,
                                        })
                                    }
                                    disabled={!isEditing}
                                    required
                                    className={styles.input}
                                />
                                <button
                                    type="button"
                                    onClick={() => togglePasswordVisibility('confirm')}
                                    className={styles.passwordToggle}
                                    disabled={!isEditing}
                                >
                                    {showPasswords.confirm ? (
                                        <EyeOff size={16} />
                                    ) : (
                                        <Eye size={16} />
                                    )}
                                </button>
                            </div>
                            {errors.confirmPassword && (
                                <span className={styles.errorText}>{errors.confirmPassword}</span>
                            )}
                        </div>

                        <div className={styles.formActions}>
                            {!isEditing ? (
                                <button
                                    type="button"
                                    onClick={() => setIsEditing(true)}
                                    className={styles.editButton}
                                >
                                    Change Password
                                </button>
                            ) : (
                                <div className={styles.actionButtons}>
                                    <button
                                        type="submit"
                                        disabled={isLoading}
                                        className={styles.saveButton}
                                    >
                                        <Save size={16} />
                                        {isLoading ? 'Updating...' : 'Update Password'}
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
