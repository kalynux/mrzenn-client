'use client';

import { useState } from 'react';
import CommandDisplay from './command-display';
import RequestForm from './request-form';
import styles from './help-support.module.css';
import ContactCard from '../contacts/contact-card';
import { appInfo } from '@/app/data/appInfo';
import { useLanguage } from '../language-provider';

// Define the command data structure
interface CommandExample {
    pattern: string;
    description: string;
    example: string;
    validation?: string;
    note?: string;
}

// Command data
const commands: Record<string, CommandExample> = {
    product: {
        pattern: '@product: {category}-XXN',
        description: 'product_description',
        example: '@product: FOOD-AB2',
        validation: 'product_validation',
    },
    address: {
        pattern: '@address: [Text]',
        description: 'address_description',
        example: '@address: 123 Main St, City',
        validation: 'address_validation',
    },
    name: {
        pattern: '@name: [Text]',
        description: 'name_description',
        example: '@name: John Smith',
        validation: 'name_validation',
    },
    telephone: {
        pattern: '@tel: [Number]',
        description: 'telephone_description',
        example: '@tel: +1234567890',
        validation: 'telephone_validation',
    },
    language: {
        pattern: '@lang[: en|fr] (optional)',
        description: 'language_description',
        example: '@lang | @lang:fr',
        validation: 'language_validation',
    },
    interested: {
        pattern: '@interested[: ProductCode]',
        description: 'interested_description',
        example: '@interested | @interested: FASHION-AX4',
        validation: 'interested_validation',
    },
    homeDelivery: {
        pattern: '@home_delivery[: ProductCode]',
        description: 'homeDelivery_description',
        example: '@home_delivery | @home_delivery: FASHION-AX4',
        validation: 'homeDelivery_validation',
    },
    pickup: {
        pattern: '@pickup[: ProductCode]',
        description: 'pickup_description',
        example: '@pickup | @pickup: FASHION-AX4',
        validation: 'pickup_validation',
    },
    moreOptions: {
        pattern: '@more_options[: ProductCode]',
        description: 'moreOptions_description',
        example: '@more_options | @more_options: FOOD-AB1',
        validation: 'moreOptions_validation',
    },
    gallery: {
        pattern: '@gallery[: ProductCode]',
        description: 'gallery_description',
        example: '@gallery | @gallery: FOOD-AB1',
        validation: 'gallery_validation',
    },
    faq: {
        pattern: '@faq[: ProductCode]',
        description: 'faq_description',
        example: '@faq | @faq: FOOD-AB1',
        validation: 'faq_validation',
    },
    vendorContact: {
        pattern: '@vendor_contact[: ProductCode]',
        description: 'vendorContact_description',
        example: '@vendor_contact | @vendor_contact: FOOD-AB1',
        validation: 'vendorContact_validation',
    },
    moreFromVendor: {
        pattern: '@more_from_vendor[: ProductCode]',
        description: 'moreFromVendor_description',
        example: '@more_from_vendor | @more_from_vendor: FOOD-AB1',
        validation: 'moreFromVendor_validation',
    },
    help: {
        pattern: '@help',
        description: 'help_description',
        example: '@help',
        note: 'help_note',
    },
};

// Group commands by category
const commandCategories = {
    basic_commands: ['product', 'language', 'help'],
    product_options: [
        'interested',
        'moreOptions',
        'gallery',
        'faq',
        'vendorContact',
        'moreFromVendor',
    ],
    delivery_options: ['homeDelivery', 'pickup'],
};

export default function HelpSupport() {
    const { t } = useLanguage();
    const [activeCategory, setActiveCategory] = useState<string>('basic_commands');

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h1>{t('help_support_title')}</h1>
                <p>{t('bot_interaction_guide')}</p>
            </div>

            <div className={styles.content}>
                <div className={styles.commandsSection}>
                    <div className={styles.categoryTabs}>
                        {Object.keys(commandCategories).map((category) => (
                            <button
                                key={category}
                                className={`${styles.categoryTab} ${
                                    activeCategory === category ? styles.activeTab : ''
                                }`}
                                onClick={() => setActiveCategory(category)}
                            >
                                {t(category)}
                            </button>
                        ))}
                    </div>

                    <div className={styles.commandsList}>
                        <h2>{t(activeCategory)}</h2>
                        {commandCategories[activeCategory as keyof typeof commandCategories].map(
                            (commandKey) => (
                                <CommandDisplay
                                    key={commandKey}
                                    name={commandKey}
                                    command={commands[commandKey]}
                                />
                            )
                        )}
                    </div>
                </div>

                <div className={styles.contactSection}>
                    <h3>{t('contact_us')}</h3>
                    {/* <RequestForm commands={commands} /> */}
                    <div className={styles.gridSection}>
                        <ContactCard type="email" value={appInfo.supportEmails[0]} />
                        <ContactCard type="whatsapp" value={appInfo.whatsappSupportNumbers[0]} />
                        <ContactCard type="hours" value={t('openHours')} clickable={false} />
                    </div>
                </div>
            </div>
        </div>
    );
}
