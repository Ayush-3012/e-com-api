import { User } from "../models/user.model.js";
import type { Request, Response } from "express";
import bcrypt from "bcrypt";
import { generateToken } from "../middlewares/auth.middleware.js";

export const registerUser = async (req: Request, res: Response) => {
  try {
    const { email, password, name } = req.body;
    const foundUser = await User.findOne({ email });
    if (foundUser)
      return res.status(400).json({ message: "Email already in use" });

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email))
      return res.status(400).json({ message: "Invalid email format" });

    if (typeof password !== "string" || password.length < 6)
      return res
        .status(400)
        .json({ message: "Password must be at least 6 characters" });

    const hashedPassword = await bcrypt.hash(password.toString(), 10);
    const newUser = new User({
      name,
      email,
      password: hashedPassword,
    });

    await newUser.save();
    return res.status(201).json({ message: "User registered" });
  } catch (error: any) {
    return res.status(500).json({ message: error.message });
  }
};
export const loginUser = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "User not found" });

    const passwordMatched = await user.validatePassword(password);
    if (!passwordMatched)
      return res.status(400).json({ message: "Invalid password" });

    const token = generateToken(user._id.toString());
    res.cookie(process.env.COOKIE_NAME as string, token, {
      httpOnly: true,
      path: "/",
      domain: "localhost",
      secure: true,
      signed: true,
    });
    return res.status(200).json({ message: "User Login Successfull" });
  } catch (error: any) {
    return res.status(500).json({ message: error.message });
  }
};
export const logoutUser = async (req: Request, res: Response) => {
  try {
    res.clearCookie(process.env.COOKIE_NAME as string, {
      httpOnly: true,
      domain: "localhost",
      secure: true,
      signed: true,
      path: "/",
    });

    return res.json({ message: "User Logged out successfully" });
  } catch (error: any) {
    return res.status(500).json({ message: error.message });
  }
};

export const getProfile = async (req: Request, res: Response) => {
  try {
    const user = await User.findById(req.userId).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });
    return res.status(200).json({ user });
  } catch (error: any) {
    return res.status(500).json({ message: error.message });
  }
};
