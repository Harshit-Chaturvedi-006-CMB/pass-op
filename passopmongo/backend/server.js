const express = require('express')
const app = express()
const port = 3000
require ('dotenv').config()

app.get('/', (req, res) => {
  res.render(__dirname,"server.js")
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})