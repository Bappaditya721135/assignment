import Project from "../models/projectModel.js";
import ErrorHandler from "../utils/errorHandlerClsass.js";
import { sendRes } from "../utils/sendRes.js";

export const createProject = async (req, res, next) => {
    try {
        const { title, description } = req.body;
        const owner = req.user?.id || "";

        if (!title || !owner) {
            return sendRes({ res, statusCode: 400, message: "Title and Owner are required" });
        }

        const project = await Project.create({ title, description, owner });
        sendRes({ res, statusCode: 201, data: project, message: "Project created successfully" });
    } catch (error) {
        next(error);
    }
};

export const projectList = async (req, res, next) => {
    try {
        const owner = req.user?.id || "";

        const projects = await Project
            .find({ owner })
            .select("title description project_id")
            .sort({ createdAt: -1 });

        sendRes({ res, statusCode: 200, data: projects, dataKey: "project_list", message: "Project list" });
    } catch (error) {
        next(error);
    }
};

export const deleteProject = async (req, res, next) => {
    try {
        const { project_id } = req.body || {};
        if (!project_id) return next(new ErrorHandler("Project ID is required", 400));

        const project = await Project.findOneAndDelete({ project_id });

        if (!project) {
            return sendRes({ res, statusCode: 404, message: "Project not found" });
        }

        sendRes({ res, statusCode: 200, message: "Project deleted successfully" });
    } catch (error) {
        next(error);
    }
};
