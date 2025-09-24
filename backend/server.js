const express = require("express")
const connectDB = require("./config/dbConnection.js")
const authRoutes = require("./routes/authRoutes")
const cors = require("cors")

connectDB()

const app = express()
const port = process.env.PORT || 5000

app.use(cors())
app.use(express.json())
app.use("/api/auth", authRoutes);


app.listen(port, () => {
    console.log(`server is running at port ${port}`)
})