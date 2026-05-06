const express = require('express');
const cors = require('cors')

const fetchData = require('./src/routes/fetchData.js')

const app = express()
app.use(express.json())
app.use(cors())
app.use(fetchData)


app.listen(3000, () => console.log("app running ..."))
