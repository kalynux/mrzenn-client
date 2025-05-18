'use client';

import { useState } from 'react';
import ProfileForm from './profile-form';
import PasswordForm from './password-form';
import ProfileHeader from './profile-header';
import styles from './vendor-profile.module.css';

// Define the vendor profile data structure
export interface VendorProfileData {
    name: string;
    primaryPhone: string;
    whatsappNumber: string;
    email: string;
    role: string;
    address: string;
    isActive: boolean;
    profileImage?: string;
}

export default function VendorProfile() {
    // Initial profile data (in a real app, this would come from an API)
    const [profileData, setProfileData] = useState<VendorProfileData>({
        name: 'John Doe',
        primaryPhone: '+1234567890',
        whatsappNumber: '+1234567890',
        email: 'john.doe@example.com',
        role: 'Store Owner',
        address: '123 Main Street, City, Country',
        isActive: true,
        profileImage: '/placeholder.svg?height=200&width=200',
    });

    const [isLoading, setIsLoading] = useState(false);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    // Handle profile update
    const handleProfileUpdate = async (updatedData: VendorProfileData) => {
        setIsLoading(true);
        setSuccessMessage(null);
        setErrorMessage(null);

        try {
            // In a real app, this would be an API call
            await new Promise((resolve) => setTimeout(resolve, 1000));

            // Update the profile data
            setProfileData(updatedData);
            setSuccessMessage('Profile updated successfully');
        } catch (error) {
            console.error('Error updating profile:', error);
            setErrorMessage('Failed to update profile. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    // Handle password update
    const handlePasswordUpdate = async (currentPassword: string, newPassword: string) => {
        setIsLoading(true);
        setSuccessMessage(null);
        setErrorMessage(null);

        try {
            // In a real app, this would be an API call to verify and update the password
            await new Promise((resolve) => setTimeout(resolve, 1000));

            // Simulate password validation
            if (currentPassword === 'wrongpassword' || newPassword) {
                throw new Error('Current password is incorrect');
            }

            setSuccessMessage('Password updated successfully');
        } catch (error) {
            console.error('Error updating password:', error);
            setErrorMessage((error as Error).message || 'Failed to update password. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    // Clear messages after 5 seconds
    if (successMessage || errorMessage) {
        setTimeout(() => {
            setSuccessMessage(null);
            setErrorMessage(null);
        }, 5000);
    }

    return (
        <div className={styles.profileContainer}>
            <ProfileHeader
                name={profileData.name}
                role={profileData.role}
                isActive={profileData.isActive}
                profileImage={profileData.profileImage}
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
                    <h2 className={styles.sectionTitle}>Profile Information</h2>
                    <ProfileForm
                        profileData={profileData}
                        onSubmit={handleProfileUpdate}
                        isLoading={isLoading}
                    />
                </section>

                <section className={styles.profileSection}>
                    <h2 className={styles.sectionTitle}>Update Password</h2>
                    <PasswordForm onSubmit={handlePasswordUpdate} isLoading={isLoading} />
                </section>
            </div>
        </div>
    );
}
