import type { RequestHandler } from "express";
import { sendRensponse } from "../utils/sendResponse";
import { authService } from './auth.service';

const register: RequestHandler = async (req, res) => {
    try {
        const result = await authService.register(req.body)

        sendRensponse(res, {
            statusCode: 200,
            message: "User registered successfully!",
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


const login: RequestHandler = async (req, res) => {
    try {
        const { email, password } = req.body
        const data = await authService.login(email, password)

        sendRensponse(res, {
            statusCode: 200,
            message: "User login successful!",
            data
        })

    } catch (error: any) {
        sendRensponse(res, {
            statusCode: 500,
            message: error instanceof Error ? error.message : "Something went wrong!",
            error
        })
    }
}

export const authController = {
    register, login
}