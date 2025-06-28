'use client';

import { useLanguage } from '../language-provider';
import styles from './features.module.css';

export default function Features() {
    const { t } = useLanguage();

    return (
        <section id="features" className={`section ${styles.features}`}>
            <div className="container">
                <h2 className={styles.featuresTitle}>{t('features_title')}</h2>
                <div className={styles.featuresSubTitle}>{t('features_description')}</div>
                <div className={styles.featureCards}>
                    <div className={styles.featureCard}>
                        <div className={styles.featureIcon}>
                            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path
                                    d="M21 14L18 11L15 14M21 19L18 16L15 19"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                                <path
                                    d="M10 9H4M7 4V14"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                />
                            </svg>
                        </div>
                        <h3>{t('features_card1_title')}</h3>
                        <p>{t('features_card1_description')}</p>
                    </div>

                    <div className={styles.featureCard}>
                        <div className={styles.featureIcon}>
                            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <circle
                                    cx="12"
                                    cy="12"
                                    r="10"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                />
                                <path
                                    d="M12 6V12L16 14"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </div>
                        <h3>{t('features_card2_title')}</h3>
                        <p>{t('features_card2_description')}</p>
                    </div>

                    <div className={styles.featureCard}>
                        <div className={styles.featureIcon}>
                            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path
                                    d="M9 12H15M9 16H15M17 21H7C5.89543 21 5 20.1046 5 19V5C5 3.89543 5.89543 3 7 3H12.5858C12.851 3 13.1054 3.10536 13.2929 3.29289L18.7071 8.70711C18.8946 8.89464 19 9.149 19 9.41421V19C19 20.1046 18.1046 21 17 21Z"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </div>
                        <h3>{t('features_card3_title')}</h3>
                        <p>{t('features_card3_description')}</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
