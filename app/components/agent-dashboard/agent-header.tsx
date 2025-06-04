"use client"

import { useState } from "react"
import { Bell, Search, Sun, Moon, User, LogOut } from "lucide-react"
import { useTheme } from '../theme-provider';
import styles from "./agent-header.module.css"

export default function AgentHeader() {
  const [showProfileMenu, setShowProfileMenu] = useState(false)
  const { theme, toggleTheme } = useTheme()

  return (
    <header className={styles.header}>
      <div className={styles.headerContent}>
        <div className={styles.searchSection}>
          <div className={styles.searchContainer}>
            <Search className={styles.searchIcon} />
            <input type="text" placeholder="Search deliveries, customers..." className={styles.searchInput} />
          </div>
        </div>

        <div className={styles.headerActions}>
          <button onClick={toggleTheme} className={styles.actionButton} aria-label="Toggle theme">
            {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <button className={styles.actionButton} aria-label="Notifications">
            <Bell size={20} />
            <span className={styles.notificationBadge}>3</span>
          </button>

          <div className={styles.profileSection}>
            <button
              className={styles.profileButton}
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              aria-label="Profile menu"
            >
              <div className={styles.profileAvatar}>
                <User size={20} />
              </div>
              <div className={styles.profileInfo}>
                <span className={styles.profileName}>John Doe</span>
                <span className={styles.profileRole}>Delivery Agent</span>
              </div>
            </button>

            {showProfileMenu && (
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
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
