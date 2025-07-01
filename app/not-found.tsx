'use client';

import type React from 'react';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
    Search,
    Home,
    ArrowLeft,
    MessageCircle,
    Package,
    Users,
    HelpCircle,
    GitGraph,
} from 'lucide-react';
import styles from './not-found.module.css';
import { useLanguage } from './components/language-provider';

export default function NotFound() {
    const { t } = useLanguage();
    // const [searchQuery, setSearchQuery] = useState('');
    const [isAnimated, setIsAnimated] = useState(false);
    const router = useRouter();

    useEffect(() => {
        setIsAnimated(true);
    }, []);

    // const handleSearch = (e: React.FormEvent) => {
    //     e.preventDefault();
    //     if (searchQuery.trim()) {
    //         // Redirect to search results or homepage with search query
    //         router.push(`/?search=${encodeURIComponent(searchQuery.trim())}`);
    //     }
    // };

    const quickLinks = [
        {
            href: '/',
            icon: Home,
            label: 'quick_link_home_label',
            description: 'quick_link_home_desc',
        },
        {
            href: '/connect',
            icon: Users,
            label: 'quick_link_login_label',
            description: 'quick_link_login_desc',
        },
        {
            href: '/agent-dashboard',
            icon: Package,
            label: 'quick_link_agent_label',
            description: 'quick_link_agent_desc',
        },
        {
            href: '/dashboard',
            icon: GitGraph,
            label: 'quick_link_dashboard_label',
            description: 'quick_link_dashboard_desc',
        },
    ];

    return (
        <div className={styles.container}>
            <div className={styles.content}>
                {/* Animated 404 Illustration */}
                <div className={`${styles.illustration} ${isAnimated ? styles.animated : ''}`}>
                    <div className={styles.number404}>
                        <span className={styles.digit}>4</span>
                        <div className={styles.zeroContainer}>
                            <MessageCircle className={styles.zeroIcon} />
                        </div>
                        <span className={styles.digit}>4</span>
                    </div>
                    <div className={styles.floatingElements}>
                        <div className={styles.floatingDot}></div>
                        <div className={styles.floatingDot}></div>
                        <div className={styles.floatingDot}></div>
                    </div>
                </div>

                {/* Main Content */}
                <div className={styles.textContent}>
                    <h1 className={styles.headline}>{t('oop_page_not_found')}</h1>
                    <p className={styles.description}>{t('oop_page_not_found_desc')}</p>
                </div>

                {/* Search Bar */}
                {/* <form onSubmit={handleSearch} className={styles.searchForm}>
                    <div className={styles.searchContainer}>
                        <Search className={styles.searchIcon} />
                        <input
                            type="text"
                            placeholder="Search for products, features, or help..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className={styles.searchInput}
                        />
                        <button type="submit" className={styles.searchButton}>
                            Search
                        </button>
                    </div>
                </form> */}

                {/* Quick Links */}
                <div className={styles.quickLinks}>
                    <h2 className={styles.quickLinksTitle}>{t('quick_links_title')}</h2>
                    <div className={styles.linksGrid}>
                        {quickLinks.map((link, index) => {
                            const IconComponent = link.icon;
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`${styles.linkCard} ${
                                        styles[`linkCard${index + 1}`]
                                    }`}
                                >
                                    <div className={styles.linkIcon}>
                                        <IconComponent />
                                    </div>
                                    <div className={styles.linkContent}>
                                        <h3 className={styles.linkLabel}>{t(link.label)}</h3>
                                        <p className={styles.linkDescription}>
                                            {t(link.description)}
                                        </p>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                </div>

                {/* Back Button */}
                <button onClick={() => router.back()} className={styles.backButton}>
                    <ArrowLeft className={styles.backIcon} />
                    {t('go_back_button')}
                </button>

                {/* Additional Help */}
                <div className={styles.helpSection}>
                    <p className={styles.helpText}>
                        {t('still_cant_find_text')}
                        <Link href="/help" className={styles.helpLink}>
                            {t('contact_support_link')}
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
