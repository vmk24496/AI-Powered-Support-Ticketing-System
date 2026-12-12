export const sendError = (statusCode, message) => {
    const error = new Error(message);
    error.statusCode = statusCode;


    return error;
}