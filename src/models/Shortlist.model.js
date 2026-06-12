const mongoose = require('mongoose');

const shortlistSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  carIds: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Car'
  }]
}, {
  timestamps: true
});

module.exports = mongoose.model('Shortlist', shortlistSchema, 'shortlists');
