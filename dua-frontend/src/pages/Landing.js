import React from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/Card';
import Button from '../components/Button';
import Logo from '../components/Logo';

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="landing-container fade-in">
      {/* Navigation Header */}
      <header className="landing-header">
        <div className="landing-logo" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
          <Logo size={34} layout="horizontal" />
        </div>
        <div className="landing-header-actions">
          <Button variant="ghost" onClick={() => navigate('/login?mode=login')}>Sign In</Button>
          <Button variant="primary" onClick={() => navigate('/login?mode=signup')}>Sign Up</Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="landing-hero">
        <div className="hero-content">
          <span className="hero-badge">Your Digital Health Companion</span>
          <h1 className="hero-title">
            Medication adherence, <br />
            <span className="text-highlight">simplified & intelligent.</span>
          </h1>
          <p className="hero-desc">
            "Dua" means blessing. We empower your wellness journey with automated scheduling, smart compliance analytics, and doctor-ready insights. Keep your loved ones and health goals close.
          </p>
          <div className="hero-buttons">
            <Button variant="primary" size="lg" onClick={() => navigate('/login?mode=signup')}>
              Get Started for Free
            </Button>
            <Button variant="outline" size="lg" onClick={() => {
              const el = document.getElementById('features');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}>
              Explore Features
            </Button>
          </div>
        </div>
        
        {/* Floating preview mockup */}
        <div className="hero-preview">
          <Card variant="solid" padding="30px" className="floating-mockup">
            <div className="mockup-header">
              <div className="mockup-profile">
                <div className="mockup-avatar">K</div>
                <div>
                  <h4>Hi Keerthi</h4>
                  <p>Here is your schedule today</p>
                </div>
              </div>
              <span className="mockup-badge">92% Adherence</span>
            </div>
            
            <div className="mockup-list">
              <div className="mockup-item taken">
                <div className="mockup-indicator"></div>
                <div>
                  <strong>Atorvastatin (20mg)</strong>
                  <span>Taken at 09:12 AM</span>
                </div>
                <div className="mockup-status">✓</div>
              </div>
              <div className="mockup-item pending">
                <div className="mockup-indicator"></div>
                <div>
                  <strong>Metformin (500mg)</strong>
                  <span>Scheduled for 08:00 PM</span>
                </div>
                <div className="mockup-status-pending">●</div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="landing-features">
        <h2 className="features-section-title">Designed for peace of mind</h2>
        <p className="features-section-desc">Every tool you need to stay on track, built into a calm and reliable companion.</p>
        
        <div className="features-grid">
          <Card hoverEffect={true} padding="32px">
            <div className="feature-icon bg-gradient-primary">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            </div>
            <h3>Automated Scheduling</h3>
            <p>Input your medications, and let Dua construct daily, structured schedule timelines automatically. No manual timezone conversions required.</p>
          </Card>

          <Card hoverEffect={true} padding="32px">
            <div className="feature-icon bg-gradient-accent">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
              </svg>
            </div>
            <h3>Compliance Scoring</h3>
            <p>Understand your historical performance with a clean, dynamic adherence index. See taking patterns and identify trends over time.</p>
          </Card>

          <Card hoverEffect={true} padding="32px">
            <div className="feature-icon bg-gradient-light" style={{color: 'var(--primary)'}}>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                <line x1="12" y1="9" x2="12" y2="13" />
                <line x1="12" y1="17" x2="12.01" y2="17" />
              </svg>
            </div>
            <h3>Intelligent Alerts</h3>
            <p>Smart notifications monitor missed or delayed doses. Dua identifies compounding risks and lets you know when to seek medical advice.</p>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <p>&copy; {new Date().getFullYear()} Dua Health. All rights reserved. Made for blessings & health.</p>
      </footer>
    </div>
  );
};

// Styles inject for landing page
const styleInject = `
  .landing-container {
    background: radial-gradient(circle at top right, #FFFFFF 0%, var(--bg) 100%);
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }

  .landing-header {
    max-width: 1200px;
    width: 100%;
    margin: 0 auto;
    padding: 24px 40px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .landing-logo {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .logo-icon {
    width: 32px;
    height: 32px;
    color: var(--accent);
  }

  .logo-text {
    font-family: var(--font-title);
    font-size: 1.6rem;
    font-weight: 800;
    color: var(--primary);
  }

  .landing-header-actions {
    display: flex;
    gap: 12px;
  }

  .landing-hero {
    max-width: 1200px;
    width: 100%;
    margin: auto auto;
    padding: 60px 40px;
    display: grid;
    grid-template-columns: 1.2fr 1fr;
    align-items: center;
    gap: 60px;
  }

  .hero-content {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
  }

  .hero-badge {
    background-color: var(--white);
    color: var(--secondary);
    padding: 8px 16px;
    border-radius: var(--radius-full);
    font-size: 0.85rem;
    font-weight: 700;
    margin-bottom: 20px;
    box-shadow: var(--shadow-sm);
    border: 1px solid var(--border);
  }

  .hero-title {
    font-size: 3.5rem;
    line-height: 1.15;
    margin-bottom: 24px;
    letter-spacing: -1.5px;
  }

  .text-highlight {
    background: linear-gradient(120deg, var(--secondary), var(--accent));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  .hero-desc {
    color: var(--text-muted);
    font-size: 1.15rem;
    line-height: 1.6;
    margin-bottom: 36px;
    max-width: 500px;
  }

  .hero-buttons {
    display: flex;
    gap: 16px;
  }

  .floating-mockup {
    animation: pulse 6s ease-in-out infinite;
    max-width: 420px;
    margin: 0 auto;
    border: 1px solid var(--border);
  }

  .mockup-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 24px;
  }

  .mockup-profile {
    display: flex;
    gap: 12px;
    align-items: center;
  }

  .mockup-avatar {
    width: 38px;
    height: 38px;
    border-radius: 50%;
    background-color: var(--bg);
    color: var(--primary);
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 700;
  }

  .mockup-profile h4 {
    font-size: 0.95rem;
  }

  .mockup-profile p {
    font-size: 0.75rem;
    color: var(--text-muted);
  }

  .mockup-badge {
    background-color: var(--success-bg);
    color: var(--success);
    font-size: 0.8rem;
    font-weight: 700;
    padding: 4px 10px;
    border-radius: var(--radius-full);
  }

  .mockup-list {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .mockup-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    border-radius: var(--radius-sm);
    font-size: 0.88rem;
  }

  .mockup-item.taken {
    background-color: #F8FAF7;
    border-left: 4px solid var(--success);
  }

  .mockup-item.pending {
    background-color: #FAF9FC;
    border-left: 4px solid var(--accent);
  }

  .mockup-item strong {
    display: block;
    color: var(--primary);
  }

  .mockup-item span {
    font-size: 0.75rem;
    color: var(--text-muted);
  }

  .mockup-status {
    color: var(--success);
    font-weight: 800;
    font-size: 1.1rem;
  }

  .mockup-status-pending {
    color: var(--accent);
  }

  .landing-features {
    max-width: 1200px;
    width: 100%;
    margin: 80px auto;
    padding: 0 40px;
    text-align: center;
  }

  .features-section-title {
    font-size: 2.2rem;
    margin-bottom: 12px;
  }

  .features-section-desc {
    color: var(--text-muted);
    font-size: 1.1rem;
    margin-bottom: 48px;
  }

  .features-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
    gap: 30px;
    text-align: left;
  }

  .feature-icon {
    width: 48px;
    height: 48px;
    border-radius: var(--radius-sm);
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--white);
    margin-bottom: 20px;
  }

  .features-grid h3 {
    margin-bottom: 12px;
    font-size: 1.3rem;
  }

  .features-grid p {
    color: var(--text-muted);
    line-height: 1.6;
    font-size: 0.95rem;
  }

  .landing-footer {
    border-top: 1px solid var(--border);
    padding: 30px 40px;
    text-align: center;
    color: var(--text-muted);
    font-size: 0.88rem;
    margin-top: auto;
  }

  @media (max-width: 900px) {
    .landing-hero {
      grid-template-columns: 1fr;
      text-align: center;
      gap: 40px;
    }
    .hero-content {
      align-items: center;
    }
    .hero-title {
      font-size: 2.6rem;
    }
  }
`;
if (typeof document !== 'undefined') {
  const sheet = document.createElement('style');
  sheet.innerText = styleInject;
  document.head.appendChild(sheet);
}

export default Landing;
