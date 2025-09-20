import express from "express"
import { createProject, deleteProject, projectList } from "../controller/projectController.js";
import { isAuthenticated } from "../middleware/isAuthenticated.js";


const router = express.Router();

router.route("/create-project").post(isAuthenticated, createProject);
router.route("/project-list").get(isAuthenticated, projectList);
router.route("/delete-project").post(isAuthenticated, deleteProject);



export default router;