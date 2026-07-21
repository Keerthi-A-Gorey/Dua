import API, { isNetworkError } from './api';

const DEFAULT_MOCK_MEDICINES = [
  {
    _id: 'med-1',
    name: 'Atorvastatin',
    dosage: '20mg',
    frequency: 'once a day',
    duration: 30,
  },
  {
    _id: 'med-2',
    name: 'Metformin',
    dosage: '500mg',
    frequency: 'twice a day',
    duration: 60,
  },
  {
    _id: 'med-3',
    name: 'Vitamin D3',
    dosage: '2000 IU',
    frequency: 'once a day',
    duration: 90,
  }
];

const getLocalMedicines = () => {
  const local = localStorage.getItem('dua_mock_medicines');
  if (!local) {
    localStorage.setItem('dua_mock_medicines', JSON.stringify(DEFAULT_MOCK_MEDICINES));
    return DEFAULT_MOCK_MEDICINES;
  }
  return JSON.parse(local);
};

const saveLocalMedicines = (meds) => {
  localStorage.setItem('dua_mock_medicines', JSON.stringify(meds));
};

const medicineService = {
  getMedicines: async () => {
    try {
      const res = await API.get('/medicines');
      return res.data;
    } catch (err) {
      if (isNetworkError(err)) {
        console.warn('Backend offline. Using local storage medicines.');
        return getLocalMedicines();
      }
      throw err;
    }
  },

  createMedicine: async (medicineData) => {
    try {
      const res = await API.post('/medicines', medicineData);
      return res.data;
    } catch (err) {
      if (isNetworkError(err)) {
        const meds = getLocalMedicines();
        const newMed = {
          _id: `med-${Date.now()}`,
          ...medicineData,
          duration: Number(medicineData.duration),
        };
        const updated = [...meds, newMed];
        saveLocalMedicines(updated);

        // Also generate mock schedules for this new medicine
        triggerMockScheduleGeneration(newMed);
        return newMed;
      }
      throw err;
    }
  },

  deleteMedicine: async (id) => {
    try {
      const res = await API.delete(`/medicines/${id}`);
      return res.data;
    } catch (err) {
      if (isNetworkError(err)) {
        const meds = getLocalMedicines();
        const updated = meds.filter(m => m._id !== id);
        saveLocalMedicines(updated);

        // Also clean up mock schedules for this medicine
        const schedules = JSON.parse(localStorage.getItem('dua_mock_schedules') || '[]');
        const filteredSchedules = schedules.filter(s => s.medicine?._id !== id && s.medicine !== id);
        localStorage.setItem('dua_mock_schedules', JSON.stringify(filteredSchedules));
        return { message: 'Medicine deleted successfully' };
      }
      throw err;
    }
  }
};

// Helper to auto-create mock schedules for added medicines (similar to backend)
function triggerMockScheduleGeneration(medicine) {
  const schedules = JSON.parse(localStorage.getItem('dua_mock_schedules') || '[]');
  const times = [];
  
  if (medicine.frequency === 'once a day') {
    times.push('09:00 AM');
  } else if (medicine.frequency === 'twice a day') {
    times.push('09:00 AM', '09:00 PM');
  } else {
    times.push('08:00 AM', '02:00 PM', '08:00 PM');
  }

  const newSchedules = times.map((time, idx) => ({
    _id: `sched-${medicine._id}-${idx}-${Date.now()}`,
    medicine,
    time,
    date: new Date().toISOString(),
    status: 'pending'
  }));

  localStorage.setItem('dua_mock_schedules', JSON.stringify([...schedules, ...newSchedules]));
}

export default medicineService;
export { getLocalMedicines };
