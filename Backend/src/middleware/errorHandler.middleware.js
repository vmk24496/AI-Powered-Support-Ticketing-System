import { ENV } from "../config/env.config.js";
import { MESSAGES } from "../constant/alert_messages.constant.js";
import { HTTP_STATUSCODE } from "../constant/http_statuscode.constant.js";

export const errorHandler = (error, req, res, next) => {
    if (res.headersSent) return next(error);

    let statusCode = error.statusCode || HTTP_STATUSCODE.INTERNAL_SERVER_ERROR;
    let errorMessage = error.message || MESSAGES.INTERNAL_SERVER_ERROR; 

    // To display error messages from mongoose validators
    if (error.name === 'ValidationError') {
        statusCode = HTTP_STATUSCODE.BAD_REQUEST;
        errorMessage = Object.values(error.errors).map((err) => err.message).join(', ')
    } 
    
    // In production, 500 errors shouldn't leak internal messages. so add mongo duplicate-key (11000) and CastError
    if (error.code === 11000) {
        statusCode = HTTP_STATUSCODE.CONFLICT;
        errorMessage = `${Object.keys(error.keyValue || {}).join(', ')} already exists`;
    } else if(error.name === 'CastError'){
        statusCode = HTTP_STATUSCODE.BAD_REQUEST;
        errorMessage = `Invalid ${err.path}`;
    }

    if(statusCode >= 500) {
        console.error(error);
        if (ENV.NODE_ENV === 'production') {
            errorMessage = MESSAGES.INTERNAL_SERVER_ERROR;
        }
    }

    res.status(statusCode)
        .json({
            status: {
                status: MESSAGES.ERROR,
                statusCode: statusCode,
                customMessage: error.customMessage || ''  // error messages from controller
            },
            errorMessage: errorMessage
        });
}