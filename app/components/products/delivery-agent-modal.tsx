'use client';

import { useCallback, useEffect, useState } from 'react';
import styles from './delivery-agent-modal.module.css';
import { AuthService } from '../services/auth.service';
import { AgentType } from '../services/types/auth';
import utils from '../services/utils.service';
import { useLanguage } from '../language-provider';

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
     const { t } = useLanguage();
    const [searchTerm, setSearchTerm] = useState('');
    const [deliveryAgents, setDeliveryAgents] = useState<AgentType[] | []>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [hasError, setHasError] = useState<string | null>(null);

    const fetchDeliveryAgent = useCallback(async () => {
        try {
            console.log(deliveryAgents)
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
                <h3 className={styles.modalTitle}>
                    {t('products.delivery-agent-modal.header.title')}
                </h3>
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
                    placeholder={t('products.delivery-agent-modal.search.placeholder')}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            <div className={styles.agentsList}>
                {isLoading ? (
                    <div className={styles.loadingContainer}>
                        <div className={styles.loadingSpinner}></div>
                        <p>{t('products.delivery-agent-modal.loading')}</p>
                    </div>
                ) : hasError ? (
                    <div className={styles.errorContainer}>
                        <p className={styles.errorMessage}>{t('products.delivery-agent-modal.error.message')}</p>
                        <button className={styles.retryButton} onClick={fetchDeliveryAgent}>
                            {t('products.delivery-agent-modal.retry')}
                        </button>
                    </div>
                ) : filteredAgents.length === 0 ? (
                    <div className={styles.noResults}>{t('products.delivery-agent-modal.no.results')}</div>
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
                                    {agent.language === 'fr'
                                        ? t('products.delivery-agent-modal.agent.language.french')
                                        : t('products.delivery-agent-modal.agent.language.english')} | 
                                    {t('products.delivery-agent-modal.agent.standard')}{' '}
                                    {utils.formatCurrency(agent.delivery_fee.standard)} |
                                    {t('products.delivery-agent-modal.agent.express')}{' '}
                                    {utils.formatCurrency(agent.delivery_fee.express)}
                                </span>
                                <div className={styles.agentRegions}>
                                    {agent.region.map((region) => (
                                        <span key={region} className={styles.regionTag}>
                                            {region}
                                        </span>
                                    ))}
                                </div>
                            </div>
                            <button className={styles.selectButton}>
                                {t('products.delivery-agent-modal.agent.select')}
                            </button>
                        </div>
                    ))
                )}
            </div>
        </div>
    </div>
);

}
