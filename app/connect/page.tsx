'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
// import { useAuthStore } from "@/store/auth-store"
// import AuthContainer from "@/components/auth/auth-container"
// import { ThemeProvider } from "@/components/theme-provider"
import styles from './connect.module.css';
import { useAuthStore } from '../store/useAuthStore';
import { ThemeProvider } from '../components/theme-provider';
import AuthContainer from '../components/auth/auth-container';
import Link from "next/link";

export default function ConnectPage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { isAuthenticated, setRedirectPath, authUser, user } = useAuthStore();
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        authUser();

        // Check if user was redirected from a protected route
        const redirect = searchParams.get('redirect');
        if (redirect) {
            setRedirectPath(redirect);
        }

        setIsLoading(false);
    }, [authUser, searchParams, setRedirectPath]);

    useEffect(() => {
        if (isAuthenticated && user) {
            const redirectPath = useAuthStore.getState().redirectPath;
            // router.push(redirectPath || '/dashboard');
        }
    }, [isAuthenticated, router, user]);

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
                    <div className={styles.header}>
                        <Link href='/'><h1 className={styles.title}>MrZenn Bot</h1></Link>
                        <p className={styles.subtitle}>Connect to your vendor dashboard</p>
                    </div>
                    <AuthContainer />
                </div>
            </div>
        </ThemeProvider>
    );
}
