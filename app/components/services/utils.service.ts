import { Language } from '@/app/types/language';
import libphonenumber from 'google-libphonenumber';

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

    isEmpty(data: any) {
        if (data === null || data === undefined) {
            return true;
        }
        if (typeof data === 'string' || Array.isArray(data)) {
            return !data.length;
        }
        if (typeof data === 'object') {
            return !Object.keys(data).length;
        }
        return false; // For other types (number, boolean, etc.)
    }
}

const utils = new UtilityService();
export default utils;
