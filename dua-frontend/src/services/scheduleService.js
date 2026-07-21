import API, { isNetworkError } from './api';
import { getLocalMedicines } from './medicineService';

const getLocalSchedules = () => {
  const local = localStorage.getItem('dua_mock_schedules');
  if (!local) {
    const meds = getLocalMedicines();
    const mockSchedules = [
      {
        _id: 'sched-1',
        medicine: meds[0] || { _id: 'med-1', name: 'Atorvastatin', dosage: '20mg', frequency: 'once a day' },
        time: '09:00 AM',
        date: new Date().toISOString(),
        status: 'taken',
      },
      {
        _id: 'sched-2',
        medicine: meds[1] || { _id: 'med-2', name: 'Metformin', dosage: '500mg', frequency: 'twice a day' },
        time: '08:00 AM',
        date: new Date().toISOString(),
        status: 'taken',
      },
      {
        _id: 'sched-3',
        medicine: meds[1] || { _id: 'med-2', name: 'Metformin', dosage: '500mg', frequency: 'twice a day' },
        time: '08:00 PM',
        date: new Date().toISOString(),
        status: 'pending',
      },
      {
        _id: 'sched-4',
        medicine: meds[2] || { _id: 'med-3', name: 'Vitamin D3', dosage: '2000 IU', frequency: 'once a day' },
        time: '10:00 AM',
        date: new Date().toISOString(),
        status: 'missed',
      }
    ];
    localStorage.setItem('dua_mock_schedules', JSON.stringify(mockSchedules));
    return mockSchedules;
  }
  return JSON.parse(local);
};

const saveLocalSchedules = (scheds) => {
  localStorage.setItem('dua_mock_schedules', JSON.stringify(scheds));
};

const scheduleService = {
  getSchedules: async () => {
    try {
      const res = await API.get('/schedules');
      return res.data;
    } catch (err) {
      if (isNetworkError(err)) {
        console.warn('Backend offline. Using local storage schedules.');
        return getLocalSchedules();
      }
      throw err;
    }
  },

  updateScheduleStatus: async (id, status) => {
    try {
      const res = await API.put(`/schedules/${id}`, { status });
      return res.data;
    } catch (err) {
      if (isNetworkError(err)) {
        const schedules = getLocalSchedules();
        const updated = schedules.map(s => s._id === id ? { ...s, status } : s);
        saveLocalSchedules(updated);
        return updated.find(s => s._id === id);
      }
      throw err;
    }
  }
};

export default scheduleService;
export { getLocalSchedules };
