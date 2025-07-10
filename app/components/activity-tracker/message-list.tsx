import Image from 'next/image';
import styles from './message-list.module.css';
import { Message, MessageProduct } from '../services/types/activity';
import utils from '../services/utils.service';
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

interface MessageListProps {
    product: MessageProduct;
}

export default function MessageList({ product }: MessageListProps) {
    const { t, language } = useLanguage();
    // Format the timestamp for display
    const formatTime = (isoString: string, language: 'en' | 'fr'): string => {
        const date = new Date(isoString);
        return new Intl.DateTimeFormat(language, {
            hour: '2-digit',
            minute: '2-digit',
        }).format(date);
    };

    const formatDate = (isoString: string, language: 'en' | 'fr'): string => {
        const date = new Date(isoString);
        return new Intl.DateTimeFormat(language, {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        }).format(date);
    };

    const isValidDate = (d: Date): boolean => {
        return d instanceof Date && !isNaN(d.getTime());
    };

    const groupMessagesByDate = (messages: Message[]) => {
        const groups: { [key: string]: Message[] } = {};

        messages.forEach((message) => {
            // Safely parse date and validate
            const d = new Date(message.createdAt);
            if (!message.createdAt || !isValidDate(d)) return; // skip invalid

            const date = d.toISOString().split('T')[0];
            if (!groups[date]) groups[date] = [];
            groups[date].push(message);
        });

        return Object.entries(groups).map(([date, messages]) => ({
            date,
            messages,
        }));
    };

    const groupedMessages = groupMessagesByDate(product.messages);

    return (
        <div className={styles.messageList}>
            <div className={styles.productInfo}>
                <div className={styles.productImageContainer}>
                    <Image
                        src={product.product?.image?.[0] || '/placeholder.svg?height=100&width=100'}
                        alt="Product"
                        className={styles.productImage}
                        width={100}
                        height={100}
                    />
                </div>
                <div className={styles.productDetails}>
                    <h4 className={styles.productCode}>
                        {product.product.name || 'Unknown Product'}
                    </h4>
                    {product.product.price && (
                        <p className={styles.productDescription}>
                            {t('label_price')}:{' '}
                            {utils.formatCurrency(Number(product.product.price), language)}
                        </p>
                    )}
                </div>
            </div>

            {groupedMessages.reverse().map((group, groupIndex) => (
                <div key={groupIndex} className={styles.messageGroup}>
                    <div className={styles.dateHeader}>
                        <span>{formatDate(group.date, language)}</span>
                    </div>

                    {group.messages.reverse().map((message, messageIndex) => {
                        return (
                            <div key={messageIndex} className={`${styles.messageItem}`}>
                                <div className={styles.messageContent}>
                                    <p className={`${styles.messageText} ${styles.userMessage}`}>
                                        {message.user.toLowerCase() === 'user_message'
                                            ? t('user_message_label')
                                            : message.user}{' '}
                                        {message.bot.toLowerCase() === 'bot_generated_message'
                                            ? `● ${t('bot_message_label')}`
                                            : ''}
                                    </p>

                                    {message.bot.toLowerCase() != 'bot_generated_message' && (
                                        <p
                                            style={{ whiteSpace: 'pre-wrap' }}
                                            className={`${styles.messageText} ${styles.botMessage}`}
                                        >
                                            {message.bot}
                                        </p>
                                    )}
                                    <span className={styles.messageTime}>
                                        {formatTime(message.createdAt, language)}
                                    </span>
                                </div>
                            </div>
                        );
                    })}
                </div>
            ))}
        </div>
    );
}
