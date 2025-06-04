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
import { AuthService } from "../services/auth.service";

interface AgentData {
    name: string;
    email: string;
    language: 'en' | 'fr';
    agent_code: string;
    region: string[];
    logo: string[];
    bio: string;
    primaryPhone: string;
    whatsapp: string;
    address: string;
    isVerify: boolean;
    isPublic: boolean;
    isActive: boolean;
    delivery_fee: {
        standard: number;
        express: number;
    };
}

const mockData: AgentData = {
    name: 'John Smith',
    email: 'john.smith@example.com',
    language: 'en',
    agent_code: 'AG1001',
    region: ['North America', 'Europe'],
    logo: ['https://example.com/logos/agent1001.png'],
    bio: 'Experienced agent with 10 years in the industry, specializing in international shipments.',
    primaryPhone: '+1 555-123-4567',
    whatsapp: '+1 555-123-4567',
    address: '123 Main St, New York, NY 10001, USA',
    isVerify: false,
    isPublic: false,
    isActive: false,
    delivery_fee: {
        standard: 15.99,
        express: 29.99,
    },
};

interface AgentProfileProps {
    token: string;
    tel: string;
}

export default function AgentProfile({ token, tel }: AgentProfileProps) {
    const [agentData, setAgentData] = useState<AgentData | null>(null);
    const [loading, setLoading] = useState(true);
    const [activeSection, setActiveSection] = useState<string | null>(null);

    useEffect(() => {
        fetchAgentData();
    }, []);

    const fetchAgentData = async () => {
        try {
            const authService = new AuthService()
            // const response = await fetch('/api/agent/profile');
            // if (response.ok) {
            //     const data = await response.json();
            // }
            setAgentData(mockData);
        } catch (error) {
            console.error('Error fetching agent data:', error);
        } finally {
            setLoading(false);
        }
    };

    const updateAgentData = (updates: Partial<AgentData>) => {
        if (agentData) {
            setAgentData({ ...agentData, ...updates });
        }
    };

    const toggleSection = (section: string) => {
        setActiveSection(activeSection === section ? null : section);
    };

    if (loading) {
        return (
            <div className={styles.loading}>
                <div className={styles.spinner}></div>
                <p>Loading profile...</p>
            </div>
        );
    }

    if (!agentData) {
        return (
            <div className={styles.error}>
                <p>Failed to load profile data</p>
                <button onClick={fetchAgentData} className={styles.retryButton}>
                    Retry
                </button>
            </div>
        );
    }

    return (
        <div className={styles.profileContainer}>
            <ProfileHeader agentData={agentData} />

            <div className={styles.profileSections}>
                <BasicInfoForm
                    data={agentData}
                    onUpdate={updateAgentData}
                    isActive={activeSection === 'basic'}
                    onToggle={() => toggleSection('basic')}
                />

                <ContactInfoForm
                    data={agentData}
                    onUpdate={updateAgentData}
                    isActive={activeSection === 'contact'}
                    onToggle={() => toggleSection('contact')}
                />

                <ProfessionalInfoForm
                    data={agentData}
                    onUpdate={updateAgentData}
                    isActive={activeSection === 'professional'}
                    onToggle={() => toggleSection('professional')}
                />

                <DeliveryFeesForm
                    data={agentData}
                    onUpdate={updateAgentData}
                    isActive={activeSection === 'fees'}
                    onToggle={() => toggleSection('fees')}
                />

                <SettingsForm
                    data={agentData}
                    onUpdate={updateAgentData}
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
