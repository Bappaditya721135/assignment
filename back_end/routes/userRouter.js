import express from "express";
import { registerUser, loginUser, getAllUsers, getUserDetails } from "../controller/userController.js";
import { isAuthenticated } from "../middleware/isAuthenticated.js";

const router = express.Router();

router.route("/register").post(registerUser);
router.route("/login").post(loginUser);
router.route("/get-all-users").get(isAuthenticated, getAllUsers);
router.route("/user-details").get(isAuthenticated, getUserDetails);


export default router;