const express = require('express');
const cors = require('cors')

const app = express()
app.use(cors())
app.use(express.json())

// const dns = require("node:dns");

// dns.setServers(["8.8.8.8"]);

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' })
})

const houses = require('./routes/houses');
app.use('/api/v1/houses', houses);

const tasks = require('./routes/tasks');
app.use('/api/v1/tasks', tasks);

const weeklyMenu = require('./routes/weeklyMenu');
app.use('/api/v1/weeklyMenu', weeklyMenu);

const port = 4000
app.listen(port, () => {
	console.log(`Backend listening on http://localhost:${port}`)
})