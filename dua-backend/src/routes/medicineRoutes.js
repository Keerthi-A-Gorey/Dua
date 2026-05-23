const express = require('express');
const router = express.Router();
const protect = require('../middleware/authMiddleware');
const {
  createMedicine,
  getMedicines,
  updateMedicine,
  deleteMedicine,
} = require('../controllers/medicineController');

router.post('/', protect, createMedicine);
router.get('/', protect, getMedicines);
router.put('/:id', protect, updateMedicine);
router.delete('/:id', protect, deleteMedicine);

module.exports = router;