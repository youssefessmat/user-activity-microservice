const express = require('express');
const { createLog, fetchLogs } = require('../logController');

const router = express.Router();

router.post('/', createLog);
router.get('/', fetchLogs);

module.exports = router;