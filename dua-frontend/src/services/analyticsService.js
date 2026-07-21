import API, { isNetworkError } from './api';
import { getLocalSchedules } from './scheduleService';

const analyticsService = {
  getAdherence: async () => {
    try {
      const res = await API.get('/analytics/adherence');
      return res.data;
    } catch (err) {
      if (isNetworkError(err)) {
        const schedules = getLocalSchedules();
        const total = schedules.length;
        const taken = schedules.filter(s => s.status === 'taken').length;
        const missed = schedules.filter(s => s.status === 'missed').length;
        const adherenceVal = total === 0 ? 0 : ((taken / total) * 100);
        
        return {
          total,
          taken,
          missed,
          adherence: `${adherenceVal.toFixed(2)}%`,
        };
      }
      throw err;
    }
  },

  getRiskAlerts: async () => {
    try {
      const res = await API.get('/risk');
      return res.data;
    } catch (err) {
      if (isNetworkError(err)) {
        const schedules = getLocalSchedules();
        const missed = schedules.filter(s => s.status === 'missed').length;
        const alerts = [];

        if (missed >= 3) {
          alerts.push({
            type: 'HIGH_RISK',
            message: 'You have missed multiple doses. Please consult your doctor immediately.',
          });
        } else if (missed > 0) {
          alerts.push({
            type: 'WARNING',
            message: 'You have missed some doses. Stay consistent with your medication to ensure effectiveness.',
          });
        }

        return {
          missed,
          alerts,
        };
      }
      throw err;
    }
  }
};

export default analyticsService;
