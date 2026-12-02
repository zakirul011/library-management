import type { NextFunction, Request, Response } from "express";
import { sendRensponse } from "../utils/sendResponse";

const globalErrorHandler = (error: any, req: Request, res: Response, next: NextFunction) => {
    const statusCode = error.statusCode ?? 500
    const message = error.message || "Internal Server Error"

    sendRensponse(res, {
        statusCode,
        message,
        error
    })
}

export default globalErrorHandler