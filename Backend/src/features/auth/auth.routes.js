import express from 'express';

import * as auth from '../auth/auth.controller.js'
import { validateRequest } from '../../middleware/validateRequest.middleware.js';
import { loginSchema, registerSchema } from '../../validators/auth.valitator.js';
import { authRateLimiter } from '../../middleware/authRateLimiter.middleware.js';
import { MESSAGES } from '../../constant/alert_messages.constant.js';
import { authHandler } from '../../middleware/authHandler.middleware.js';

const authRoutes = express.Router();

authRoutes.post('/register', authRateLimiter, validateRequest(registerSchema, MESSAGES.REGISTRATION_FAILED), auth.register);
authRoutes.post('/login', authRateLimiter, validateRequest(loginSchema, MESSAGES.LOGIN_FAILED), auth.login);
authRoutes.post('/refresh', auth.refresh);
authRoutes.post('/logout', auth.logout);
authRoutes.get('/me', authHandler, auth.getMe);

export default authRoutes;