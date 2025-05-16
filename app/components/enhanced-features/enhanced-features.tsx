'use client';

import { useLanguage } from '../language-provider';
import styles from './enhanced-features.module.css';

export default function EnhancedFeatures() {
    const { t } = useLanguage();

    return (
        <section id="enhanced-features" className={styles.enhancedFeatures}>
            <div className="container">
                <div className={styles.content}>
                    <div className={styles.featuresList}>
                        <h2 className={styles.title}>{t('enhanced.title')}</h2>

                        <div className={styles.feature}>
                            <div className={styles.featureNumber}>1</div>
                            <div className={styles.featureContent}>
                                <h3 className={styles.featureTitle}>
                                    {t('enhanced.feature1.title')}
                                </h3>
                                <p className={styles.featureDescription}>
                                    {t('enhanced.feature1.description')}
                                </p>
                                <ul className={styles.featureBullets}>
                                    <li>{t('enhanced.feature1.bullet1')}</li>
                                    <li>{t('enhanced.feature1.bullet2')}</li>
                                </ul>
                            </div>
                        </div>

                        <div className={styles.feature}>
                            <div className={styles.featureNumber}>2</div>
                            <div className={styles.featureContent}>
                                <h3 className={styles.featureTitle}>
                                    {t('enhanced.feature2.title')}
                                </h3>
                                <p className={styles.featureDescription}>
                                    {t('enhanced.feature2.description')}
                                </p>
                                <ul className={styles.featureBullets}>
                                    <li>{t('enhanced.feature2.bullet1')}</li>
                                    <li>{t('enhanced.feature2.bullet2')}</li>
                                </ul>
                            </div>
                        </div>

                        <div className={styles.feature}>
                            <div className={styles.featureNumber}>3</div>
                            <div className={styles.featureContent}>
                                <h3 className={styles.featureTitle}>
                                    {t('enhanced.feature3.title')}
                                </h3>
                                <p className={styles.featureDescription}>
                                    {t('enhanced.feature3.description')}
                                </p>
                                <ul className={styles.featureBullets}>
                                    <li>{t('enhanced.feature3.bullet1')}</li>
                                    <li>{t('enhanced.feature3.bullet2')}</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* <div className={styles.imageContainer}>
            <div className={styles.botImage}>
              <div className={styles.botImageInner}>
                <div className={styles.botHead}>
                  <div className={styles.botFace}>
                    <div className={styles.botEyes}></div>
                    <div className={styles.botSmile}></div>
                  </div>
                  <div className={styles.botHeadphone}></div>
                </div>
                <div className={styles.botBody}>
                  <div className={styles.botBadge}></div>
                </div>
                <div className={styles.botArm}></div>
              </div>
            </div>
            <div className={styles.whatsappBubble}>
              <svg viewBox="0 0 24 24" className={styles.whatsappIcon}>
                <path
                  fill="currentColor"
                  d="M17.498 14.382c-.301-.15-1.767-.867-2.04-.966-.273-.101-.473-.15-.673.15-.197.295-.771.964-.944 1.162-.175.195-.349.21-.646.075-.3-.15-1.263-.465-2.403-1.485-.888-.795-1.484-1.77-1.66-2.07-.174-.3-.019-.465.13-.615.136-.135.301-.345.451-.523.146-.181.194-.301.297-.496.1-.21.049-.375-.025-.524-.075-.15-.672-1.62-.922-2.206-.24-.584-.487-.51-.672-.51-.172-.015-.371-.015-.571-.015-.2 0-.523.074-.797.359-.273.3-1.045 1.02-1.045 2.475s1.07 2.865 1.219 3.075c.149.195 2.105 3.195 5.1 4.485.714.3 1.27.48 1.704.629.714.227 1.365.195 1.88.121.574-.091 1.767-.721 2.016-1.426.255-.705.255-1.29.18-1.425-.074-.135-.27-.21-.57-.345m-5.446 7.443h-.016c-1.77 0-3.524-.48-5.055-1.38l-.36-.214-3.75.975 1.005-3.645-.239-.375c-.99-1.576-1.516-3.391-1.516-5.26 0-5.445 4.455-9.885 9.942-9.885 2.654 0 5.145 1.035 7.021 2.91 1.875 1.859 2.909 4.35 2.909 6.99-.004 5.444-4.46 9.885-9.935 9.885M20.52 3.449C18.24 1.245 15.24 0 12.045 0 5.463 0 .104 5.334.101 11.893c0 2.096.549 4.14 1.595 5.945L0 24l6.335-1.652c1.746.943 3.71 1.444 5.71 1.447h.006c6.585 0 11.946-5.336 11.949-11.896 0-3.176-1.24-6.165-3.495-8.411"
                />
              </svg>
              <span>{t("enhanced.whatsappBubble")}</span>
            </div>
          </div> */}

                    <div className={styles.feature}>
                        {/* <div className={styles.featureNumber}>2</div>
              <div className={styles.featureContent}>
                <h3 className={styles.featureTitle}>{t("enhanced.feature2.title")}</h3>
                <p className={styles.featureDescription}>{t("enhanced.feature2.description")}</p>
                <ul className={styles.featureBullets}>
                  <li>{t("enhanced.feature2.bullet1")}</li>
                  <li>{t("enhanced.feature2.bullet2")}</li>
                </ul> */}
                        <div className={styles.faqPreview}>
                            <div className={styles.whatsappChat}>
                                <div className={styles.chatHeader}>
                                    <div className={styles.chatAvatar}></div>
                                    <div className={styles.chatInfo}>
                                        <div className={styles.chatName}>MrZenn Bot</div>
                                        <div className={styles.chatStatus}>Online</div>
                                    </div>
                                </div>
                                <div className={styles.chatMessages}>
                                    <div className={styles.messageReceived}>
                                        How much does shipping cost?
                                    </div>
                                    <div className={styles.messageSent}>
                                        Shipping is free for orders over $50. For orders under $50,
                                        shipping costs $5.99.
                                    </div>
                                    <div className={styles.messageReceived}>
                                        What&apos;s your return policy?
                                    </div>
                                    <div className={styles.messageSent}>
                                        We offer a 30-day return policy for all unused items in
                                        original packaging.
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
