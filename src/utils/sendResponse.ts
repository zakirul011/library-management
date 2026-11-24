import type { Response } from "express";

interface IReponse<T> {
    statusCode: number,
    message: string,
    data?: T,
    error?: any
}

export const sendRensponse = <T>(res: Response, responseData: IReponse<T>) => {
    const { statusCode, message, data, error } = responseData
    res.status(statusCode).json({
        success: statusCode < 400,
        message,
        data,
        error
    })
}