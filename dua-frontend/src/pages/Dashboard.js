import React, { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import Card from '../components/Card';
import Button from '../components/Button';
import scheduleService from '../services/scheduleService';
import analyticsService from '../services/analyticsService';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const [userName, setUserName] = useState('Keerthi');
  const [analytics, setAnalytics] = useState({ total: 0, taken: 0, missed: 0, adherence: '0.00%' });
  const [schedules, setSchedules] = useState([]);
  const [riskAlerts, setRiskAlerts] = useState({ missed: 0, alerts: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionLoading, setActionLoading] = useState(null); // Track ID of status being updated
  
  const navigate = useNavigate();

  useEffect(() => {
    // Read cached username if present
    const cachedName = localStorage.getItem('user_name');
    if (cachedName) setUserName(cachedName);
    
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    setError('');
    try {
      const [adherenceData, scheduleData, riskData] = await Promise.all([
        analyticsService.getAdherence(),
        scheduleService.getSchedules(),
        analyticsService.getRiskAlerts(),
      ]);

      setAnalytics(adherenceData);
      // Sort schedules by time so they represent a clean schedule list
      setSchedules(scheduleData);
      setRiskAlerts(riskData);
    } catch (err) {
      console.error(err);
      setError('Could not retrieve dashboard data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (id, status) => {
    setActionLoading(id);
    try {
      // Perform optimistic state update
      setSchedules((prev) =>
        prev.map((item) => (item._id === id ? { ...item, status } : item))
      );

      await scheduleService.updateScheduleStatus(id, status);
      
      // Re-fetch analytics and risk data silently in background to update stat cards
      const [adherenceData, riskData] = await Promise.all([
        analyticsService.getAdherence(),
        analyticsService.getRiskAlerts(),
      ]);
      setAnalytics(adherenceData);
      setRiskAlerts(riskData);
    } catch (err) {
      console.error(err);
      // Re-fetch completely to reset to correct DB state on error
      fetchData();
    } finally {
      setActionLoading(null);
    }
  };

  return (
    <div className="app-container fade-in">
      <Sidebar />

      <main className="main-content">
        {/* Header Greeting */}
        <header className="page-header">
          <div>
            <h1 className="page-title">Hi {userName}</h1>
            <p className="page-subtitle">Here is your wellness companion overview for today.</p>
          </div>
          <Button variant="outline" size="sm" onClick={fetchData}>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '6px'}}>
              <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/>
            </svg>
            Refresh
          </Button>
        </header>

        {error && (
          <div className="dashboard-error-banner">
            <span>{error}</span>
            <Button variant="accent" size="sm" onClick={fetchData}>Retry</Button>
          </div>
        )}

        {loading ? (
          <div className="dashboard-skeleton">
            <div className="skeleton-grid">
              <div className="skeleton-card"></div>
              <div className="skeleton-card"></div>
              <div className="skeleton-card"></div>
            </div>
            <div className="skeleton-body"></div>
          </div>
        ) : (
          <>
            {/* Stat Cards */}
            <section className="dashboard-stats-grid">
              <Card variant="gradient-primary" hoverEffect={true} className="stat-card">
                <p className="stat-label">Total Doses Scheduled</p>
                <h2 className="stat-value">{analytics.total || 0}</h2>
                <div className="stat-icon-wrapper">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M4.5 10.5C3.67 10.5 3 11.17 3 12s.67 1.5 1.5 1.5h15c.83 0 1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5h-15z"/>
                  </svg>
                </div>
              </Card>

              <Card variant="gradient-accent" hoverEffect={true} className="stat-card">
                <p className="stat-label">Doses Taken</p>
                <h2 className="stat-value">{analytics.taken || 0}</h2>
                <div className="stat-icon-wrapper">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                  </svg>
                </div>
              </Card>

              <Card variant="solid" hoverEffect={true} className="stat-card missed-stat-card">
                <p className="stat-label" style={{color: 'var(--text-muted)'}}>Doses Missed</p>
                <h2 className="stat-value" style={{color: 'var(--error)'}}>{analytics.missed || 0}</h2>
                <div className="stat-icon-wrapper missed-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
                  </svg>
                </div>
              </Card>
            </section>

            {/* Split layout: Schedule vs Adherence/Alerts */}
            <div className="dashboard-split-layout">
              {/* Today's Schedule */}
              <section className="dashboard-schedule-section">
                <h3 className="section-heading">Today's Schedule</h3>
                {schedules.length === 0 ? (
                  <div className="empty-state-card">
                    <div className="empty-state-icon">
                      <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/>
                        <polyline points="14 2 14 8 20 8"/>
                      </svg>
                    </div>
                    <h4>No Doses Scheduled Today</h4>
                    <p>Your calendar looks completely clear. Keep healthy!</p>
                    <Button variant="secondary" size="sm" onClick={() => navigate('/medicines')}>
                      Add Medications
                    </Button>
                  </div>
                ) : (
                  <div className="schedule-list">
                    {schedules.map((item) => (
                      <div key={item._id} className={`schedule-item status-${item.status}`}>
                        <div className="schedule-med-details">
                          <span className="schedule-time">{item.time}</span>
                          <h4 className="schedule-med-name">{item.medicine?.name}</h4>
                          <span className="schedule-med-dosage">
                            {item.medicine?.dosage} &bull; {item.medicine?.frequency}
                          </span>
                        </div>

                        <div className="schedule-actions">
                          {item.status !== 'pending' ? (
                            <span className={`status-badge badge-${item.status}`}>
                              {item.status.toUpperCase()}
                            </span>
                          ) : (
                            <>
                              <button
                                className="schedule-action-btn action-taken"
                                title="Mark Taken"
                                disabled={actionLoading === item._id}
                                onClick={() => handleUpdateStatus(item._id, 'taken')}
                              >
                                ✓
                              </button>
                              <button
                                className="schedule-action-btn action-missed"
                                title="Mark Missed"
                                disabled={actionLoading === item._id}
                                onClick={() => handleUpdateStatus(item._id, 'missed')}
                              >
                                ✕
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              {/* Adherence and Risk Alerts */}
              <div className="dashboard-side-widgets">
                {/* Adherence Widget */}
                <Card variant="solid" className="side-widget-card">
                  <h3 className="section-heading" style={{marginBottom: '16px'}}>Adherence Rate</h3>
                  <div className="adherence-circle-container">
                    <div className="adherence-circle">
                      <div className="adherence-inner-circle">
                        <h2>{analytics.adherence || '0%'}</h2>
                        <span>Target: 90%+</span>
                      </div>
                    </div>
                  </div>
                  <p className="adherence-description">
                    Based on scheduled doses. Keeping this rate above 90% is highly recommended for medication efficacy.
                  </p>
                </Card>

                {/* Risk / Alerts Widget */}
                <Card variant="solid" className="side-widget-card alerts-widget-card">
                  <h3 className="section-heading" style={{marginBottom: '16px'}}>Risk Evaluation</h3>
                  {riskAlerts.alerts && riskAlerts.alerts.length > 0 ? (
                    <div className="alerts-list">
                      {riskAlerts.alerts.map((alert, i) => (
                        <div key={i} className={`alert-box type-${alert.type.toLowerCase()}`}>
                          <div className="alert-header">
                            <span className="alert-icon">!</span>
                            <strong>{alert.type === 'HIGH_RISK' ? 'Critical Attention Required' : 'Alert Reminder'}</strong>
                          </div>
                          <p>{alert.message}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="all-clear-box">
                      <div className="all-clear-icon">✓</div>
                      <div>
                        <strong>Optimal Compliance</strong>
                        <p>No risks detected. Great job sticking to your routine!</p>
                      </div>
                    </div>
                  )}
                </Card>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

// Add local styles for Dashboard
const styleInject = `
  .dashboard-error-banner {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background-color: var(--error-bg);
    color: var(--error);
    padding: 16px 24px;
    border-radius: var(--radius-sm);
    font-weight: 600;
  }

  .dashboard-stats-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 24px;
  }

  .stat-card {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    height: 140px;
    position: relative;
  }

  .stat-label {
    font-size: 0.88rem;
    font-weight: 700;
    opacity: 0.9;
  }

  .stat-value {
    font-size: 3rem;
    font-weight: 800;
    line-height: 1;
    margin-top: 10px;
  }

  .stat-icon-wrapper {
    position: absolute;
    bottom: 20px;
    right: 20px;
    width: 44px;
    height: 44px;
    border-radius: var(--radius-sm);
    background-color: rgba(255, 255, 255, 0.2);
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--white);
  }

  .stat-icon-wrapper svg {
    width: 24px;
    height: 24px;
  }

  .missed-stat-card {
    border-left: 5px solid var(--error) !important;
  }

  .missed-icon {
    background-color: var(--error-bg) !important;
    color: var(--error) !important;
  }

  .dashboard-split-layout {
    display: grid;
    grid-template-columns: 1.4fr 1fr;
    gap: 30px;
  }

  .section-heading {
    font-size: 1.25rem;
    font-weight: 700;
    color: var(--primary);
    margin-bottom: 20px;
  }

  .dashboard-schedule-section {
    background-color: var(--white);
    padding: 28px;
    border-radius: var(--radius-md);
    border: 1px solid var(--border);
    box-shadow: var(--shadow-sm);
    display: flex;
    flex-direction: column;
  }

  .empty-state-card {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 48px 20px;
    gap: 12px;
  }

  .empty-state-icon {
    width: 60px;
    height: 60px;
    color: var(--secondary);
    background-color: var(--bg);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .empty-state-card h4 {
    margin-top: 10px;
    font-size: 1.1rem;
  }

  .empty-state-card p {
    color: var(--text-muted);
    font-size: 0.9rem;
    max-width: 280px;
    margin-bottom: 10px;
  }

  .schedule-list {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .schedule-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px 20px;
    border-radius: var(--radius-sm);
    background-color: #F8FAFC;
    border: 1px solid var(--border);
    border-left: 5px solid var(--secondary);
    transition: var(--transition-fast);
  }

  .schedule-item:hover {
    box-shadow: var(--shadow-sm);
  }

  .schedule-item.status-taken {
    border-left-color: var(--success);
    background-color: #F0FDF4;
  }

  .schedule-item.status-missed {
    border-left-color: var(--error);
    background-color: #FEF2F2;
  }

  .schedule-med-details {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .schedule-time {
    font-size: 0.78rem;
    font-weight: 800;
    color: var(--secondary);
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  .status-taken .schedule-time {
    color: var(--success);
  }

  .status-missed .schedule-time {
    color: var(--error);
  }

  .schedule-med-name {
    font-size: 1.05rem;
    color: var(--primary);
  }

  .schedule-med-dosage {
    font-size: 0.82rem;
    color: var(--text-muted);
  }

  .schedule-actions {
    display: flex;
    gap: 10px;
    align-items: center;
  }

  .schedule-action-btn {
    width: 36px;
    height: 36px;
    border-radius: var(--radius-sm);
    border: none;
    font-weight: 800;
    font-size: 1.1rem;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: var(--transition-fast);
  }

  .action-taken {
    background-color: var(--success-bg);
    color: var(--success);
  }

  .action-taken:hover {
    background-color: var(--success);
    color: var(--white);
  }

  .action-missed {
    background-color: var(--error-bg);
    color: var(--error);
  }

  .action-missed:hover {
    background-color: var(--error);
    color: var(--white);
  }

  .status-badge {
    padding: 6px 12px;
    border-radius: var(--radius-full);
    font-size: 0.75rem;
    font-weight: 700;
  }

  .badge-taken {
    background-color: var(--success-bg);
    color: var(--success);
  }

  .badge-missed {
    background-color: var(--error-bg);
    color: var(--error);
  }

  .dashboard-side-widgets {
    display: flex;
    flex-direction: column;
    gap: 30px;
  }

  .side-widget-card {
    border: 1px solid var(--border);
  }

  .adherence-circle-container {
    display: flex;
    justify-content: center;
    align-items: center;
    margin: 24px 0;
  }

  .adherence-circle {
    width: 140px;
    height: 140px;
    border-radius: 50%;
    background: conic-gradient(var(--accent) 0% 87%, var(--border) 87% 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: var(--shadow-sm);
  }

  .adherence-inner-circle {
    width: 116px;
    height: 116px;
    border-radius: 50%;
    background-color: var(--white);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }

  .adherence-inner-circle h2 {
    font-size: 1.8rem;
    font-weight: 800;
    line-height: 1.1;
  }

  .adherence-inner-circle span {
    font-size: 0.7rem;
    color: var(--text-muted);
    font-weight: 700;
  }

  .adherence-description {
    color: var(--text-muted);
    font-size: 0.85rem;
    text-align: center;
    line-height: 1.5;
  }

  .alerts-list {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .alert-box {
    padding: 16px;
    border-radius: var(--radius-sm);
    border-left: 4px solid var(--warning);
    background-color: var(--warning-bg);
    font-size: 0.85rem;
    line-height: 1.4;
  }

  .alert-box.type-high_risk {
    border-left-color: var(--error);
    background-color: var(--error-bg);
    color: var(--error);
  }

  .alert-header {
    display: flex;
    align-items: center;
    gap: 8px;
    font-weight: 700;
    margin-bottom: 4px;
    color: var(--primary);
  }

  .type-high_risk .alert-header {
    color: var(--error);
  }

  .alert-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background-color: currentColor;
    color: var(--white);
    font-weight: 800;
    font-size: 0.72rem;
  }

  .all-clear-box {
    display: flex;
    align-items: flex-start;
    gap: 14px;
    padding: 16px;
    border-radius: var(--radius-sm);
    background-color: #F0FDF4;
    border-left: 4px solid var(--success);
    color: var(--text-main);
  }

  .all-clear-icon {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background-color: var(--success-bg);
    color: var(--success);
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 800;
    flex-shrink: 0;
  }

  .all-clear-box p {
    font-size: 0.82rem;
    color: var(--text-muted);
    margin-top: 2px;
  }

  /* Skeleton Loading Styles */
  .dashboard-skeleton {
    display: flex;
    flex-direction: column;
    gap: 30px;
    width: 100%;
  }

  .skeleton-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;
  }

  .skeleton-card {
    height: 140px;
    background-color: rgba(255, 255, 255, 0.5);
    border-radius: var(--radius-md);
    border: 1px solid var(--border);
    animation: skeleton-pulse 1.5s infinite;
  }

  .skeleton-body {
    height: 400px;
    background-color: rgba(255, 255, 255, 0.5);
    border-radius: var(--radius-md);
    border: 1px solid var(--border);
    animation: skeleton-pulse 1.5s infinite;
  }

  @keyframes skeleton-pulse {
    0%, 100% { opacity: 0.6; }
    50% { opacity: 1; }
  }

  @media (max-width: 1000px) {
    .dashboard-split-layout {
      grid-template-columns: 1fr;
    }
  }
`;
if (typeof document !== 'undefined') {
  const sheet = document.createElement('style');
  sheet.innerText = styleInject;
  document.head.appendChild(sheet);
}

export default Dashboard;