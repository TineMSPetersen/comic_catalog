import express from "express"
import { AddComic, ChangeStatus, ChapterCount, ListComics, SetFavorite } from "../controllers/comicController.ts"

const comicRouter = express.Router();

comicRouter.post('/addcomic', AddComic);
comicRouter.get('/listcomics', ListComics);
comicRouter.post('/chaptercount', ChapterCount);
comicRouter.post('/setfavorite', SetFavorite)
comicRouter.post('/changestatus', ChangeStatus)

export default comicRouter