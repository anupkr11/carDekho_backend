const mongoose = require('mongoose');

const carSchema = new mongoose.Schema({
  make: {
    type: String,
    required: true,
    trim: true
  },
  model: {
    type: String,
    required: true,
    trim: true
  },
  variant: {
    type: String,
    required: true,
    trim: true
  },
  price: {
    type: Number,
    required: true,
    index: true
  },
  fuelType: {
    type: String,
    required: true,
    index: true
  },
  segment: {
    type: String,
    required: true,
    index: true
  },
  seats: {
    type: Number,
    required: true
  },
  mileage: {
    type: Number,
    required: true
  },
  safetyRating: {
    type: Number,
    required: true,
    min: 0,
    max: 5
  },
  transmission: {
    type: String,
    required: true,
    enum: ['Manual', 'Automatic']
  },
  specs: {
    type: Map,
    of: String,
    default: {}
  },
  avgRating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Car', carSchema, 'cars');
