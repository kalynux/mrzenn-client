'use client';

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
            <h2 className={styles.sectionTitle}>Delivery & Payment Options</h2>

            <div className={styles.formGroup}>
                <label className={styles.label}>
                    Delivery Methods <span className={styles.required}>*</span>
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
                            Pickup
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
                            Home Delivery
                        </label>
                    </div>
                </div>
                {errors.deliveryMethods && (
                    <span className={styles.errorText}>{errors.deliveryMethods}</span>
                )}
                <p className={styles.helpText}>Select at least one delivery method</p>
            </div>

            <div className={styles.formGroup}>
                <label className={styles.label}>Payment Options</label>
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
                            Cash Payment (Payment on Delivery)
                        </label>
                    </div>
                </div>
                <p className={styles.helpText}>
                    Currently, only cash payment on delivery is supported
                </p>
            </div>
        </div>
    );
}
