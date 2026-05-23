const express = require('express');
const router = express.Router();
const protect = require('../middleware/authMiddleware');
const Schedule = require('../models/Schedule');

// adherence stats
router.get('/adherence', protect, async (req, res) => {
  try {
    const schedules = await Schedule.find({ user: req.user._id });

    const total = schedules.length;
    const taken = schedules.filter(s => s.status === 'taken').length;
    const missed = schedules.filter(s => s.status === 'missed').length;

    const adherence = total === 0 ? 0 : ((taken / total) * 100).toFixed(2);

    res.json({
      total,
      taken,
      missed,
      adherence: `${adherence}%`
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;