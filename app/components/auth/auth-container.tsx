'use client';

import { useState } from 'react';
import LoginForm from './login-form';
import RegistrationForm from './registration-form';
import styles from './auth-container.module.css';
import { useLanguage } from '../language-provider';

export default function AuthContainer() {
    const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
    const { t } = useLanguage();

    return (
        <div className={styles.authContainer}>
            <div className={styles.tabContainer}>
                <button
                    className={`${styles.tab} ${activeTab === 'login' ? styles.activeTab : ''}`}
                    onClick={() => setActiveTab('login')}
                >
                    {t('login_tab')}
                </button>
                <button
                    className={`${styles.tab} ${activeTab === 'register' ? styles.activeTab : ''}`}
                    onClick={() => setActiveTab('register')}
                >
                    {t('register_tab')}
                </button>
            </div>

            <div className={styles.formContainer}>
                {activeTab === 'login' ? <LoginForm setTab={setActiveTab} /> : <RegistrationForm setTab={setActiveTab} />}
            </div>
        </div>
    );
}
