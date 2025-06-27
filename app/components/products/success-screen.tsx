'use client';

import { useState } from 'react';
import styles from './success-screen.module.css';
import { appInfo } from '@/app/data/appInfo';
import { useLanguage } from '../language-provider';

interface SuccessScreenProps {
    productCode: string | undefined;
    productName: string;
    onViewDetails: () => void;
}

export default function SuccessScreen({
    productCode,
    productName,
    onViewDetails,
}: SuccessScreenProps) {
     const { t } = useLanguage();
    const [isCopied, setIsCopied] = useState(false);

    // Handle copy to clipboard
    const handleCopyCode = () => {
        if (productCode) {
            navigator.clipboard.writeText(productCode);
            setIsCopied(true);
            setTimeout(() => setIsCopied(false), 5000);
        }
    };

    // Generate WhatsApp share link
    const copyWhatsAppLink = () => {
        const text = `@product:${productCode}`;
        const link = `https://wa.me/${appInfo.botTel}?text=${encodeURIComponent(text)}`;
        navigator.clipboard.writeText(link);
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 5000);
    };

    // Format WhatsApp text for display
    // const formatWhatsAppText = (text: string) => {
    //     if (!text) return '';

    //     // Replace WhatsApp formatting with HTML
    //     let formattedText = text
    //         // Bold
    //         .replace(/\*(.*?)\*/g, '<strong>$1</strong>')
    //         // Italic
    //         .replace(/_(.*?)_/g, '<em>$1</em>')
    //         // Strikethrough
    //         .replace(/~(.*?)~/g, '<del>$1</del>')
    //         // Monospace
    //         .replace(/```(.*?)```/g, '<code>$1</code>')
    //         // Bullet lists
    //         .replace(/^• (.*)$/gm, '<li>$1</li>')
    //         // Numbered lists
    //         .replace(/^\d+\. (.*)$/gm, '<li>$1</li>');

    //     // Wrap lists in <ul> or <ol>
    //     if (formattedText.includes('<li>')) {
    //         formattedText = formattedText.replace(/<li>.*?<\/li>/g, (match) => {
    //             if (text.match(/^\d+\. /m)) {
    //                 return `<ol>${match}</ol>`;
    //             }
    //             return `<ul>${match}</ul>`;
    //         });
    //     }

    //     // Replace newlines with <br>
    //     formattedText = formattedText.replace(/\n/g, '<br>');

    //     return formattedText;
    // };

  return (
    <div className={styles.successContainer}>
        <div className={styles.successCard}>
            <div className={styles.successIcon}>
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                        d="M22 11.08V12a10 10 0 11-5.93-9.14"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <path
                        d="M22 4L12 14.01l-3-3"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            </div>
            <h2 className={styles.successTitle}>{t('products.success-screen.title')}</h2>
            <p className={styles.successMessage}>
                {t('products.success-screen.message')} <strong>{productName}</strong> {t('products.success-screen.added-product')}
            </p>

               <p className={styles.successMessage}>
                    Your product <strong>{productName}</strong> has been added to your inventory.
                </p>

            <div className={styles.productCodeContainer}>
                <div className={styles.productCodeLabel}>
                    {t('products.success-screen.product-code-label')}
                </div>
                <div className={styles.productCode} onClick={handleCopyCode}>
                    {productCode}
                    <span className={styles.copyIcon}>
                        {isCopied ? (
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M20 6L9 17l-5-5"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        ) : (
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        )}
                    </span>
                </div>
                <div className={styles.copyTooltip}>
                    {isCopied ? t('products.success-screen.copied') : t('products.success-screen.copy-tooltip')}
                </div>
            </div>

            <div className={styles.actionButtons}>
                <button onClick={copyWhatsAppLink} className={styles.whatsappButton}>
                    {isCopied ? (
                        '✓ Copied!'
                    ) : (
                        <>
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M17.498 14.382c-.301-.15-1.767-.867-2.04-.966-.273-.101-.473-.15-.673.15-.197.295-.771.964-.944 1.162-.175.195-.349.21-.646.075-.3-.15-1.263-.465-2.403-1.485-.888-.795-1.484-1.77-1.66-2.07-.174-.3-.019-.465.13-.615.136-.135.301-.345.451-.523.146-.181.194-.301.297-.496.1-.21.049-.375-.025-.524-.075-.15-.672-1.62-.922-2.206-.24-.584-.487-.51-.672-.51-.172-.015-.371-.015-.571-.015-.2 0-.523.074-.797.359-.273.3-1.045 1.02-1.045 2.475s1.07 2.865 1.219 3.075c.149.195 2.105 3.195 5.1 4.485.714.3 1.27.48 1.704.629.714.227 1.365.195 1.88.121.574-.091 1.767-.721 2.016-1.426.255-.705.255-1.29.18-1.425-.074-.135-.27-.21-.57-.345m-5.446 7.443h-.016c-1.77 0-3.524-.48-5.055-1.38l-.36-.214-3.75.975 1.005-3.645-.239-.375c-.99-1.576-1.516-3.391-1.516-5.26 0-5.445 4.455-9.885 9.942-9.885 2.654 0 5.145 1.035 7.021 2.91 1.875 1.859 2.909 4.35 2.909 6.99-.004 5.444-4.46 9.885-9.935 9.885M20.52 3.449C18.24 1.245 15.24 0 12.045 0 5.463 0 .104 5.334.101 11.893c0 2.096.549 4.14 1.595 5.945L0 24l6.335-1.652c1.746.943 3.71 1.444 5.71 1.447h.006c6.585 0 11.946-5.336 11.949-11.896 0-3.176-1.24-6.165-3.495-8.411"
                                    fill="currentColor"
                                />
                            </svg>
                            {t('products.success-screen.copy-whatsapp-link')}
                        </>
                    )}
                </button>
                <button className={styles.viewDetailsButton} onClick={onViewDetails}>
                    {t('products.success-screen.view-details')}
                </button>
            </div>

            <div className={styles.nextSteps}>
                <h3 className={styles.nextStepsTitle}>{t('products.success-screen.next-steps')}</h3>
                <ul className={styles.nextStepsList}>
                    <li>{t('products.success-screen.next-steps.share')}</li>
                    <li>{t('products.success-screen.next-steps.add-images')}</li>
                    <li>{t('products.success-screen.next-steps.create-products')}</li>
                </ul>
            </div>
        </div>
    </div>
);

}
