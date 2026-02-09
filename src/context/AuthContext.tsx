import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';
import type { User, AuthState, UserFormData } from '../types';
import { getStorageItem, setStorageItem, removeStorageItem, STORAGE_KEYS } from '../utils/storage';

const STATIC_CREDENTIALS = {
    username: 'admin',
    password: 'admin123',
    name: 'Administrator',
} as const;

interface AuthContextType extends AuthState {
    login: (username: string, password: string) => { success: boolean; error?: string };
    logout: () => void;
    updateProfile: (data: UserFormData) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

interface AuthProviderProps {
    children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
    const [user, setUser] = useState<User | null>(() => {
        return getStorageItem<User>(STORAGE_KEYS.AUTH_USER);
    });

    const isAuthenticated = user !== null;

    useEffect(() => {
        if (user) {
            setStorageItem(STORAGE_KEYS.AUTH_USER, user);
        }
    }, [user]);

    const login = (username: string, password: string): { success: boolean; error?: string } => {
        if (username === STATIC_CREDENTIALS.username && password === STATIC_CREDENTIALS.password) {
            const newUser: User = {
                username,
                name: STATIC_CREDENTIALS.name,
                email: 'admin@company.com',
                phone: '+62 812 3456 7890',
            };
            setUser(newUser);
            setStorageItem(STORAGE_KEYS.AUTH_USER, newUser);
            return { success: true };
        }

        return {
            success: false,
            error: 'Username atau password salah',
        };
    };

    const logout = useCallback(() => {
        setUser(null);
        removeStorageItem(STORAGE_KEYS.AUTH_USER);
    }, []);

    const updateProfile = (data: UserFormData): void => {
        if (!user) return;

        const updatedUser: User = {
            ...user,
            name: data.name,
            username: data.username,
            phone: data.phone,
            email: data.email,
        };

        setUser(updatedUser);
        setStorageItem(STORAGE_KEYS.AUTH_USER, updatedUser);
    };

    const value: AuthContextType = {
        user,
        isAuthenticated,
        login,
        logout,
        updateProfile,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextType {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }

    return context;
}
