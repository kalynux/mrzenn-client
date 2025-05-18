import type React from 'react';
import styles from './dashboard-layout.module.css';
import { ThemeProvider } from '../components/theme-provider';
import DashboardHeader from '../components/dashboard/dashboard-header';
import DashboardSidebar from '../components/dashboard/dashboard-sidebar';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    return (
        <ThemeProvider>
            <div className={styles.dashboardLayout}>
                <DashboardSidebar />
                <div className={styles.dashboardMain}>
                    <DashboardHeader />
                    <main className={styles.dashboardContent}>{children}</main>
                </div>
            </div>
        </ThemeProvider>
    );
}
