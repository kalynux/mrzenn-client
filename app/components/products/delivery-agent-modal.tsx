'use client';

import { useCallback, useEffect, useState } from 'react';
import styles from './delivery-agent-modal.module.css';
import { AuthService } from '../services/auth.service';
import { AgentType } from '../services/types/auth';
import utils from '../services/utils.service';

// interface DeliveryAgent {
//     id: string;
//     name: string;
//     regions: string[];
// }

interface DeliveryAgentModalProps {
    // agents: DeliveryAgent[];
    onSelect: (agentId: string, agent: AgentType) => void;
    onClose: () => void;
}

export default function DeliveryAgentModal({ onSelect, onClose }: DeliveryAgentModalProps) {
    const [searchTerm, setSearchTerm] = useState('');
    const [deliveryAgents, setDeliveryAgents] = useState<AgentType[] | []>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [hasError, setHasError] = useState<string | null>(null);

    const fetchDeliveryAgent = useCallback(async () => {
        try {
            console.log(deliveryAgents);
            if (!deliveryAgents.length) {
                const authService = new AuthService();
                const agents = await authService.getAgents();
                setDeliveryAgents(agents || []);
            }
        } catch (error) {
            setHasError((error as Error).message || 'Failed to get the list of agents');
        } finally {
            setIsLoading(false);
        }
    }, [deliveryAgents]);

    useEffect(() => {
        fetchDeliveryAgent();
    }, [fetchDeliveryAgent]);

    // Filter agents based on search term
    const filteredAgents = deliveryAgents.filter(
        (agent) =>
            agent.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            agent.region.join(', ').toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className={styles.modalOverlay}>
            <div className={styles.modal}>
                <div className={styles.modalHeader}>
                    <h3 className={styles.modalTitle}>Select Delivery Agent</h3>
                    <button className={styles.closeButton} onClick={onClose}>
                        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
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

                <div className={styles.searchContainer}>
                    <input
                        type="text"
                        className={styles.searchInput}
                        placeholder="Search by name or region..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div className={styles.agentsList}>
                    {isLoading ? (
                        <div className={styles.loadingContainer}>
                            <div className={styles.loadingSpinner}></div>
                            <p>Loading agents...</p>
                        </div>
                    ) : hasError ? (
                        <div className={styles.errorContainer}>
                            <p className={styles.errorMessage}>{hasError}</p>
                            <button className={styles.retryButton} onClick={fetchDeliveryAgent}>
                                Retry
                            </button>
                        </div>
                    ) : filteredAgents.length === 0 ? (
                        <div className={styles.noResults}>No delivery agents found</div>
                    ) : (
                        filteredAgents.map((agent) => (
                            <div
                                key={agent._id}
                                className={styles.agentItem}
                                onClick={() => onSelect(agent._id, agent)}
                            >
                                <div className={styles.agentInfo}>
                                    <span className={styles.agentName}>{agent.name}</span>
                                    <span className={styles.agentData}>
                                        {agent.language === 'fr' ? 'French' : 'English'} | Standard:{' '}
                                        {utils.formatCurrency(agent.delivery_fee.standard)}{' '}
                                        {agent.delivery_fee.express &&
                                            `|
                                        Express: ${utils.formatCurrency(
                                            agent.delivery_fee.express
                                        )}`}
                                    </span>
                                    <div className={styles.agentRegions}>
                                        {agent.region.map((region) => (
                                            <span key={region} className={styles.regionTag}>
                                                {region}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                <button className={styles.selectButton}>Select</button>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}
