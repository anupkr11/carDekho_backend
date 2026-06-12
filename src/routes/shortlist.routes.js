const express = require('express');
const { getShortlist, addToShortlist, removeFromShortlist } = require('../controllers/shortlist.controller');
const { protect } = require('../middleware/auth.middleware');

const router = express.Router();

router.use(protect); // Require authentication for all shortlist routes

router.get('/', getShortlist);
router.post('/', addToShortlist);
router.delete('/:carId', removeFromShortlist);

module.exports = router;
