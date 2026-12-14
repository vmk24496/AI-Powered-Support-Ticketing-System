export const sendError = (statusCode, errorMessage, customMessage) => {
    const error = new Error(errorMessage);
    error.statusCode = statusCode;

    if (customMessage) {
        error.customMessage = customMessage;
    }

    return error;
}