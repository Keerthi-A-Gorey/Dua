const Schedule = require('../models/Schedule');

// helper: generate time slots
const getTimesPerDay = (frequency) => {
  const map = {
    'once a day': ['09:00 AM'],
    'twice a day': ['09:00 AM', '09:00 PM'],
    'three times a day': ['09:00 AM', '02:00 PM', '09:00 PM'],
  };

  return map[frequency.toLowerCase()] || ['09:00 AM'];
};

// generate schedule
exports.generateSchedule = async (medicine, userId) => {
  const times = getTimesPerDay(medicine.frequency);

  const schedules = [];

  for (let i = 0; i < medicine.duration; i++) {
    const date = new Date();
    date.setDate(date.getDate() + i);

    for (let time of times) {
      schedules.push({
        user: userId,
        medicine: medicine._id,
        date,
        time,
      });
    }
  }

  await Schedule.insertMany(schedules);
};