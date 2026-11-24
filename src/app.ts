import express from "express";
import authRouter from "./auth/auth.routes";
import bookRouter from "./book/book.routes";

const app = express()

app.use(express.json())

app.get("/", (req, res) => {
    res.send({ msg: "hello" })
})

app.use("/api/auth", authRouter)
app.use("/api/book", bookRouter)

export default app