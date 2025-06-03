'use client';

import { useState, useEffect, useCallback } from 'react';
import ConversationItem from './conversation-item';
import styles from './activity-tracker.module.css';
import { GroupedConversations } from '../services/types/activity';
import { ActivityService } from '../services/activity.service';

export default function ActivityTracker() {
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

            setConversations(conversation);
        } catch (err) {
            console.error('Error fetching conversations:', err);
            setError('Failed to load conversations. Please try again later.');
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
                <h1 className={styles.title}>Conversation Tracking</h1>
                <p className={styles.subtitle}>Monitor customer conversations with MrZenn bot</p>
            </div>

            {isLoading ? (
                <div className={styles.loadingContainer}>
                    <div className={styles.loadingSpinner}></div>
                    <p>Loading conversations...</p>
                </div>
            ) : error ? (
                <div className={styles.errorContainer}>
                    <p className={styles.errorMessage}>{error}</p>
                    <button className={styles.retryButton} onClick={fetchConversations}>
                        Retry
                    </button>
                </div>
            ) : (
                <div className={styles.conversationsList}>
                    {conversations.length === 0 ? (
                        <div className={styles.emptyState}>
                            <p>No conversations found</p>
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
