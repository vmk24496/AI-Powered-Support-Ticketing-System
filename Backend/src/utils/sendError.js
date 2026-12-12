export const sendError = (statusCode, message, customMessage) => {
    const error = new Error(message);
    error.statusCode = statusCode;

    if (customMessage) {
        error.customMessage = customMessage;
    }

    return error;
}