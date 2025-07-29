'use client';

import { useState, useRef } from 'react';
import ProfileHeader from './profile-header';
import PasswordForm from './password-form';
import styles from './agent-profile.module.css';
import { DeliveryAgent, UpdatePassword, UpdateUser } from '../services/types/auth';
import { useAuthStore } from '@/app/store/useAuthStore';
import { useRouter } from 'next/navigation';
import { useLanguage } from '../language-provider';
import { X } from 'lucide-react';
import AgentProfileInfo from './profile-info';
import utils from '../services/utils.service';

export default function AgentProfile() {
    const router = useRouter();
    const { t } = useLanguage();
    const [successMessage, setSuccessMessage] = useState<string | null>(null);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const { user, update, updatePassword, isLoading, logout } = useAuthStore();
    const messageRef = useRef<HTMLDivElement>(null);

    const handleLogout = async () => {
        if (isLoading) return;
        await logout();
        router.push('/connect?redirect=/agent-dashboard&role=DELIVERY_AGENT');
    };

    const handleProfileUpdate = async (updatedData: UpdateUser) => {
        setSuccessMessage(null);
        setErrorMessage(null);

        const { error } = await update(utils.deepCleanObject(updatedData));

        if (!error) {
            setSuccessMessage('profile_updated_successfully');
        } else {
            setErrorMessage(typeof error === 'string' && error ? error : 'AN_ERROR_OCCURRED');
        }

        messageRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
        });

        return { error };
    };

    const handlePasswordUpdate = async (data: UpdatePassword) => {
        setSuccessMessage(null);
        setErrorMessage(null);

        const { error } = await updatePassword(data);

        if (!error) {
            setSuccessMessage('password_updated_successfully');
        } else {
            setErrorMessage(typeof error === 'string' && error ? error : 'AN_ERROR_OCCURRED');
        }

        messageRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
        });

        return { error };
    };

    if (!user || user.role !== 'DELIVERY_AGENT') {
        return (
            <div onClick={handleLogout} className="redirectContainer">
                <div className={styles.login_container}>
                    <div className={styles.errorIcon}>⚠️</div>
                    <span>{t('unable_to_access_profile')}</span>
                    <button className="redirectBtn">
                        {isLoading ? `${t('loading_text')}...` : t('connect_agent_profile')}
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.profileContainer}>
            <ProfileHeader />

            <div ref={messageRef}>
                {successMessage && (
                    <div className={styles.successMessage}>
                        <span>{t(successMessage)}</span>{' '}
                        <X
                            onClick={() => setSuccessMessage(null)}
                            style={{ marginLeft: 'auto', cursor: 'pointer' }}
                            size={20}
                        />
                    </div>
                )}
                {errorMessage && (
                    <div className={styles.errorMessage}>
                        <span>{t(errorMessage)}</span>{' '}
                        <X
                            onClick={() => setErrorMessage(null)}
                            style={{ marginLeft: 'auto', cursor: 'pointer' }}
                            size={20}
                        />
                    </div>
                )}
            </div>

            <div className={styles.profileSections}>
                <AgentProfileInfo
                    profileData={user as DeliveryAgent}
                    onSubmit={handleProfileUpdate}
                    isLoading={isLoading}
                />

                <PasswordForm onSubmit={handlePasswordUpdate} isLoading={isLoading} />
            </div>
        </div>
    );
}
