import zod from 'zod';

const username = zod
                    .string()
                    .trim()
                    .min(2, 'Username must be at least 2 characters')
                    .max(50, 'Username must be at most 50 characters');

const email = zod
                .string()
                .trim()
                .toLowerCase()
                .email('Enter a valid email');

const password = zod
                    .string()
                    .min(8, 'Password must be at least 8 characters')
                    .max(60, 'Password must be at most 50 characters')
                    .regex(/[A-Z]/, 'Password needs an uppercase letter')
                    .regex(/[a-z]/, 'Password needs an lowercase letter')
                    .regex(/[0-9]/, 'Password needs an number');

const phone = zod
                .string()
                .trim()
                .min(10, 'Please enter 10 digit phone number')
                .regex(/^[6-9]\d{9}$/, 'Invalid phone number');

export const registerSchema = zod.object({
    username,
    email,
    password,
    phone
});

export const loginSchema = zod.object({
    email,
    password: zod.string().min(1, 'Password is required')
});