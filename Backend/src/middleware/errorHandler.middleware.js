import { MESSAGES } from "../constant/alert_messages.constant.js";
import { HTTP_STATUSCODE } from "../constant/http_statuscode.constant.js";

export const errorHandler = (error, req, res, next) => {
    let statusCode = error.statusCode || HTTP_STATUSCODE.INTERNAL_SERVER_ERROR;
    let errorMessage = error.message || MESSAGES.INTERNAL_SERVER_ERROR;

    // display custom messages from mongoose ValidationError
    if (error.name === 'ValidationError') {
        statusCode = HTTP_STATUSCODE.BAD_REQUEST;
        errorMessage = Object.values(error.errors).map((err) => err.message).join(', ');
    }

    res.status(statusCode)
        .json({
            status: {
                status: MESSAGES.ERROR,
                statusCode: statusCode,
                custom_message: error.customMessage || errorMessage
            },
            errorMessage: errorMessage
        });
}