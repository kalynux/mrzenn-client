'use client';

import type React from 'react';
import MessageList from './message-list';
import styles from './conversation-item.module.css';
import { GroupedConversations } from '../services/types/activity';
import { useLanguage } from '../language-provider';

// Types
// interface Message {
//     username: string;
//     whatsapp_number: string;
//     product_code: string;
//     product_image: string;
//     message: string;
//     time: string;
// }

// interface Conversation {
//     id: string;
//     username: string;
//     whatsapp_number: string;
//     lastMessage: string;
//     lastMessageTime: string;
//     isExpanded: boolean;
//     messages: Message[] | null;
//     isLoading: boolean;
//     error?: string;
// }

interface ConversationItemProps {
    conversation: GroupedConversations;
    onToggle: (whatsapp: string) => void;
    expand: string | null;
}

export default function ConversationItem({
    conversation,
    onToggle,
    expand,
}: ConversationItemProps) {
    const { t, language } = useLanguage();
    // Format the timestamp for display²
    const isExpanded = expand === conversation.user.whatsapp;
    // const formatTime = (isoString: string): string => {
    //     const date = new Date(isoString);
    //     const now = new Date();
    //     const diffInDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));

    //     if (diffInDays === 0) {
    //         // Today - show time only
    //         return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    //     } else if (diffInDays === 1) {
    //         // Yesterday
    //         return `Yesterday, ${date.toLocaleTimeString([], {
    //             hour: '2-digit',
    //             minute: '2-digit',
    //         })}`;
    //     } else if (diffInDays < 7) {
    //         // Within a week - show day name
    //         const days = {
    //             en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    //             fr: ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'],
    //         };
    //         return `${days[language][date.getDay()]}, ${date.toLocaleTimeString([], {
    //             hour: '2-digit',
    //             minute: '2-digit',
    //         })}`;
    //     } else {
    //         // Older - show full date
    //         return date.toLocaleDateString([], {
    //             year: 'numeric',
    //             month: 'short',
    //             day: 'numeric',
    //             hour: '2-digit',
    //             minute: '2-digit',
    //         });
    //     }
    // };
    const formatTime = (isoString: string, language: 'en' | 'fr'): string => {
        const date = new Date(isoString);
        const now = new Date();
        const diffInDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));

        if (diffInDays === 0) {
            // Today — show time only
            return new Intl.DateTimeFormat(language, {
                hour: '2-digit',
                minute: '2-digit',
            }).format(date);
        } else if (diffInDays === 1) {
            // Yesterday
            const time = new Intl.DateTimeFormat(language, {
                hour: '2-digit',
                minute: '2-digit',
            }).format(date);
            return `${t('label_yesterday')}, ${time}`;
        } else if (diffInDays < 7) {
            // Within a week — show weekday name
            const weekdayFormatter = new Intl.DateTimeFormat(language, { weekday: 'long' });
            const timeFormatter = new Intl.DateTimeFormat(language, {
                hour: '2-digit',
                minute: '2-digit',
            });
            return `${weekdayFormatter.format(date)}, ${timeFormatter.format(date)}`;
        } else {
            // Older — show full date & time
            return new Intl.DateTimeFormat(language, {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
            }).format(date);
        }
    };

    // Handle WhatsApp contact click
    const handleWhatsAppContact = (e: React.MouseEvent, phoneNumber: string) => {
        e.stopPropagation(); // Prevent dropdown toggle
        window.open(`https://wa.me/${phoneNumber.replace(/\+/g, '')}`, '_blank');
    };

    return (
        <div className={`${styles.conversationItem} ${isExpanded ? styles.expanded : ''}`}>
            <div
                className={styles.conversationHeader}
                onClick={() => onToggle(conversation.user.whatsapp)}
            >
                <div className={styles.userInfo}>
                    <div className={styles.userAvatar}>
                        {conversation.user.name.charAt(0).toUpperCase()}
                    </div>
                    <div className={styles.userDetails}>
                        <h3 className={styles.userName}>{conversation.user?.name}</h3>
                        <p className={styles.lastMessage}>
                            {conversation.products[0].product.name}
                        </p>
                    </div>
                </div>
                <div className={styles.conversationMeta}>
                    <span className={styles.timestamp}>
                        {formatTime(conversation.timestamp, language)}
                    </span>
                    <button
                        className={styles.whatsappButton}
                        onClick={(e) => handleWhatsAppContact(e, conversation.user.whatsapp)}
                        aria-label="Contact on WhatsApp"
                    >
                        <svg viewBox="0 0 24 24" className={styles.whatsappIcon}>
                            <path
                                fill="currentColor"
                                d="M17.498 14.382c-.301-.15-1.767-.867-2.04-.966-.273-.101-.473-.15-.673.15-.197.295-.771.964-.944 1.162-.175.195-.349.21-.646.075-.3-.15-1.263-.465-2.403-1.485-.888-.795-1.484-1.77-1.66-2.07-.174-.3-.019-.465.13-.615.136-.135.301-.345.451-.523.146-.181.194-.301.297-.496.1-.21.049-.375-.025-.524-.075-.15-.672-1.62-.922-2.206-.24-.584-.487-.51-.672-.51-.172-.015-.371-.015-.571-.015-.2 0-.523.074-.797.359-.273.3-1.045 1.02-1.045 2.475s1.07 2.865 1.219 3.075c.149.195 2.105 3.195 5.1 4.485.714.3 1.27.48 1.704.629.714.227 1.365.195 1.88.121.574-.091 1.767-.721 2.016-1.426.255-.705.255-1.29.18-1.425-.074-.135-.27-.21-.57-.345m-5.446 7.443h-.016c-1.77 0-3.524-.48-5.055-1.38l-.36-.214-3.75.975 1.005-3.645-.239-.375c-.99-1.576-1.516-3.391-1.516-5.26 0-5.445 4.455-9.885 9.942-9.885 2.654 0 5.145 1.035 7.021 2.91 1.875 1.859 2.909 4.35 2.909 6.99-.004 5.444-4.46 9.885-9.935 9.885M20.52 3.449C18.24 1.245 15.24 0 12.045 0 5.463 0 .104 5.334.101 11.893c0 2.096.549 4.14 1.595 5.945L0 24l6.335-1.652c1.746.943 3.71 1.444 5.71 1.447h.006c6.585 0 11.946-5.336 11.949-11.896 0-3.176-1.24-6.165-3.495-8.411"
                            />
                        </svg>
                    </button>
                    <button
                        className={`${styles.dropdownToggle} ${isExpanded ? styles.expanded : ''}`}
                        aria-label={isExpanded ? 'Collapse conversation' : 'Expand conversation'}
                    >
                        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path
                                d={isExpanded ? 'M19 15l-7-7-7 7' : 'M5 9l7 7 7-7'}
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </button>
                </div>
            </div>

            {isExpanded && (
                <div className={styles.conversationContent}>
                    {conversation.products && !!conversation.products.length ? (
                        conversation.products.map((productMessage) => (
                            <MessageList
                                key={productMessage.product._id}
                                product={productMessage}
                            />
                        ))
                    ) : (
                        <div className={styles.emptyState}>
                            <p>{t('no_messages_found')}</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
