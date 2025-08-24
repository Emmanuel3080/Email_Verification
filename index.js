const express = require("express")
const app = express()

const dotenv = require("dotenv")
dotenv.config()
const cors = require("cors")
const dbConnection = require("./Db Config/ConnectDataBase")
const userRouter = require("./Router/userRouter")
require("./Db Config/EmailConnect")

app.use(express.json())
app.use(cors())

const port = process.env.PORT

app.listen(port, ()=>{
    console.log(`Port Running on http://localhost:${port}`);
    
})


app.use("/auth", userRouter)

dbConnection()