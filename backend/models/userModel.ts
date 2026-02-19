import mongoose, { Schema } from "mongoose";

export interface IUser {
  username: string;
  email: string;
  password: string;
  avatar: string;
  comics: object;
  reading_lists: object;
}

const userComicSchema = new Schema({
  comic_id: { type: String, required: true },
  status: { type: String, enum: ["reading", "completed", "paused"], default: "reading" },
  chosenChapters: { type: [Number], default: [] }
}, { _id: true });

const readingListSchema = new Schema({
  name: { type: String, required: true },
  currentChapter: { type: Number, default: 0 },
  favorite: { type: Boolean, default: false },
  added_comics: { type: [userComicSchema], default: [] }
}, { _id: true });

const userSchema = new Schema<IUser>({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  avatar: { type: String, default: "https://images.pexels.com/photos/7212714/pexels-photo-7212714.jpeg" },
  password: { type: String, required: true },

  comics: {
    type: [userComicSchema],
    default: []
  },

  reading_lists: {
    type: [readingListSchema],
    default: []
  }
}, { timestamps: true });

const userModel =
  mongoose.models.user || mongoose.model<IUser>("user", userSchema);

export default userModel;