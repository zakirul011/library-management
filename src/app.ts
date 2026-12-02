import express from "express";
import authRouter from "./auth/auth.routes";
import bookRouter from "./book/book.routes";
import { sendRensponse } from "./utils/sendResponse";
import globalErrorHandler from "./middleware/globalErrorHandler";

const app = express()

app.use(express.json())

app.get("/", (req, res) => {
    res.send({ msg: "hello" })
})

app.use("/api/auth", authRouter)
app.use("/api/book", bookRouter)

app.use((req, res) => {
    sendRensponse(res, {
        statusCode: 404,
        message: `Page not found at ${req.method} ${req.url}`,
    })
})

app.use(globalErrorHandler)

export default app