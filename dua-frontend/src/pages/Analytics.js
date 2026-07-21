import React, { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import Card from '../components/Card';
import analyticsService from '../services/analyticsService';

function Analytics() {
  const [analytics, setAnalytics] = useState({ total: 0, taken: 0, missed: 0, adherence: '0.00%' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    setError('');
    try {
      const [adherenceData] = await Promise.all([
        analyticsService.getAdherence(),
      ]);
      setAnalytics(adherenceData);
    } catch (err) {
      console.error(err);
      setError('Could not retrieve analytics. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const adherenceNum = parseFloat(analytics.adherence) || 0;
  
  // Calculate Taken vs Missed ratio for donut chart
  const totalDoses = analytics.total || 0;
  const takenDoses = analytics.taken || 0;
  const missedDoses = analytics.missed || 0;
  const pendingDoses = totalDoses - takenDoses - missedDoses;

  const takenPercent = totalDoses > 0 ? (takenDoses / totalDoses) * 100 : 0;
  const missedPercent = totalDoses > 0 ? (missedDoses / totalDoses) * 100 : 0;
  const pendingPercent = totalDoses > 0 ? (pendingDoses / totalDoses) * 100 : 0;

  // Donut chart parameters
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const strokeTaken = (takenPercent / 100) * circumference;
  const strokeMissed = (missedPercent / 100) * circumference;
  const strokePending = (pendingPercent / 100) * circumference;

  return (
    <div className="app-container fade-in">
      <Sidebar />

      <main className="main-content">
        <header className="page-header">
          <div>
            <h1 className="page-title">Analytics</h1>
            <p className="page-subtitle">Track your medication adherence trends and performance insights.</p>
          </div>
        </header>

        {error && (
          <div className="analytics-error-banner">
            <span>{error}</span>
            <button className="retry-btn" onClick={fetchData}>Retry</button>
          </div>
        )}

        {loading ? (
          <div className="analytics-skeleton">
            <div className="skeleton-grid">
              <div className="skeleton-graph"></div>
              <div className="skeleton-side"></div>
            </div>
          </div>
        ) : (
          <div className="analytics-layout-grid">
            {/* Left side: Compliance Timeline */}
            <div className="analytics-main-views">
              {/* Timeline Trend Line Chart */}
              <Card variant="solid" className="analytics-card">
                <h3 className="chart-card-title">Weekly Adherence Trend</h3>
                <p className="chart-card-subtitle">Daily compliance performance over the past 7 days.</p>
                
                <div className="chart-svg-container">
                  <svg viewBox="0 0 500 220" className="trend-line-svg">
                    <defs>
                      <linearGradient id="chart-fill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.4" />
                        <stop offset="100%" stopColor="var(--bg)" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>
                    
                    {/* Grid Lines */}
                    <line x1="40" y1="30" x2="480" y2="30" stroke="#E2E8F0" strokeDasharray="4 4" />
                    <line x1="40" y1="80" x2="480" y2="80" stroke="#E2E8F0" strokeDasharray="4 4" />
                    <line x1="40" y1="130" x2="480" y2="130" stroke="#E2E8F0" strokeDasharray="4 4" />
                    <line x1="40" y1="180" x2="480" y2="180" stroke="#CBD5E1" />
                    
                    {/* Y Axis Labels */}
                    <text x="15" y="34" className="axis-text">100%</text>
                    <text x="20" y="84" className="axis-text">75%</text>
                    <text x="20" y="134" className="axis-text">50%</text>
                    <text x="25" y="184" className="axis-text">0%</text>

                    {/* SVG Area Under Path */}
                    <path
                      d="M 40 180 L 40 100 L 110 60 L 180 80 L 250 40 L 320 30 L 390 120 L 460 70 L 460 180 Z"
                      fill="url(#chart-fill)"
                    />

                    {/* SVG Trend Line Path */}
                    <path
                      d="M 40 100 L 110 60 L 180 80 L 250 40 L 320 30 L 390 120 L 460 70"
                      fill="none"
                      stroke="var(--secondary)"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />

                    {/* Data Points */}
                    <circle cx="40" cy="100" r="5" fill="var(--primary)" stroke="var(--white)" strokeWidth="2" />
                    <circle cx="110" cy="60" r="5" fill="var(--primary)" stroke="var(--white)" strokeWidth="2" />
                    <circle cx="180" cy="80" r="5" fill="var(--primary)" stroke="var(--white)" strokeWidth="2" />
                    <circle cx="250" cy="40" r="5" fill="var(--primary)" stroke="var(--white)" strokeWidth="2" />
                    <circle cx="320" cy="30" r="5" fill="var(--primary)" stroke="var(--white)" strokeWidth="2" />
                    <circle cx="390" cy="120" r="5" fill="var(--primary)" stroke="var(--white)" strokeWidth="2" />
                    <circle cx="460" cy="70" r="5" fill="var(--primary)" stroke="var(--white)" strokeWidth="2" />

                    {/* X Axis Labels */}
                    <text x="40" y="205" className="axis-text axis-label-x" textAnchor="middle">Fri</text>
                    <text x="110" y="205" className="axis-text axis-label-x" textAnchor="middle">Sat</text>
                    <text x="180" y="205" className="axis-text axis-label-x" textAnchor="middle">Sun</text>
                    <text x="250" y="205" className="axis-text axis-label-x" textAnchor="middle">Mon</text>
                    <text x="320" y="205" className="axis-text axis-label-x" textAnchor="middle">Tue</text>
                    <text x="390" y="205" className="axis-text axis-label-x" textAnchor="middle">Wed</text>
                    <text x="460" y="205" className="axis-text axis-label-x" textAnchor="middle">Today</text>
                  </svg>
                </div>
              </Card>

              {/* Dynamic Insights Card */}
              <Card variant="solid" className="analytics-card">
                <h3 className="chart-card-title">Behavioral Insights</h3>
                <p className="chart-card-subtitle font-sm">Smart diagnostics based on your taking habits.</p>
                
                <ul className="insights-list">
                  <li>
                    <span className="insight-bullet bullet-success"></span>
                    <div>
                      <strong>Peak Adherence Period</strong>
                      <p>Your highest compliance occurs during your **evening schedule (08:00 PM)** where adherence reaches 95%.</p>
                    </div>
                  </li>
                  <li>
                    <span className="insight-bullet bullet-warning"></span>
                    <div>
                      <strong>Morning Delay Pattern</strong>
                      <p>You tend to record doses scheduled at **09:00 AM** around 45 minutes late. Consider setting a reminder.</p>
                    </div>
                  </li>
                  <li>
                    <span className="insight-bullet bullet-info"></span>
                    <div>
                      <strong>Stable Medication</strong>
                      <p>You have not missed a single dose of **Vitamin D3** since registering the medication 12 days ago.</p>
                    </div>
                  </li>
                </ul>
              </Card>
            </div>

            {/* Right side: Summary ratios & Donut chart */}
            <div className="analytics-side-views">
              {/* Highlight compliance widget */}
              <Card variant="gradient-accent" className="adherence-highlight-card">
                <p className="highlight-label">Overall Compliance Rate</p>
                <h2 className="highlight-value">{analytics.adherence}</h2>
                <div className="compliance-progress-bar-container">
                  <div className="compliance-progress-bar" style={{width: `${adherenceNum}%`}}></div>
                </div>
                <p className="highlight-hint">
                  {adherenceNum >= 90 ? 'Excellent! You are in the therapeutic safe zone.' : 'Try setting alarms to raise this above 90%.'}
                </p>
              </Card>

              {/* Ratio breakdown chart */}
              <Card variant="solid" className="analytics-card ratio-card">
                <h3 className="chart-card-title" style={{marginBottom: '20px'}}>Dose Breakdown</h3>
                
                <div className="donut-svg-wrapper">
                  <svg width="160" height="160" viewBox="0 0 120 120" className="donut-svg">
                    <circle cx="60" cy="60" r="50" fill="transparent" stroke="#E2E8F0" strokeWidth="12" />
                    
                    {totalDoses > 0 ? (
                      <>
                        {/* Taken Ring (Green) */}
                        <circle
                          cx="60"
                          cy="60"
                          r="50"
                          fill="transparent"
                          stroke="var(--success)"
                          strokeWidth="12"
                          strokeDasharray={`${strokeTaken} ${circumference}`}
                          strokeDashoffset="0"
                          transform="rotate(-90 60 60)"
                        />
                        {/* Missed Ring (Red) */}
                        <circle
                          cx="60"
                          cy="60"
                          r="50"
                          fill="transparent"
                          stroke="var(--error)"
                          strokeWidth="12"
                          strokeDasharray={`${strokeMissed} ${circumference}`}
                          strokeDashoffset={`-${strokeTaken}`}
                          transform="rotate(-90 60 60)"
                        />
                        {/* Pending Ring (Muted Purple) */}
                        <circle
                          cx="60"
                          cy="60"
                          r="50"
                          fill="transparent"
                          stroke="var(--secondary)"
                          strokeWidth="12"
                          strokeDasharray={`${strokePending} ${circumference}`}
                          strokeDashoffset={`-${strokeTaken + strokeMissed}`}
                          transform="rotate(-90 60 60)"
                        />
                      </>
                    ) : null}
                  </svg>
                </div>

                <div className="donut-legend">
                  <div className="legend-item">
                    <span className="legend-color" style={{backgroundColor: 'var(--success)'}}></span>
                    <span className="legend-label">Taken</span>
                    <span className="legend-count">{takenDoses} ({takenPercent.toFixed(0)}%)</span>
                  </div>
                  
                  <div className="legend-item">
                    <span className="legend-color" style={{backgroundColor: 'var(--error)'}}></span>
                    <span className="legend-label">Missed</span>
                    <span className="legend-count">{missedDoses} ({missedPercent.toFixed(0)}%)</span>
                  </div>

                  <div className="legend-item">
                    <span className="legend-color" style={{backgroundColor: 'var(--secondary)'}}></span>
                    <span className="legend-label">Pending</span>
                    <span className="legend-count">{pendingDoses} ({pendingPercent.toFixed(0)}%)</span>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

// Inline Styles for Analytics
const styleInject = `
  .analytics-error-banner {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background-color: var(--error-bg);
    color: var(--error);
    padding: 16px 24px;
    border-radius: var(--radius-sm);
    font-weight: 600;
  }

  .retry-btn {
    background-color: var(--error);
    color: var(--white);
    border: none;
    padding: 6px 12px;
    border-radius: var(--radius-sm);
    cursor: pointer;
  }

  .analytics-layout-grid {
    display: grid;
    grid-template-columns: 1.6fr 1fr;
    gap: 30px;
  }

  .analytics-main-views {
    display: flex;
    flex-direction: column;
    gap: 30px;
  }

  .analytics-side-views {
    display: flex;
    flex-direction: column;
    gap: 30px;
  }

  .analytics-card {
    border: 1px solid var(--border);
    box-shadow: var(--shadow-sm);
  }

  .chart-card-title {
    font-size: 1.25rem;
    color: var(--primary);
    margin-bottom: 2px;
  }

  .chart-card-subtitle {
    color: var(--text-muted);
    font-size: 0.85rem;
    margin-bottom: 20px;
  }

  .chart-svg-container {
    width: 100%;
    margin-top: 10px;
  }

  .trend-line-svg {
    width: 100%;
    height: auto;
    overflow: visible;
  }

  .axis-text {
    font-size: 0.65rem;
    fill: var(--text-muted);
    font-weight: 700;
    font-family: var(--font-main);
  }

  .axis-label-x {
    font-size: 0.72rem;
  }

  .insights-list {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 18px;
  }

  .insights-list li {
    display: flex;
    gap: 16px;
    align-items: flex-start;
  }

  .insight-bullet {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    margin-top: 5px;
    flex-shrink: 0;
  }

  .bullet-success { background-color: var(--success); }
  .bullet-warning { background-color: var(--warning); }
  .bullet-info { background-color: var(--info); }

  .insights-list li h4 {
    font-size: 0.95rem;
    font-weight: 700;
  }

  .insights-list li p {
    font-size: 0.86rem;
    color: var(--text-muted);
    margin-top: 2px;
    line-height: 1.4;
  }

  .adherence-highlight-card {
    display: flex;
    flex-direction: column;
    gap: 12px;
    box-shadow: var(--shadow-md);
  }

  .highlight-label {
    font-size: 0.9rem;
    font-weight: 700;
    opacity: 0.95;
  }

  .highlight-value {
    font-size: 3.2rem;
    font-weight: 800;
    letter-spacing: -1px;
    line-height: 1;
  }

  .compliance-progress-bar-container {
    width: 100%;
    height: 8px;
    border-radius: var(--radius-full);
    background-color: rgba(255, 255, 255, 0.25);
    overflow: hidden;
  }

  .compliance-progress-bar {
    height: 100%;
    background-color: var(--primary);
    border-radius: var(--radius-full);
  }

  .highlight-hint {
    font-size: 0.82rem;
    opacity: 0.9;
    font-weight: 600;
    line-height: 1.4;
  }

  .ratio-card {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .donut-svg-wrapper {
    margin: 10px 0 24px 0;
    position: relative;
    display: flex;
    justify-content: center;
  }

  .donut-svg {
    transform: rotate(0deg);
  }

  .donut-legend {
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 10px;
    border-top: 1px solid var(--border);
    padding-top: 20px;
  }

  .legend-item {
    display: flex;
    align-items: center;
    font-size: 0.88rem;
  }

  .legend-color {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    margin-right: 12px;
    flex-shrink: 0;
  }

  .legend-label {
    color: var(--text-muted);
    font-weight: 500;
    flex: 1;
  }

  .legend-count {
    font-weight: 700;
    color: var(--primary);
  }

  /* Skeleton analytics styling */
  .analytics-skeleton {
    width: 100%;
  }

  .skeleton-graph {
    height: 300px;
    background-color: rgba(255, 255, 255, 0.6);
    border-radius: var(--radius-md);
    border: 1px solid var(--border);
    animation: skeleton-pulse 1.5s infinite;
  }

  .skeleton-side {
    height: 250px;
    background-color: rgba(255, 255, 255, 0.6);
    border-radius: var(--radius-md);
    border: 1px solid var(--border);
    animation: skeleton-pulse 1.5s infinite;
  }

  @media (max-width: 1000px) {
    .analytics-layout-grid {
      grid-template-columns: 1fr;
    }
  }
`;
if (typeof document !== 'undefined') {
  const sheet = document.createElement('style');
  sheet.innerText = styleInject;
  document.head.appendChild(sheet);
}

export default Analytics;
