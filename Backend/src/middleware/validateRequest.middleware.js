import { HTTP_STATUSCODE } from "../constant/http_statuscode.constant.js";
import { sendError } from "../utils/sendError.js";

export const validateRequest = (schema, customMessage) => (req, res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
        const errorMessage = result.error.issues.map((err) => err.message).join(', ');
        return next(sendError(HTTP_STATUSCODE.BAD_REQUEST, errorMessage, customMessage));
    }
    req.body = result.data;
    next();
}