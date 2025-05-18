import Image from 'next/image';
import styles from './message-list.module.css';

// Types
interface Message {
    username: string;
    whatsapp_number: string;
    product_code: string;
    product_image: string;
    message: string;
    time: string;
}

interface MessageListProps {
    messages: Message[];
}

export default function MessageList({ messages }: MessageListProps) {
    // Format the timestamp for display
    const formatTime = (isoString: string): string => {
        const date = new Date(isoString);
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    // Format the date for display
    const formatDate = (isoString: string): string => {
        const date = new Date(isoString);
        return date.toLocaleDateString([], {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    // Group messages by date
    const groupMessagesByDate = (messages: Message[]) => {
        const groups: { [key: string]: Message[] } = {};

        messages.forEach((message) => {
            const date = new Date(message.time).toDateString();
            if (!groups[date]) {
                groups[date] = [];
            }
            groups[date].push(message);
        });

        return Object.entries(groups).map(([date, messages]) => ({
            date,
            messages,
        }));
    };

    const groupedMessages = groupMessagesByDate(messages);

    return (
        <div className={styles.messageList}>
            <div className={styles.productInfo}>
                <div className={styles.productImageContainer}>
                    <Image
                        src={messages[0]?.product_image || '/placeholder.svg?height=100&width=100'}
                        alt="Product"
                        className={styles.productImage}
                        width={100}
                        height={100}
                    />
                </div>
                <div className={styles.productDetails}>
                    <h4 className={styles.productCode}>
                        {messages[0]?.product_code || 'Unknown Product'}
                    </h4>
                    <p className={styles.productDescription}>Conversation about this product</p>
                </div>
            </div>

            {groupedMessages.map((group, groupIndex) => (
                <div key={groupIndex} className={styles.messageGroup}>
                    <div className={styles.dateHeader}>
                        <span>{formatDate(new Date(group.date).toISOString())}</span>
                    </div>

                    {group.messages.map((message, messageIndex) => {
                        // Determine if this is a bot message or user message
                        // For demo purposes, we'll alternate based on index
                        // const isBot = messageIndex % 2 === 1

                        return (
                            <div
                                key={messageIndex}
                                className={`${styles.messageItem}`}
                                // className={`${styles.messageItem} ${isBot ? styles.botMessage : styles.userMessage}`}
                            >
                                <div className={styles.messageContent}>
                                    <p className={styles.messageText}>{message.message}</p>
                                    <span className={styles.messageTime}>
                                        {formatTime(message.time)}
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
