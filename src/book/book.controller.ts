import type { RequestHandler } from "express";
import { sendRensponse } from "../utils/sendResponse";
import bookService from "./book.service";

const createBook: RequestHandler = async (req, res) => {
    try {

        const result = await bookService.createBook(req.body)

        sendRensponse(res, {
            statusCode: 200,
            message: "Book created successfully!",
            data: result
        })

    } catch (error) {
        sendRensponse(res, {
            statusCode: 500,
            message: error instanceof Error ? error.message : "Something went wrong!",
            error
        })
    }
}

const bookController = { createBook }

export default bookController