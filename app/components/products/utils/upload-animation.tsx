import React, { useState, useEffect } from 'react';
import styles from './upload-animation.module.css';
import { useLanguage } from '../../language-provider';

export const UploadAnimation = () => {
    const { t } = useLanguage();
    const [statusMessage, setStatusMessage] = useState('');

    useEffect(() => {
        const statusMessages = [
            t('preparing_files_status'),
            t('almost_there_status'),
            t('just_a_moment_status'),
            t('working_on_it_status'),
            t('hang_tight_status'),
            t('processing_upload_status'),
            t('wont_take_long_status'),
            t('getting_things_ready_status'),
        ];

        const interval = setInterval(() => {
            const randomIndex = Math.floor(Math.random() * statusMessages.length);
            setStatusMessage(statusMessages[randomIndex]);
        }, 2000 + Math.random() * 3000);

        return () => clearInterval(interval);
    }, [t]);

    return (
        <div className={styles.container}>
            <div className={styles.uploadAnimation}>
                <div className={styles.circle}></div>
                <div className={styles.circle}></div>
                <div className={styles.circle}></div>
            </div>
            <p className={styles.statusText}>{statusMessage}</p>
        </div>
    );
};
