import validator from "validator";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import type { Request, Response } from "express-serve-static-core";
import userModel from "../models/userModel.ts";

const createToken = (id: string, username: string) => {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error("JWT_SECRET is not defined");
  }

  return jwt.sign({ userId: id, username }, secret, { expiresIn: "7d" });
};

const GenerateToken = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { userId, username } = req.body;

    if (!userId || !username) {
      return res.json({ success: false, message: "Invalid data" });
    }

    const token = createToken(userId, username);

    return res.json({ success: true, token });

  } catch (error: any) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
    });
  }
};

const RegisterUser = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { username, email, password } = req.body;

    // Checking is user already exists
    const exists = await userModel.findOne({ email });

    if (exists) {
      return res.json({ success: false, message: "User already exists" });
    }

    // Validating email format and strong password
    if (!validator.isEmail(email)) {
      return res.json({ success: false, message: "Enter valid email" });
    }

    if (password.length < 8) {
      return res.json({
        success: false,
        message: "Enter a stronger password. 8 characters or more.",
      });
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

    const token = createToken(user._id, user.username);
    return res.json({ success: true, token });
  } catch (error: any) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
    });
  }
};

const LoginUser = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { email, password } = req.body;

    const user = await userModel.findOne({ email });
    if (!user) {
      return res.json({ success: false, message: "User does not exist" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.json({ success: false, message: "Wrong password" });
    }

    const token = createToken(user._id, user.username);
    return res.json({ success: true, token });
  } catch (error: any) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
    });
  }
};

const GetUserData = async (req: Request, res: Response): Promise<Response> => {
  try {
    let { username } = req.body;

    if (!username || typeof username !== "string") {
      return res
        .status(400)
        .json({ success: false, message: "Invalid username" });
    }

    username = username.toLowerCase();
    const userData = await userModel
      .findOne(
        { username: { $regex: `^${username}$`, $options: "i" } },
        { username: 1, avatar: 1, comics: 1, readinglists: 1, _id: 0 },
      )
      .lean();

    if (!userData) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    return res.json({ success: true, userData });
  } catch (error: any) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
    });
  }
};

const GetEditUserData = async (
  req: Request,
  res: Response,
): Promise<Response> => {
  try {
    const { userId } = req.body;

    if (!userId || typeof userId !== "string") {
      return res
        .status(400)
        .json({ success: false, message: "Invalid user ID" });
    }

    const userData = await userModel.findById(userId).select("-password");

    if (!userData) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    return res.json({ success: true, userData });
  } catch (error: any) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
    });
  }
};

const EditUserData = async (req: Request, res: Response): Promise<Response> => {
  try {
    const {
      userId,
      username,
      email,
      avatar,
      changingPassword,
      password,
      newPassword,
    } = req.body;

    if (!userId || typeof userId !== "string") {
      return res
        .status(400)
        .json({ success: false, message: "Invalid user ID" });
    }

    if (!username || !email || !avatar) {
      return res.status(400).json({ success: false, message: "Invalid data" });
    }

    if (typeof changingPassword !== "boolean") {
      return res.status(400).json({ success: false, message: "Invalid flag" });
    }

    const userData = await userModel.findById(userId);

    if (!userData) {
      return res.status(404).json({ message: "User not found" });
    }

    userData.username = username;
    userData.email = email;
    userData.avatar = avatar;

    if (changingPassword === true) {
      if (!password || !newPassword) {
        return res
          .status(400)
          .json({ success: false, message: "Invalid data" });
      }

      const isMatch = await bcrypt.compare(password, userData.password);

      if (!isMatch) {
        return res
          .status(401)
          .json({ success: false, message: "Wrong password" });
      }

      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(newPassword, salt);

      userData.password = hashedPassword;
    }

    await userData.save();
    return res.json({ success: true, message: "Updated user info" });
  } catch (error: any) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
    });
  }
};

export { GenerateToken, RegisterUser, LoginUser, GetUserData, GetEditUserData, EditUserData };
