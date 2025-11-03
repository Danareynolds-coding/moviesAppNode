const express = require('express')
const server = express()
const PORT = process.env.PORT || 3000
const router = require('./routes/router')

server.use('/', router)
server.set('view engine', 'ejs')

server.listen(PORT, ()=> console.log(`Server is running at port ${PORT}`))
module.exports = server