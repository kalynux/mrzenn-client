import Image from 'next/image';
import styles from './profile-header.module.css';
import { useLanguage } from '../language-provider';

interface ProfileHeaderProps {
    name: string;
    role: string;
    isActive: boolean;
    profileImage?: string;
}

export default function ProfileHeader({ name, role, isActive, profileImage }: ProfileHeaderProps) {
    const { t } = useLanguage();
    return (
        <div className={styles.profileHeader}>
            <div className={styles.profileImageContainer}>
                {profileImage ? (
                    <Image
                        src={profileImage || '/placeholder.svg'}
                        alt={name}
                        className={styles.profileImage}
                        width={100}
                        height={100}
                    />
                ) : (
                    <div className={styles.profileInitial}>{name.charAt(0).toUpperCase()}</div>
                )}
            </div>
            <div className={styles.profileInfo}>
                <h1 className={styles.profileName}>{name}</h1>
                <div>
                    <span
                        className={`${styles.statusBadge} ${
                            isActive ? styles.active : styles.inactive
                        }`}
                    >
                        {isActive ? t('active_status') : t('inactive_status')}
                    </span>
                    <span className={styles.profileRole}>{role}</span>
                </div>
            </div>
        </div>
    );
}
