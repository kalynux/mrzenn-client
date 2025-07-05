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
import { useLanguage } from '../language-provider';

export default function AgentProfile() {
    const router = useRouter();
    const { t } = useLanguage();
    const [activeSection, setActiveSection] = useState<string | null>(null);
    const { user, logout, isLoading } = useAuthStore();

    const handleLogout = async () => {
        if (isLoading) return;
        await logout();
        router.push('/connect?redirect=/agent-dashboard&role=DELIVERY_AGENT');
    };

    const toggleSection = (section: string) => {
        setActiveSection(activeSection === section ? null : section);
    };

    if (!user || user.role !== 'DELIVERY_AGENT') {
        return (
            <div onClick={handleLogout} className="redirectContainer">
                <button className="redirectBtn">
                    {isLoading ? `${t('loading_text')}...` : t('connect_agent_dashboard')}
                </button>
            </div>
        );
    }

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
