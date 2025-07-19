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
import { formValidationTranslation } from '@/app/data/translation';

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
    const { language, t } = useLanguage();
    const [formData, setFormData] = useState<DeliveryFormData>({
        name: initialData.name || '',
        whatsapp: initialData.tel
            ? initialData.tel.includes('+')
                ? initialData.tel
                : `+${initialData.tel}`
            : '',
        phone: initialData.tel
            ? initialData.tel.includes('+')
                ? initialData.tel
                : `+${initialData.tel}`
            : '',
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
            newErrors.name = formValidationTranslation.name_required[language];
        } else if (formData.name.length < 3) {
            newErrors.name = formValidationTranslation.name_min_length[language];
        }

        if (!formData.whatsapp.trim()) {
            newErrors.whatsapp = formValidationTranslation.whatsapp_required[language];
        } else if (!utils.isValidPhoneNumber(formData.whatsapp)) {
            newErrors.whatsapp = formValidationTranslation.whatsapp_invalid[language];
        }

        if (formData.phone && !utils.isValidPhoneNumber(formData.phone)) {
            newErrors.phone = formValidationTranslation.phone_invalid[language];
        }

        if (!formData.address.trim()) {
            newErrors.address = formValidationTranslation.address_required[language];
        } else if (formData.address.length < 5) {
            newErrors.address = formValidationTranslation.address_too_short[language];
        }

        if (!formData.quantity || formData.quantity < 1) {
            newErrors.quantity = formValidationTranslation.quantity_min[language];
        } else if (formData.quantity > maxQuantity) {
            newErrors.quantity = `${
                formValidationTranslation.quantity_max[language]
            } ${maxQuantity.toString()}`;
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
            product.deliveryAgentId &&
            typeof product.deliveryAgentId !== 'string' &&
            !product.hasDeliveryFee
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
                vendorId:
                    typeof product.vendorId === 'string' ? product.vendorId : product.vendorId._id,
                deliveryAgentId:
                    typeof product.deliveryAgentId === 'string'
                        ? product.deliveryAgentId
                        : product.deliveryAgentId?._id || '',
                userInfo: { ...formData, lang: language },
                whatsapp: initialData.tel.includes('+')
                    ? initialData.tel
                    : `+${initialData.tel}` || formData.whatsapp,
            };

            if (!preparedData.userInfo.phone?.length) delete preparedData.userInfo.phone;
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
            setSubmissionError(error instanceof Error ? error.message : 'AN_ERROR_OCCURRED');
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
                <h2 className={styles.title}>{t('delivery_info_title')}</h2>
                <p className={styles.subtitle}>{t('delivery_info_subtitle')}</p>
            </div>

            <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.formGroup}>
                    <label htmlFor="name" className={styles.label}>
                        {t('full_name_label')} *
                    </label>
                    <input
                        type="text"
                        id="name"
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
                        placeholder={t('name_placeholder')}
                        disabled={formDisabled || isSubmitting}
                    />
                    {errors.name && <span className={styles.errorText}>{errors.name}</span>}
                </div>
                <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                        <label htmlFor="whatsapp" className={styles.label}>
                            {t('whatsapp_label')} *
                        </label>
                        <input
                            type="tel"
                            id="whatsapp"
                            value={formData.whatsapp}
                            onChange={(e) => handleInputChange('whatsapp', e.target.value)}
                            className={`${styles.input} ${
                                errors.whatsapp ? styles.inputError : ''
                            }`}
                            placeholder={t('whatsapp_placeholder')}
                            disabled={formDisabled || isSubmitting}
                        />
                        {errors.whatsapp && (
                            <span className={styles.errorText}>{errors.whatsapp}</span>
                        )}
                    </div>
                    <div className={styles.formGroup}>
                        <label htmlFor="phone" className={styles.label}>
                            {t('phone_label')}
                        </label>
                        <input
                            type="tel"
                            id="phone"
                            value={formData.phone}
                            onChange={(e) => handleInputChange('phone', e.target.value)}
                            className={`${styles.input} ${errors.phone ? styles.inputError : ''}`}
                            placeholder={t('phone_placeholder')}
                            disabled={formDisabled || isSubmitting}
                        />
                        {errors.phone && <span className={styles.errorText}>{errors.phone}</span>}
                    </div>
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="address" className={styles.label}>
                        {t('delivery_address_label')} *
                    </label>
                    <textarea
                        id="address"
                        value={formData.address}
                        onChange={(e) => handleInputChange('address', e.target.value)}
                        className={`${styles.textarea} ${errors.address ? styles.inputError : ''}`}
                        placeholder={t('delivery_address_placeholder')}
                        rows={3}
                        disabled={formDisabled || isSubmitting}
                    />
                    {errors.address && <span className={styles.errorText}>{errors.address}</span>}
                </div>

                <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                        <label htmlFor="quantity" className={styles.label}>
                            {t('quantity_label')} *
                        </label>
                        <input
                            type="number"
                            id="quantity"
                            max={maxQuantity}
                            value={formData.quantity}
                            onChange={(e) =>
                                handleInputChange('quantity', Number.parseInt(e.target.value))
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
                                {t('delivery_type_label')}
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
                                    {t('standard_delivery_option')} (
                                    {typeof product.deliveryAgentId !== 'string'
                                        ? utils.formatCurrency(
                                              product.deliveryAgentId?.delivery_fee.standard,
                                              language
                                          )
                                        : ''}
                                    )
                                </option>
                                <option value="express">
                                    {t('express_delivery_option')} (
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
                        {t('notes_label')}
                    </label>
                    <textarea
                        id="notes"
                        value={formData.notes}
                        onChange={(e) => handleInputChange('notes', e.target.value)}
                        className={styles.textarea}
                        placeholder={t('notes_placeholder')}
                        rows={3}
                        disabled={formDisabled || isSubmitting}
                    />
                </div>

                <div className={styles.orderSummary}>
                    <h3 className={styles.summaryTitle}>{t('order_total_title')}</h3>
                    <div className={styles.summaryRow}>
                        <span>
                            {t('product')} ({formData.quantity}x)
                        </span>
                        <span>
                            {utils.formatCurrency(
                                Number(product.price) * formData.quantity,
                                language
                            )}
                        </span>
                    </div>
                    {product.deliveryAgentId && formData.deliveryType && (
                        <div className={styles.summaryRow}>
                            <span>{t('delivery_fee_label')}</span>
                            <span>
                                {product.hasDeliveryFee
                                    ? t('free_label')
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
                        <span>{t('total_label')}</span>
                        <span>{utils.formatCurrency(calculateTotal(), language)}</span>
                    </div>
                </div>

                {hasError && <span className={styles.errorText}>{t('form_error_message')}</span>}
                <button
                    type="submit"
                    disabled={formDisabled || isSubmitting}
                    className={`${styles.submitButton} ${isSubmitting ? styles.submitting : ''}`}
                >
                    {isSubmitting ? t('processing_order') : t('complete_order')}
                </button>
            </form>
            <SuccessPopup
                isOpen={submissionState === 'success'}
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
