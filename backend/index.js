import express from 'express'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import router from './routes/chatbot.route.js'
import cors from 'cors'
const app = express()

dotenv.config()
const port = process.env.PORT || 3000

app.use(express.json());
app.use(cors())
// database connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("connected to mongodb")
    })
    .catch((error) => {
        console.log("error connected to mongodb", error)
    })


app.use("/bot/v1/", router)





app.listen(port, () => {
    console.log(`server is running on port ${port}`)
})
