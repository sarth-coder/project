const express = require('express');
const router = express.Router();
const {
  getMechanics,
  getMechanicById,
  registerMechanic,
  addReview
} = require('../controllers/mechanicController');
const auth = require('../middleware/auth');

router.get('/', getMechanics);
router.get('/:id', getMechanicById);
router.post('/', registerMechanic);
router.post('/:id/reviews', auth, addReview);

module.exports = router;