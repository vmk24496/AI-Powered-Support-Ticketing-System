import { rateLimit } from 'express-rate-limit';
import { MESSAGES } from '../constant/alert_messages.constant.js';
import { HTTP_STATUSCODE } from '../constant/http_statuscode.constant.js';

export const authRateLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 20,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        status: {
            status: MESSAGES.ERROR,
            statusCode: HTTP_STATUSCODE.TOO_MANY_REQUESTS,
            customMessage: MESSAGES.ERROR
        },
        errorMessage: MESSAGES.TOO_MANY_REQUESTS
    },
});