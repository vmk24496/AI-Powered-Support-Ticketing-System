import { MESSAGES } from "../constant/alert_messages.constant.js"
import { HTTP_STATUSCODE } from "../constant/http_statuscode.constant.js"
import { sendError } from "../utils/sendError.js"

export const roleHandler = (...allowedRoles) => {
    return (req, res, next) => {
        if (!req.user) {
            return next(sendError(HTTP_STATUSCODE.UNAUTHORIZED, MESSAGES.UNAUTHORIZED));
        }

        if (!allowedRoles.includes(req.user.role)) {
            return next(sendError(HTTP_STATUSCODE.FORBIDDEN, MESSAGES.ACCESS_DENIED_UNAUTHORIZED));
        }

        next();
    }
}