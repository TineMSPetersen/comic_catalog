import type { Request, Response } from "express-serve-static-core";
import comicsModel from "../models/comicsModel.ts";

const AddComic = async (req: Request, res: Response): Promise<void> => {
  try {
    const { title, author, picture, chapterCount } = req.body;

    const comicData = {
      title,
      author,
      picture,
      chapterCount,
    };

    const comic = new comicsModel(comicData);
    await comic.save();

    res.json({ success: true, message: "Comic Added!" });
  } catch (error: any) {
    console.error(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

const ListComics = async (req: Request, res: Response): Promise<void> => {
  try {
    const comics = await comicsModel.find();

    res.json({
      success: true,
      comics,
    });
  } catch (error: any) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
    });
  }
};

const GetSingleComic = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { comicId } = req.body;

    if (!comicId || typeof comicId !== "string") {
      return res
        .status(400)
        .json({ success: false, message: "Invalid comic Id" });
    }

    const comicData = await comicsModel.findById(comicId);

    if (!comicData) {
      return res
        .status(404)
        .json({ success: false, message: "Comic not found" });
    }

    return res.json({ success: true, comicData });
  } catch (error: any) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
    });
  }
};

const GetMultipleComics = async (req: Request, res: Response): Promise<Response> => {
  
  try {
    const { comicIds } = req.body;

    if (
      !comicIds ||
      !Array.isArray(comicIds) ||
      comicIds.some(id => typeof id !== "string")
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid comicIds.",
      });
    }

    const comicsData = await comicsModel.find({
      _id: { $in: comicIds },
    });

    if (!comicsData || comicsData.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No comics found for the given IDs",
      });
    }

    console.log(comicsData)
    return res.json({ success: true, comicsData });

  } catch (error: any) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
    });
  }
}

const ChapterCount = async (req: Request, res: Response): Promise<void> => {
  try {
    const { comicId, chapterCount, currentChapter } = req.body;

    const comic = await comicsModel.findById(comicId);

    if (currentChapter > chapterCount) {
      res.json({
        success: false,
        message: "Current chapter can't exceed chapter count",
        comic,
      });
    }
    if (currentChapter < 0) {
      res.json({
        success: false,
        message: "Current chapter can't be negative",
      });
    }

    if (currentChapter === chapterCount) comic.status = "Complete";
    if (currentChapter < chapterCount) comic.status = "Reading";

    comic.currentChapter = currentChapter;

    await comic.save();

    res.json({ success: true, message: "Chapter count udpated", comic });
  } catch (error: any) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
    });
  }
};

const SetFavorite = async (req: Request, res: Response): Promise<void> => {
  try {
    const { comicId } = req.body;

    const comic = await comicsModel.findById(comicId);

    comic.favorite = !comic.favorite;

    await comic.save();

    res.json({ success: true, comic });
  } catch (error: any) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
    });
  }
};

const ChangeStatus = async (req: Request, res: Response): Promise<void> => {
  try {
    const { comicId, status } = req.body;

    const comic = await comicsModel.findById(comicId);

    if (status === "Complete") comic.currentChapter = comic.chapterCount;

    comic.status = status;

    if (comic.currentChapter === comic.chapterCount) comic.status = "Complete";

    await comic.save();

    res.json({ success: true, comic });
  } catch (error: any) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
    });
  }
};

export { AddComic, ListComics, GetSingleComic, GetMultipleComics, ChapterCount, SetFavorite, ChangeStatus };
