'use client';

import { useState } from 'react';
import DeliveryAgentModal from '../delivery-agent-modal';
import styles from '../add-product-form.module.css';
import { UserPlanLimitType } from '../../services/types/plans';
import { AuthService } from '../../services/auth.service';
import { africanCountries, cameroonRegions } from '../../constants/countries.constant';
import { AgentType } from '../../services/types/auth';
import { ProductFormDataType } from "../../services/types/products";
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
     const { t } = useLanguage();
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
                setAgentSearchError('An agent code has 6 character');
                return;
            }

            const authService = new AuthService();
            const agentData = await authService.getAgentByCode(agentSearchCode.trim());

            if (agentData) {
                onChange('deliveryAgentId', agentData._id);
                onChange('deliveryAgentName', agentData.name);
                onChange('deliveryAgentRegion', agentData.region);
                setAgentSearchCode('');
            } else {
                setAgentSearchError(
                    'Delivery agent not found. Try another code or select from the list.'
                );
            }
        } catch (error) {
            setAgentSearchError(
                (error as Error).message || 'Failed to get the agent. Please try again later'
            );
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
        <h2 className={styles.sectionTitle}>
            {t('products.form-sections.location-section.title')}
        </h2>

        <div className={styles.formGroup}>
            <label htmlFor="country" className={styles.label}>
                {t('products.form-sections.location-section.country.label')} <span className={styles.required}>{t('products.form-sections.location-section.country.required')}</span>
            </label>
            <select
                id="country"
                className={styles.select}
                value={formData.country}
                disabled
            >
                {africanCountries.map((country) => (
                    <option key={country} value={country}>
                        {country}
                    </option>
                ))}
            </select>
            <p className={styles.helpText}>{t('products.form-sections.location-section.country.helpText')}</p>
        </div>

        <div className={styles.formGroup}>
            <label className={styles.label}>
                {t('products.form-sections.location-section.regions.label')} <span className={styles.required}>{t('products.form-sections.location-section.regions.required')}</span>
            </label>
            <div className={`${styles.checkboxGrid} ${errors.region ? styles.inputError : ''}`}>
                {cameroonRegions.map((region) => (
                    <div key={region} className={styles.checkboxGroup}>
                        <input
                            type="checkbox"
                            id={`region-${region}`}
                            checked={formData.region.includes(region)}
                            onChange={() => handleRegionChange(region)}
                            className={styles.checkbox}
                        />
                        <label htmlFor={`region-${region}`} className={styles.checkboxLabel}>
                            {region}
                        </label>
                    </div>
                ))}
            </div>
            {errors.region && <span className={styles.errorText}>{errors.region}</span>}
            <p className={styles.helpText}>{t('products.form-sections.location-section.regions.helpText')}</p>
        </div>

        {formData.deliveryMethods.includes('pickup') && (
            <div className={styles.formGroup}>
                <label htmlFor="pickupAddress" className={styles.label}>
                    {t('products.form-sections.location-section.pickupAddress.label')} <span className={styles.required}>{t('products.form-sections.location-section.pickupAddress.required')}</span>
                </label>
                <textarea
                    id="pickupAddress"
                    className={`${styles.textarea} ${errors.pickupAddress ? styles.inputError : ''}`}
                    value={formData.pickupAddress}
                    onChange={(e) => onChange('pickupAddress', e.target.value)}
                    placeholder={t('products.form-sections.location-section.pickupAddress.placeholder')}
                    rows={3}
                ></textarea>
                {errors.pickupAddress && (
                    <span className={styles.errorText}>{errors.pickupAddress || t('products.form-sections.location-section.errors.pickupAddress')}</span>
                )}
            </div>
        )}

        {formData.deliveryMethods.includes('home_delivery') && (
            <div className={styles.formGroup}>
                <label htmlFor="deliveryAgentId" className={styles.label}>
                    {t('products.form-sections.location-section.deliveryAgent.label')} <span className={styles.required}>{t('products.form-sections.location-section.deliveryAgent.required')}</span>
                </label>
                <div className={styles.inputGroup}>
                    <input
                        type="text"
                        id="deliveryAgentId"
                        className={`${styles.input} ${errors.deliveryAgentId ? styles.inputError : ''}`}
                        value={agentSearchCode}
                        onChange={(e) => setAgentSearchCode(e.target.value)}
                        placeholder={t('products.form-sections.location-section.deliveryAgent.placeholder')}
                    />
                    <button
                        type="button"
                        className={styles.searchButton}
                        onClick={handleAgentSearch}
                    >
                        {searching ? (
                            <div className={styles.loadingSpinner}></div>
                        ) : agentSearchCode.trim() ? (
                            t('products.form-sections.location-section.searchButton.search')
                        ) : (
                            t('products.form-sections.location-section.searchButton.add')
                        )}
                    </button>
                </div>
                {agentSearchError && (
                    <span className={styles.errorText}>{agentSearchError}</span>
                )}
                {errors.deliveryAgentId && (
                    <span className={styles.errorText}>{errors.deliveryAgentId || t('products.form-sections.location-section.errors.deliveryAgentId')}</span>
                )}

                {formData.deliveryAgentId && (
                    <div className={styles.selectedAgent}>
                        <div className={styles.agentInfo}>
                            <span className={styles.agentName}>
                                {formData.deliveryAgentName}
                            </span>
                            <span className={styles.agentData}>
                                {formData.deliveryAgentRegion.join(' | ')}
                            </span>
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
