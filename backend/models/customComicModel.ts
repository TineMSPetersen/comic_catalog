import mongoose, { Schema } from "mongoose";

export interface ICustomComic {
  title: string;
  author: string[];
  picture: string;
  status: string;
  chapterCount: number;
  currentChapter: number;
  favorite: boolean;
}

const customComicSchema = new Schema<ICustomComic>(
  {
    title: { type: String, required: true },
    author: { type: [String], default: ["No author listed"] },
    picture: { type: String, required: true },
    status: { type: String, default: "Later"},
    chapterCount: {type: Number, default: 1},
  },
  { timestamps: true }
)

const customComicModel =
  mongoose.models.customComic || mongoose.model<ICustomComic>("comic", customComicSchema);

export default customComicModel;