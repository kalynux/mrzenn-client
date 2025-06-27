'use client';

import { useEffect, useState } from 'react';
import ProfileForm from './profile-form';
import PasswordForm from './password-form';
import ProfileHeader from './profile-header';
import styles from './vendor-profile.module.css';
import { useAuthStore } from '@/app/store/useAuthStore';
import { UpdatePassword, UpdateUser } from '../services/types/auth';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useLanguage } from '../language-provider';

export default function VendorProfile() {
     const { t } = useLanguage();
    const router = useRouter();
    const [successMessage, setSuccessMessage] = useState<string | null>(null);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const { user, update, updatePassword, isLoading, logout } = useAuthStore();

    // Handle profile update
    const handleProfileUpdate = async (updatedData: UpdateUser) => {
        setSuccessMessage(null);
        setErrorMessage(null);

        const { error } = await update(updatedData);

        if (!error) {
            setSuccessMessage('Profile updated successfully');
        } else {
            setErrorMessage(
                typeof error === 'string' && error
                    ? error
                    : 'Failed to update profile. Please try again.'
            );
        }
    };

    // Handle password update
    const handlePasswordUpdate = async (data: UpdatePassword) => {
        setSuccessMessage(null);
        setErrorMessage(null);

        const { error } = await updatePassword(data);

        if (!error) {
            setSuccessMessage('Password updated successfully');
        } else {
            setErrorMessage(
                typeof error === 'string' && error
                    ? error
                    : 'Failed to update password. Please try again.'
            );
        }
        return { error };
    };

    const handleLogout = async () => {
        if (isLoading) return;
        const { error } = await logout();
        if (!error) return router.push('/connect?redirect=/dashboard&role=VENDOR');
        console.log(error);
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
                <button className="redirectBtn">
                    {' '}
                    {isLoading ? 'Loading' : 'Connect to Dashboard'}
                </button>
            </div>
        );
    } // should have been redirected

    return (
        <div className={styles.profileContainer}>
            <ProfileHeader
                name={user.name}
                role={user.role}
                isActive={user.isActive}
                profileImage={user.logo?.[0]}
            />

            {successMessage && (
                <div className={styles.successMessage}>
                    <span>{successMessage}</span>
                </div>
            )}

            {errorMessage && (
                <div className={styles.errorMessage}>
                    <span>{errorMessage}</span>
                </div>
            )}

            <div className={styles.profileSections}>
                <section className={styles.profileSection}>
                    <h2 className={styles.sectionTitle}>
                        {t('profile.vendor-profile.profileInformation')}
                    </h2>
                    <ProfileForm
                        profileData={user}
                        onSubmit={handleProfileUpdate}
                        isLoading={isLoading}
                    />
                </section>

                <section className={styles.profileSection}>
                    <h2 className={styles.sectionTitle}>
                        {t('profile.vendor-profile.updatePassword')}
                    </h2>
                    <PasswordForm onSubmit={handlePasswordUpdate} isLoading={isLoading} />
                </section>
            </div>
        </div>
    );
}
