import { ENV } from '../../config/env.config.js';
import { MESSAGES } from '../../constant/alert_messages.constant.js';
import { HTTP_STATUSCODE } from '../../constant/http_statuscode.constant.js';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { sendSuccess } from '../../utils/sendSuccess.js';
import { REFRESH_TOKEN_TIL_MS } from '../../utils/token.js';
import * as authService from './auth.service.js';

const REFRESH_COOKIE = 'refreshToken';
const cookieOptions = {
    httpOnly: true,
    secure: ENV.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/api/auth',          // cookie is sent only to auth routes
    maxAge: REFRESH_TOKEN_TIL_MS,
};

const getMeta = (req) => ({ userAgent: req.headers['user-agent'], ip: req.ip });


// User registration
export const register = asyncHandler(async (req, res) => {
    const registerUser = await authService.register(req);

    sendSuccess(res, {
        statusCode: HTTP_STATUSCODE.CREATED,
        customMessage: MESSAGES.REGISTRATION_SUCCESS,
        data: registerUser
    });
}, MESSAGES.REGISTRATION_FAILED);

// User Login
export const login = asyncHandler(async (req, res) => {
    const { user, accessToken, refreshToken } = await authService.login(req.body, getMeta(req));
    res.cookie(REFRESH_COOKIE, refreshToken, cookieOptions);

    sendSuccess(res, {
        statusCode: HTTP_STATUSCODE.OK,
        customMessage: MESSAGES.LOGIN_SUCCESS,
        data: { user, accessToken }
    });
}, MESSAGES.LOGIN_FAILED);

// Refresh the token
export const refresh = asyncHandler(async (req, res) => {
    const { user, accessToken, refreshToken } = await authService.refresh(req.cookies[REFRESH_COOKIE], getMeta(req));
    res.cookie(REFRESH_COOKIE, refreshToken, cookieOptions);

    sendSuccess(res, {
        // statusCode: HTTP_STATUSCODE.OK,
        // customMessage: MESSAGES.REFRESH_TOKEN_SUCCESS,
        data: { user, accessToken }
    });
}, MESSAGES.REFRESH_TOKEN_INVALID);

// User logout
export const logout = asyncHandler(async (req, res) => {
    await authService.logout(req.cookies[REFRESH_COOKIE]);
    res.clearCookie(REFRESH_COOKIE, { ...cookieOptions, maxAge: undefined });
    
    sendSuccess(res, {
        statusCode: HTTP_STATUSCODE.OK,
        customMessage: MESSAGES.LOGOUT_SUCCESS,
    });
}, MESSAGES.LOGOUT_FAILED);

// Get user logged in details
export const getMe = asyncHandler(async (req, res) => {
    const user = await authService.getMe(req.user.id);
    
    sendSuccess(res, {
        statusCode: HTTP_STATUSCODE.OK,
        customMessage: MESSAGES.USER_DETAILS_SUCCESS,
        data: user
    });
}, MESSAGES.USER_DETAILS_FAILED);