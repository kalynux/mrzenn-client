import React, { useState, useEffect } from 'react';
import styles from './upload-animation.module.css';

export const UploadAnimation = () => {
    const [statusMessage, setStatusMessage] = useState('');

    useEffect(() => {
        const statusMessages = [
            'Preparing your files...',
            'Almost there...',
            'Just a moment...',
            'Working on it...',
            'Hang tight...',
            'Processing your upload...',
            "This won't take long...",
            'Getting things ready...',
        ];

        const interval = setInterval(() => {
            const randomIndex = Math.floor(Math.random() * statusMessages.length);
            setStatusMessage(statusMessages[randomIndex]);
        }, 2000 + Math.random() * 3000);

        return () => clearInterval(interval);
    }, []);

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
