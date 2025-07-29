'use client';

import { useEffect, useState } from 'react';
import ProfileForm from './profile-form';
import PasswordForm from './password-form';
import ProfileHeader from './profile-header';
import styles from './vendor-profile.module.css';
import { useAuthStore } from '@/app/store/useAuthStore';
import { UpdatePassword, UpdateUser } from '../services/types/auth';
import { useRouter } from 'next/navigation';
import { useLanguage } from '../language-provider';

export default function VendorProfile() {
    const router = useRouter();
    const { t } = useLanguage();
    const [successMessage, setSuccessMessage] = useState<string | null>(null);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const { user, update, updatePassword, isLoading, logout } = useAuthStore();

    // Handle profile update
    const handleProfileUpdate = async (updatedData: UpdateUser) => {
        setSuccessMessage(null);
        setErrorMessage(null);

        const { error } = await update(updatedData);

        if (!error) {
            setSuccessMessage('profile_updated_successfully');
        } else {
            setErrorMessage(typeof error === 'string' && error ? error : 'AN_ERROR_OCCURRED');
        }
    };

    // Handle password update
    const handlePasswordUpdate = async (data: UpdatePassword) => {
        setSuccessMessage(null);
        setErrorMessage(null);

        const { error } = await updatePassword(data);

        if (!error) {
            setSuccessMessage('password_updated_successfully');
        } else {
            setErrorMessage(typeof error === 'string' && error ? error : 'AN_ERROR_OCCURRED');
        }
        return { error };
    };

    const handleLogout = async () => {
        if (isLoading) return;
        await logout();
        router.push('/connect?redirect=/dashboard&role=VENDOR');
    };

    useEffect(() => {
        if (successMessage || errorMessage) {
            const timer = setTimeout(() => {
                setSuccessMessage(null);
                setErrorMessage(null);
            }, 5000);
            return () => clearTimeout(timer);
        }
    }, [successMessage, errorMessage]);

    if (!user || user.role !== 'VENDOR') {
        return (
            <div onClick={handleLogout} className="redirectContainer">
                <div className={styles.login_container}>
                    <div className={styles.errorIcon}>⚠️</div>
                    <span>{t('unable_to_access_profile')}</span>
                    <button className="redirectBtn">
                        {isLoading ? t('loading') : t('connect_to_dashboard')}
                    </button>
                </div>
            </div>
        );
    } // should have been redirected

    return (
        <div className={styles.profileContainer}>
            <ProfileHeader
                name={user.shopName || user.name}
                role={user.role}
                isActive={user.isActive}
                profileImage={user.logo?.[0]}
            />

            {successMessage && (
                <div className={styles.successMessage}>
                    <span>{t(successMessage)}</span>
                </div>
            )}

            {errorMessage && (
                <div className={styles.errorMessage}>
                    <span>{t(errorMessage)}</span>
                </div>
            )}

            <div className={styles.profileSections}>
                <section className={styles.profileSection}>
                    <h2 className={styles.sectionTitle}>{t('section_profile_info')}</h2>
                    <ProfileForm
                        profileData={user}
                        onSubmit={handleProfileUpdate}
                        isLoading={isLoading}
                    />
                </section>

                <section className={styles.profileSection}>
                    <h2 className={styles.sectionTitle}>{t('section_update_password')}</h2>
                    <PasswordForm onSubmit={handlePasswordUpdate} isLoading={isLoading} />
                </section>
            </div>
        </div>
    );
}
