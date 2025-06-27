'use client';

import { useState } from 'react';
import { Bell, Search, Sun, Moon, User, LogOut, Package } from 'lucide-react';
import { useTheme } from '../theme-provider';
import styles from './agent-header.module.css';
import { useAuthStore } from '@/app/store/useAuthStore';
import { useLanguage } from '../language-provider';

export default function AgentHeader() {
   const { t } = useLanguage();
    const [showProfileMenu, setShowProfileMenu] = useState(false);
    const { theme, toggleTheme } = useTheme();
    const { logout } = useAuthStore();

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
    <Package className={styles.logoIcon} />
    <span className={styles.logoText}>{t('activity-tracker.agent_portal')}</span>
</div>


                <div className={styles.headerActions}>
                    <button
                        onClick={toggleTheme}
                        className={styles.actionButton}
                        aria-label="Toggle theme"
                    >
                        {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                    </button>

                    {/* <button className={styles.actionButton} aria-label="Notifications">
            <Bell size={20} />
            <span className={styles.notificationBadge}>3</span>
          </button> */}

                    <div className={styles.profileSection}>
                        <button
                            className={styles.profileButton}
                            onClick={async () => await logout()}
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
