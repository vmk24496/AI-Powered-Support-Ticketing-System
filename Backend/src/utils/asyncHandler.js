export const asyncHandler = (fn, failureMessage) => (req, res, next) => {
    return Promise.resolve(fn(req, res, next)).catch((error) => {
        if (failureMessage && !error.customMessage) {
            error.customMessage = failureMessage;
        }
        next(error);
    });
}