'use client';

import { UpdateProductType } from '../edit-product-form';
import styles from './edit-sections.module.css';

interface EditLocationInfoProps {
    country: string;
    region: string[];
    onChange: (field: keyof UpdateProductType, value: any) => void;
    errors: Record<string, string>;
}

// List of regions in Cameroon
// const cameroonRegions = [
//     'Adamawa',
//     'Centre',
//     'East',
//     'Far North',
//     'Littoral',
//     'North',
//     'Northwest',
//     'South',
//     'Southwest',
//     'West',
// ];

// // List of African countries (for display only)
// const africanCountries = [
//     'Algeria',
//     'Angola',
//     'Benin',
//     'Botswana',
//     'Burkina Faso',
//     'Burundi',
//     'Cabo Verde',
//     'Cameroon',
//     'Central African Republic',
//     'Chad',
//     'Comoros',
//     'Congo',
//     "Côte d'Ivoire",
//     'Djibouti',
//     'Egypt',
//     'Equatorial Guinea',
//     'Eritrea',
//     'Eswatini',
//     'Ethiopia',
//     'Gabon',
//     'Gambia',
//     'Ghana',
//     'Guinea',
//     'Guinea-Bissau',
//     'Kenya',
//     'Lesotho',
//     'Liberia',
//     'Libya',
//     'Madagascar',
//     'Malawi',
//     'Mali',
//     'Mauritania',
//     'Mauritius',
//     'Morocco',
//     'Mozambique',
//     'Namibia',
//     'Niger',
//     'Nigeria',
//     'Rwanda',
//     'Sao Tome and Principe',
//     'Senegal',
//     'Seychelles',
//     'Sierra Leone',
//     'Somalia',
//     'South Africa',
//     'South Sudan',
//     'Sudan',
//     'Tanzania',
//     'Togo',
//     'Tunisia',
//     'Uganda',
//     'Zambia',
//     'Zimbabwe',
// ];

export default function EditLocationInfo({
    country,
    region,
    onChange,
    errors,
}: EditLocationInfoProps) {
    // Handle region selection
    const handleRegionChange = (selectedRegion: string) => {
        const currentRegions = [...region];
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

    return (
        <div className={styles.formSection}>
            <h2 className={styles.sectionTitle}>Location Information</h2>

            <div className={styles.formGroup}>
                <label htmlFor="country" className={styles.label}>
                    Country <span className={styles.required}>*</span>
                </label>
                <select
                    id="country"
                    className={styles.select}
                    value={country}
                    onChange={(e) => onChange('country', e.target.value)}
                    disabled
                >
                    {africanCountries.map((c) => (
                        <option key={c} value={c}>
                            {c}
                        </option>
                    ))}
                </select>
                <p className={styles.helpText}>Currently, only Cameroon is supported</p>
            </div>

            <div className={styles.formGroup}>
                <label className={styles.label}>
                    Regions <span className={styles.required}>*</span>
                </label>
                <div className={`${styles.checkboxGrid} ${errors.region ? styles.inputError : ''}`}>
                    {cameroonRegions.map((r) => (
                        <div key={r} className={styles.checkboxGroup}>
                            <input
                                type="checkbox"
                                id={`region-${r}`}
                                checked={region.includes(r)}
                                onChange={() => handleRegionChange(r)}
                                className={styles.checkbox}
                            />
                            <label htmlFor={`region-${r}`} className={styles.checkboxLabel}>
                                {r}
                            </label>
                        </div>
                    ))}
                </div>
                {errors.region && <span className={styles.errorText}>{errors.region}</span>}
                <p className={styles.helpText}>
                    Select all regions where this product is available
                </p>
            </div>

            {delivery.pickup && (
                <div className={styles.formGroup}>
                    <label htmlFor="pickupAddress" className={styles.label}>
                        Pickup Address <span className={styles.required}>*</span>
                    </label>
                    <textarea
                        id="pickupAddress"
                        className={`${styles.textarea} ${
                            errors['delivery.pickupAddress'] ? styles.inputError : ''
                        }`}
                        value={delivery.pickupAddress}
                        onChange={(e) => onChange('delivery', 'pickupAddress', e.target.value)}
                        placeholder="Enter the address where customers can pick up the product"
                        rows={3}
                    ></textarea>
                    {errors['delivery.pickupAddress'] && (
                        <span className={styles.errorText}>{errors['delivery.pickupAddress']}</span>
                    )}
                </div>
            )}

            {delivery.homeDelivery && (
                <div className={styles.formGroup}>
                    <label htmlFor="deliveryAgentId" className={styles.label}>
                        Delivery Agent <span className={styles.required}>*</span>
                    </label>
                    <div className={styles.inputGroup}>
                        <input
                            type="text"
                            id="deliveryAgentId"
                            className={`${styles.input} ${
                                errors['delivery.deliveryAgentId'] ? styles.inputError : ''
                            }`}
                            value={agentSearchCode}
                            onChange={(e) => setAgentSearchCode(e.target.value)}
                            placeholder="Enter delivery agent code"
                        />
                        <button
                            type="button"
                            className={styles.searchButton}
                            onClick={handleAgentSearch}
                        >
                            {agentSearchCode.trim() ? 'Search' : 'Select Agent'}
                        </button>
                    </div>
                    {agentSearchError && (
                        <span className={styles.errorText}>{agentSearchError}</span>
                    )}
                    {errors['delivery.deliveryAgentId'] && (
                        <span className={styles.errorText}>
                            {errors['delivery.deliveryAgentId']}
                        </span>
                    )}

                    {delivery.deliveryAgentId && (
                        <div className={styles.selectedAgent}>
                            <div className={styles.agentInfo}>
                                <span className={styles.agentId}>{delivery.deliveryAgentId}</span>
                                <span className={styles.agentName}>
                                    {delivery.deliveryAgentName}
                                </span>
                            </div>
                            <button
                                type="button"
                                className={styles.removeAgentButton}
                                onClick={() => {
                                    onChange('delivery', 'deliveryAgentId', '');
                                    onChange('delivery', 'deliveryAgentName', '');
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
                    agents={mockDeliveryAgents}
                    onSelect={handleAgentSelect}
                    onClose={() => setShowAgentModal(false)}
                />
            )}
        </div>
    );
}
