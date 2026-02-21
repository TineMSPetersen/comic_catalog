import express from "express"
import { EditUserData, GenerateToken, GetEditUserData, GetUserData, LoginUser, RegisterUser } from "../controllers/userController.ts";
import authUser from "../middleware/auth.ts";

const userRouter = express.Router();

userRouter.post('/register', RegisterUser);
userRouter.post('/login', LoginUser);
userRouter.post('/getuserdata', GetUserData);
userRouter.post('/getedituserdata', authUser, GetEditUserData);
userRouter.post('/edituser', authUser, EditUserData);
userRouter.post('/generatetoken', authUser, GenerateToken)

export default userRouter