import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AuthService } from '../components/services/auth.service';
import {
    AuthState,
    RegisterUser,
    RegisterVendor,
    RoleType,
    UpdateUser,
} from '../components/services/types/auth';
import { StorageService } from '../components/services/storage.service';

export const useAuthStore = create<AuthState>()(
    persist(
        (set, get) => ({
            user: null,
            isAuthenticated: false,
            isLoading: false,
            redirectPath: null,
            role: null,

            authUser: async () => {
                set({ isLoading: true });

                try {
                    const auth = new AuthService();
                    const user = await auth.authUser();

                    set({
                        user,
                        isAuthenticated: true,
                    });
                    return { error: false };
                } catch (error) {
                    console.error('Auth error:', error);
                    return { error: (error as Error).message };
                } finally {
                    set({ isLoading: false });
                }
            },

            login: async (whatsapp: string, password: string) => {
                set({ isLoading: true });
                console.log({ role: get().role });

                try {
                    const auth = new AuthService();
                    const user = await auth.login(whatsapp, password, get().role);

                    set({
                        user,
                        isAuthenticated: true,
                    });
                    return { error: false };
                } catch (error) {
                    console.error('Login error:', error);
                    return { error: (error as Error).message };
                } finally {
                    set({ isLoading: false });
                }
            },

            register: async (data: RegisterUser) => {
                set({ isLoading: true });

                try {
                    const auth = new AuthService();
                    const user = await auth.register(data, get().role);

                    set({
                        user,
                        isAuthenticated: true,
                    });
                    return { error: false };
                } catch (error) {
                    return { error: (error as Error).message };
                } finally {
                    set({ isLoading: false });
                }
            },

            update: async (data: UpdateUser) => {
                set({ isLoading: true });

                try {
                    const auth = new AuthService();
                    const user = await auth.updateMyProfile(data, get().role);

                    set({ user });
                    return { error: false };
                } catch (error) {
                    return { error: (error as Error).message };
                } finally {
                    set({ isLoading: false });
                }
            },

            updatePassword: async (data: UpdateUser) => {
                set({ isLoading: true });

                try {
                    const auth = new AuthService();
                    const user = await auth.updateMyProfile(data, get().role);

                    set({ user });
                    return { error: false };
                } catch (error) {
                    return { error: (error as Error).message };
                } finally {
                    set({ isLoading: false });
                }
            },

            logout: async () => {
                set({ isLoading: true });

                try {
                    const auth = new AuthService();
                    await auth.logout();

                    StorageService.removeToken();
                    set({
                        user: null,
                        isAuthenticated: false,
                        redirectPath: null,
                        role: null,
                    });
                    return { error: false };
                } catch (error) {
                    return { error: (error as Error).message };
                } finally {
                    set({ isLoading: false });
                }
            },

            setRedirectPath: (path: string | null) => {
                set({ redirectPath: path });
            },

            setRole: (role: RoleType | null) => {
                set({ role: role });
            },

            checkAuth: () => {
                const token = localStorage.getItem('authToken');
                if (token) {
                    // In a real app, you'd validate the token with the server
                    // For now, we'll assume it's valid if it exists
                    set({ isAuthenticated: true });
                }
            },
        }),
        {
            name: 'vendor-auth',
            partialize: (state) => ({
                user: state.user,
                isAuthenticated: state.isAuthenticated,
            }),
        }
    )
);
