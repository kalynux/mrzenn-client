'use client';

import { useState } from 'react';
import DeliveryAgentModal from '../delivery-agent-modal';
import styles from '../add-product-form.module.css';
import { UserPlanLimitType } from '../../services/types/plans';
import { AuthService } from '../../services/auth.service';
import { africanCountries, cameroonRegionSpeudo } from '../../constants/countries.constant';
import { AgentType } from '../../services/types/auth';
import { ProductFormDataType } from '../../services/types/products';
import { useLanguage } from '../../language-provider';

interface LocationSectionProps {
    formData: ProductFormDataType;
    onChange: (field: keyof ProductFormDataType, value: any) => void;
    errors: Record<string, string>;
    planLimit: UserPlanLimitType;
}

export default function LocationSection({
    formData,
    onChange,
    errors,
    planLimit,
}: LocationSectionProps) {
    const { t, language } = useLanguage();
    const [showAgentModal, setShowAgentModal] = useState(false);
    const [agentSearchCode, setAgentSearchCode] = useState('');
    const [agentSearchError, setAgentSearchError] = useState('');
    const [searching, setSearching] = useState<boolean>(false);

    // Handle region selection
    const handleRegionChange = (region: string) => {
        const currentRegions = [...formData.region];
        const index = currentRegions.indexOf(region);

        if (index === -1) {
            // Add the region if it's not already selected
            onChange('region', [...currentRegions, region]);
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
            console.log('fsqfsdfsqfsf');
            const agentData = await authService.getAgentByCode(agentSearchCode.trim());

            if (agentData && !('message' in agentData)) {
                onChange('deliveryAgentId', agentData._id);
                onChange('deliveryAgentName', agentData.name);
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
        onChange('deliveryAgentName', agent.name);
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
                    {africanCountries.map((country) => (
                        <option key={country} value={country}>
                            {country}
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
                    {Object.keys(cameroonRegionSpeudo).map((region) => (
                        <div key={region} className={styles.checkboxGroup}>
                            <input
                                type="checkbox"
                                id={`region-${region}`}
                                checked={formData.region.includes(region)}
                                onChange={() => handleRegionChange(region)}
                                className={styles.checkbox}
                            />
                            <label htmlFor={`region-${region}`} className={styles.checkboxLabel}>
                                {
                                    cameroonRegionSpeudo[
                                        region as keyof typeof cameroonRegionSpeudo
                                    ][language]
                                }
                            </label>
                        </div>
                    ))}
                </div>
                {errors.region && <span className={styles.errorText}>{errors.region}</span>}
                <p className={styles.helpText}>{t('regions_help_text')}</p>
            </div>

            {formData.deliveryMethods.includes('pickup') && (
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

            {formData.deliveryMethods.includes('home_delivery') && (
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
                            {searching ? (
                                <div className={styles.loadingSpinner}></div>
                            ) : agentSearchCode.trim() ? (
                                t('search_button')
                            ) : (
                                t('add_agent_button')
                            )}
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
                                <span className={styles.agentName}>
                                    {formData.deliveryAgentName}
                                </span>
                                {formData.deliveryAgentRegion && (
                                    <span className={styles.agentData}>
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
