import { HTTP_STATUSCODE } from "../constant/http_statuscode.constant.js";

export const routeNotFound = (req, res, next) => {
    const error = new Error(`Route Not Found: ${req.originalUrl}`);
    error.statusCode = HTTP_STATUSCODE.NOT_FOUND;

    next(error);
}