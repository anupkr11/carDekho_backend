const Shortlist = require('../models/Shortlist.model');

const getShortlist = async (req, res, next) => {
  try {
    const shortlist = await Shortlist.findOne({ userId: req.user._id }).populate('carIds');
    if (!shortlist) {
      return res.status(200).json([]);
    }
    res.status(200).json(shortlist.carIds);
  } catch (error) {
    next(error);
  }
};

const addToShortlist = async (req, res, next) => {
  try {
    const { carId } = req.body;
    if (!carId) {
      res.status(400);
      throw new Error('Car ID is required');
    }

    const shortlist = await Shortlist.findOneAndUpdate(
      { userId: req.user._id },
      { $addToSet: { carIds: carId } },
      { new: true, upsert: true }
    ).populate('carIds');

    res.status(200).json(shortlist.carIds);
  } catch (error) {
    next(error);
  }
};

const removeFromShortlist = async (req, res, next) => {
  try {
    const { carId } = req.params;
    if (!carId) {
      res.status(400);
      throw new Error('Car ID is required');
    }

    const shortlist = await Shortlist.findOneAndUpdate(
      { userId: req.user._id },
      { $pull: { carIds: carId } },
      { new: true }
    ).populate('carIds');

    const result = shortlist ? shortlist.carIds : [];
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getShortlist,
  addToShortlist,
  removeFromShortlist
};
