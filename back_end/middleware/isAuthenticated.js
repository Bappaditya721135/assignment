import ErrorHandler from "../utils/errorHandlerClsass.js";
import userModel from "../models/userModel.js";
import jwt from "jsonwebtoken";

export const isAuthenticated = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return next(new ErrorHandler("Please login first", 403));
        }

        const token = authHeader.split(" ")[1];

        let decoded;
        try {
            decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
        } catch (err) {
            if (err.name === "TokenExpiredError") {
                return next(new ErrorHandler("Session expired, please login again", 401));
            } else if (err.name === "JsonWebTokenError") {
                return next(new ErrorHandler("Invalid token, please login again", 401));
            } else {
                return next(new ErrorHandler("Authentication failed", 401));
            }
        }

        req.user = await userModel.findById(decoded.id);

        if (!req.user) {
            return next(new ErrorHandler("User not found", 404));
        }

        next();
    } catch (error) {
        next(error);
    }
};
