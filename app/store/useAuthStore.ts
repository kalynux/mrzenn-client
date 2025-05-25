import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

interface User {
    name: string;
    email: string;
}

interface AuthState {
    user: User | null;
    isLoading: boolean;
    error: string;
    login: (name: string, email: string) => void;
    logout: () => void;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            isLoading: false,
            error: '',
            login: async (name, email) => {
                set({ isLoading: true, error: '' });
                try {
                    const response = await fetch('/api/login', {
                        method: 'POST',
                        body: JSON.stringify({ name, email }),
                    });
                    const data = await response.json();
                    if (!response.ok) throw new Error(data.message);

                    set({ user: data.user, isLoading: false });
                } catch (err: unknown) {
                    let errorMessage = 'An error occurred';
                    if (err instanceof Error) {
                        errorMessage = err.message;
                    }
                    set({ error: errorMessage, isLoading: false });
                }
            },
            logout: () => set({ user: null }),
        }),
        {
            name: 'auth-storage',
            storage: createJSONStorage(() => sessionStorage),
        }
    )
);
