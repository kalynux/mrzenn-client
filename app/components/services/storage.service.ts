export class StorageService {
    constructor() {}

    static getToken = (): string => {
        if (typeof window !== 'undefined') {
            return localStorage.getItem('token') || '';
        }
        return '';
    };

    static setToken = (token: string): void => {
        if (typeof window !== 'undefined') {
            localStorage.setItem('token', token);
        }
    };

    static removeToken = (): void => {
        if (typeof window !== 'undefined') {
            localStorage.removeItem('token');
        }
    };

    static save = (data: string, name: string): void => {
        if (typeof window !== 'undefined') {
            localStorage.setItem(name, data);
        }
    };

    static pull = (name: string): string | undefined => {
        if (typeof window !== 'undefined') {
            return localStorage.getItem(name) || undefined;
        }
        return '';
    };

    static remove = (name: string): void => {
        if (typeof window !== 'undefined') {
            localStorage.removeItem(name);
        }
    };
}
