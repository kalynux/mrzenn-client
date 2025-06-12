import { Language } from '@/app/types/language';
import libphonenumber from 'google-libphonenumber';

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
        return Object.fromEntries(Object.entries(obj).filter(([_, value]) => !this.isEmpty(value)));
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

    validateLoginForm = (whatsapp: string, password: string): ValidationResult => {
        const errors: Record<string, string> = {};

        if (!whatsapp.trim()) {
            errors.whatsapp = 'WhatsApp number is required';
        } else if (!this.isValidPhoneNumber(whatsapp)) {
            errors.whatsapp = 'Please enter a valid WhatsApp number (e.g., +1234567890)';
        }

        if (!password.trim()) {
            errors.password = 'Password is required';
        }

        return {
            isValid: Object.keys(errors).length === 0,
            errors,
        };
    };

    validateRegistrationForm = (data: {
        name: string;
        primaryPhone: string;
        whatsapp: string;
        email: string;
        address: string;
        password: string;
        confirmPassword: string;
        agreeToTerms: boolean;
    }): ValidationResult => {
        const errors: Record<string, string> = {};

        if (!data.name.trim()) {
            errors.name = 'Name is required';
        } else if (data.name.length < 2) {
            errors.name = 'Name must be at least 2 characters';
        }

        if (!data.primaryPhone.trim()) {
            errors.primaryPhone = 'Primary phone number is required';
        } else if (!this.isValidPhoneNumber(data.primaryPhone)) {
            errors.primaryPhone = 'Please enter a valid phone number (e.g., +1234567890)';
        }

        if (!data.whatsapp.trim()) {
            errors.whatsapp = 'WhatsApp number is required';
        } else if (!this.isValidPhoneNumber(data.whatsapp)) {
            errors.whatsapp = 'Please enter a valid WhatsApp number (e.g., +1234567890)';
        }

        if (data.email && !this.validateEmail(data.email)) {
            errors.email = 'Please enter a valid email address';
        }

        if (!data.address.trim()) {
            errors.address = 'Address is required';
        } else if (data.address.length < 10) {
            errors.address = 'Please provide a complete address';
        }

        if (!data.password) {
            errors.password = 'Password is required';
        } else if (!this.validatePassword(data.password)) {
            errors.password =
                'Password must be 4–16 characters and only contain letters, numbers, or these symbols: !@#$%^&*_+=.,?-';
        }

        if (data.password !== data.confirmPassword) {
            errors.confirmPassword = 'Passwords do not match';
        }

        if (!data.agreeToTerms) {
            errors.agreeToTerms = 'You must agree to the terms and conditions';
        }

        return {
            isValid: Object.keys(errors).length === 0,
            errors,
        };
    };

    validateUserUpdateForm = (data: {
        name: string;
        primaryPhone: string;
        whatsapp: string;
        email: string;
        address: string;
    }): ValidationResult => {
        const errors: Record<string, string> = {};

        if (!data.name.trim()) {
            errors.name = 'Name is required';
        } else if (data.name.length < 2) {
            errors.name = 'Name must be at least 2 characters';
        }

        if (!data.primaryPhone.trim()) {
            errors.primaryPhone = 'Primary phone number is required';
        } else if (!this.isValidPhoneNumber(data.primaryPhone)) {
            errors.primaryPhone = 'Please enter a valid phone number (e.g., +1234567890)';
        }

        if (!data.whatsapp.trim()) {
            errors.whatsapp = 'WhatsApp number is required';
        } else if (!this.isValidPhoneNumber(data.whatsapp)) {
            errors.whatsapp = 'Please enter a valid WhatsApp number (e.g., +1234567890)';
        }

        if (data.email && !this.validateEmail(data.email)) {
            errors.email = 'Please enter a valid email address';
        }

        if (!data.address.trim()) {
            errors.address = 'Address is required';
        } else if (data.address.length < 10) {
            errors.address = 'Please provide a complete address';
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

    validateUpdatePasswordForm = (data: {
        password: string;
        newPassword: string;
        confirmPassword: string;
    }): ValidationResult => {
        const errors: Record<string, string> = {};

        if (!data.password) {
            errors.password = 'Current password is required';
        }

        if (!data.newPassword) {
            errors.newPassword = 'New password is required';
        } else if (!this.validatePassword(data.newPassword)) {
            errors.password =
                'Password must be 4–16 characters and only contain letters, numbers, or these symbols: !@#$%^&*_+=.,?-';
        }

        if (data.newPassword !== data.confirmPassword) {
            errors.confirmPassword = 'Passwords do not match';
        }

        return {
            isValid: Object.keys(errors).length === 0,
            errors,
        };
    };
}

const utils = new UtilityService();
export default utils;
