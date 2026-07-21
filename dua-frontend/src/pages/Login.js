import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import authService from '../services/authService';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';
import Logo from '../components/Logo';

function Login() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialMode = searchParams.get('mode') === 'signup' ? 'signup' : 'login';
  
  const [isSignup, setIsSignup] = useState(initialMode === 'signup');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setIsSignup(searchParams.get('mode') === 'signup');
    setError('');
  }, [searchParams]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!email || !password || (isSignup && !name)) {
      setError('Please fill in all required fields.');
      setLoading(false);
      return;
    }

    try {
      if (isSignup) {
        await authService.signup(name, email, password);
      } else {
        await authService.login(email, password);
      }
      try {
  console.log("Attempting login...");

  const res = await authService.login(email, password);

  console.log("Login successful", res);
console.log("Navigating...");
  navigate("/dashboard");
}
catch(err){
  console.log(err);
}
      setLoading(false);
      navigate('/dashboard');
    } catch (err) {
      setLoading(false);
      setError(
        err.response?.data?.message || 
        'Authentication failed. Please check your credentials and try again.'
      );
    }
  };

  const toggleMode = () => {
    setIsSignup(!isSignup);
    setError('');
    navigate(`/login?mode=${!isSignup ? 'signup' : 'login'}`);
  };

  return (
    <div className="auth-page-container fade-in">
      <div className="auth-brand" onClick={() => navigate('/')}>
        <Logo size={36} layout="horizontal" />
      </div>

      <Card padding="40px" className="auth-card">
        <h2 className="auth-title">
          {isSignup ? 'Start your health journey' : 'Welcome back'}
        </h2>
        <p className="auth-subtitle">
          {isSignup ? 'Set up your Dua health tracker account.' : 'Sign in to access your medication tracker.'}
        </p>

        {error && (
          <div className="auth-error-banner">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <line x1="12" y1="8" x2="12" y2="12"/>
              <line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="auth-form">
          {isSignup && (
            <Input
              label="Full Name"
              type="text"
              placeholder="e.g. Keerthi"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          )}

          <Input
            label="Email Address"
            type="email"
            placeholder="e.g. name@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <Input
            label="Password"
            type="password"
            placeholder="Min 6 characters"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <Button 
            type="submit" 
            variant="primary" 
            loading={loading}
            className="auth-submit-btn"
          >
            {isSignup ? 'Create Account' : 'Sign In'}
          </Button>
        </form>

        <div className="auth-footer">
          <span>
            {isSignup ? 'Already have an account?' : "Don't have an account?"}
          </span>
          <button type="button" onClick={toggleMode} className="auth-toggle-btn">
            {isSignup ? 'Sign In' : 'Create one now'}
          </button>
        </div>
      </Card>
    </div>
  );
}

const styleInject = `
  .auth-page-container {
    height: 100vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    background: radial-gradient(circle at 10% 20%, #F5F9FD 0%, var(--bg) 100%);
    padding: 20px;
  }

  .auth-brand {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 24px;
    cursor: pointer;
  }

  .auth-logo {
    width: 28px;
    height: 28px;
    color: var(--accent);
  }

  .auth-brand-name {
    font-family: var(--font-title);
    font-size: 1.4rem;
    font-weight: 800;
    color: var(--primary);
  }

  .auth-card {
    width: 100%;
    max-width: 440px;
    box-shadow: var(--shadow-lg) !important;
    border: 1px solid var(--border);
  }

  .auth-title {
    font-size: 1.8rem;
    text-align: center;
    margin-bottom: 8px;
    letter-spacing: -0.5px;
  }

  .auth-subtitle {
    font-size: 0.95rem;
    color: var(--text-muted);
    text-align: center;
    margin-bottom: 28px;
  }

  .auth-error-banner {
    display: flex;
    align-items: center;
    gap: 10px;
    background-color: var(--error-bg);
    color: var(--error);
    border-radius: var(--radius-sm);
    padding: 12px 16px;
    margin-bottom: 20px;
    font-size: 0.88rem;
    font-weight: 600;
    line-height: 1.4;
  }

  .auth-error-banner svg {
    flex-shrink: 0;
  }

  .auth-form {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  .auth-submit-btn {
    width: 100%;
    margin-top: 10px;
  }

  .auth-footer {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 6px;
    margin-top: 28px;
    font-size: 0.9rem;
    color: var(--text-muted);
  }

  .auth-toggle-btn {
    background: none;
    border: none;
    color: var(--secondary);
    font-weight: 700;
    cursor: pointer;
    font-size: 0.9rem;
    text-decoration: underline;
    transition: var(--transition-fast);
  }

  .auth-toggle-btn:hover {
    color: var(--primary);
  }
`;
if (typeof document !== 'undefined') {
  const sheet = document.createElement('style');
  sheet.innerText = styleInject;
  document.head.appendChild(sheet);
}

export default Login;