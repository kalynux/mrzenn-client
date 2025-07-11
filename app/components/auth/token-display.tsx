'use client';

import { useState } from 'react';
import styles from './token-display.module.css';
import { useAuthStore } from '@/app/store/useAuthStore';
import { appInfo } from '@/app/data/appInfo';
import { CopyIcon } from 'lucide-react';
import { useLanguage } from '../language-provider';

interface TokenDisplayProps {
    whatsappNumber: string;
    onClose: () => void;
}

export default function TokenDisplay({ whatsappNumber, onClose }: TokenDisplayProps) {
    const { resetToken: token } = useAuthStore();
    const { t } = useLanguage();
    const [copied, setCopied] = useState(false);

    if (!token) {
        return (
            <div className={styles.container}>
                <h3 className={styles.title}>{t('no_token_title')}</h3>
                <button onClick={onClose} className={styles.closeButton}>
                    {t('close_button')}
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
            // console.error('Failed to copy token:', err);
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

            <div onClick={handleCopyToken} className={styles.tokenContainer}>
                <div className={styles.tokenDisplay}>
                    <div className={styles.token}>{token}</div>
                    <button className={styles.copyButton} aria-label="Copy token">
                        {copied ? (
                            <span className={styles.checkIcon}>✓</span>
                        ) : (
                            <CopyIcon size={14} className={styles.copyIcon} />
                        )}
                    </button>
                </div>
                {copied && <span className={styles.copiedText}>{t('token_copied_message')}</span>}
            </div>

            <div className={styles.instructions}>
                <h4 className={styles.instructionsTitle}>{t('next_steps_title')} :</h4>
                <ol className={styles.instructionsList}>
                    <li>{t('copy_token_step')}</li>
                    <li>{t('open_whatsapp_step')}</li>
                    <li>{t('send_token_step')}</li>
                </ol>
            </div>

            <div className={styles.actions}>
                <button onClick={handleOpenWhatsApp} className={styles.whatsappButton}>
                    <span className={styles.whatsappIcon}>💬</span>
                    {t('open_whatsapp_button')}
                </button>
                <button onClick={onClose} className={styles.closeButton}>
                    {t('close_button')}
                </button>
            </div>

            <div className={styles.footer}>
                <p className={styles.footerText}>{t('token_expiry_message')}</p>
            </div>
        </div>
    );
}
