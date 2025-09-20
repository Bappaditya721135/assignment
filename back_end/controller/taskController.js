import Task from "../models/taskModel.js";
import ErrorHandler from "../utils/errorHandlerClsass.js";
import { sendRes } from "../utils/sendRes.js";
import projectModel from "../models/projectModel.js";

export const createTask = async (req, res, next) => {
    try {
        const userId = req.user?.id || "";
        const { project_id, title, description, priority, due_date } = req.body;

        if (!project_id || !title) {
            return sendRes({ res, statusCode: 400, message: "Project ID and Title are required" });
        }

        const project = await projectModel.findById(project_id);
        if (!project) {
            return sendRes({ res, statusCode: 404, message: "Project not found" });
        }

        const task = await Task.create({
            project_id,
            title,
            description,
            priority,
            assignees: [userId],
            due_date
        });

        sendRes({ res, statusCode: 200, data: task, message: "Task created successfully" });
    } catch (error) {
        next(error);
    }
};

export const updateTask = async (req, res, next) => {
    try {
        const { task_id } = req.params;
        const { title, description, priority, assignees, due_date } = req.body;

        const updateFields = {};
        if (title !== undefined) updateFields.title = title;
        if (description !== undefined) updateFields.description = description;
        if (priority !== undefined) updateFields.priority = priority;
        if (assignees !== undefined) updateFields.assignees = assignees;
        if (due_date !== undefined) updateFields.due_date = due_date;

        const task = await Task.findByIdAndUpdate(task_id, updateFields, {
            new: true,
            runValidators: true
        });

        if (!task) {
            return sendRes({ res, statusCode: 404, message: "Task not found" });
        }

        sendRes({ res, statusCode: 200, data: task, message: "Task updated successfully" });
    } catch (error) {
        next(error);
    }
};

export const updateTaskStatus = async (req, res, next) => {
    try {
        const { task_id } = req.params;
        const { status } = req.body;

        const statusText =
            status == 0 ? "Todo" :
                status == 1 ? "In Progress" :
                    status == 2 ? "Done" : "";

        if (!["Todo", "In Progress", "Done"].includes(statusText)) {
            return sendRes({ res, statusCode: 400, message: "Invalid status value" });
        }

        const task = await Task.findByIdAndUpdate(
            task_id,
            { status: statusText },
            { new: true, runValidators: true }
        );

        if (!task) {
            return sendRes({ res, statusCode: 404, message: "Task not found" });
        }

        sendRes({ res, statusCode: 200, data: task, message: "Task status updated successfully" });
    } catch (error) {
        next(error);
    }
};

export const assignTaskUser = async (req, res, next) => {
    console.log("assing ran")
    console.log(req.body)
    try {
        const { task_id } = req.params;
        const { assignee_id } = req.body;
        console.log("task id", task_id);
        console.log("req body", req.body);

        if (!task_id || !assignee_id) {
            return sendRes({ res, statusCode: 400, message: "Task ID and assignee ID are required" });
        }

        const task = await Task.findById(task_id);

        if (!task) {
            return sendRes({ res, statusCode: 404, message: "Task not found" });
        }

        if (!task.assignees.includes(assignee_id)) {
            task.assignees.push(assignee_id);
            await task.save();
        }

        sendRes({ res, statusCode: 200, data: task, message: "User assigned successfully" });
    } catch (error) {
        next(error);
    }
};

export const getAllTasks = async (req, res, next) => {
    try {
        const userId = req.user?.id;
        const { priority, status, project_id } = req.query; 

        let filter = { assignees: userId };

        if (priority) filter.priority = priority;
        if (status) filter.status = status;
        if (project_id) filter.project_id = project_id; 

        const tasks = await Task.find(filter)
            .select("title description priority status due_date project_id assignees")
            .sort({ createdAt: -1 });

        sendRes({
            res,
            statusCode: 200,
            data: tasks,
            dataKey: "tasks",
            message: "Tasks fetched successfully"
        });
    } catch (error) {
        next(error);
    }
};

export const getTaskById = async (req, res, next) => {
  try {
    const { task_id } = req.params;

    if (!task_id) {
      return sendRes({ res, statusCode: 400, message: "Task ID is required" });
    }

    const task = await Task.findById(task_id)
      .select("title description priority status due_date project_id assignees");

    if (!task) {
      return sendRes({ res, statusCode: 404, message: "Task not found" });
    }

    sendRes({
      res,
      statusCode: 200,
      data: task,
      message: "Task fetched successfully"
    });
  } catch (error) {
    next(error);
  }
};

