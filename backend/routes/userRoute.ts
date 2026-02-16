import express from "express"
import { LoginUser, RegisterUser } from "../controllers/userController.ts";

const userRouter = express.Router();

userRouter.post('/register', RegisterUser);
userRouter.post('/login', LoginUser);

export default userRouter