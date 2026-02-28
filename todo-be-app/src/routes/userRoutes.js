import express from "express";
import {
  getUsers,
  registerUser,
  loginUser,
  logoutUser,
} from "../controllers/userController.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/get_users", getUsers);
router.post("/logout", logoutUser);

export default router;
