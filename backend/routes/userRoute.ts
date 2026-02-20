import express from "express"
import { EditUserData, GetEditUserData, GetUserData, LoginUser, RegisterUser } from "../controllers/userController.ts";

const userRouter = express.Router();

userRouter.post('/register', RegisterUser);
userRouter.post('/login', LoginUser);
userRouter.post('/getuserdata', GetUserData);
userRouter.post('/getedituserdata', GetEditUserData);
userRouter.post('/edituser', EditUserData);

export default userRouter