'use client';

import type React from 'react';

import { useRef, useState } from 'react';
import { ArrowRightIcon, ChevronDown, ChevronUp, Minus, Plus, Save, X } from 'lucide-react';
import styles from './profile-forms.module.css';
import { DeliveryAgent, UpdateUser, User } from '../services/types/auth';
import { useAuthStore } from '@/app/store/useAuthStore';
import { useLanguage } from '../language-provider';
import utils from '../services/utils.service';
import { cameroonRegionSpeudo } from '../constants/countries.constant';
import { Language } from '@/app/types/language';

interface AgentProfileInfoProps {
    profileData: DeliveryAgent;
    onSubmit: (data: UpdateUser) => Promise<{ error: boolean | string }>;
    isLoading: boolean;
}

export default function AgentProfileInfo({
    profileData,
    onSubmit,
    isLoading,
}: AgentProfileInfoProps) {
    const { t, setLanguage, language } = useLanguage();
    const [formData, setFormData] = useState(profileData);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const regionInputRef = useRef<HTMLHRElement>(null);
    const feesInputRef = useRef<HTMLHRElement>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrors({});
        console.log('first')
        const validation = utils.validateAgentUpdateForm(formData, language);

        if (!validation.isValid) {
            setErrors({ ...validation.errors, submit: 'THERE_IS_INPUT_ERROR' });
            return;
        } else {
            const { error } = await onSubmit(utils.cleanObject(formData));

            if (error) {
                setFormData(profileData);
            }
        }
    };

    const updateRegion = (index: number, value: string) => {
        const newRegions = [...formData.region];
        newRegions[index] = value;
        setFormData({ ...formData, region: newRegions });
    };

    const addRegion = () => {
        if (formData.region.every((region) => region.trim().length > 0)) {
            setFormData({ ...formData, region: [...(formData.region || []), ''] });
            setErrors({
                ...errors,
                region: '',
                submit: '',
            });
        } else {
            setErrors({ ...errors, region: 'can_not_add_more_empty_region' });
        }
    };

    const removeRegion = (index: number) => {
        const newRegions = (formData.region || []).filter((_, i) => i !== index);
        setFormData({ ...formData, region: newRegions });
        setErrors({
            ...errors,
            region: '',
            submit: '',
        });
    };

    const updateFee = (type: 'standard' | 'express', value: string) => {
        setFormData({
            ...formData,
            delivery_fee: {
                ...formData.delivery_fee,
                [type]: value ? Number(value) : null,
            },
        });
        setErrors({
            ...errors,
            [`delivery_fee.${type}`]: '',
            submit: '',
        });
    };

    return (
        <>
            {!(formData as DeliveryAgent).region.length && (
                <div
                    onClick={() => {
                        regionInputRef.current?.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start',
                        });
                    }}
                    className={styles.infoMessage}
                >
                    {t('add_service_region')} <ArrowRightIcon className={styles.infoIcon} />
                </div>
            )}

            {!(formData as DeliveryAgent).delivery_fee.express && (
                <div
                    onClick={() => {
                        feesInputRef.current?.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start',
                        });
                    }}
                    className={styles.infoMessage}
                >
                    {t('update_delivery_fee_info')} <ArrowRightIcon className={styles.infoIcon} />
                </div>
            )}

            <div className={styles.formSection}>
                <div className={styles.sectionHeader}>
                    <h3 className={styles.sectionTitle}>{t('my_info')}</h3>
                </div>

                <div className={styles.sectionContent}>
                    <form onSubmit={handleSubmit} className={styles.form}>
                        <div className={styles.formGroup}>
                            <label className={styles.label}>{t('company_name_label')}</label>
                            <input
                                type="text"
                                value={formData.shopName || ''}
                                onChange={(e) => {
                                    setFormData({ ...formData, shopName: e.target.value });
                                    setErrors({
                                        ...errors,
                                        shopName: '',
                                        submit: '',
                                    });
                                }}
                                className={styles.input}
                            />
                            {errors.shopName && (
                                <span className={styles.errorText}>{errors.shopName}</span>
                            )}
                        </div>
                        <div className={styles.formGrid}>
                            <div className={styles.formGroup}>
                                <label className={styles.label}>{t('full_name_label')} *</label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => {
                                        setFormData({ ...formData, name: e.target.value });
                                        setErrors({
                                            ...errors,
                                            name: '',
                                            submit: '',
                                        });
                                    }}
                                    required
                                    className={styles.input}
                                />
                                {errors.name && (
                                    <span className={styles.errorText}>{errors.name}</span>
                                )}
                            </div>
                            <div className={styles.formGroup}>
                                <label className={styles.label}>{t('email_label')}</label>
                                <input
                                    type="email"
                                    value={formData.email}
                                    onChange={(e) => {
                                        setFormData({ ...formData, email: e.target.value });
                                        setErrors({
                                            ...errors,
                                            email: '',
                                            submit: '',
                                        });
                                    }}
                                    className={styles.input}
                                />
                                {errors.email && (
                                    <span className={styles.errorText}>{errors.email}</span>
                                )}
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
                                    onChange={(e) => {
                                        setFormData({
                                            ...formData,
                                            language: e.target.value as 'en' | 'fr',
                                        });
                                        setLanguage(e.target.value as Language);
                                    }}
                                    required
                                    className={styles.select}
                                >
                                    <option value="fr">Français</option>
                                    <option value="en">English</option>
                                </select>
                            </div>
                        </div>

                        <hr />
                        <div className={styles.formGrid}>
                            <div className={styles.formGroup}>
                                <label className={styles.label}>{t('primary_phone_label')} *</label>
                                <input
                                    type="tel"
                                    value={formData.primaryPhone}
                                    onChange={(e) => {
                                        setFormData({ ...formData, primaryPhone: e.target.value });
                                        setErrors({
                                            ...errors,
                                            primaryPhone: '',
                                            submit: '',
                                        });
                                    }}
                                    required
                                    className={styles.input}
                                    placeholder={t('placeholder_phone')}
                                />
                                {errors.primaryPhone && (
                                    <span className={styles.errorText}>{errors.primaryPhone}</span>
                                )}
                            </div>

                            <div className={styles.formGroup}>
                                <label className={styles.label}>
                                    {t('connect_whatsapp_label')} *
                                </label>
                                <input
                                    type="tel"
                                    value={formData.whatsapp}
                                    onChange={(e) => {
                                        setFormData({ ...formData, whatsapp: e.target.value });
                                        setErrors({
                                            ...errors,
                                            whatsapp: '',
                                            submit: '',
                                        });
                                    }}
                                    required
                                    className={styles.input}
                                    placeholder={t('placeholder_phone')}
                                />
                                {errors.whatsapp && (
                                    <span className={styles.errorText}>{errors.whatsapp}</span>
                                )}
                            </div>
                        </div>
                        <div className={styles.formGroup}>
                            <label className={styles.label}>{t('address_label')} *</label>
                            <textarea
                                value={formData.address}
                                onChange={(e) => {
                                    setFormData({ ...formData, address: e.target.value });
                                    setErrors({
                                        ...errors,
                                        address: '',
                                        submit: '',
                                    });
                                }}
                                required
                                rows={3}
                                className={styles.textarea}
                                placeholder={t('address_placeholder')}
                            />
                            {errors.address && (
                                <span className={styles.errorText}>{errors.address}</span>
                            )}
                        </div>
                        <hr ref={regionInputRef} />
                        <div className={styles.formGroup}>
                            <label className={styles.label}>{t('service_regions_label')} *</label>
                            {formData.region.map((region, index) => (
                                <div key={index} className={styles.regionInput}>
                                    <select
                                        value={region}
                                        onChange={(e) => updateRegion(index, e.target.value)}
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
                                    {formData.region.length > 1 && (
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
                            <button type="button" onClick={addRegion} className={styles.addButton}>
                                <Plus size={16} />
                                {t('add_region_button')}
                            </button>
                            {errors.region && (
                                <span className={styles.errorText}>{t(errors.region)}</span>
                            )}
                        </div>

                        <div className={styles.formGroup}>
                            <label className={styles.label}>{t('bio_label')}</label>
                            <textarea
                                value={formData.bio}
                                onChange={(e) => {
                                    setFormData({ ...formData, bio: e.target.value });
                                    setErrors({
                                        ...errors,
                                        bio: '',
                                        submit: '',
                                    });
                                }}
                                rows={4}
                                className={styles.textarea}
                                placeholder={t('bio_placeholder')}
                            />
                            {errors.bio && <span className={styles.errorText}>{errors.bio}</span>}
                        </div>
                        <hr ref={feesInputRef} />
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
                                        required
                                        className={styles.input}
                                    />
                                </div>
                                <small className={styles.helpText}>
                                    {t('standard_delivery_help')}
                                </small>
                                {(errors['delivery_fee.standard'] as string) && (
                                    <span className={styles.errorText}>
                                        {errors['delivery_fee.standard']}
                                    </span>
                                )}
                            </div>

                            <div className={styles.formGroup}>
                                <label className={styles.label}>
                                    {t('express_delivery_label')}
                                </label>
                                <div className={styles.inputGroup}>
                                    <input
                                        type="number"
                                        value={formData.delivery_fee.express || ''}
                                        onChange={(e) => updateFee('express', e.target.value)}
                                        // required
                                        className={styles.input}
                                    />
                                </div>
                                <small className={styles.helpText}>
                                    {t('express_delivery_help')}
                                </small>
                                {(errors['delivery_fee.express'] as string) && (
                                    <span className={styles.errorText}>
                                        {errors['delivery_fee.express']}
                                    </span>
                                )}
                            </div>
                        </div>
                        <hr />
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
                        <hr />

                        <div className={styles.formActions}>
                            {errors.submit && (
                                <span className={styles.errorText}>{t(errors.submit)}</span>
                            )}
                            <button
                                type="submit"
                                className={styles.saveButton}
                                disabled={isLoading}
                            >
                                {isLoading ? t('saving') : t('save_changes')}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}
