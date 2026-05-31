const express = require('express');
const router = express.Router();
const { getEvents, getEventById, createEvent } = require('../controllers/eventController');
const { protect, organizerOrAdmin } = require('../middleware/authMiddleware');

router.route('/').get(getEvents).post(protect, organizerOrAdmin, createEvent);
router.route('/:id').get(getEventById);

module.exports = router;
