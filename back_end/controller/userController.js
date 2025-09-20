import userModel from "../models/userModel.js";
import ErrorHandler from "../utils/errorHandlerClsass.js";
import { sendCookie } from "../utils/sendCookie.js"
import { sendRes } from "../utils/sendRes.js";



// USER REGISTATION
export const registerUser = async (req, res, next) => {
    try {
        const { name, email, password } = req.body || {};
        const user = await userModel.create({ name, email, password });
        if (!user) next(new ErrorHandler("Something went wrong while creating the user", 500))
        sendCookie(user, 200, res);
    } catch (error) {
        next(error)
    }

}


// USER LOGIN
export const loginUser = async (req, res, next) => {
    try {
        const { email, password } = req.body || {};

        if (!email || !password) {
            return next(new ErrorHandler("Please provide email and password", 400));
        }

        const user = await userModel.findOne({ email }).select("+password");
        if (!user) {
            return next(new ErrorHandler("Invalid email or password", 401));
        }
        const isPasswordValid = await user.comparePassword(String(password));
        if (!isPasswordValid) {
            return next(new ErrorHandler("Invalid email or password", 401));
        }

        sendCookie(user, 200, res);

    } catch (error) {
        next(error);
    }
};



export const logoutUser = async (req, res, next) => {
    try {
        const userId = req.user?._id; 
        if (userId) {
            const user = await userModel.findById(userId);
            if (user) {
                user.authToken = undefined;
                user.refreshToken = undefined;
                await user.save();
            }
        }

        res
            .status(200)
            .cookie("token", "", {
                httpOnly: true,
                expires: new Date(0),
                secure: process.env.NODE_ENV === "production",
                sameSite: "strict",
            })
            .json({
                success: true,
                message: "Logged out successfully",
            });
    } catch (error) {
        next(error);
    }
};


export const getAllUsers = async (req, res, next) => {
    try {
        const currentUserId = req.user?._id;

        const users = await userModel
            .find({ _id: { $ne: currentUserId } })
            .select("name email _id");

        sendRes({ 
            res, 
            statusCode: 200, 
            data: users, 
            dataKey: "users", 
            message: "User list fetched successfully" 
        });
    } catch (error) {
        next(error);
    }
};

export const getUserDetails = async (req, res, next) => {
  try {
    const userId = req.user?._id;

    if (!userId) {
      return next(new ErrorHandler("User not authenticated", 401));
    }

    const user = await userModel.findById(userId).select("name email _id");

    if (!user) {
      return next(new ErrorHandler("User not found", 404));
    }

    sendRes({
      res,
      statusCode: 200,
      data: user,
      dataKey: "user",
      message: "User details fetched successfully",
    });
  } catch (error) {
    next(error);
  }
};

