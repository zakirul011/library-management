import { Router } from "express";
import authMiddleware from "../middleware/auth.middleware";
import bookController from "./book.controller";

const bookRouter = Router()

bookRouter.post("/", bookController.createBook)

bookRouter.get("/", authMiddleware.verifyToken, authMiddleware.authorizedRoles("member"), bookController.getBooks)

bookRouter.get("/:id", bookController.getSingleBook)

bookRouter.patch("/:id", bookController.updateBook)

bookRouter.delete("/:id", bookController.deleteBook)

export default bookRouter