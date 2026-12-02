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

const getBooks: RequestHandler = async (req, res) => {
    try {
        const result = await bookService.getBooks(req.query.search as string)

        sendRensponse(res, {
            statusCode: 200,
            message: "Book retrieved successfully!",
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

const getSingleBook: RequestHandler = async (req, res) => {
    try {
        const id = req.params.id
        const result = await bookService.getSingleBook(id as string)

        sendRensponse(res, {
            statusCode: 200,
            message: "Book retrieved successfully!",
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

const updateBook: RequestHandler = async (req, res) => {
    try {
        const id = req.params.id
        const result = await bookService.updateBook(id as string, req.body)

        sendRensponse(res, {
            statusCode: 200,
            message: "Book updated successfully!",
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

const deleteBook: RequestHandler = async (req, res) => {
    try {
        const id = req.params.id
        const result = await bookService.deleteBook(id as string)

        sendRensponse(res, {
            statusCode: 200,
            message: "Book deleted successfully!",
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

const bookController = { createBook, getBooks, getSingleBook, updateBook, deleteBook }

export default bookController