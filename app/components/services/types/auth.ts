export interface UserRegistration {
    firstName: string;
    lastName: string;
    primaryPhone: string;
    region: string;
    address: string;
    addressDescription: string;
    password: string;
    agreeToTerms: boolean;
}

export interface User {
    _id: string;
    firstName: string;
    lastName: string;
    username?: string;
    email?: string;
    region: string;
    address: string;
    addressDescription: string;
    primaryPhone: string;
    whatsapp?: string;
    otherPhones: string[];
    bottles: string[];
    avatar?: string;
    isVerify: boolean;
    orders: string[];
    role?: "USER" | null
    createdAt?: string;
    updatedAt?: string;

}

export interface InfoToUpdate {
    firstName?: string;
    lastName?: string;
    username?: string;
    email?: string;
    region?: string;
    address?: string;
    addressDescription?: string;
    primaryPhone?: string;
    whatsapp?: string;
    otherPhones?: string[];
    avatar?: string;
}
