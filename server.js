const express = require('express')
const dotenv = require('dotenv')
dotenv.config()
const mongooseCn = require('./config/db')
const taskRoutes = require('./routes/taskRoutes')

const app = express()

const port = process.env.PORT

mongooseCn()

app.use(express.json())
app.use('/api/task',taskRoutes)

app.listen(port,() => {
    console.log('server is running on port 5050')
})