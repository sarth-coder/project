const Mechanic = require('../models/Mechanic');

// @desc    Get all mechanics
// @route   GET /api/mechanics
// @access  Public
const getMechanics = async (req, res) => {
  try {
    const { city, service } = req.query;
    
    let query = {};
    
    if (city) {
      query.city = { $regex: city, $options: 'i' };
    }
    
    if (service) {
      query.services = { $in: [service] };
    }
    
    const mechanics = await Mechanic.find(query);
    res.json(mechanics);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Get mechanic by ID
// @route   GET /api/mechanics/:id
// @access  Public
const getMechanicById = async (req, res) => {
  try {
    const mechanic = await Mechanic.findById(req.params.id);
    
    if (!mechanic) {
      return res.status(404).json({ msg: 'Mechanic not found' });
    }
    
    res.json(mechanic);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Mechanic not found' });
    }
    res.status(500).send('Server Error');
  }
};

// @desc    Register a mechanic
// @route   POST /api/mechanics
// @access  Public
const registerMechanic = async (req, res) => {
  const {
    businessName,
    ownerName,
    email,
    phone,
    address,
    city,
    description,
    services,
    hours
  } = req.body;

  try {
    const newMechanic = new Mechanic({
      businessName,
      ownerName,
      email,
      phone,
      address,
      city,
      description,
      services,
      hours
    });

    const mechanic = await newMechanic.save();
    res.json(mechanic);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Add a review to a mechanic
// @route   POST /api/mechanics/:id/reviews
// @access  Private
const addReview = async (req, res) => {
  const { rating, comment } = req.body;

  try {
    const mechanic = await Mechanic.findById(req.params.id);

    if (!mechanic) {
      return res.status(404).json({ msg: 'Mechanic not found' });
    }

    const newReview = {
      user: req.user.id,
      rating,
      comment
    };

    mechanic.reviews.unshift(newReview);

    // Calculate average rating
    mechanic.rating = mechanic.reviews.reduce((acc, item) => item.rating + acc, 0) / mechanic.reviews.length;

    await mechanic.save();
    res.json(mechanic.reviews);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

module.exports = {
  getMechanics,
  getMechanicById,
  registerMechanic,
  addReview
};