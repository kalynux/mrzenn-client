'use client';

import { useCallback, useEffect, useState } from 'react';
import styles from './delivery-agent-modal.module.css';
import { AuthService } from '../services/auth.service';
import { AgentType } from '../services/types/auth';
import utils from '../services/utils.service';
import { useLanguage } from '../language-provider';
import { cameroonRegionSpeudo } from '../constants/countries.constant';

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
    const { t, language } = useLanguage();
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
            setHasError((error as Error).message || 'AN_ERROR_OCCURRED');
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
                        placeholder={t('search_placeholder')}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div className={styles.agentsList}>
                    {isLoading ? (
                        <div className={styles.loadingContainer}>
                            <div className={styles.loadingSpinner}></div>
                            <p>{t('loading_agents')}</p>
                        </div>
                    ) : hasError ? (
                        <div className={styles.errorContainer}>
                            <p className={styles.errorMessage}>{t(hasError)}</p>
                            <button className={styles.retryButton} onClick={fetchDeliveryAgent}>
                                {t('retry_button')}
                            </button>
                        </div>
                    ) : filteredAgents.length === 0 ? (
                        <div className={styles.noResults}>{t('no_agents_found')}</div>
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
                                        {agent.language === 'fr' ? t('french') : t('english')} |{' '}
                                        {t('standard')}:{' '}
                                        {utils.formatCurrency(agent.delivery_fee.standard)}{' '}
                                        {agent.delivery_fee.express &&
                                            `| ${t('express')}: ${utils.formatCurrency(
                                                agent.delivery_fee.express
                                            )}`}
                                    </span>
                                    <div className={styles.agentRegions}>
                                        {agent.region.map((region) => (
                                            <span key={region} className={styles.regionTag}>
                                                {cameroonRegionSpeudo[
                                                    region as keyof typeof cameroonRegionSpeudo
                                                ]
                                                    ? cameroonRegionSpeudo[
                                                          region as keyof typeof cameroonRegionSpeudo
                                                      ][language]
                                                    : region}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                <button className={styles.selectButton}>
                                    {t('select_button')}
                                </button>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}
