export type Role = 'customer' | 'agent' | 'lead' | 'admin';

export interface User {
    usedId: string;
    username: string;
    email: string;
    phone: string;
    role: Role;
    status: boolean;
    createdAt: string;
    updatedAt: string;
    team?: string;
    lastLoginAt?: string;
}

export interface LoginRequest {
    email: string;
    password: string;
}

export interface RegisterRequest {
    username: string;
    email: string;
    password: string;
    phone: string;
}

export interface AuthPayload {
    user: User;
    accessToken: string;
}