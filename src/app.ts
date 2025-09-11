import express  from "express"
import type {Request, Response} from "express"

const app = express()

app.use(express.json())


app.get("/", async(_: Request, response: Response) => {
    return response.json("Welcome to homepage")
})



export default app