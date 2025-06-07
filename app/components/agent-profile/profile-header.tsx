'use client';

import type React from 'react';

import { useState } from 'react';
import { User, Camera, CheckCircle, XCircle, Eye, EyeOff } from 'lucide-react';
import styles from './profile-header.module.css';
import Image from 'next/image';
import { DeliveryAgent } from '../services/types/auth';
import { useAuthStore } from '@/app/store/useAuthStore';

// interface AgentData {
//     name: string;
//     agent_code: string;
//     isVerify: boolean;
//     isActive: boolean;
//     isPublic: boolean;
//     logo: string[];
// }

// interface ProfileHeaderProps {
//     agentData: DeliveryAgent;
// }

export default function ProfileHeader() {
    const { user, isLoading } = useAuthStore();
    const [imageError, setImageError] = useState(false);

    // const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    //     const file = event.target.files?.[0];
    //     if (file) {
    //         // Handle image upload logic here
    //         console.log('Image upload:', file);
    //     }
    // };

    if (isLoading) {
        return (
            <div className={styles.loading}>
                <div className={styles.spinner}></div>
                <p>Loading profile...</p>
            </div>
        );
    }

    console.log({ user });
    if (!user) return null;

    return (
        <div className={styles.profileHeader}>
            <div className={styles.avatarSection}>
                <div className={styles.avatarContainer}>
                    {user.logo && user.logo.length > 0 && !imageError ? (
                        <Image
                            src={user.logo[0] || '/placeholder.svg'}
                            alt={user.name}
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

                    {/* <label className={styles.avatarUpload}>
                        <Camera size={16} />
                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageUpload}
                            className={styles.fileInput}
                        />
                    </label> */}
                </div>
            </div>

            <div className={styles.profileInfo}>
                <div className={styles.nameSection}>
                    <h1 className={styles.agentName}>{user.name}</h1>
                    <span className={styles.agentCode}>{(user as DeliveryAgent).agent_code}</span>
                </div>

                <div className={styles.statusSection}>
                    {(user as DeliveryAgent).isVerify && (
                        <div
                            className={`${styles.statusBadge} ${
                                (user as DeliveryAgent).isVerify
                                    ? styles.verified
                                    : styles.unverified
                            }`}
                        >
                            {(user as DeliveryAgent).isVerify ? (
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
                    )}

                    <div
                        className={`${styles.statusBadge} ${
                            user.isActive ? styles.active : styles.inactive
                        }`}
                    >
                        {user.isActive ? 'Active' : 'Inactive'}
                    </div>

                    <div
                        className={`${styles.statusBadge} ${
                            (user as DeliveryAgent).isPublic ? styles.public : styles.private
                        }`}
                    >
                        {(user as DeliveryAgent).isPublic ? (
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
