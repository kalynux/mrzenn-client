'use client';

import { useState } from 'react';
import { Bell, Search, Sun, Moon, User, LogOut } from 'lucide-react';
import { useTheme } from '../theme-provider';
import styles from './agent-header.module.css';
import { useAuthStore } from '@/app/store/useAuthStore';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { appInfo } from '@/app/data/appInfo';
import { useLanguage } from '../language-provider';

export default function AgentHeader() {
    const router = useRouter();
    const { theme, toggleTheme } = useTheme();
    const { logout } = useAuthStore();
    const { t, language } = useLanguage();
    const [showProfileMenu, setShowProfileMenu] = useState(false);

    return (
        <header className={styles.header}>
            <div className={styles.headerContent}>
                {/* <div className={styles.searchSection}>
          <div className={styles.searchContainer}>
            <Search className={styles.searchIcon} />
            <input type="text" placeholder="Search deliveries, customers..." className={styles.searchInput} />
          </div>
        </div> */}

                <div className={styles.logo}>
                    <Link href={'/#home'}>
                        <span className={styles.logoIcon}>
                            <Image
                                src={appInfo.logo || '/placeholder.svg'}
                                alt={appInfo.title}
                                className={styles.logoImage}
                                width={45}
                                height={45}
                            />
                        </span>
                    </Link>
                    <span className={styles.logoText}>{appInfo.name}</span>
                </div>

                <div className={styles.headerActions}>
                    <button
                        onClick={toggleTheme}
                        className={styles.actionButton}
                        aria-label="Toggle theme"
                    >
                        {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                    </button>
                    <div className={styles.userProfile}>
                        <div className={styles.userAvatar}>{language === 'en' ? 'D' : 'A'}</div>
                        <span className={styles.userName}>{t('delivery_agent')}</span>
                    </div>

                    {/* <button className={styles.actionButton} aria-label="Notifications">
            <Bell size={20} />
            <span className={styles.notificationBadge}>3</span>
          </button> */}

                    <div className={styles.profileSection}>
                        <button
                            className={styles.profileButton}
                            onClick={async () => {
                                await logout();
                                router.push('/');
                            }}
                            aria-label="logout"
                        >
                            <div className={styles.profileAvatar}>
                                <LogOut size={16} />
                            </div>
                            {/* <div className={styles.profileInfo}>
                <span className={styles.profileName}>John Doe</span>
                <span className={styles.profileRole}>Delivery Agent</span>
              </div> */}
                        </button>

                        {/* {showProfileMenu && (
              <div className={styles.profileMenu}>
                <a href="/agent-dashboard/profile" className={styles.menuItem}>
                  <User size={16} />
                  Profile
                </a>
                <button className={styles.menuItem}>
                  <LogOut size={16} />
                  Logout
                </button>
              </div>
            )} */}
                    </div>
                </div>
            </div>
        </header>
    );
}
