import express from "express"
import { AddComic, ChangeStatus, ChapterCount, GetMultipleComics, GetSingleComic, ListComics, SetFavorite } from "../controllers/comicController.ts"

const comicRouter = express.Router();

comicRouter.post('/addcomic', AddComic);
comicRouter.get('/listcomics', ListComics);
comicRouter.post('/chaptercount', ChapterCount);
comicRouter.post('/setfavorite', SetFavorite)
comicRouter.post('/changestatus', ChangeStatus)
comicRouter.post('/getsingle', GetSingleComic)
comicRouter.post('/getmultiple', GetMultipleComics)

export default comicRouter