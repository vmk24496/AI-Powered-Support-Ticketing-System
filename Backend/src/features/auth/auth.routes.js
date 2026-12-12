import express from 'express';

import * as auth from '../auth/auth.controller.js'
import { validateRequest } from '../../middleware/validateRequest.middleware.js';
import { loginSchema, registerSchema } from '../../validators/auth.valitator.js';
import { authLimiter } from '../../middleware/rateLimiter.middleware.js';
import { MESSAGES } from '../../constant/alert_messages.constant.js';

const authRoutes = express.Router();

authRoutes.post('/register', authLimiter, validateRequest(registerSchema, MESSAGES.REGISTRATION_FAILED), auth.register);
authRoutes.post('/login', authLimiter, validateRequest(loginSchema, MESSAGES.LOGIN_FAILED), auth.login);
authRoutes.post('/refresh', auth.refresh);
authRoutes.post('/refresh', auth.logout);
authRoutes.get('/me', auth.getMe);


export default authRoutes;