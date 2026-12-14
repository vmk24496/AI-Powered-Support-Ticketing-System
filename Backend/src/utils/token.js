import jwt from 'jsonwebtoken';
import crypto from 'crypto';

import { ENV } from '../config/env.config.js';

// Refresh token till millseconds
export const REFRESH_TOKEN_TIL_MS = (Number(ENV.REFRESH_TOKEN_DAYS) || 2) * 24 * 60 * 60 * 1000;

// Sign to Access Token
export const signAccessToken = (user) => {
    return jwt.sign(
        { id: user.id, email:user.email, role: user.role },
        ENV.JWT_SECRET_KEY,
        {
            expiresIn: ENV.JWT_EXPIRES_IN
        }
    );
}

// Verify to Access Token
export const verifyAccessToken = (token) => jwt.verify(token, ENV.JWT_SECRET_KEY);

// Generate Refresh Token
export const generateRefreshToken = () => crypto.randomBytes(40).toString('hex');

// Hash token
export const hashToken = (token) => crypto.createHash('sha256').update(token).digest('hex');