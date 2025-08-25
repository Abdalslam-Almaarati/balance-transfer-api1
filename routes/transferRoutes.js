
const express = require('express');
const router = express.Router();
const protect = require('../middlewares/authMiddleware');
const { transferBalance, getMyTransfers } = require('../controllers/transferController');

router.post('/', protect, transferBalance);
router.get('/', protect, getMyTransfers);

module.exports = router;
