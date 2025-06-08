'use client';

import { useState, useEffect } from 'react';
import ProfileHeader from './profile-header';
import BasicInfoForm from './basic-info-form';
import ContactInfoForm from './contact-info-form';
import ProfessionalInfoForm from './professional-info-form';
import DeliveryFeesForm from './delivery-fees-form';
import SettingsForm from './settings-form';
import PasswordForm from './password-form';
import styles from './agent-profile.module.css';
import { DeliveryAgent } from '../services/types/auth';
import { useAuthStore } from '@/app/store/useAuthStore';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function AgentProfile() {
    const router = useRouter();
    const [activeSection, setActiveSection] = useState<string | null>(null);
    const { user, logout, isLoading } = useAuthStore();
    // const [successMessage, setSuccessMessage] = useState<string | null>(null);
    // const [errorMessage, setErrorMessage] = useState<string | null>(null);

    // Handle profile update
    // const updateAgentData = async (updatedData: UpdateUser) => {
    //     // setIsLoading(true);
    //     setSuccessMessage(null);
    //     setErrorMessage(null);

    //     const { error } = await update(updatedData);

    //     if (!error) {
    //         setSuccessMessage('Profile updated successfully');
    //     } else {
    //         setErrorMessage(
    //             typeof error === 'string' && error
    //                 ? error
    //                 : 'Failed to update profile. Please try again.'
    //         );
    //     }
    // };

    // // Handle password update
    // const handlePasswordUpdate = async (data: UpdatePassword) => {
    //     // setIsLoading(true);
    //     setSuccessMessage(null);
    //     setErrorMessage(null);

    //     // setIsLoading(true);
    //     setSuccessMessage(null);
    //     setErrorMessage(null);

    //     const { error } = await updatePassword(data);

    //     if (!error) {
    //         setSuccessMessage('Password updated successfully');
    //     } else {
    //         setErrorMessage(
    //             typeof error === 'string' && error
    //                 ? error
    //                 : 'Failed to update password. Please try again.'
    //         );
    //     }
    //     return { error };
    // };

    // useEffect(() => {
    //     if (successMessage || errorMessage) {
    //         const timer = setTimeout(() => {
    //             setSuccessMessage(null);
    //             setErrorMessage(null);
    //         }, 5000);
    //         return () => clearTimeout(timer);
    //     }
    // }, [successMessage, errorMessage]);

    // console.log({ user });
    // if (!user) return null;

    // useEffect(() => {
    //     fetchAgentData();
    // }, []);

    // const fetchAgentData = async () => {
    //     try {
    //         const authService = new AuthService();
    //         // const response = await fetch('/api/agent/profile');
    //         // if (response.ok) {
    //         //     const data = await response.json();
    //         // }
    //         setAgentData(mockData);
    //     } catch (error) {
    //         console.error('Error fetching agent data:', error);
    //     } finally {
    //         setLoading(false);
    //     }
    // };

    // const updateAgentData = (updates: Partial<AgentData>) => {
    //     if (user) {
    //         setAgentData({ ...user, ...updates });
    //     }
    // };

    // useEffect(() => {
    //     if (!user || user.role !== 'DELIVERY_AGENT') logout();
    // }, [user]);

    const handleLogout = async () => {
        if (isLoading) return;
        const { error } = await logout();
        if (!error) return router.push('/connect?redirect=/agent-dashboard&role=DELIVERY_AGENT');
        console.log(error);
    };

    const toggleSection = (section: string) => {
        setActiveSection(activeSection === section ? null : section);
    };

    // if (isLoading) {
    //     return (
    //         <div className={styles.loading}>
    //             <div className={styles.spinner}></div>
    //             <p>Loading profile...</p>
    //         </div>
    //     );
    // }

    if (!user || user.role !== 'DELIVERY_AGENT') {
        return (
            <div onClick={handleLogout} className="redirectContainer">
                <button className="redirectBtn">{isLoading ? 'Loading' : 'Connect to Agent Dashboard'}</button>
            </div>
        );
    }

    // if (!agentData) {
    //     return (
    //         <div className={styles.error}>
    //             <p>Failed to load profile data</p>
    //             <button onClick={fetchAgentData} className={styles.retryButton}>
    //                 Retry
    //             </button>
    //         </div>
    //     );
    // }

    return (
        <div className={styles.profileContainer}>
            <ProfileHeader />

            <div className={styles.profileSections}>
                <BasicInfoForm
                    data={user as DeliveryAgent}
                    // onUpdate={updateAgentData}
                    isActive={activeSection === 'basic'}
                    onToggle={() => toggleSection('basic')}
                />

                <ContactInfoForm
                    data={user as DeliveryAgent}
                    // onUpdate={updateAgentData}
                    isActive={activeSection === 'contact'}
                    onToggle={() => toggleSection('contact')}
                />

                <ProfessionalInfoForm
                    data={user as DeliveryAgent}
                    // onUpdate={updateAgentData}
                    isActive={activeSection === 'professional'}
                    onToggle={() => toggleSection('professional')}
                />

                <DeliveryFeesForm
                    data={user as DeliveryAgent}
                    // onUpdate={updateAgentData}
                    isActive={activeSection === 'fees'}
                    onToggle={() => toggleSection('fees')}
                />

                <SettingsForm
                    data={user as DeliveryAgent}
                    // onUpdate={updateAgentData}
                    isActive={activeSection === 'settings'}
                    onToggle={() => toggleSection('settings')}
                />

                <PasswordForm
                    isActive={activeSection === 'password'}
                    onToggle={() => toggleSection('password')}
                />
            </div>
        </div>
    );
}
