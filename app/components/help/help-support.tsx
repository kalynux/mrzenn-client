'use client';

import { useState } from 'react';
import CommandDisplay from './command-display';
import RequestForm from './request-form';
import styles from './help-support.module.css';
import ContactCard from '../contacts/contact-card';
import { appInfo } from '@/app/data/appInfo';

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
        description: 'Specifies a product using its unique code. (case-insensitive)',
        example: '@product: FOOD-AB2',
        validation: 'Where "X" are letters and "N" is a number',
    },
    address: {
        pattern: '@address: [Text]',
        description: 'Provides an address (1-30 characters).',
        example: '@address: 123 Main St, City',
        validation: 'Alphanumeric with basic punctuation (1-30 chars)',
    },
    name: {
        pattern: '@name: [Text]',
        description: 'Specifies a name (1-30 characters).',
        example: '@name: John Smith',
        validation: 'Letters and spaces only (1-30 chars)',
    },
    telephone: {
        pattern: '@tel: [Number]',
        description: 'Provides a phone number in international format.',
        example: '@tel: +1234567890',
        validation: 'Must include the country code',
    },
    language: {
        pattern: '@lang[: en|fr] (optional)',
        description: 'Sets language preference.',
        example: '@lang or @lang:fr',
        validation: "Only 'en' or 'fr' if provided",
    },
    interested: {
        pattern: '@interested[: ProductCode]',
        description:
            'Indicates interest in a product (optionally specifies which product by code).',
        example: '@interested or @interested: FASHION-AX4',
        validation: 'Same as product code if provided',
    },
    homeDelivery: {
        pattern: '@home_delivery[: ProductCode]',
        description: 'Specifies home delivery preference with optional product.',
        example: '@home_delivery or @home_delivery: FASHION-AX4',
        validation: 'Same as product code if provided',
    },
    pickup: {
        pattern: '@pickup[: ProductCode]',
        description: 'Specifies pickup preference with optional product.',
        example: '@pickup or @pickup: FASHION-AX4',
        validation: 'Same as product code if provided',
    },
    moreOptions: {
        pattern: '@more_options[: ProductCode]',
        description: 'Navigation command with optional product context.',
        example: '@more_options or @more_options: FOOD-AB1',
        validation: 'Same as product code if provided',
    },
    gallery: {
        pattern: '@gallery[: ProductCode]',
        description: 'Navigation command to view product gallery with optional product context.',
        example: '@gallery or @gallery: FOOD-AB1',
        validation: 'Same as product code if provided',
    },
    faq: {
        pattern: '@faq[: ProductCode]',
        description: 'Navigation command to view FAQs with optional product context.',
        example: '@faq or @faq: FOOD-AB1',
        validation: 'Same as product code if provided',
    },
    vendorContact: {
        pattern: '@vendor_contact[: ProductCode]',
        description: 'Navigation command to contact vendor with optional product context.',
        example: '@vendor_contact or @vendor_contact: FOOD-AB1',
        validation: 'Same as product code if provided',
    },
    moreFromVendor: {
        pattern: '@more_from_vendor[: ProductCode]',
        description:
            'Navigation command to view more products from vendor with optional product context.',
        example: '@more_from_vendor or @more_from_vendor: FOOD-AB1',
        validation: 'Same as product code if provided',
    },
    help: {
        pattern: '@help',
        description: 'Displays help information.',
        example: '@help',
        note: 'Never accepts additional content',
    },
};

// Group commands by category
const commandCategories = {
    'Basic Commands': ['product', 'language', 'help'],
    'Product Options': [
        'interested',
        'moreOptions',
        'gallery',
        'faq',
        'vendorContact',
        'moreFromVendor',
    ],
    'Delivery Options': ['homeDelivery', 'pickup'],
    // 'Navigation Commands': [],
};

export default function HelpSupport() {
    const [activeCategory, setActiveCategory] = useState<string>('Basic Commands');

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h1>Help & Support</h1>
                <p>Learn how to interact with our bot using the commands below.</p>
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
                                {category}
                            </button>
                        ))}
                    </div>

                    <div className={styles.commandsList}>
                        <h2>{activeCategory}</h2>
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
                    <h3>Contact Us</h3>
                    {/* <RequestForm commands={commands} /> */}
                    <div className={styles.gridSection}>
                        <ContactCard type="email" value={appInfo.supportEmails[0]} />
                        <ContactCard type="whatsapp" value={appInfo.whatsappSupportNumbers[0]} />
                        <ContactCard
                            type="hours"
                            value="Mon-Fri: 9:00 AM - 6:00 PM"
                            clickable={false}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
