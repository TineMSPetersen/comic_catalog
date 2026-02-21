import mongoose, { Schema, Document, Model } from "mongoose";

export interface IComic {
  title: string;
  author: string[];
  picture: string;
  chapterCount: number;
  specialsCount: number;
}

const comicSchema = new Schema<IComic>(
  {
    title: { type: String, required: true },
    author: { type: [String], default: ["No author listed"] },
    picture: { type: String, required: true },
    chapterCount: {type: Number, default: 1},
    specialsCount: { type: Number, default: 0 },
  },
  { timestamps: true }
)

const comicModel =
  mongoose.models.comic || mongoose.model<IComic>("comic", comicSchema);

export default comicModel;