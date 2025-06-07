import type React from 'react';
import { Inter } from 'next/font/google';
// import { ThemeProvider } from "@/components/theme-provider"
// import AgentSidebar from "@/components/agent-dashboard/agent-sidebar"
// import AgentHeader from "@/components/agent-dashboard/agent-header"
import styles from './agent-dashboard-layout.module.css';
import { ThemeProvider } from '../components/theme-provider';
import AgentSidebar from '../components/agent-dashboard/agent-sidebar';
import AgentHeader from '../components/agent-dashboard/agent-header';

const inter = Inter({ subsets: ['latin'] });

export default function AgentDashboardLayout({ children }: { children: React.ReactNode }) {
    return (
        <ThemeProvider>
            <div className={styles.dashboardContainer}>
                {/* <AgentSidebar /> */}
                <div className={styles.mainContent}>
                    <AgentHeader />
                    <main className={styles.content}>{children}</main>
                </div>
            </div>
        </ThemeProvider>
    );
}
