const mongoose = require('mongoose');

const MechanicSchema = new mongoose.Schema({
  businessName: {
    type: String,
    required: true
  },
  ownerName: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  phone: {
    type: String,
    required: true
  },
  address: {
    type: String,
    required: true
  },
  city: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  services: [{
    type: String
  }],
  rating: {
    type: Number,
    default: 0
  },
  reviews: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    rating: {
      type: Number,
      required: true
    },
    comment: {
      type: String
    },
    date: {
      type: Date,
      default: Date.now
    }
  }],
  image: {
    type: String,
    default: 'default-mechanic.jpg'
  },
  hours: {
    type: String,
    default: 'Mon-Fri: 9am-5pm'
  },
  date: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Mechanic', MechanicSchema);