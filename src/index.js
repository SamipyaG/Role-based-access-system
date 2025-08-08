const express = require('express')
require('dotenv').config()
const app = express()
const authRoutes = require('./routes/authRoute')
const connectToDatabase = require('./config/dbconnect')
const userRoutes =require('./routes/userRoutes')
//database
connectToDatabase()
//middle ware
app.use(express.json())

//route
app.use("/api/auth", authRoutes);
app.use("/api/users",userRoutes);
//start the server
console.log(process.env.PORT)
app.listen(process.env.PORT, () => {
  console.log(`The server is running in the port ${process.env.PORT}`)
})
