import zod from 'zod';

const email = zod.string().trim().toLowerCase().email('Enter a valid email');
const password = zod
                    .string()
                    .min(6, 'Password must be at least 6 characters')
                    .max(50, 'Password must be at most 50 characters')
                    .regex(/[A-Z]/, 'Password needs an uppercase letter')
                    .regex(/[a-z]/, 'Password needs an lowercase letter')
                    .regex(/[0-9]/, 'Password needs an number');

export const registerSchema = zod.object({
    username: zod.string().trim()
                .min(3, 'Username must be at least 3 characters')
                .max(100, 'Username must be at most 100 characters'),
    email,
    password,
    phone: zod.string().trim()
                .regex(/^[6-9]\d{9}$/, 'Invalid phone number')
});

export const loginSchema = zod.object({
    email,
    password: zod.string().min(1, 'Password is required')
});