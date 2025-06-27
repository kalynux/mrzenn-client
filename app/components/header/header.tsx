'use client';

import { useState } from 'react';
import { useTheme } from '../theme-provider';
import { useLanguage } from '../language-provider';
import styles from './header.module.css';
import Link from 'next/link';

export default function Header() {
    const { theme, toggleTheme } = useTheme();
    const { language, setLanguage, t } = useLanguage();
    const [menuOpen, setMenuOpen] = useState(false);

    const toggleMenu = () => {
        setMenuOpen(!menuOpen);
    };

    return (
        <header className={styles.header}>
            <div className={`container ${styles.headerContainer}`}>
                <div className={styles.logo}>
                    <span className={styles.logoText}>
                        <Link href={'/#home'}>MrZenn Bot</Link>
                    </span>
                </div>

                <nav className={`${styles.nav} ${menuOpen ? styles.navOpen : ''}`}>
                    <ul className={styles.navList}>
                        <li className={styles.navItem}>
                            <Link href="/dashboard">{t('vendor')}</Link>
                        </li>
                        <li className={styles.navItem}>
                            <Link href="/agent-dashboard">{t('agent')}</Link>
                        </li>
                        <li className={styles.navItem}>
                            <Link href="/#features">{t('nav.features')}</Link>
                        </li>
                        <li className={styles.navItem}>
                            <Link href="/#pricing">{t('nav.pricing')}</Link>
                        </li>
                        <li className={styles.navItem}>
                            <Link href="/help">{t('nav.help')}</Link>
                        </li>
                    </ul>

                    <div className={styles.controls}>
                        <div className={styles.languageSelector}>
                            {/* <span>{t("language.select")}:</span> */}
                            <button
                                className={`${styles.langButton} ${
                                    language === 'en' ? styles.active : ''
                                }`}
                                onClick={() => setLanguage('en')}
                            >
                                EN
                            </button>
                            <button
                                className={`${styles.langButton} ${
                                    language === 'fr' ? styles.active : ''
                                }`}
                                onClick={() => setLanguage('fr')}
                            >
                                FR
                            </button>
                        </div>

                        <button
                            className={styles.themeToggle}
                            onClick={toggleTheme}
                            aria-label={t('theme.toggle')}
                        >
                            {theme === 'light' ? '🌙' : '☀️'}
                        </button>
                    </div>
                </nav>

                <button className={styles.menuButton} onClick={toggleMenu} aria-label="Toggle menu">
                    <div className={`${styles.menuIcon} ${menuOpen ? styles.open : ''}`}>
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                </button>
            </div>
        </header>
    );
}
