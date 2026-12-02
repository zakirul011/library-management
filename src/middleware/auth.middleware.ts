import type { NextFunction, Request, RequestHandler, Response } from "express";
import type { JwtPayload } from "jsonwebtoken";
import { jwtHelpers } from "../utils/jwtHelpers";
import { sendRensponse } from "../utils/sendResponse";

const verifyToken: RequestHandler = (req, res, next) => {
    const token = req.headers.authorization

    if (!token) {
        return sendRensponse(res, {
            statusCode: 401,
            message: "Unauthorized access!"
        })
    }

    try {
        const decoded = jwtHelpers.verifyToken(token as string)
        req.user = decoded as JwtPayload
        next()
    } catch (error) {
        return sendRensponse(res, {
            statusCode: 401,
            message: "Invalid or expired token!",
            error
        })
    }
}


const authorizedRoles = (...roles: string[]) => {
    return (req: Request, res: Response, next: NextFunction) => {
        const user = req.user

        if (!user) {
            return sendRensponse(res, {
                statusCode: 401,
                message: "Unauthorized Access!"
            })
        }

        if (!roles.includes(user.role)) {
            return sendRensponse(res, {
                statusCode: 403,
                message: "Forbidden: You don't have access!"
            })
        }

        next()
    }
}

const authMiddleware = { verifyToken, authorizedRoles }

export default authMiddleware