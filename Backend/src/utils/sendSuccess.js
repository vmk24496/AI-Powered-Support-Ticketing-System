import { MESSAGES } from "../constant/alert_messages.constant.js";
import { HTTP_STATUSCODE } from "../constant/http_statuscode.constant.js";

export const sendSuccess = (
    res,
    {
        statusCode = HTTP_STATUSCODE.OK,
        customMessage = '',
        data = null,
        length = 0
    } = {}
) => {
    if (length > 0) {
        return res.status(statusCode)
            .json({
                status: {
                    status: MESSAGES.SUCCESS,
                    statusCode: statusCode,
                    customMessage: customMessage || MESSAGES.SUCCESS
                },
                data: data,
                length: length
            });

    } else {
        return res.status(statusCode)
            .json({
                status: {
                    status: MESSAGES.SUCCESS,
                    statusCode: statusCode,
                    customMessage: customMessage || MESSAGES.SUCCESS
                },
                data: data,
            });

    }
};