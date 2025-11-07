import { Router } from "express";
import {
  loginUser,
  logoutUser,
  registerUser,
  getProfile
} from "../controllers/user.controller.js";

const userRouter = Router();

userRouter.route("/register").post(registerUser);
userRouter.route("/me").post(getProfile);
userRouter.route("/login").post(loginUser);
userRouter.route("/logout").post(logoutUser);

export default userRouter;
