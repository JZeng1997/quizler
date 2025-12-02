const { Router } = require('express');

const router = Router();

// GET /health - simple liveness probe
router.get('/', (req, res) => {
  res.status(200).json({ status: 'ok', uptime: process.uptime() });
});

module.exports = router;
