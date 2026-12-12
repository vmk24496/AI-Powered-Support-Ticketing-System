import { HTTP_STATUSCODE } from "../constant/http_statuscode.constant.js";
import { sendError } from "../utils/sendError.js";

export const validateRequest = (schema, failureMessage) => (req, res, next) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
        const message = result.error.issues.map((i) => i.message).join(', ');
        return next(sendError(HTTP_STATUSCODE.BAD_REQUEST, message, failureMessage));
    }
    req.body = result.data;
    next();
};