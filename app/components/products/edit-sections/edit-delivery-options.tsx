'use client';

import { useState } from 'react';
import DeliveryAgentModal from '../delivery-agent-modal';
import styles from './edit-sections.module.css';
import { UpdateProductFormDataType, UpdateProductType } from '../../services/types/products';
import { useLanguage } from '../../language-provider';

interface EditDeliveryOptionsProps {
    formData: UpdateProductFormDataType;
    onChange: (field: keyof UpdateProductFormDataType, value: any) => void;
    errors: Record<string, string>;
}

export default function EditDeliveryOptions({
    
    formData,
    onChange,
    errors,
}: EditDeliveryOptionsProps) {
     const { t } = useLanguage();
    // Handle delivery method selection
    const handleDeliveryMethodChange = (method: string) => {
        const currentMethods = [...(formData.deliveryMethods || [])];
        const index = currentMethods.indexOf(method);

        if (index === -1) {
            // Add the method if it's not already selected
            onChange('deliveryMethods', [...currentMethods, method]);
        } else {
            // Remove the method if it's already selected
            currentMethods.splice(index, 1);
            onChange('deliveryMethods', currentMethods);
        }
    };

    return (
    <div className={styles.formSection}>
        <h2 className={styles.sectionTitle}>{t('edit-sections.delivery_and_payment_options')}</h2>

        <div className={styles.formGroup}>
            <label className={styles.label}>
                {t('edit-sections.delivery_methods')} <span className={styles.required}>*</span>
            </label>
            <div
                className={`${styles.checkboxContainer} ${
                    errors['delivery.methods'] ? styles.inputError : ''
                }`}
            >
                <div className={styles.checkboxGroup}>
                    <input
                        type="checkbox"
                        id="pickup"
                        checked={(formData.deliveryMethods || []).includes('pickup')}
                        onChange={() => handleDeliveryMethodChange('pickup')}
                        className={styles.checkbox}
                    />
                    <label htmlFor="pickup" className={styles.checkboxLabel}>
                        {t('edit-sections.pickup')}
                    </label>
                </div>
                <div className={styles.checkboxGroup}>
                    <input
                        type="checkbox"
                        id="home_delivery"
                        checked={(formData.deliveryMethods || []).includes('home_delivery')}
                        onChange={() => handleDeliveryMethodChange('home_delivery')}
                        className={styles.checkbox}
                    />
                    <label htmlFor="home_delivery" className={styles.checkboxLabel}>
                        {t('edit-sections.home_delivery')}
                    </label>
                </div>
            </div>
            {errors['delivery.methods'] && (
                <span className={styles.errorText}>{errors['delivery.methods']}</span>
            )}
            <p className={styles.helpText}>{t('edit-sections.select_at_least_one_method')}</p>
        </div>

        <div className={styles.formGroup}>
            <label className={styles.label}>{t('edit-sections.payment_options')}</label>
            <div className={styles.checkboxContainer}>
                <div className={styles.checkboxGroup}>
                    <input
                        type="checkbox"
                        id="cashPayment"
                        checked={(formData.paymentOptions || []).includes('cash_payment')}
                        className={styles.checkbox}
                        disabled
                    />
                    <label htmlFor="cashPayment" className={styles.checkboxLabel}>
                        {t('edit-sections.cash_payment')}
                    </label>
                </div>
            </div>
            <p className={styles.helpText}>{t('edit-sections.payment_methods_unavailable')}</p>
        </div>
    </div>
);

}
