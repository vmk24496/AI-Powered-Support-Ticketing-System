import jwt from 'jsonwebtoken';

import { MESSAGES } from "../constant/alert_messages.constant.js";
import { HTTP_STATUSCODE } from "../constant/http_statuscode.constant.js";
import { sendError } from "../utils/sendError.js";
import { ENV } from '../config/env.config.js';

export const authHandler = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            throw sendError(HTTP_STATUSCODE.UNAUTHORIZED, MESSAGES.ACCESS_DENIED_UNAUTHORIZED_NOTOKEN, MESSAGES.UNAUTHORIZED);
        }

        const token = authHeader.split(' ')[1];
        const decode = jwt.verify(token, ENV.JWT_SECRET_KEY);

        req.user = {
            id: decode.id,
            email: decode.email,
            role: decode.role
        }

        next();

    } catch (error) {
        if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
            error.statusCode = HTTP_STATUSCODE.UNAUTHORIZED;
            error.message = MESSAGES.TOKEN_INVALID_EXPIRED;
        }

        next(error);
    }
}