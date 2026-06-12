const express = require('express');
const { getCars, getCarById, getCompare, getRecommendations } = require('../controllers/cars.controller');

const router = express.Router();

router.get('/', getCars);
router.get('/recommend', getRecommendations);
router.get('/compare', getCompare);
router.get('/:id', getCarById);

module.exports = router;
