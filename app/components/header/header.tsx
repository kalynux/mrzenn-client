'use client';

import { useState } from 'react';
import { useTheme } from '../theme-provider';
import { useLanguage } from '../language-provider';
import styles from './header.module.css';
import Link from 'next/link';
import Image from 'next/image';
import { appInfo } from '@/app/data/appInfo';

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
                <Link href={'/#home'} className={styles.logoText}>
                    <Image
                        src={appInfo.logo}
                        alt={appInfo.alt}
                        className={styles.logo}
                        width={100}
                        height={100}
                    />
                    {appInfo.name}
                </Link>

                <nav className={`${styles.nav} ${menuOpen ? styles.navOpen : ''}`}>
                    <ul className={styles.navList}>
                        <li className={styles.navItem}>
                            <Link href="/connect">{t('nav.connect')}</Link>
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
