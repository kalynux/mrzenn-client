'use client';

import type React from 'react';

import { useState } from 'react';
import styles from './order-form.module.css';
import { ProductType } from '../services/types/products';
import utils from '../services/utils.service';
import { useLanguage } from '../language-provider';
import { DeliveryFormData, DeliveryInfo } from '../services/types/delivery';
import { DeliveryService } from '../services/delivery.service';
import SuccessPopup from './success-popup';
import ErrorPopup from './error-popup';

interface OrderFormProps {
    product: ProductType;
    initialData: {
        code: string;
        tel: string;
        name: string;
    };
}

// interface DeliveryFormData {
//     name: string;
//     whatsapp: string;
//     phone: string;
//     address: string;
//     quantity: number;
//     deliveryType: 'standard' | 'express';
//     notes: string;
// }

export default function OrderForm({ product, initialData }: OrderFormProps) {
    const maxQuantity = 1000000;
    const { language } = useLanguage();
    const [formData, setFormData] = useState<DeliveryFormData>({
        name: initialData.name || '',
        whatsapp: initialData.tel.includes('+') ? initialData.tel : `+${initialData.tel}` || '',
        phone: initialData.tel.includes('+') ? initialData.tel : `+${initialData.tel}`  || '',
        address: '',
        quantity: 1,
        deliveryType: 'standard',
        notes: '',
    });

    const [errors, setErrors] = useState<
        Partial<Omit<DeliveryFormData, 'quantity'> & { quantity: string }>
    >({});
    const [hasError, setHasError] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submissionState, setSubmissionState] = useState<'idle' | 'success' | 'error'>('idle');
    const [submissionError, setSubmissionError] = useState<string>('');
    const [orderResult, setOrderResult] = useState<{
        orderCode: string;
        productName: string;
        total: number;
    } | null>(null);
    const [formDisabled, setFormDisabled] = useState(false);

    const validateForm = (): boolean => {
        const newErrors: Partial<Omit<DeliveryFormData, 'quantity'> & { quantity: string }> = {};

        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
        } else if (formData.name.length < 2) {
            newErrors.name = 'Name must be at least 2 characters';
        }

        if (!formData.whatsapp.trim()) {
            newErrors.whatsapp = 'Your whatsapp is required';
        } else if (!utils.isValidPhoneNumber(formData.whatsapp)) {
            newErrors.whatsapp = 'Please provide a valid whatsapp number';
        }

        if (formData.phone && !utils.isValidPhoneNumber(formData.phone)) {
            newErrors.phone = 'Please provide a valid phone number';
        }

        if (!formData.address.trim()) {
            newErrors.address = 'Address is required';
        } else if (formData.address.length < 5) {
            newErrors.address = 'Please provide a complete address (too short)';
        }

        if (formData.quantity < 1) {
            newErrors.quantity = 'Quantity must be at least 1';
        } else if (formData.quantity > maxQuantity) {
            newErrors.quantity = `Quantity cannot exceed ${maxQuantity}`;
        }
        // trim data
        formData.whatsapp = formData.whatsapp.trim().replace(/\s+/g, '');
        formData.phone = formData.phone?.trim().replace(/\s+/g, '');

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const calculateTotal = () => {
        const productTotal = Number(product.price) * formData.quantity;
        const deliveryFee =
            product.deliveryAgentId && typeof product.deliveryAgentId !== 'string' && !product.hasDeliveryFee
                ? product.deliveryAgentId.delivery_fee[formData.deliveryType]
                : 0;
        return productTotal + deliveryFee;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm() || formDisabled) {
            return setHasError(true);
        }

        setIsSubmitting(true);
        setSubmissionError('');

        try {
            const preparedData: DeliveryInfo = {
                productId: product._id,
                vendorId: typeof product.vendorId === 'string' ? product.vendorId : product.vendorId._id,
                deliveryAgentId: typeof product.deliveryAgentId === 'string'
                    ? product.deliveryAgentId
                    : product.deliveryAgentId?._id || '',
                userInfo: { ...formData, lang: language },
                whatsapp: initialData.tel.includes('+') ? initialData.tel : `+${initialData.tel}` || formData.whatsapp,
            };

            if (!preparedData.userInfo.phone?.length) delete preparedData.userInfo.phone;
            console.log({ preparedData });
            const deliveryService = new DeliveryService();

            const orderData = await deliveryService.addDeliveryInfo(preparedData);

            setOrderResult({
                orderCode: orderData.order_code,
                productName: `${orderData.userInfo.quantity} x ${product.name}`,
                total: calculateTotal(),
            });
            setSubmissionState('success');
            setFormDisabled(true);
        } catch (error) {
            console.error('Error submitting order:', error);
            setSubmissionError(
                error instanceof Error ? error.message : 'An unexpected error occurred'
            );
            setSubmissionState('error');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleInputChange = (field: keyof DeliveryFormData, value: string | number) => {
        // value.startsWith('+') ? value : !value ? '' : `+${value}`
        const phoneType = ['phone', 'whatsapp'];
        setFormData((prev) => ({
            ...prev,
            [field]: phoneType.includes(field)
                ? value.toString().startsWith('+')
                    ? value
                    : !value
                    ? ''
                    : `+${value}`
                : value,
        }));
        if (errors[field]) {
            setErrors((prev) => ({ ...prev, [field]: undefined }));
            setHasError(false);
        }
    };

    const handleCloseSuccessPopup = () => {
        setSubmissionState('idle');
    };

    const handleCloseErrorPopup = () => {
        setSubmissionState('idle');
        setSubmissionError('');
    };

    const handleRetrySubmission = () => {
        // Reset form state to allow retry
        setFormDisabled(false);
        setIsSubmitting(false);
    };

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h2 className={styles.title}>Delivery Information</h2>
                <p className={styles.subtitle}>Please provide your delivery details</p>
            </div>

            <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.formGroup}>
                    <label htmlFor="name" className={styles.label}>
                        Full Name *
                    </label>
                    <input
                        type="text"
                        id="name"
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
                        placeholder="Enter your full name"
                        disabled={formDisabled || isSubmitting}
                    />
                    {errors.name && <span className={styles.errorText}>{errors.name}</span>}
                </div>
                <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                        <label htmlFor="whatsapp" className={styles.label}>
                            Whatsapp (+237...)*
                        </label>
                        <input
                            type="tel"
                            id="whatsapp"
                            value={formData.whatsapp}
                            onChange={(e) => handleInputChange('whatsapp', e.target.value)}
                            className={`${styles.input} ${
                                errors.whatsapp ? styles.inputError : ''
                            }`}
                            placeholder="Enter your whatsapp number"
                            disabled={formDisabled || isSubmitting}
                        />
                        {errors.whatsapp && (
                            <span className={styles.errorText}>{errors.whatsapp}</span>
                        )}
                    </div>
                    <div className={styles.formGroup}>
                        <label htmlFor="phone" className={styles.label}>
                            Phone Number (+237...)
                        </label>
                        <input
                            type="tel"
                            id="phone"
                            value={formData.phone}
                            onChange={(e) => handleInputChange('phone', e.target.value)}
                            className={`${styles.input} ${errors.phone ? styles.inputError : ''}`}
                            placeholder="Enter your phone call number"
                            disabled={formDisabled || isSubmitting}
                        />
                        {errors.phone && <span className={styles.errorText}>{errors.phone}</span>}
                    </div>
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="address" className={styles.label}>
                        Delivery Address *
                    </label>
                    <textarea
                        id="address"
                        value={formData.address}
                        onChange={(e) => handleInputChange('address', e.target.value)}
                        className={`${styles.textarea} ${errors.address ? styles.inputError : ''}`}
                        placeholder="Enter your complete delivery address"
                        rows={3}
                        disabled={formDisabled || isSubmitting}
                    />
                    {errors.address && <span className={styles.errorText}>{errors.address}</span>}
                </div>

                <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                        <label htmlFor="quantity" className={styles.label}>
                            Quantity *
                        </label>
                        <input
                            type="number"
                            id="quantity"
                            min="1"
                            max={maxQuantity}
                            value={formData.quantity}
                            onChange={(e) =>
                                handleInputChange('quantity', Number.parseInt(e.target.value) || 1)
                            }
                            className={`${styles.input} ${
                                errors.quantity ? styles.inputError : ''
                            }`}
                            disabled={formDisabled || isSubmitting}
                        />
                        {errors.quantity && (
                            <span className={styles.errorText}>{errors.quantity}</span>
                        )}
                    </div>

                    {product.deliveryAgentId && !product.hasDeliveryFee && (
                        <div className={styles.formGroup}>
                            <label htmlFor="deliveryType" className={styles.label}>
                                Delivery Type
                            </label>
                            <select
                                id="deliveryType"
                                value={formData.deliveryType}
                                onChange={(e) =>
                                    handleInputChange(
                                        'deliveryType',
                                        e.target.value as 'standard' | 'express'
                                    )
                                }
                                className={styles.select}
                                disabled={formDisabled || isSubmitting}
                            >
                                <option value="standard">
                                    Standard Delivery (
                                    {typeof product.deliveryAgentId !== 'string'
                                        ? utils.formatCurrency(
                                              product.deliveryAgentId?.delivery_fee.standard,
                                              language
                                          )
                                        : ''}
                                    )
                                </option>
                                <option value="express">
                                    Express Delivery (
                                    {typeof product.deliveryAgentId !== 'string'
                                        ? utils.formatCurrency(
                                              product.deliveryAgentId?.delivery_fee.express,
                                              language
                                          )
                                        : ''}
                                    )
                                </option>
                            </select>
                        </div>
                    )}
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="notes" className={styles.label}>
                        Additional Notes
                    </label>
                    <textarea
                        id="notes"
                        value={formData.notes}
                        onChange={(e) => handleInputChange('notes', e.target.value)}
                        className={styles.textarea}
                        placeholder="Any special instructions or notes for delivery"
                        rows={3}
                        disabled={formDisabled || isSubmitting}
                    />
                </div>

                <div className={styles.orderSummary}>
                    <h3 className={styles.summaryTitle}>Order Total</h3>
                    <div className={styles.summaryRow}>
                        <span>Product ({formData.quantity}x)</span>
                        <span>
                            {utils.formatCurrency(
                                Number(product.price) * formData.quantity,
                                language
                            )}
                        </span>
                    </div>
                    {product.deliveryAgentId && formData.deliveryType && (
                        <div className={styles.summaryRow}>
                            <span>Delivery Fee</span>
                            <span>
                                {product.hasDeliveryFee
                                    ? 'FREE'
                                    : typeof product.deliveryAgentId !== 'string'
                                    ? utils.formatCurrency(
                                          product.deliveryAgentId.delivery_fee[
                                              formData.deliveryType
                                          ],
                                          language
                                      )
                                    : ''}
                            </span>
                        </div>
                    )}
                    <div className={`${styles.summaryRow} ${styles.summaryTotal}`}>
                        <span>Total</span>
                        <span>{utils.formatCurrency(calculateTotal(), language)}</span>
                    </div>
                </div>

                {hasError && (
                    <span className={styles.errorText}>
                        There is an error, please verify your information
                    </span>
                )}
                <button
                    type="submit"
                    disabled={formDisabled || isSubmitting}
                    className={`${styles.submitButton} ${isSubmitting ? styles.submitting : ''}`}
                >
                    {isSubmitting ? 'Processing Order...' : 'Complete Order'}
                </button>
            </form>
            <SuccessPopup
                isOpen={submissionState === 'success'}
                onClose={handleCloseSuccessPopup}
                whatsapp={formData.whatsapp}
                orderDetails={orderResult || { orderCode: '', productName: '', total: 0 }}
            />

            <ErrorPopup
                isOpen={submissionState === 'error'}
                onClose={handleCloseErrorPopup}
                errorMessage={submissionError}
                onRetry={handleRetrySubmission}
            />
        </div>
    );
}
