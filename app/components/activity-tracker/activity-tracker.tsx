'use client';

import { useState, useEffect, useCallback } from 'react';
import ConversationItem from './conversation-item';
import styles from './activity-tracker.module.css';
import { GroupedConversations } from '../services/types/activity';
import { ActivityService } from '../services/activity.service';
import { useLanguage } from '../language-provider';

export default function ActivityTracker() {
    const { t } = useLanguage();
    const [conversations, setConversations] = useState<GroupedConversations[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [isExpanded, setIsExpanded] = useState<string | null>(null);

    // Fetch conversations on component mount
    const fetchConversations = useCallback(async () => {
        try {
            setIsLoading(true);
            setError(null);
            const activityService = new ActivityService();
            const conversation = await activityService.getMyUsersMessages();

            setConversations(conversation || []);
        } catch (err) {
            setError((err as Error).message || 'AN_ERROR_OCCURRED');
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchConversations();
    }, [fetchConversations]);

    return (
        <div className={styles.activityTracker}>
            <div className={styles.header}>
                <h1 className={styles.title}>{t('conversation_tracking_title')}</h1>
                <p className={styles.subtitle}>{t('conversation_tracking_subtitle')}</p>
            </div>

            {isLoading ? (
                <div className={styles.loadingContainer}>
                    <div className={styles.loadingSpinner}></div>
                    <p>{t('loading_conversations')}</p>
                </div>
            ) : error ? (
                <div className={styles.errorContainer}>
                    <p className={styles.errorMessage}>{t(error)}</p>
                    <button className={styles.retryButton} onClick={fetchConversations}>
                        {t('retry_button')}
                    </button>
                </div>
            ) : (
                <div className={styles.conversationsList}>
                    {conversations.length === 0 ? (
                        <div className={styles.emptyState}>
                            <div className={styles.errorIcon}>⚠️</div>
                            <p>{t('no_conversations_found')}</p>
                        </div>
                    ) : (
                        conversations.map((conversation) => (
                            <ConversationItem
                                key={conversation.lastConversationId}
                                conversation={conversation}
                                onToggle={(whatsapp: string) =>
                                    setIsExpanded(whatsapp === isExpanded ? null : whatsapp)
                                }
                                expand={isExpanded}
                            />
                        ))
                    )}
                </div>
            )}
        </div>
    );
}
