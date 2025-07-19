'use client';

import { useState } from 'react';
import styles from './edit-sections.module.css';
import { AuthService } from '../../services/auth.service';
import { AgentType } from '../../services/types/auth';
import { africanCountries, cameroonRegionSpeudo } from '../../constants/countries.constant';
import { UpdateProductFormDataType, UpdateProductType } from '../../services/types/products';
import DeliveryAgentModal from '../delivery-agent-modal';
import { useLanguage } from '../../language-provider';

interface EditLocationInfoProps {
    formData: UpdateProductFormDataType;
    onChange: (field: keyof UpdateProductFormDataType, value: any) => void;
    errors: Record<string, string>;
}

export default function EditLocationInfo({ formData, onChange, errors }: EditLocationInfoProps) {
    const { t, language } = useLanguage();
    const [showAgentModal, setShowAgentModal] = useState(false);
    const [agentSearchCode, setAgentSearchCode] = useState('');
    const [agentSearchError, setAgentSearchError] = useState('');
    const [searching, setSearching] = useState<boolean>(false);

    // Handle region selection
    const handleRegionChange = (selectedRegion: string) => {
        const currentRegions = [...(formData.region || [])];
        const index = currentRegions.indexOf(selectedRegion);

        if (index === -1) {
            // Add the region if it's not already selected
            onChange('region', [...currentRegions, selectedRegion]);
        } else {
            // Remove the region if it's already selected
            currentRegions.splice(index, 1);
            onChange('region', currentRegions);
        }
    };

    // Handle delivery agent search
    const handleAgentSearch = async () => {
        try {
            setSearching(true);
            setAgentSearchError('');
            if (!agentSearchCode.trim()) {
                setShowAgentModal(true);
                return;
            }

            if (agentSearchCode.trim().length < 6 || agentSearchCode.trim().length > 6) {
                setAgentSearchError('agent_code_length_info');
                return;
            }

            const authService = new AuthService();
            const agentData = await authService.getAgentByCode(agentSearchCode.trim());

            if (agentData && !('message' in agentData)) {
                onChange('deliveryAgentId', agentData._id);
                onChange('deliveryAgentName', agentData.shopName || agentData.name);
                onChange('deliveryAgentRegion', agentData.region);
                setAgentSearchCode('');
            } else {
                setAgentSearchError('delivery_agent_not_found');
            }
        } catch (error) {
            setAgentSearchError((error as Error).message || 'AN_ERROR_OCCURRED');
        } finally {
            setSearching(false);
        }
    };

    // Handle delivery agent selection from modal
    const handleAgentSelect = (agentId: string, agent: AgentType) => {
        onChange('deliveryAgentId', agentId);
        onChange('deliveryAgentName', agent.shopName || agent.name);
        onChange('deliveryAgentRegion', agent.region);
        setShowAgentModal(false);
        setAgentSearchError('');
    };
    
    return (
        <div className={styles.formSection}>
            <h2 className={styles.sectionTitle}>{t('location_info_title')}</h2>

            <div className={styles.formGroup}>
                <label htmlFor="country" className={styles.label}>
                    {t('country_label')} <span className={styles.required}>*</span>
                </label>
                <select
                    id="country"
                    className={styles.select}
                    value={formData.country}
                    // onChange={(e) => onChange('country', e.target.value)}
                    disabled
                >
                    {africanCountries.map((c) => (
                        <option key={c} value={c}>
                            {c}
                        </option>
                    ))}
                </select>
                <p className={styles.helpText}>{t('country_help_text')}</p>
            </div>

            <div className={styles.formGroup}>
                <label className={styles.label}>
                    {t('regions_label')} <span className={styles.required}>*</span>
                </label>
                <div className={`${styles.checkboxGrid} ${errors.region ? styles.inputError : ''}`}>
                    {Object.keys(cameroonRegionSpeudo).map((r) => {
                        return (
                            <div key={r} className={styles.checkboxGroup}>
                                <input
                                    type="checkbox"
                                    id={`region-${r}`}
                                    checked={[...(formData.region || [])].includes(r)}
                                    onChange={() => handleRegionChange(r)}
                                    className={styles.checkbox}
                                />
                                <label htmlFor={`region-${r}`} className={styles.checkboxLabel}>
                                    {
                                        cameroonRegionSpeudo[
                                            r as keyof typeof cameroonRegionSpeudo
                                        ][language]
                                    }
                                </label>
                            </div>
                        );
                    })}
                </div>
                {errors.region && <span className={styles.errorText}>{errors.region}</span>}
                <p className={styles.helpText}>{t('regions_help_text')}</p>
            </div>

            {[...(formData.deliveryMethods || [])].includes('pickup') && (
                <div className={styles.formGroup}>
                    <label htmlFor="pickupAddress" className={styles.label}>
                        {t('pickup_address_label')} <span className={styles.required}>*</span>
                    </label>
                    <textarea
                        id="pickupAddress"
                        className={`${styles.textarea} ${
                            errors.pickupAddress ? styles.inputError : ''
                        }`}
                        value={formData.pickupAddress}
                        onChange={(e) => onChange('pickupAddress', e.target.value)}
                        placeholder={t('pickup_address_placeholder')}
                        rows={3}
                    ></textarea>
                    {errors.pickupAddress && (
                        <span className={styles.errorText}>{errors.pickupAddress}</span>
                    )}
                </div>
            )}

            {[...(formData.deliveryMethods || [])].includes('home_delivery') && (
                <div className={styles.formGroup}>
                    <label htmlFor="deliveryAgentId" className={styles.label}>
                        {t('delivery_agent_label')} <span className={styles.required}>*</span>
                    </label>
                    <div className={styles.inputGroup}>
                        <input
                            type="text"
                            id="deliveryAgentId"
                            className={`${styles.input} ${
                                errors.deliveryAgentId ? styles.inputError : ''
                            }`}
                            value={agentSearchCode}
                            onChange={(e) => setAgentSearchCode(e.target.value)}
                            placeholder={t('delivery_agent_placeholder')}
                        />
                        <button
                            type="button"
                            className={styles.searchButton}
                            onClick={handleAgentSearch}
                        >
                            {agentSearchCode.trim() ? t('search_button') : t('select_agent')}
                        </button>
                    </div>
                    {agentSearchError && (
                        <span className={styles.errorText}>{t(agentSearchError)}</span>
                    )}
                    {errors.deliveryAgentId && (
                        <span className={styles.errorText}>{errors.deliveryAgentId}</span>
                    )}

                    {formData.deliveryAgentId && (
                        <div className={styles.selectedAgent}>
                            <div className={styles.agentInfo}>
                                <span className={styles.agentId}>{formData.deliveryAgentName}</span>
                                {formData.deliveryAgentRegion && (
                                    <span className={styles.agentName}>
                                        {formData.deliveryAgentRegion
                                            .map((reg) =>
                                                cameroonRegionSpeudo[
                                                    reg as keyof typeof cameroonRegionSpeudo
                                                ]
                                                    ? cameroonRegionSpeudo[
                                                          reg as keyof typeof cameroonRegionSpeudo
                                                      ][language]
                                                    : reg
                                            )
                                            .join(' | ')}
                                    </span>
                                )}
                            </div>
                            <button
                                type="button"
                                className={styles.removeAgentButton}
                                onClick={() => {
                                    onChange('deliveryAgentId', '');
                                    onChange('deliveryAgentName', '');
                                }}
                            >
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        d="M18 6L6 18M6 6l12 12"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            </button>
                        </div>
                    )}
                </div>
            )}

            {/* Delivery Agent Selection Modal */}
            {showAgentModal && (
                <DeliveryAgentModal
                    onSelect={handleAgentSelect}
                    onClose={() => setShowAgentModal(false)}
                />
            )}
        </div>
    );
}
