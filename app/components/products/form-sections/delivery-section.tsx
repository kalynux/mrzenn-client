'use client';

import { useLanguage } from '../../language-provider';
import { UserPlanLimitType } from '../../services/types/plans';
import { ProductFormDataType } from '../../services/types/products';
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
    const { t } = useLanguage();
    // Handle delivery method selection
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
            if (!currentMethods.includes('home_delivery')) onChange('hasDeliveryFee', false);
        }
    };

    return (
        <div className={styles.formSection}>
            <h2 className={styles.sectionTitle}>{t('delivery_payment_title')}</h2>

            <div className={styles.formGroup}>
                <label className={styles.label}>
                    {t('delivery_methods_label')} <span className={styles.required}>*</span>
                </label>
                <div
                    className={`${styles.checkboxContainer} ${
                        errors.deliveryMethods ? styles.inputError : ''
                    }`}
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
                            {t('pickup_option')}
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
                            {t('home_delivery_option')}
                        </label>
                    </div>
                </div>
                {errors.deliveryMethods && (
                    <span className={styles.errorText}>{errors.deliveryMethods}</span>
                )}
                <p className={styles.helpText}>{t('delivery_methods_help')}</p>
            </div>

            <div className={styles.formGroup}>
                <div className={styles.checkboxGroup}>
                    <input
                        type="checkbox"
                        id="hasDeliveryFee"
                        checked={formData.hasDeliveryFee}
                        onChange={(e) => onChange('hasDeliveryFee', e.target.checked)}
                        className={styles.checkbox}
                        disabled={!formData.deliveryMethods.includes('home_delivery')}
                    />
                    <label
                        htmlFor="hasDeliveryFee"
                        className={`${styles.checkboxLabel} ${
                            !formData.deliveryMethods.includes('home_delivery')
                                ? styles.disabled
                                : {}
                        }`}
                    >
                        {t('add_delivery_fee_label')}
                    </label>
                </div>
                <p className={styles.helpText}>{t('delivery_fee_help')}</p>
            </div>

            <div className={styles.formGroup}>
                <label className={styles.label}>{t('payment_options_label')}</label>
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
                            {t('cash_payment_option')}
                        </label>
                    </div>
                </div>
                <p className={styles.helpText}>{t('payment_options_help')}</p>
            </div>
        </div>
    );
}
