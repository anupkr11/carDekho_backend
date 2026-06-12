const Car = require('../models/Car.model');
const { buildFilterQuery } = require('../services/filter.service');
const { computeScore } = require('../services/recommendation.service');

const getCars = async (req, res, next) => {
  try {
    const query = buildFilterQuery(req.query);
    const cars = await Car.find(query);
    res.status(200).json(cars);
  } catch (error) {
    next(error);
  }
};

const getCarById = async (req, res, next) => {
  try {
    const car = await Car.findById(req.params.id);
    if (!car) {
      res.status(404);
      throw new Error('Car not found');
    }
    res.status(200).json(car);
  } catch (error) {
    next(error);
  }
};

const getCompare = async (req, res, next) => {
  try {
    const { ids } = req.query;
    if (!ids) {
      return res.status(200).json([]);
    }
    const idArray = ids.split(',').filter(Boolean);
    const cars = await Car.find({ _id: { $in: idArray } });
    res.status(200).json(cars);
  } catch (error) {
    next(error);
  }
};

const getRecommendations = async (req, res, next) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 5;
    const skip = (page - 1) * limit;

    const query = buildFilterQuery(req.query);
    const cars = await Car.find(query);

    // Get min/max mileage across all cars in DB for global normalization
    const mileages = await Car.distinct('mileage');
    const minMileage = mileages.length > 0 ? Math.min(...mileages) : 0;
    const maxMileage = mileages.length > 0 ? Math.max(...mileages) : 1;

    const scored = cars.map((car) => {
      const score = computeScore(car, req.query, minMileage, maxMileage);
      // Convert mongoose doc to plain JS object to attach custom score key
      const carObj = car.toObject();
      return {
        ...carObj,
        score
      };
    });

    const sort = req.query.sort;
    if (sort === 'score_desc' || !sort) {
      scored.sort((a, b) => b.score - a.score);
    } else if (sort === 'price_asc') {
      scored.sort((a, b) => a.price - b.price);
    } else if (sort === 'price_desc') {
      scored.sort((a, b) => b.price - a.price);
    } else if (sort === 'safety_desc') {
      scored.sort((a, b) => b.safetyRating - a.safetyRating);
    } else if (sort === 'mileage_desc') {
      scored.sort((a, b) => b.mileage - a.mileage);
    }

    const totalCars = scored.length;
    const totalPages = Math.ceil(totalCars / limit);
    const paginatedCars = scored.slice(skip, skip + limit);

    res.status(200).json({
      cars: paginatedCars,
      totalCars,
      totalPages,
      currentPage: page
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCars,
  getCarById,
  getCompare,
  getRecommendations
};
