'use client';

import { useState } from 'react';
import CommandDisplay from './command-display';
import RequestForm from './request-form';
import styles from './help-support.module.css';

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
        pattern: '@product: P-XXX-NNN-XN-000 (case-insensitive)',
        description: 'Specifies a product using its unique code.',
        example: '@product: P-ABC-123-A1-000',
        validation: 'Where "X" are letters and "N" are number',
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
        description: 'Indicates interest in a product (optionally specifies which).',
        example: '@interested or @interested: P-XYZ-456-B2-000',
        validation: 'Same as product code if provided',
    },
    homeDelivery: {
        pattern: '@home_delivery[: ProductCode]',
        description: 'Specifies home delivery preference with optional product.',
        example: '@home_delivery or @home_delivery: P-DEF-789-C3-000',
    },
    pickup: {
        pattern: '@pickup[: ProductCode]',
        description: 'Specifies pickup preference with optional product.',
        example: '@pickup or @pickup: P-DEF-789-C3-000',
    },
    moreOptions: {
        pattern: '@more_options[: ProductCode]',
        description: 'Navigation command with optional product context.',
        example: '@more_options: P-GHI-012-D4-000',
    },
    gallery: {
        pattern: '@gallery[: ProductCode]',
        description: 'Navigation command to view product gallery with optional product context.',
        example: '@gallery: P-GHI-012-D4-000',
    },
    faq: {
        pattern: '@faq[: ProductCode]',
        description: 'Navigation command to view FAQs with optional product context.',
        example: '@faq: P-GHI-012-D4-000',
    },
    vendorContact: {
        pattern: '@vendor_contact[: ProductCode]',
        description: 'Navigation command to contact vendor with optional product context.',
        example: '@vendor_contact: P-GHI-012-D4-000',
    },
    moreFromVendor: {
        pattern: '@more_from_vendor[: ProductCode]',
        description:
            'Navigation command to view more products from vendor with optional product context.',
        example: '@more_from_vendor: P-GHI-012-D4-000',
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
    'Basic Commands': ['product', 'address', 'name', 'telephone', 'language', 'help'],
    'Product Interest': ['interested'],
    'Delivery Options': ['homeDelivery', 'pickup'],
    'Navigation Commands': ['moreOptions', 'gallery', 'faq', 'vendorContact', 'moreFromVendor'],
};

export default function HelpSupport() {
    const [activeCategory, setActiveCategory] = useState<string>('Basic Commands');

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h1>Help & Support</h1>
                <p>
                    Learn how to interact with our bot using the commands below. You can also submit
                    your request directly from this page.
                </p>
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

                {/* <div className={styles.formSection}>
                    <RequestForm commands={commands} />
                </div> */}
            </div>
        </div>
    );
}
