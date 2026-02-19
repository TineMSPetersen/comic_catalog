import mongoose, { Schema, Document, Model } from "mongoose";

export interface IComics {
  title: string;
  author: string[];
  picture: string;
  chapterCount: number;
  currentChapter: number;
  favorite: boolean;
  status: string;
}

const comicsSchema = new Schema<IComics>(
  {
    title: { type: String, required: true },
    author: { type: [String], default: ["No author listed"] },
    picture: { type: String, required: true },
    chapterCount: {type: Number, default: 1},
    currentChapter: {type: Number, default: 0},
    favorite: { type: Boolean, default: false},
    status: { type: String, default: "Later"}
  },
  { timestamps: true }
)

const comicsModel =
  mongoose.models.comics || mongoose.model<IComics>("comics", comicsSchema);

export default comicsModel;