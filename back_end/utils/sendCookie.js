import jwt from "jsonwebtoken";

export const sendCookie = async (user, statusCode, res) => {
    const authToken = await user.getJWTToken("24h");
    const refreshToken = await user.getRefreshToken("7d");

    const cookieOptions = {
        httpOnly: true,
        sameSite: "Strict",
        secure: process.env.NODE_ENV === "production"
    };

    res
        .status(statusCode)
        .json({
            success: true,
            user,
            authToken,
            refreshToken
        });
};
