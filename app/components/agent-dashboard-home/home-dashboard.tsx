// "use client"

import { useState, useEffect } from "react"
import { Package, MapPin, DollarSign, Clock, TrendingUp, Users } from "lucide-react"
import styles from "./home-dashboard.module.css"

interface DashboardStats {
  totalDeliveries: number
  activeDeliveries: number
  totalEarnings: number
  averageRating: number
  completionRate: number
  responseTime: string
}

export default function AgentHomeDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardStats()
  }, [])

  const fetchDashboardStats = async () => {
    try {
      // Mock data for demonstration
      setTimeout(() => {
        setStats({
          totalDeliveries: 156,
          activeDeliveries: 8,
          totalEarnings: 2450.75,
          averageRating: 4.8,
          completionRate: 98.5,
          responseTime: "12 min",
        })
        setLoading(false)
      }, 1000)
    } catch (error) {
      // console.error("Error fetching dashboard stats:", error)
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className={styles.loading}>
        <div className={styles.spinner}></div>
        <p>Loading dashboard...</p>
      </div>
    )
  }

  return (
    <div className={styles.dashboard}>
      <div className={styles.header}>
        <h1 className={styles.title}>Dashboard Overview</h1>
        <p className={styles.subtitle}>Welcome back! Here&apos;s your delivery performance summary.</p>
      </div>

      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={styles.statIcon}>
            <Package size={24} />
          </div>
          <div className={styles.statContent}>
            <h3 className={styles.statValue}>{stats?.totalDeliveries}</h3>
            <p className={styles.statLabel}>Total Deliveries</p>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon}>
            <MapPin size={24} />
          </div>
          <div className={styles.statContent}>
            <h3 className={styles.statValue}>{stats?.activeDeliveries}</h3>
            <p className={styles.statLabel}>Active Deliveries</p>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon}>
            <DollarSign size={24} />
          </div>
          <div className={styles.statContent}>
            <h3 className={styles.statValue}>${stats?.totalEarnings}</h3>
            <p className={styles.statLabel}>Total Earnings</p>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon}>
            <Users size={24} />
          </div>
          <div className={styles.statContent}>
            <h3 className={styles.statValue}>{stats?.averageRating}/5</h3>
            <p className={styles.statLabel}>Average Rating</p>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon}>
            <TrendingUp size={24} />
          </div>
          <div className={styles.statContent}>
            <h3 className={styles.statValue}>{stats?.completionRate}%</h3>
            <p className={styles.statLabel}>Completion Rate</p>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon}>
            <Clock size={24} />
          </div>
          <div className={styles.statContent}>
            <h3 className={styles.statValue}>{stats?.responseTime}</h3>
            <p className={styles.statLabel}>Avg Response Time</p>
          </div>
        </div>
      </div>

      <div className={styles.quickActions}>
        <h2 className={styles.sectionTitle}>Quick Actions</h2>
        <div className={styles.actionGrid}>
          <a href="/agent-dashboard/deliveries" className={styles.actionCard}>
            <Package size={20} />
            <span>View Deliveries</span>
          </a>
          <a href="/agent-dashboard/routes" className={styles.actionCard}>
            <MapPin size={20} />
            <span>Plan Routes</span>
          </a>
          <a href="/agent-dashboard/earnings" className={styles.actionCard}>
            <DollarSign size={20} />
            <span>Check Earnings</span>
          </a>
          <a href="/agent-dashboard/profile" className={styles.actionCard}>
            <Users size={20} />
            <span>Update Profile</span>
          </a>
        </div>
      </div>
    </div>
  )
}
