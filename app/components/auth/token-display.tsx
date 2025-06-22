'use client';

import { useState } from 'react';
import styles from './token-display.module.css';
import { useAuthStore } from '@/app/store/useAuthStore';
import { appInfo } from '@/app/data/appInfo';
import { CopyIcon } from 'lucide-react';

interface TokenDisplayProps {
    whatsappNumber: string;
    onClose: () => void;
}

export default function TokenDisplay({ whatsappNumber, onClose }: TokenDisplayProps) {
    const { resetToken: token } = useAuthStore();
    const [copied, setCopied] = useState(false);

    if (!token) {
        return (
            <div className={styles.container}>
                <h3 className={styles.title}>No token found</h3>
                <button onClick={onClose} className={styles.closeButton}>
                    Close
                </button>
            </div>
        );
    }

    const handleCopyToken = async () => {
        try {
            await navigator.clipboard.writeText(token);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error('Failed to copy token:', err);
        }
    };

    const handleOpenWhatsApp = () => {
        const encodedMessage = encodeURIComponent(token);
        const whatsappUrl = `https://wa.me/${appInfo.botTel}?text=${encodedMessage}`;
        window.open(whatsappUrl, '_blank');
    };

    return (
        <div className={styles.container}>
            <div className={styles.iconContainer}>
                <div className={styles.tokenIcon}>🔑</div>
            </div>

            {/* <h3 className={styles.title}>Your Reset Token</h3>

            <p className={styles.description}>
                Copy the token below and send it via WhatsApp to initiate the password reset
                process.
            </p> */}

            <div onClick={handleCopyToken} className={styles.tokenContainer}>
                <div className={styles.tokenDisplay}>
                    <div className={styles.token}>{token}</div>
                    <button className={styles.copyButton} aria-label="Copy token">
                        {copied ? (
                            <span className={styles.checkIcon}>✓</span>
                        ) : (
                            // <span className={styles.copyIcon}>
                            <CopyIcon size={14} className={styles.copyIcon} />
                            // </span>
                        )}
                    </button>
                </div>
                {copied && <span className={styles.copiedText}>Token copied!</span>}
            </div>

            <div className={styles.instructions}>
                <h4 className={styles.instructionsTitle}>Next Steps:</h4>
                <ol className={styles.instructionsList}>
                    <li>Copy the token above</li>
                    <li>Open WhatsApp using the button below</li>
                    <li>Send the token to complete password reset</li>
                </ol>
            </div>

            <div className={styles.actions}>
                <button onClick={handleOpenWhatsApp} className={styles.whatsappButton}>
                    <span className={styles.whatsappIcon}>💬</span>
                    Open WhatsApp
                </button>
                <button onClick={onClose} className={styles.closeButton}>
                    Close
                </button>
            </div>

            <div className={styles.footer}>
                <p className={styles.footerText}>Token expires in 10 minutes.</p>
            </div>
        </div>
    );
}
