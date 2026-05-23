const express = require('express');
const router = express.Router();
const protect = require('../middleware/authMiddleware');
const Schedule = require('../models/Schedule');

// risk detection
router.get('/', protect, async (req, res) => {
  try {
    const schedules = await Schedule.find({ user: req.user._id });

    const missed = schedules.filter(s => s.status === 'missed').length;

    let alerts = [];

    // simple rule
    if (missed >= 3) {
      alerts.push({
        type: 'HIGH_RISK',
        message: 'You have missed multiple doses. Please consult your doctor.',
      });
    }

    if (missed > 0 && missed < 3) {
      alerts.push({
        type: 'WARNING',
        message: 'You have missed some doses. Stay consistent with your medication.',
      });
    }

    res.json({
      missed,
      alerts,
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;