export const asyncHandler = (fn, customMessage) => (req, res, next) => {
    return Promise.resolve(fn(req, res, next))
                  .catch((error) => {
                    if (customMessage) {
                      error.customMessage = customMessage;
                    }
                    next(error);
                  });
}
