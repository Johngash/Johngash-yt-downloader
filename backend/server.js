const express = require('express');
const cors = require('cors')
const path = require('path')

const fetchData = require(path.join(__dirname, "src", "routes", "fetchData"))

const app = express()
app.use(express.json())
app.use(cors())
app.use(fetchData)

console.log("dir:", __dirname)
app.listen(3000, () => console.log("app running ..."))
