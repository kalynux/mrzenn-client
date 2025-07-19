'use client';

import { useLanguage } from '../../language-provider';
import { DeliveryAgent } from '../../services/types/products';
import styles from './delivery-info.module.css';

interface DeliveryInfoProps {
    deliveryMethods: Array<'pickup' | 'home_delivery'>;
    pickupAddress?: string;
    deliveryAgentId?: DeliveryAgent | string;
    paymentOptions: Array<'mobile_payment' | 'cash_payment'>;
}

export default function DeliveryInfo({
    deliveryMethods,
    paymentOptions,
    deliveryAgentId,
    pickupAddress,
}: DeliveryInfoProps) {
    const { t } = useLanguage();
    return (
        <div className={styles.deliveryInfo}>
            <div className={styles.deliveryMethods}>
                <h4 className={styles.subSectionTitle}>{t('delivery_methods_title')}</h4>
                <div className={styles.methodsGrid}>
                    {deliveryMethods.includes('pickup') && (
                        <div className={styles.method}>
                            <div className={styles.methodIcon}>
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        d="M5 8h14M5 8a2 2 0 100-4 2 2 0 000 4zm0 0v13a1 1 0 001 1h12a1 1 0 001-1V8M5 8h14M19 8a2 2 0 100-4 2 2 0 000 4z"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            </div>
                            <div className={styles.methodDetails}>
                                <h5 className={styles.methodTitle}>{t('pickup_method')}</h5>
                                {pickupAddress && (
                                    <p className={styles.methodDescription}>{pickupAddress}</p>
                                )}
                            </div>
                        </div>
                    )}

                    {deliveryMethods.includes('home_delivery') && (
                        <div className={styles.method}>
                            <div className={styles.methodIcon}>
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        d="M16 16v1a2 2 0 01-2 2H3a2 2 0 01-2-2v-7a2 2 0 012-2h2m3-4H9a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-1m-1 4l-3 3m0 0l-3-3m3 3V3"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            </div>
                            <div className={styles.methodDetails}>
                                <h5 className={styles.methodTitle}>{t('home_delivery_method')}</h5>
                                {deliveryAgentId && typeof deliveryAgentId !== 'string' && (
                                    <div className={styles.agentInfo}>
                                        <p className={styles.agentName}>
                                            {t('by')}: {deliveryAgentId.shopName || deliveryAgentId.name}
                                        </p>
                                        <a
                                            href={`https://wa.me/${deliveryAgentId.whatsapp.replace(
                                                '+',
                                                ''
                                            )}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={styles.whatsappButton}
                                        >
                                            <svg
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                xmlns="http://www.w3.org/2000/svg"
                                            >
                                                <path
                                                    fillRule="evenodd"
                                                    clipRule="evenodd"
                                                    d="M20.5 3.5C18.2 1.2 15.2 0 12 0C5.4 0 0 5.4 0 12c0 2.1 0.6 4.2 1.6 6L0 24l6.2-1.6c1.8 1 3.8 1.5 5.8 1.5 6.6 0 12-5.4 12-12 0-3.2-1.2-6.2-3.5-8.5zM12 22c-1.8 0-3.5-0.5-5-1.3l-0.4-0.2-3.6 0.9 0.9-3.5-0.2-0.4C2.5 15.5 2 13.8 2 12c0-5.5 4.5-10 10-10s10 4.5 10 10-4.5 10-10 10zm5.5-7.4c-0.3-0.1-1.8-0.9-2-1s-0.5-0.1-0.7 0.1c-0.2 0.3-0.7 1-0.9 1.2-0.2 0.2-0.3 0.2-0.6 0.1-1.6-0.8-2.7-1.4-3.8-3.2-0.3-0.5 0.3-0.5 0.8-1.5 0.1-0.2 0-0.4-0.1-0.5s-0.7-1.6-0.9-2.2c-0.2-0.6-0.5-0.5-0.7-0.5-0.2 0-0.4 0-0.6 0s-0.5 0.1-0.8 0.3c-0.3 0.3-1.1 1.1-1.1 2.6s1.1 3 1.3 3.2c0.2 0.2 2.5 3.9 6.2 5.3 2.3 0.9 3.2 0.8 3.8 0.7 0.6-0.1 1.8-0.7 2-1.4 0.2-0.7 0.2-1.3 0.1-1.4-0.1-0.2-0.3-0.3-0.6-0.4z"
                                                    fill="currentColor"
                                                />
                                            </svg>
                                            {t('contact_whatsapp')}
                                        </a>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <div className={styles.paymentOptions}>
                <h4 className={styles.subSectionTitle}>{t('payment_options_title')}</h4>
                <div className={styles.optionsGrid}>
                    {paymentOptions.includes('cash_payment') && (
                        <div className={styles.option}>
                            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path
                                    d="M12 1v22M17 5H9.5a3.5 3.5 0 100 7h5a3.5 3.5 0 110 7H6"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                            <span>{t('cash_payment')}</span>
                        </div>
                    )}

                    {/* {paymentOptions.bank_transfer && (
            <div className={styles.option}>
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M3 10h18M7 15h1m4 0h1m4 0h1M5 21h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Bank Transfer</span>
            </div>
          )} */}

                    {paymentOptions.includes('mobile_payment') && (
                        <div className={styles.option}>
                            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path
                                    d="M17 2h-4a2 2 0 00-2 2v16a2 2 0 002 2h4a2 2 0 002-2V4a2 2 0 00-2-2z"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                                <path
                                    d="M7 4v2a2 2 0 01-2 2H4a2 2 0 01-2-2V4a2 2 0 012-2h1a2 2 0 012 2zm0 12v2a2 2 0 01-2 2H4a2 2 0 01-2-2v-2a2 2 0 012-2h1a2 2 0 012 2z"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                            <span>{t('mobile_money')}</span>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
