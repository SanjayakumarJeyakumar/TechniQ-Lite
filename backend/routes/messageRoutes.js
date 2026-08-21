const express = require('express');
const router = express.Router();
const { sendMessage, getMessages, getConnections } = require('../controllers/messageController');
const { protect } = require('../middleware/authMiddleware');

router.get('/connections', protect, getConnections);
router.post('/', protect, sendMessage);
router.get('/:chatPartnerId', protect, getMessages);

module.exports = router;
