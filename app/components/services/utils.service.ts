import { formValidationTranslation } from '@/app/data/translation';
import { Language } from '@/app/types/language';
import libphonenumber from 'google-libphonenumber';
import { DeliveryAgent } from './types/auth';

export interface ValidationResult {
    isValid: boolean;
    errors: Record<string, string>;
}

class UtilityService {
    constructor() {}

    formatCurrency = (amount: number, language: Language = 'en') => {
        return new Intl.NumberFormat(language === 'fr' ? 'fr-FR' : 'en-US', {
            style: 'currency',
            currency: 'XAF',
            minimumFractionDigits: 0,
            maximumFractionDigits: 2,
        }).format(amount);
    };

    isValidPhoneNumber(data: string) {
        try {
            const phoneUtil = libphonenumber.PhoneNumberUtil.getInstance();
            const phoneNumber = phoneUtil.parse(data);
            return phoneUtil.isValidNumber(phoneNumber);
        } catch (error) {
            return false;
        }
    }

    shorternString(text: string, length: number = 20) {
        return text.length <= length ? text : text.slice(0, length - 3) + '...';
    }

    isEmpty(data: any): boolean {
        if (data == null || data == undefined) return true; // null or undefined
        if (typeof data === 'string') return data.trim().length === 0;
        if (Array.isArray(data)) return data.length === 0;
        if (data instanceof Map || data instanceof Set) return data.size === 0;
        if (data instanceof File || data instanceof Blob) return false;
        if (typeof data === 'object') return Object.keys(data).length === 0;
        return false;
    }

    cleanObject(obj: Record<string, any>): Record<string, any> {
        return Object.fromEntries(
            Object.entries(obj).filter(([_, value]) => Array.isArray(value) || !this.isEmpty(value))
        );
    }

    deepCleanObject(obj: any): any {
        if (Array.isArray(obj)) {
            return obj.map((item) => this.deepCleanObject(item));
        }

        if (obj !== null && typeof obj === 'object') {
            const cleaned = Object.fromEntries(
                Object.entries(obj)
                    .map(([key, value]) => [key, this.deepCleanObject(value)])
                    .filter(([_, value]) => Array.isArray(value) || !this.isEmpty(value))
            );
            return Object.keys(cleaned).length > 0 ? cleaned : null;
        }

        return obj;
    }

    // isValidPhoneNumber = (phone: string): boolean => {
    //     // E.164 format: +[country code][number]
    //     const phoneRegex = /^\+\d{1,4}\d{6,14}$/;
    //     return phoneRegex.test(phone);
    // };

    validateEmail = (email: string): boolean => {
        if (!email) return true; // Email is optional
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    validatePassword = (password: string): boolean => {
        // At least 8 characters, one uppercase, one lowercase, one number
        const passwordRegex = /^[A-Za-z0-9!@#$%^&*_+=.,?-]{4,16}$/;
        return passwordRegex.test(password);
    };

    validateLoginForm = (whatsapp: string, password: string, lang: Language): ValidationResult => {
        const errors: Record<string, string> = {};

        if (!whatsapp.trim()) {
            errors.whatsapp = formValidationTranslation.whatsapp_required[lang];
        } else if (!this.isValidPhoneNumber(whatsapp)) {
            errors.whatsapp = formValidationTranslation.whatsapp_invalid[lang];
        }

        if (!password.trim()) {
            errors.password = formValidationTranslation.password_required[lang];
        }

        return {
            isValid: Object.keys(errors).length === 0,
            errors,
        };
    };

    validateRegistrationForm = (
        data: {
            name: string;
            primaryPhone: string;
            whatsapp: string;
            email: string;
            address: string;
            password: string;
            confirmPassword: string;
            agreeToTerms: boolean;
        },
        lang: Language
    ): ValidationResult => {
        const errors: Record<string, string> = {};

        if (!data.name.trim()) {
            errors.name = formValidationTranslation.name_required[lang];
        } else if (data.name.length < 2) {
            errors.name = formValidationTranslation.name_min_length[lang];
        }

        if (!data.primaryPhone.trim()) {
            errors.primaryPhone = formValidationTranslation.primary_phone_required[lang];
        } else if (!this.isValidPhoneNumber(data.primaryPhone)) {
            errors.primaryPhone = formValidationTranslation.phone_invalid[lang];
        }

        if (!data.whatsapp.trim()) {
            errors.whatsapp = formValidationTranslation.whatsapp_required[lang];
        } else if (!this.isValidPhoneNumber(data.whatsapp)) {
            errors.whatsapp = formValidationTranslation.whatsapp_invalid[lang];
        }

        if (data.email && !this.validateEmail(data.email)) {
            errors.email = formValidationTranslation.email_invalid[lang];
        }

        if (!data.address.trim()) {
            errors.address = formValidationTranslation.address_required[lang];
        } else if (data.address.length < 10) {
            errors.address = formValidationTranslation.address_too_short[lang];
        }

        if (!data.password) {
            errors.password = formValidationTranslation.password_required[lang];
        } else if (!this.validatePassword(data.password)) {
            errors.password = formValidationTranslation.password_invalid[lang];
        }

        if (data.password !== data.confirmPassword) {
            errors.confirmPassword = formValidationTranslation.password_mismatch[lang];
        }

        if (!data.agreeToTerms) {
            errors.agreeToTerms = formValidationTranslation.terms_not_accepted[lang];
        }

        return {
            isValid: Object.keys(errors).length === 0,
            errors,
        };
    };

    validateUserUpdateForm = (
        data: {
            name: string;
            shopName: string;
            primaryPhone: string;
            whatsapp: string;
            email: string;
            address: string;
        },
        lang: Language
    ): ValidationResult => {
        const errors: Record<string, string> = {};

        if (!data.name.trim()) {
            errors.name = formValidationTranslation.name_required[lang];
        } else if (data.name.length < 5) {
            errors.name = formValidationTranslation.name_min_length[lang];
        }

        if (!data.shopName.trim()) {
            errors.shopName = formValidationTranslation.shop_name_required[lang];
        } else if (data.shopName.length < 2) {
            errors.shopName = formValidationTranslation.shop_name_min_length[lang];
        }

        if (!data.primaryPhone.trim()) {
            errors.primaryPhone = formValidationTranslation.primary_phone_required[lang];
        } else if (!this.isValidPhoneNumber(data.primaryPhone)) {
            errors.primaryPhone = formValidationTranslation.phone_invalid[lang];
        }

        if (!data.whatsapp.trim()) {
            errors.whatsapp = formValidationTranslation.whatsapp_required[lang];
        } else if (!this.isValidPhoneNumber(data.whatsapp)) {
            errors.whatsapp = formValidationTranslation.whatsapp_invalid[lang];
        }

        if (data.email && !this.validateEmail(data.email)) {
            errors.email = formValidationTranslation.email_invalid[lang];
        }

        if (!data.address.trim()) {
            errors.address = formValidationTranslation.address_required[lang];
        } else if (data.address.length < 10) {
            errors.address = formValidationTranslation.address_too_short[lang];
        }

        // if (!data.password) {
        //     errors.password = 'Password is required';
        // } else if (!this.validatePassword(data.password)) {
        //     errors.password =
        //         'Password must be 4–16 characters and only contain letters, numbers, or these symbols: !@#$%^&*_+=.,?-';
        // }

        // if (data.password !== data.confirmPassword) {
        //     errors.confirmPassword = 'Passwords do not match';
        // }

        // if (!data.agreeToTerms) {
        //     errors.agreeToTerms = 'You must agree to the terms and conditions';
        // }

        return {
            isValid: Object.keys(errors).length === 0,
            errors,
        };
    };

    validateAgentUpdateForm = (data: DeliveryAgent, lang: Language): ValidationResult => {
        const errors: Record<string, string> = {};
        console.log('validateAgentUpdateForm');

        if (!data.name.trim()) {
            errors.name = formValidationTranslation.name_required[lang];
        } else if (data.name.length < 3) {
            errors.name = formValidationTranslation.name_min_length[lang];
        }

        if (data.shopName && data.shopName.length < 2) {
            errors.shopName = formValidationTranslation.shop_name_min_length[lang];
        }

        if (data.email && !this.validateEmail(data.email)) {
            errors.email = formValidationTranslation.email_invalid[lang];
        }

        if (
            !Array.isArray(data.region) ||
            data.region.length === 0 ||
            data.region.some((r) => !r.trim())
        ) {
            errors.region = formValidationTranslation.region_required[lang];
        }

        if (!data.primaryPhone.trim()) {
            errors.primaryPhone = formValidationTranslation.primary_phone_required[lang];
        } else if (!this.isValidPhoneNumber(data.primaryPhone)) {
            errors.primaryPhone = formValidationTranslation.phone_invalid[lang];
        }

        if (!data.whatsapp.trim()) {
            errors.whatsapp = formValidationTranslation.whatsapp_required[lang];
        } else if (!this.isValidPhoneNumber(data.whatsapp)) {
            errors.whatsapp = formValidationTranslation.whatsapp_invalid[lang];
        }

        if (!data.address.trim()) {
            errors.address = formValidationTranslation.address_required[lang];
        } else if (data.address.length < 5) {
            errors.address = formValidationTranslation.address_too_short[lang];
        }

        if (data.bio && data.bio.length < 10) {
            errors.bio = formValidationTranslation.bio_too_short?.[lang] ?? 'bio too short';
        }

        if (data.delivery_fee?.standard && data.delivery_fee.standard < 500) {
            errors['delivery_fee.standard'] =
                formValidationTranslation.standard_delivery_fee_invalid?.[lang] ??
                'Standard fee too low';
        }
        
        if (data.delivery_fee?.express && data.delivery_fee.express < 1000) {
            errors['delivery_fee.express'] =
                formValidationTranslation.express_delivery_fee_invalid?.[lang] ??
                'Express fee too low';
        }

        return {
            isValid: Object.keys(errors).length === 0,
            errors,
        };
    };

    validateUpdatePasswordForm = (
        data: {
            password: string;
            newPassword: string;
            confirmPassword: string;
        },
        lang: Language
    ): ValidationResult => {
        const errors: Record<string, string> = {};

        if (!data.password) {
            errors.password = formValidationTranslation.current_password_required[lang];
        }

        if (!data.newPassword) {
            errors.newPassword = formValidationTranslation.new_password_required[lang];
        } else if (!this.validatePassword(data.newPassword)) {
            errors.newPassword = formValidationTranslation.password_invalid[lang];
        }

        if (data.newPassword !== data.confirmPassword) {
            errors.confirmPassword = formValidationTranslation.password_mismatch[lang];
        }

        return {
            isValid: Object.keys(errors).length === 0,
            errors,
        };
    };
}

const utils = new UtilityService();
export default utils;
