'use client';

import type React from 'react';

import { useState } from 'react';
import { User, Camera, CheckCircle, XCircle, Eye, EyeOff } from 'lucide-react';
import styles from './profile-header.module.css';
import Image from 'next/image';

interface AgentData {
    name: string;
    agent_code: string;
    isVerify: boolean;
    isActive: boolean;
    isPublic: boolean;
    logo: string[];
}

interface ProfileHeaderProps {
    agentData: AgentData;
}

export default function ProfileHeader({ agentData }: ProfileHeaderProps) {
    const [imageError, setImageError] = useState(false);

    const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            // Handle image upload logic here
            console.log('Image upload:', file);
        }
    };

    return (
        <div className={styles.profileHeader}>
            <div className={styles.avatarSection}>
                <div className={styles.avatarContainer}>
                    {agentData.logo && agentData.logo.length > 0 && !imageError ? (
                        <Image
                            src={agentData.logo[0] || '/placeholder.svg'}
                            alt={agentData.name}
                            className={styles.avatar}
                            width={100}
                            height={100}
                            onError={() => setImageError(true)}
                        />
                    ) : (
                        <div className={styles.avatarPlaceholder}>
                            <User size={40} />
                        </div>
                    )}

                    <label className={styles.avatarUpload}>
                        <Camera size={16} />
                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageUpload}
                            className={styles.fileInput}
                        />
                    </label>
                </div>
            </div>

            <div className={styles.profileInfo}>
                <div className={styles.nameSection}>
                    <h1 className={styles.agentName}>{agentData.name}</h1>
                    <span className={styles.agentCode}>{agentData.agent_code}</span>
                </div>

                <div className={styles.statusSection}>
                    <div
                        className={`${styles.statusBadge} ${
                            agentData.isVerify ? styles.verified : styles.unverified
                        }`}
                    >
                        {agentData.isVerify ? (
                            <>
                                <CheckCircle size={16} />
                                Verified
                            </>
                        ) : (
                            <>
                                <XCircle size={16} />
                                Unverified
                            </>
                        )}
                    </div>

                    <div
                        className={`${styles.statusBadge} ${
                            agentData.isActive ? styles.active : styles.inactive
                        }`}
                    >
                        {agentData.isActive ? 'Active' : 'Inactive'}
                    </div>

                    <div
                        className={`${styles.statusBadge} ${
                            agentData.isPublic ? styles.public : styles.private
                        }`}
                    >
                        {agentData.isPublic ? (
                            <>
                                <Eye size={16} />
                                Public
                            </>
                        ) : (
                            <>
                                <EyeOff size={16} />
                                Private
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
