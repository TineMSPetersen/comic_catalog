import express from "express"
import { registerUser } from "../controllers/userController.ts";

const userRouter = express.Router();

userRouter.post('/register', registerUser);

export default userRouter