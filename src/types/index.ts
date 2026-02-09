export interface User {
    username: string;
    name: string;
    email?: string;
    phone?: string;
}

export interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
}

export interface Division {
    id: string;
    name: string;
}

export interface Employee {
    id: string;
    image: string;
    name: string;
    phone: string;
    division: Division;
    position: string;
}

export interface EmployeeFormData {
    image: string;
    name: string;
    phone: string;
    divisionId: string;
    position: string;
}

export interface UserFormData {
    name: string;
    username: string;
    phone?: string;
    email?: string;
}

export interface PaginationState {
    currentPage: number;
    totalPages: number;
    totalItems: number;
    itemsPerPage: number;
}

export interface EmployeeQueryParams {
    page: number;
    search: string;
    divisionId?: string;
}

export type ThemeMode = 'light' | 'dark' | 'system';

export interface ThemeState {
    mode: ThemeMode;
    isDark: boolean;
}
