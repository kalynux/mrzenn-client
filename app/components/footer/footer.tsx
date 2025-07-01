'use client';

import Link from 'next/link';
import { useLanguage } from '../language-provider';
import styles from './footer.module.css';
import { appInfo } from '@/app/data/appInfo';

export default function Footer() {
    const { t } = useLanguage();
    const currentYear = new Date().getFullYear();

    return (
        <footer className={styles.footer}>
            <div className="container">
                <div className={styles.footerGrid}>
                    <div className={styles.footerBrand}>
                        <div className={styles.footerLogo}>{appInfo.name}</div>
                        <p>{t('hero_subtitle_chat')}</p>
                        <div className={styles.socialIcons}>
                            <a
                                href={`https://wa.me/${appInfo.whatsappSupportNumbers[0]}`}
                                aria-label="Whatsapp"
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z" />
                                    <path d="M21 16v2a4 4 0 0 1-4 4h-5" />
                                </svg>
                            </a>
                            <a href={`mailto:${appInfo.supportEmails[0]}`} aria-label="Email">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
                                    <rect x="2" y="4" width="20" height="16" rx="2" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    <div className={styles.footerLinks}>
                        <h3>{t('quick_links')}</h3>
                        <ul>
                            <li>
                                <Link href="/#home">{t('nav_home')}</Link>
                            </li>
                            <li>
                                <Link href="/#features">{t('nav_features')}</Link>
                            </li>
                            <li>
                                <Link href="/#pricing">{t('nav_pricing')}</Link>
                            </li>
                            <li>
                                <Link href="/help">{t('nav_help')}</Link>
                            </li>
                        </ul>
                    </div>

                    {/* <div className={styles.footerLinks}>
            <h3>Resources</h3>
            <ul>
              <li>
                <Link href="#">Blog</Link>
              </li>
              <li>
                <Link href="#">Documentation</Link>
              </li>
              <li>
                <Link href="#">API</Link>
              </li>
              <li>
                <Link href="#">Support</Link>
              </li>
            </ul>
          </div> */}

                    <div className={styles.footerContact}>
                        <h3>{t('contact_us')}</h3>
                        <p>
                            {t('email')}:{' '}
                            <a
                                href={`mailto:${appInfo.supportEmails[0]}`}
                                rel="external nofollow noopener"
                                target="_blank"
                            >
                                mrzennbot@gmail.com
                            </a>
                        </p>
                        <p>
                            {t('whatsapp')}:{' '}
                            <a
                                href={`https://wa.me/${appInfo.whatsappSupportNumbers[0]}`}
                                rel="external nofollow noopener"
                                target="_blank"
                            >
                                +237 621 236 023
                            </a>
                        </p>
                    </div>
                </div>

                <div className={styles.footerBottom}>
                    <p>
                        &copy; {currentYear} {appInfo.name}. {t('footer_rights')}.
                    </p>
                </div>
            </div>
        </footer>
    );
}
