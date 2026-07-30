const mongoose = require('mongoose');
const Trip = mongoose.model('trips');

const tripsList = async (req, res) => {
  try {
    const trips = await Trip.find({});

    if (!trips) {
      return res.status(404).json({
        message: 'No trips found'
      });
    }

    return res.status(200).json(trips);
  } catch (err) {
    return res.status(500).json(err);
  }
};

module.exports = {
  tripsList
};