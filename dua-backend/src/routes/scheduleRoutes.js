const express = require('express');
const router = express.Router();
const protect = require('../middleware/authMiddleware');
const Schedule = require('../models/Schedule');

// get all schedules
router.get('/', protect, async (req, res) => {
  try {
    const schedules = await Schedule.find({ user: req.user._id })
      .populate('medicine');

    res.json(schedules);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// update schedule status
router.put('/:id', protect, async (req, res) => {
  try {
    const validStatuses = ['pending', 'taken', 'missed'];

    if (!validStatuses.includes(req.body.status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const status = req.body.status;

    const schedule = await Schedule.findById(req.params.id);

    if (!schedule) {
      return res.status(404).json({ message: 'Schedule not found' });
    }

    if (schedule.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    schedule.status = status;
    await schedule.save();

    res.json(schedule);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;