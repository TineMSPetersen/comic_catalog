import validator from "validator";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import type { Request, Response } from "express-serve-static-core";
import userModel from "../models/userModel.ts";

const createToken = (id: string) => {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error("JWT_SECRET is not defined");
  }

  return jwt.sign({ id }, secret);
};

const RegisterUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const { username, email, password } = req.body;

    // Checking is user already exists
    const exists = await userModel.findOne({ email });

    if (exists) {
      res.json({ success: false, message: "User already exists" });
      return;
    }

    // Validating email format and strong password
    if (!validator.isEmail(email)) {
      res.json({ success: false, message: "Enter valid email" });
      return;
    }

    if (password.length < 8) {
      res.json({
        success: false,
        message: "Enter a stronger password. 8 characters or more.",
      });
      return;
    }

    // Hashing user password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Store data in database
    const newUser = new userModel({
      username,
      email,
      password: hashedPassword,
    });

    const user = await newUser.save();

    const token = createToken(user._id);
    res.json({ success: true, token });
  } catch (error: any) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
    });
  }
};

const LoginUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;

    const user = await userModel.findOne({ email });
    if (!user) {
      res.json({success: false, message: "User does not exist"})
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (isMatch) {
      const token = createToken(user._id)
      res.json({success: true, token})
    } else {
      res.json({success: false, message: "Wrong password"})
    }

  } catch (error: any) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
    });
  }
}

export { RegisterUser, LoginUser }