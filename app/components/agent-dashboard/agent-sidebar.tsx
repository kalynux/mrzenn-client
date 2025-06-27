"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { User, Package, MapPin, DollarSign, Settings, Menu, X, Home, Calendar, BarChart3 } from "lucide-react"
import styles from "./agent-sidebar.module.css"
import { useLanguage } from "../language-provider"

const navigation = [
//   { name: "Dashboard", href: "/agent-dashboard", icon: Home },
  { name: "Profile", href: "/agent-dashboard/profile", icon: User },
//   { name: "Deliveries", href: "/agent-dashboard/deliveries", icon: Package },
//   { name: "Routes", href: "/agent-dashboard/routes", icon: MapPin },
//   { name: "Earnings", href: "/agent-dashboard/earnings", icon: DollarSign },
//   { name: "Schedule", href: "/agent-dashboard/schedule", icon: Calendar },
//   { name: "Analytics", href: "/agent-dashboard/analytics", icon: BarChart3 },
//   { name: "Settings", href: "/agent-dashboard/settings", icon: Settings },
]

export default function AgentSidebar() {
   const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  return (
    <>
      {/* Mobile menu button */}
      <button className={styles.mobileMenuButton} onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <aside className={`${styles.sidebar} ${isOpen ? styles.sidebarOpen : ""}`}>
        <div className={styles.sidebarHeader}>
          <div className={styles.logo}>
            <Package className={styles.logoIcon} />
            <span className={styles.logoText}>{t('activity-tracker.agent_portal')}</span>
          </div>
        </div>

        <nav className={styles.navigation}>
          <ul className={styles.navList}>
            {navigation.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href

              return (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className={`${styles.navLink} ${isActive ? styles.navLinkActive : ""}`}
                    onClick={() => setIsOpen(false)}
                  >
                    <Icon className={styles.navIcon} />
                    <span className={styles.navText}>{item.name}</span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className={styles.sidebarFooter}>
          <div className={styles.agentInfo}>
            <div className={styles.agentAvatar}>
              <User size={20} />
            </div>
            <div className={styles.agentDetails}>
              <p className={styles.agentName}>John Doe</p>
              <p className={styles.agentCode}>AG-001</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {isOpen && <div className={styles.overlay} onClick={() => setIsOpen(false)} />}
    </>
  )
}
