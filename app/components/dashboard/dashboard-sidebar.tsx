'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './dashboard-sidebar.module.css';

export default function DashboardSidebar() {
    const pathname = usePathname();
    const [isCollapsed, setIsCollapsed] = useState(false);
    const sidebarRef = useRef<HTMLDivElement>(null);
    const [mediaQuery, setMediaQuery] = useState<MediaQueryList | null>(null);

    const toggleSidebar = () => {
        setIsCollapsed(!isCollapsed);
    };

    const isActive = (path: string) => {
        return pathname === path || pathname.startsWith(`${path}/`);
    };

    useLayoutEffect(() => {
        if (typeof window !== 'undefined') {
            const mq = window.matchMedia('(max-width: 767px)');
            setMediaQuery(mq);

            const handleClickOutside = (event: MouseEvent) => {
                if (
                    mq.matches &&
                    sidebarRef.current &&
                    !sidebarRef.current.contains(event.target as Node)
                ) {
                    setIsCollapsed(true);
                }
            };

            const handleChange = (e: MediaQueryListEvent) => {
                setIsCollapsed(e.matches);
            };

            // Set initial state
            setIsCollapsed(mq.matches);

            // Modern event listener
            mq.addEventListener('change', handleChange);
            document.addEventListener('mousedown', handleClickOutside);

            return () => {
                mq.removeEventListener('change', handleChange);
                document.removeEventListener('mousedown', handleClickOutside);
            };
        }
    }, []);

    return (
        <aside
            className={`${styles.sidebar} ${isCollapsed ? styles.collapsed : ''}`}
            ref={sidebarRef}
        >
            <div className={styles.sidebarHeader}>
                <div className={styles.logo}>
                    <span className={styles.logoIcon}>M</span>
                    {!isCollapsed && <span className={styles.logoText}>MrZenn</span>}
                </div>
                <button
                    className={styles.collapseButton}
                    onClick={toggleSidebar}
                    aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                >
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                            d={
                                isCollapsed
                                    ? 'M4 6L20 6M4 12L20 12M4 18L20 18'
                                    : 'M11 12l5-5v10l-5-5z'
                            }
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>

                    {/* <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                            d={isCollapsed ? 'M13 12l-5-5v10l5-5z' : 'M11 12l5-5v10l-5-5z'}
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg> */}
                </button>
            </div>

            <nav className={styles.sidebarNav}>
                <ul className={styles.navList}>
                    <li
                        onClick={
                            mediaQuery && mediaQuery && mediaQuery.matches
                                ? toggleSidebar
                                : () => {}
                        }
                    >
                        <Link
                            href="/dashboard/products"
                            className={`${styles.navItem} ${
                                isActive('/dashboard/products') ? styles.active : ''
                            }`}
                        >
                            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path
                                    d="M20 3H4a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1z"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                                <path
                                    d="M16 8H8v8h8V8z"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                            {!isCollapsed && <span>Products</span>}
                        </Link>
                    </li>
                    <li onClick={mediaQuery && mediaQuery.matches ? toggleSidebar : () => {}}>
                        <Link
                            href="/dashboard/activity"
                            className={`${styles.navItem} ${
                                isActive('/dashboard/activity') ? styles.active : ''
                            }`}
                        >
                            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path
                                    d="M22 12h-4l-3 9L9 3l-3 9H2"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                            {!isCollapsed && <span>Activity</span>}
                        </Link>
                    </li>
                    <li onClick={mediaQuery && mediaQuery.matches ? toggleSidebar : () => {}}>
                        <Link
                            href="/dashboard/activation"
                            className={`${styles.navItem} ${
                                isActive('/dashboard/activation') ? styles.active : ''
                            }`}
                        >
                            {/* <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path
                                    d="M22 12h-4l-3 9L9 3l-3 9H2"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg> */}
                            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path
                                    d="M12 3L3 12L12 21L21 12L12 3Z"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                                <path
                                    d="M12 8L8 12L12 16L16 12L12 8Z"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                            {!isCollapsed && <span>Plans</span>}
                        </Link>
                    </li>
                    <li onClick={mediaQuery && mediaQuery.matches ? toggleSidebar : () => {}}>
                        <Link
                            href="/dashboard/profile"
                            className={`${styles.navItem} ${
                                isActive('/dashboard/profile') ? styles.active : ''
                            }`}
                        >
                            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path
                                    d="M12 12C14.2091 12 16 10.2091 16 8C16 5.79086 14.2091 4 12 4C9.79086 4 8 5.79086 8 8C8 10.2091 9.79086 12 12 12Z"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                                <path
                                    d="M20 21C20 16.5817 16.4183 13 12 13C7.58172 13 4 16.5817 4 21"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                            {!isCollapsed && <span>Profile</span>}
                        </Link>
                    </li>
                </ul>
            </nav>

            <div
                onClick={mediaQuery && mediaQuery.matches ? toggleSidebar : () => {}}
                className={styles.sidebarFooter}
            >
                <Link href="/dashboard/help" className={styles.helpLink}>
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                            d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                        <path
                            d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                    {!isCollapsed && <span>Help & Support</span>}
                </Link>
            </div>
        </aside>
    );
}
