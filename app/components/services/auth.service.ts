import { backAction } from '../constants/api.constant';
import HttpService from './http.service';
import { StorageService } from './storage.service';
import { AgentType, RegisterUser, RoleType, UpdateUser, User } from './types/auth';
// import { InfoToUpdate, User, UserRegistration } from './types/auth';
import { SendParams } from './types/http';

export class AuthService extends HttpService {
    constructor() {
        super();
    }

    getUser = async (): Promise<User | null> => {
        try {
            const user = StorageService.get('user');
            console.log({ SAVEDUSER: user });
            return user ? JSON.parse(user) : null;
        } catch (error) {
            console.error('Error getting user:', error);
            throw new Error('Failed to get user');
        }
    };

    authUser = async (): Promise<User> => {
        try {
            const reqData: SendParams = {
                route: 'AUTH',
                method: 'POST',
                // data: { whatsapp, password },
                backAction: backAction.authUser,
            };

            const { success, data, message } = await super.send(reqData);
            if (!success || !data) throw new Error(message);
            console.log(data);
            return data;
        } catch (error) {
            throw error;
        }
    };

    login = async (whatsapp: string, password: string, role?: RoleType | null): Promise<User> => {
        try {
            const reqData: SendParams = {
                route: 'AUTH',
                method: 'POST',
                data: { whatsapp, password, ...(role ? { role } : {}) },
                backAction: backAction.login,
            };

            const { success, data, message } = await super.send(reqData);
            if (!success || !data) throw new Error(message);
            console.log(data);
            return data;
        } catch (error) {
            throw error;
        }
    };

    register = async (userData: RegisterUser, role?: RoleType | null): Promise<User> => {
        try {
            const reqData: SendParams = {
                route: 'AUTH',
                method: 'POST',
                data: { ...userData, ...(role ? { role } : {}) },
                backAction: backAction.register,
            };

            const { success, data, message } = await super.send(reqData);
            if (!success) throw new Error(message);
            console.log(data);
            return data;
        } catch (error) {
            throw error;
        }
    };

    resetPassword = async (whatsapp: string, role: RoleType): Promise<string> => {
        try {
            const reqData: SendParams = {
                route: 'USER',
                method: 'POST',
                data: { whatsapp, role },
                backAction: backAction.resetPassword,
            };

            const { success, data, message } = await super.send(reqData);
            if (!success) throw new Error(message);
            console.log(data);
            return data;
        } catch (error) {
            throw error;
        }
    };

    updateMyProfile = async (userData: UpdateUser, role?: RoleType | null): Promise<User> => {
        try {
            const reqData: SendParams = {
                route: 'USER',
                method: 'POST',
                data: { ...userData, ...(role ? { role } : {}) },
                backAction: backAction.updateMyProfile,
            };

            const { success, data, message } = await super.send(reqData);
            if (!success) throw new Error(message);
            console.log(data);
            return data;
        } catch (error) {
            throw error;
        }
    };

    getAgents = async (): Promise<AgentType[]> => {
        try {
            const reqData: SendParams = {
                route: 'USER',
                method: 'POST',
                backAction: backAction.getAgents,
            };

            const { success, data, message } = await super.send(reqData);
            if (!success) throw new Error(message);
            console.log(data);
            return data;
        } catch (error) {
            throw error;
        }
    };

    getAgentByCode = async (agent_code: string): Promise<AgentType> => {
        try {
            const reqData: SendParams = {
                route: 'USER',
                method: 'POST',
                data: { agent_code },
                backAction: backAction.getAgentByCode,
            };

            const { success, data, message } = await super.send(reqData);
            if (!success) throw new Error(message);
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
            const data = StorageService.get('avatar');
            return data || '';
        } catch (error) {
            console.error('Error getting user:', error);
            throw new Error('Failed to get user');
        }
    };

    logout = async (): Promise<string> => {
        try {
            const reqData: SendParams = {
                route: 'AUTH',
                method: 'POST',
                backAction: backAction.logout,
            };

            const { success, data, message } = await super.send(reqData);
            if (!success) throw new Error(message);
            console.log(data);
            return data;
        } catch (error) {
            throw error;
        }
    };
}
