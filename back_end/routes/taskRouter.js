import express from "express";
import { createTask, updateTask, updateTaskStatus, assignTaskUser, getAllTasks, getTaskById } from "../controller/taskController.js";
import { isAuthenticated } from "../middleware/isAuthenticated.js";

const router = express.Router();

router.route("/get-all-task").get(isAuthenticated, getAllTasks);
router.route("/get-task/:task_id").get(isAuthenticated, getTaskById);
router.route("/create-task").post(isAuthenticated, createTask);
router.route("/update-task/:task_id").post(isAuthenticated, updateTask);
router.route("/update-task-status/:task_id").post(isAuthenticated, updateTaskStatus);
router.route("/assign-task/:task_id").post(isAuthenticated, assignTaskUser);

export default router;
