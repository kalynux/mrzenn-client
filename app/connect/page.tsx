'use client';

import { useCallback, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
// import { useAuthStore } from "@/store/auth-store"
// import AuthContainer from "@/components/auth/auth-container"
// import { ThemeProvider } from "@/components/theme-provider"
import styles from './connect.module.css';
import { useAuthStore } from '../store/useAuthStore';
import { ThemeProvider } from '../components/theme-provider';
import AuthContainer from '../components/auth/auth-container';
import Link from 'next/link';
import { RoleType } from '../components/services/types/auth';
import Image from 'next/image';
import { appInfo } from '../data/appInfo';
import { useLanguage } from '../components/language-provider';

export default function ConnectPage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { isAuthenticated, setRedirectPath, setRole, authUser, user, redirectPath, role } =
        useAuthStore();
    const { t } = useLanguage();
    const [isLoading, setIsLoading] = useState(true);

    const checkAndSetAuth = useCallback(async () => {
        // Check if user was redirected from a protected route
        const redirect = searchParams.get('redirect');
        const role = searchParams.get('role');
        console.log({ redirect, role });
        if (redirect) {
            setRedirectPath(redirect);
        }

        if (role) {
            setRole(role as RoleType);
        }

        await authUser();

        setIsLoading(false);
    }, [authUser, searchParams, setRedirectPath, setRole]);

    useEffect(() => {
        checkAndSetAuth();
    }, [checkAndSetAuth]);

    useEffect(() => {
        if (isAuthenticated && user) {
            router.push(
                role === 'DELIVERY_AGENT'
                    ? redirectPath?.includes('/agent')
                        ? redirectPath
                        : '/agent-dashboard'
                    : role === 'VENDOR'
                    ? redirectPath && !redirectPath.includes('/agent')
                        ? redirectPath
                        : '/dashboard'
                    : '/dashboard'
            );
            setRedirectPath(null);
        }
    }, [isAuthenticated, router, user, redirectPath, role, setRedirectPath]);

    if (isLoading) {
        return (
            <div className={styles.loadingContainer}>
                <div className={styles.spinner}></div>
            </div>
        );
    }

    if (isAuthenticated && user) {
        return null; // Will redirect
    }

    return (
        <ThemeProvider>
            <div className={styles.connectPage}>
                <div className={styles.container}>
                    <div className={styles.headerContainer}>
                        <Link href="/" className={styles.header}>
                            <Image
                                src={appInfo.logo}
                                alt={appInfo.alt}
                                className={styles.logo}
                                width={100}
                                height={100}
                            />
                            <h1 className={styles.title}>{appInfo.name}</h1>
                        </Link>
                        <p className={styles.subtitle}>{t('connect_dashboard_message')}</p>
                    </div>
                    <AuthContainer />
                </div>
            </div>
        </ThemeProvider>
    );
}
