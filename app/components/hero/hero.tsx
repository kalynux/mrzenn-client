'use client';

import Link from 'next/link';
import { useLanguage } from '../language-provider';
import styles from './hero.module.css';

export default function Hero() {
    const { t } = useLanguage();

    return (
        <section id="home" className={styles.hero}>
            <div className={`container ${styles.heroContainer}`}>
                <div className={styles.heroContent}>
                    <h1 className={styles.heroTitle}>{t('hero_title')}</h1>
                    <p className={styles.heroSubtitle}>{t('hero_subtitle')}</p>
                    {t('connect_as')}: 
                    <div className={styles.cta_container}>
                        <button className={styles.heroButton}>
                            <Link href={'/dashboard'}>{t('vendor')}</Link>
                        </button>
                        <button className={styles.heroButton}>
                            <Link href={'/agent-dashboard'}>{t('delivery_agent')}</Link>
                        </button>
                    </div>
                </div>
                <div className={styles.heroImage}>
                    <div className={styles.imageWrapper}>
                        <div className={styles.chatBubble}>
                            <span>👋 {t('hero_subtitle_chat')}</span>
                        </div>
                        <div className={styles.phone}>
                            <div className={styles.phoneInner}>
                                <div className={styles.whatsappIcon}>
                                    <svg
                                        viewBox="0 0 32 32"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path
                                            d="M16 30.5C23.9036 30.5 30.5 23.9036 30.5 16C30.5 8.09644 23.9036 1.5 16 1.5C8.09644 1.5 1.5 8.09644 1.5 16C1.5 23.9036 8.09644 30.5 16 30.5Z"
                                            fill="#aa25d3"
                                        />
                                        <path
                                            fillRule="evenodd"
                                            clipRule="evenodd"
                                            d="M16 30.5C23.9036 30.5 30.5 23.9036 30.5 16C30.5 8.09644 23.9036 1.5 16 1.5C8.09644 1.5 1.5 8.09644 1.5 16C1.5 23.9036 8.09644 30.5 16 30.5ZM16 32C24.8366 32 32 24.8366 32 16C32 7.16344 24.8366 0 16 0C7.16344 0 0 7.16344 0 16C0 24.8366 7.16344 32 16 32Z"
                                            fill="#aa25d3"
                                        />
                                        <path
                                            fillRule="evenodd"
                                            clipRule="evenodd"
                                            d="M22.5 16.5C22.5 19.8137 19.8137 22.5 16.5 22.5C15.3839 22.5 14.3493 22.1921 13.4693 21.6549L10.5 22.5L11.3451 19.5307C10.8079 18.6507 10.5 17.6161 10.5 16.5C10.5 13.1863 13.1863 10.5 16.5 10.5C19.8137 10.5 22.5 13.1863 22.5 16.5ZM16.5 21C19.0376 21 21 19.0376 21 16.5C21 13.9624 19.0376 12 16.5 12C13.9624 12 12 13.9624 12 16.5C12 17.4021 12.2544 18.2495 12.6934 18.9739L12.8226 19.1775L12.3459 20.6541L13.8225 20.1774L14.0261 20.3066C14.7505 20.7456 15.5979 21 16.5 21Z"
                                            fill="white"
                                        />
                                    </svg>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
