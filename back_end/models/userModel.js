import mongoose from "mongoose";
import validator from "validator";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";


const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Name is required"],
        maxLength: [30, "Name cannot exceed 30 characters"],
        minLength: [4, "Name should have more than 4 characters"]
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        validate: [validator.isEmail, "Enter a valid email"],
        unique: [true, "Email already exists"],
    },
    password: {
        type: String,
        required: [true, "Password is required"],
        minLength: [6, "Password must be at least 6 characters"],
        select: false,
    },
    role: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user'
    },
    authToken: {
        token: String,
        createdAt: Date,
        expiresIn: Number // optional: store token expiry in milliseconds
    },
    refresh_token: {
        token: String,
        createdAt: Date
    }
}, { timestamps: true });

// Hash password before saving
userSchema.pre("save", async function(next) {
    if (this.isModified("password")) {
        this.password = await bcrypt.hash(this.password, 10);
    }
    next();
});

// Generate JWT access token
userSchema.methods.getJWTToken = async function(accessTokenExpiry) {
    const token = jwt.sign(
        { id: this._id, role: this.role },
        process.env.JWT_SECRET_KEY,
        { expiresIn: accessTokenExpiry } // e.g., "15m"
    );

    this.authToken = {
        token,
        createdAt: new Date(),
        expiresIn: accessTokenExpiry
    };

    await this.save({ validateBeforeSave: false });
    return token;
};

// Generate refresh token
userSchema.methods.getRefreshToken = async function(refreshTokenExpiry) {
    const refreshToken = jwt.sign(
        { id: this._id },
        process.env.JWT_REFRESH_SECRET_KEY,
        { expiresIn: refreshTokenExpiry } // e.g., "7d"
    );

    this.refresh_token = {
        token: refreshToken,
        createdAt: new Date()
    };

    await this.save({ validateBeforeSave: false });
    return refreshToken;
};

// Compare password
userSchema.methods.comparePassword = async function(password) {
    return await bcrypt.compare(password, this.password);
};

const userModel = mongoose.model("Users", userSchema);

export default userModel;
