const express = require('express');
const dotenv = require('dotenv').config()
const port = process.env.PORT || 5000;
const {errohandler} = require('./middleware/errorMiddleware')


const app = express()
app.use(express.json())
app.use(express.urlencoded({extended:false}))

app.use('/api/goals', require('./routes/goalRoutes'))

app.use(errohandler)
app.listen(port , ()=> console.log(`The server is running on ${port} `))