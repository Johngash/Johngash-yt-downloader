const express = require('express')
const router = express.Router()
const fetchData = require('../controller/services.js')

router.post('/fetchData', async (req, res) => {
  try {
    const { url } = req.body;

    if (!url) return res.status(400).json({ error: 'URL is required' });

    const data = await fetchData(url);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router
