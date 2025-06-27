'use client';

import { useLanguage } from "../../language-provider";
import { UserPlanLimitType } from "../../services/types/plans";
import { ProductFormDataType } from "../../services/types/products";
import styles from '../add-product-form.module.css';

interface DeliverySectionProps {
    formData: ProductFormDataType;
    onChange: (field: keyof ProductFormDataType, value: any) => void;
    errors: Record<string, string>;
    planLimit: UserPlanLimitType;
}

export default function DeliverySection({
    formData,
    onChange,
    errors,
    planLimit,
}: DeliverySectionProps) {
    // Handle delivery method selection
     const { t } = useLanguage();
    const handleDeliveryMethodChange = (method: string) => {
        const currentMethods = [...formData.deliveryMethods];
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
        <h2 className={styles.sectionTitle}>{t('products.form-sections.delivery-section.title')}</h2>

        <div className={styles.formGroup}>
            <label className={styles.label}>
                {t('products.form-sections.delivery-section.deliveryMethods.label')}{' '}
                <span className={styles.required}>
                    {t('products.form-sections.delivery-section.deliveryMethods.required')}
                </span>
            </label>
            <div
                className={`${styles.checkboxContainer} ${errors.deliveryMethods ? styles.inputError : ''}`}
            >
                <div className={styles.checkboxGroup}>
                    <input
                        type="checkbox"
                        id="pickup"
                        checked={formData.deliveryMethods.includes('pickup')}
                        onChange={() => handleDeliveryMethodChange('pickup')}
                        className={styles.checkbox}
                    />
                    <label htmlFor="pickup" className={styles.checkboxLabel}>
                        {t('products.form-sections.delivery-section.deliveryMethods.pickup')}
                    </label>
                </div>
                <div className={styles.checkboxGroup}>
                    <input
                        type="checkbox"
                        id="home_delivery"
                        checked={formData.deliveryMethods.includes('home_delivery')}
                        onChange={() => handleDeliveryMethodChange('home_delivery')}
                        className={styles.checkbox}
                    />
                    <label htmlFor="home_delivery" className={styles.checkboxLabel}>
                        {t('products.form-sections.delivery-section.deliveryMethods.homeDelivery')}
                    </label>
                </div>
            </div>
            {errors.deliveryMethods && (
                <span className={styles.errorText}>
                    {t('products.form-sections.delivery-section.deliveryMethods.error')}
                </span>
            )}
            <p className={styles.helpText}>
                {t('products.form-sections.delivery-section.deliveryMethods.error')}
            </p>
        </div>

        <div className={styles.formGroup}>
            <label className={styles.label}>{t('products.form-sections.delivery-section.paymentOptions.label')}</label>
            <div className={styles.checkboxContainer}>
                <div className={styles.checkboxGroup}>
                    <input
                        type="checkbox"
                        id="cash_payment"
                        checked={formData.paymentOptions.includes('cash_payment')}
                        disabled
                        className={styles.checkbox}
                    />
                    <label htmlFor="cash_payment" className={styles.checkboxLabel}>
                        {t('products.form-sections.delivery-section.paymentOptions.cashPayment')}
                    </label>
                </div>
            </div>
            <p className={styles.helpText}>
                {t('products.form-sections.delivery-section.paymentOptions.helpText')}
            </p>
        </div>
    </div>
);

}
