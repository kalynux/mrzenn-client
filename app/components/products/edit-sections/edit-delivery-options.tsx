'use client';

import { useState } from 'react';
import DeliveryAgentModal from '../delivery-agent-modal';
import styles from './edit-sections.module.css';

interface EditDeliveryOptionsProps {
    delivery: {
        pickup: boolean;
        pickupAddress: string;
        homeDelivery: boolean;
        deliveryAgentId: string;
        deliveryAgentName: string;
    };
    payment: {
        cash: boolean;
        bankTransfer: boolean;
        mobileMoney: boolean;
    };
    onChange: (parent: 'delivery' | 'payment', field: string, value: any) => void;
    errors: Record<string, string>;
}

// Mock delivery agents for demo
const mockDeliveryAgents = [
    { id: 'DEL-001', name: 'Express Delivery Services', regions: ['Centre', 'Littoral'] },
    { id: 'DEL-002', name: 'Fast Track Logistics', regions: ['Centre', 'West', 'Northwest'] },
    {
        id: 'DEL-003',
        name: 'Cameroon Delivery Network',
        regions: ['Littoral', 'Southwest', 'South'],
    },
    { id: 'DEL-004', name: 'National Courier Services', regions: ['All Regions'] },
    { id: 'DEL-005', name: 'Urban Express', regions: ['Centre', 'Littoral'] },
];

export default function EditDeliveryOptions({
    delivery,
    payment,
    onChange,
    errors,
}: EditDeliveryOptionsProps) {
    const [showAgentModal, setShowAgentModal] = useState(false);
    const [agentSearchCode, setAgentSearchCode] = useState('');
    const [agentSearchError, setAgentSearchError] = useState('');

    // Handle delivery agent search
    const handleAgentSearch = () => {
        if (!agentSearchCode.trim()) {
            setShowAgentModal(true);
            return;
        }

        // In a real app, this would be an API call to search for the agent
        // For demo purposes, we'll simulate a search in our mock data
        const agent = mockDeliveryAgents.find((a) => a.id === agentSearchCode.trim());

        if (agent) {
            onChange('delivery', 'deliveryAgentId', agent.id);
            onChange('delivery', 'deliveryAgentName', agent.name);
            setAgentSearchError('');
        } else {
            setAgentSearchError(
                'Delivery agent not found. Try another code or select from the list.'
            );
        }
    };

    // Handle delivery agent selection from modal
    const handleAgentSelect = (agentId: string, agentName: string) => {
        onChange('delivery', 'deliveryAgentId', agentId);
        onChange('delivery', 'deliveryAgentName', agentName);
        setShowAgentModal(false);
        setAgentSearchError('');
    };

    return (
        <div className={styles.formSection}>
            <h2 className={styles.sectionTitle}>Delivery & Payment Options</h2>

            <div className={styles.formGroup}>
                <label className={styles.label}>
                    Delivery Methods <span className={styles.required}>*</span>
                </label>
                <div
                    className={`${styles.checkboxContainer} ${
                        errors['delivery.methods'] ? styles.inputError : ''
                    }`}
                >
                    <div className={styles.checkboxGroup}>
                        <input
                            type="checkbox"
                            id="pickup"
                            checked={delivery.pickup}
                            onChange={(e) => onChange('delivery', 'pickup', e.target.checked)}
                            className={styles.checkbox}
                        />
                        <label htmlFor="pickup" className={styles.checkboxLabel}>
                            Pickup
                        </label>
                    </div>
                    <div className={styles.checkboxGroup}>
                        <input
                            type="checkbox"
                            id="homeDelivery"
                            checked={delivery.homeDelivery}
                            onChange={(e) => onChange('delivery', 'homeDelivery', e.target.checked)}
                            className={styles.checkbox}
                        />
                        <label htmlFor="homeDelivery" className={styles.checkboxLabel}>
                            Home Delivery
                        </label>
                    </div>
                </div>
                {errors['delivery.methods'] && (
                    <span className={styles.errorText}>{errors['delivery.methods']}</span>
                )}
                <p className={styles.helpText}>Select at least one delivery method</p>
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

            <div className={styles.formGroup}>
                <label className={styles.label}>Payment Options</label>
                <div className={styles.checkboxContainer}>
                    <div className={styles.checkboxGroup}>
                        <input
                            type="checkbox"
                            id="cashPayment"
                            checked={payment.cash}
                            onChange={(e) => onChange('payment', 'cash', e.target.checked)}
                            className={styles.checkbox}
                        />
                        <label htmlFor="cashPayment" className={styles.checkboxLabel}>
                            Cash Payment (Payment on Delivery)
                        </label>
                    </div>
                    <div className={styles.checkboxGroup}>
                        <input
                            type="checkbox"
                            id="mobileMoney"
                            checked={false}
                            onChange={(e) => onChange('payment', 'mobileMoney', e.target.checked)}
                            className={styles.checkbox}
                            disabled={true}
                        />
                        <label htmlFor="mobileMoney" className={styles.checkboxLabel}>
                            Mobile Money
                        </label>
                    </div>
                </div>
                <p className={styles.helpText}>Some payment methods are not yet available.</p>
            </div>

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
