import { backAction } from '../constants/api.constant';
import HttpService from './http.service';
import { StorageService } from './storage.service';
import { InfoToUpdate, User, UserRegistration } from './types/auth';
import { SendParams } from './types/http';

export class AuthService extends HttpService {
    constructor() {
        super();
    }

    saveUser = async (user: User): Promise<void> => {
        try {
            StorageService.save('user', JSON.stringify(user));
        } catch (error) {
            console.error('Error saving user:', error);
            throw new Error('Failed to save user');
        }
    };

    getUser = async (): Promise<User | null> => {
        try {
            const user = StorageService.pull('user');
            console.log({ SAVEDUSER: user });
            return user ? JSON.parse(user) : null;
        } catch (error) {
            console.error('Error getting user:', error);
            throw new Error('Failed to get user');
        }
    };

    login = async (phone: string, password: string): Promise<User> => {
        try {
            const reqData: SendParams = {
                route: 'AUTH',
                method: 'POST',
                data: { primaryPhone: phone, password },
                backAction: backAction.login,
            };

            const { success, data, message } = await super.send(reqData);
            if (!success) throw new Error(message);
            await this.saveUser(data);
            console.log(data);
            return data;
        } catch (error) {
            throw error;
        }
    };

    register = async (userData: UserRegistration): Promise<User> => {
        try {
            const reqData: SendParams = {
                route: 'AUTH',
                method: 'POST',
                data: { ...userData, role: 'USER' },
                backAction: backAction.register,
            };

            const { success, data, message } = await super.send(reqData);
            if (!success) throw new Error(message);
            await this.saveUser(data);
            console.log(data);
            return data;
        } catch (error) {
            throw error;
        }
    };

    updateMyProfile = async (userData: InfoToUpdate): Promise<User> => {
        try {
            const reqData: SendParams = {
                route: 'USER',
                method: 'POST',
                data: { ...userData },
                backAction: backAction.updateMyProfile,
            };

            const { success, data, message } = await super.send(reqData);
            if (!success) throw new Error(message);
            await this.saveUser(data);
            console.log(data);
            return data;
        } catch (error) {
            throw error;
        }
    };

    updateUserAvatar = async (url: string): Promise<void> => {
        try {
            StorageService.save('avatar', url);
        } catch (error) {
            console.error('Error saving your avatar:', error);
            throw new Error('Failed to save your avatar');
        }
    };

    getAvatar = async (): Promise<string | null> => {
        try {
            const data = StorageService.pull('avatar');
            return data || '';
        } catch (error) {
            console.error('Error getting user:', error);
            throw new Error('Failed to get user');
        }
    };
}
