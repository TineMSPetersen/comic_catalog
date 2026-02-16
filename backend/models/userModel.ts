import mongoose, { Schema } from "mongoose";

export interface IUser {
  username: string;
  email: string;
  password: string;
  avatar: string;
  reading_lists: object;
}

const userSchema = new Schema<IUser>(
  {
    username: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    avatar: { type: String, default: "" },
    password: { type: String, required: true},
    reading_lists: { type: Object, default: {} }
  },
  { timestamps: true }
)

const userModel =
  mongoose.models.user || mongoose.model<IUser>("user", userSchema);

export default userModel;