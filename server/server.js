import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser"
import "dotenv/config"

const app = express()

app.use(cors(
    {
        origin: process.env.CLIENT_URL,
        credentials: true
    }
))
app.use(express.json())
app.use(cookieParser())

app.get("/", (_req, res) => res.send("SERVER IS LIVE"))

const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log(`server is start on port no ${port}`)
})