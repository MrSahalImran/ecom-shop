import express from "express";
import {
  authUser,
  deleteUser,
  getUserById,
  getUserProfile,
  getUsers,
  logoutUser,
  registerUser,
  updateUser,
  updateUserProfile,
} from "../controllers/user.controllers.js";
import { admin, protect } from "../middlewares/auth.middlewares.js";

const userRouter = express.Router();

userRouter.route("/").post(registerUser).get(protect, admin, getUsers);
userRouter.post("/logout", protect, logoutUser);
userRouter.post("/login", authUser);
userRouter
  .route("/profile")
  .get(protect, getUserProfile)
  .put(protect, updateUserProfile);
userRouter
  .route("/:id")
  .delete(protect, admin, deleteUser)
  .get(protect, admin, getUserById)
  .put(protect, admin, updateUser);

export default userRouter;
