export const sendRes = ({ res, statusCode, data, dataKey = "data", message }) => {
    let resObj = {
        success: statusCode >= 200 && statusCode < 300
    };

    if (data) {
        resObj = {
            ...resObj,
            [dataKey]: data
        };
    }

    if (message) {
        resObj.message = message;
    }

    return res.status(statusCode).json(resObj);
};
