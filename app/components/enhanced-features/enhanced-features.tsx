'use client';

import { appInfo } from '@/app/data/appInfo';
import { useLanguage } from '../language-provider';
import styles from './enhanced-features.module.css';
import Image from 'next/image';

export default function EnhancedFeatures() {
    const { t } = useLanguage();

    return (
        <section id="enhanced-features" className={styles.enhancedFeatures}>
            <div className="container">
                <h2 className={styles.title}>{t('enhanced_title')}</h2>
                <div className={styles.content}>
                    <div className={styles.featuresList}>
                        <div className={styles.feature}>
                            <div className={styles.featureNumber}>1</div>
                            <div className={styles.featureContent}>
                                <h3 className={styles.featureTitle}>
                                    {t('enhanced_feature1_title')}
                                </h3>
                                <p className={styles.featureDescription}>
                                    {t('enhanced_feature1_description')}
                                </p>
                                {/* <ul className={styles.featureBullets}>
                                    <li>{t('enhanced_feature1_bullet1')}</li>
                                    <li>{t('enhanced_feature1_bullet2')}</li>
                                </ul> */}
                            </div>
                        </div>

                        <div className={styles.feature}>
                            <div className={styles.featureNumber}>2</div>
                            <div className={styles.featureContent}>
                                <h3 className={styles.featureTitle}>
                                    {t('enhanced_feature2_title')}
                                </h3>
                                <p className={styles.featureDescription}>
                                    {t('enhanced_feature2_description')}
                                </p>
                                {/* <ul className={styles.featureBullets}>
                                    <li>{t('enhanced_feature2_bullet1')}</li>
                                    <li>{t('enhanced_feature2_bullet2')}</li>
                                </ul> */}
                            </div>
                        </div>

                        <div className={styles.feature}>
                            <div className={styles.featureNumber}>3</div>
                            <div className={styles.featureContent}>
                                <h3 className={styles.featureTitle}>
                                    {t('enhanced_feature3_title')}
                                </h3>
                                <p className={styles.featureDescription}>
                                    {t('enhanced_feature3_description')}
                                </p>
                                {/* <ul className={styles.featureBullets}>
                                    <li>{t('enhanced_feature3_bullet1')}</li>
                                    <li>{t('enhanced_feature3_bullet2')}</li>
                                </ul> */}
                            </div>
                        </div>
                    </div>

                    <div className={styles.feature}>
                        <div className={styles.whatsappChat}>
                            <div className={styles.chatHeader}>
                                {/* <div className={styles.chatAvatar}></div> */}
                                <Image
                                    src={appInfo.logo || '/placeholder.svg'}
                                    alt={appInfo.title}
                                    className={styles.chatAvatar}
                                    width={45}
                                    height={45}
                                />
                                <div className={styles.chatInfo}>
                                    <div className={styles.chatName}>{appInfo.name}</div>
                                    <div className={styles.chatStatus}>{t('online')}</div>
                                </div>
                            </div>
                            <div className={styles.chatMessages}>
                                <div className={styles.messageReceived}>
                                    {t('message_received_1')}
                                </div>
                                <div className={styles.messageSent}>
                                    <i>{t('message_sent_1_ai_gen')}</i>
                                    <div
                                        dangerouslySetInnerHTML={{
                                            __html: t('message_sent_1_body_1') || '',
                                        }}
                                    />
                                    <div
                                        dangerouslySetInnerHTML={{
                                            __html: t('message_sent_1_body_2') || '',
                                        }}
                                    />
                                    <i>{t('message_sent_1_footer')}</i>
                                </div>
                                <div className={styles.messageReceived}>
                                    {t('message_received_2')}
                                </div>
                                <div className={styles.messageSent}>
                                    <div>{t('message_sent_2_header')}</div>
                                    <div
                                        dangerouslySetInnerHTML={{
                                            __html: t('message_sent_2_body') || '',
                                        }}
                                    />
                                    <button
                                        style={{
                                            width: '100%',
                                            border: '1px solid white',
                                            background: 'transparent',
                                            color: 'white',
                                            marginTop: '5px',
                                            padding: '12px',
                                            fontSize: 'medium',
                                            borderRadius: '12px',
                                        }}
                                    >
                                        ↗️ {t('message_sent_2_button')}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
