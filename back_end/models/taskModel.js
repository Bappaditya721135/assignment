import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
    project_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Projects",
        required: [true, "Project ID is required"]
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
    status: {
        type: String,
        enum: ["Todo", "In Progress", "Done"],
        default: "Todo"
    },
    priority: {
        type: String,
        enum: ["Low", "Medium", "High"],
        default: "Medium"
    },
     assignees: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User"
        }
    ],
    due_date: {
        type: Date
    },
    notifications: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Notification"
        }
    ]
}, {
    timestamps: true
});

const Task = mongoose.model("Task", taskSchema);

export default Task;
