import mongoose from "mongoose";
import { nanoid } from "nanoid";

const projectSchema = new mongoose.Schema({
    project_id: {
        type: String,
        unique: true
    },
    title: {
        type: String,
        required: [true, "Title is required"],
        maxLength: [50, "Title cannot exceed 50 characters"],
        minLength: [3, "Title should have more than 3 characters"]
    },
    description: {
        type: String,
        maxLength: [500, "Description cannot exceed 500 characters"]
    },
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: [true, "Owner is required"]
    }
}, {
    timestamps: true
});

projectSchema.pre("save", function (next) {
    if (!this.project_id) {
        this.project_id = nanoid(10);
    }
    next();
});

const projectModel = mongoose.model("Projects", projectSchema);

export default projectModel;
