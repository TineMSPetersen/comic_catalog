import express from "express"
import { EditUserData, GetEditUserData, GetUserData, LoginUser, RegisterUser } from "../controllers/userController.ts";
import authUser from "../middleware/auth.ts";

const userRouter = express.Router();

userRouter.post('/register', RegisterUser);
userRouter.post('/login', LoginUser);
userRouter.post('/getuserdata', GetUserData);
userRouter.post('/getedituserdata', authUser, GetEditUserData);
userRouter.post('/edituser', authUser, EditUserData);

export default userRouter