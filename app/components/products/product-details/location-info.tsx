'use client';

import { cameroonRegionSpeudo } from '../../constants/countries.constant';
import { useLanguage } from '../../language-provider';
import styles from './location-info.module.css';

interface LocationInfoProps {
    country: string;
    regions: string[];
}

export default function LocationInfo({ country, regions }: LocationInfoProps) {
    const { t, language } = useLanguage();
    return (
        <div className={styles.locationInfo}>
            <div className={styles.country}>
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                        d="M12 22s-8-4.5-8-11.8A8 8 0 0112 2a8 8 0 018 8.2c0 7.3-8 11.8-8 11.8z"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <circle
                        cx="12"
                        cy="10"
                        r="3"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
                <span>{country}</span>
            </div>

            <div className={styles.regions}>
                <h4 className={styles.regionsTitle}>{t('available_in')}</h4>
                <div className={styles.regionTags}>
                    {regions.map((region, index) => (
                        <span key={index} className={styles.regionTag}>
                            {cameroonRegionSpeudo[region as keyof typeof cameroonRegionSpeudo]
                                ? cameroonRegionSpeudo[region as keyof typeof cameroonRegionSpeudo][
                                      language
                                  ]
                                : region}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
}
