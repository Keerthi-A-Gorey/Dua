import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import authService from '../services/authService';
import Logo from './Logo';

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const userName = localStorage.getItem('user_name') || 'Keerthi';

  const menuItems = [
    {
      name: 'Dashboard',
      path: '/dashboard',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="7" height="9" />
          <rect x="14" y="3" width="7" height="5" />
          <rect x="14" y="12" width="7" height="9" />
          <rect x="3" y="16" width="7" height="5" />
        </svg>
      )
    },
    {
      name: 'Medicines',
      path: '/medicines',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z" />
          <path d="m8.5 8.5 7 7" />
        </svg>
      )
    },
    {
      name: 'Analytics',
      path: '/analytics',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="20" x2="18" y2="10" />
          <line x1="12" y1="20" x2="12" y2="4" />
          <line x1="6" y1="20" x2="6" y2="14" />
        </svg>
      )
    }
  ];

  const handleLogout = () => {
    authService.logout();
    navigate('/');
  };

  return (
    <div className="dua-sidebar">
      {/* Brand Header */}
      <div className="dua-sidebar-brand" onClick={() => navigate('/dashboard')} style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '4px' }}>
        <Logo size={32} layout="horizontal" iconColorLeft="rgba(255,255,255,0.3)" iconColorRight="var(--accent)" textColor="#FFFFFF" />
        <span className="dua-sidebar-tagline" style={{ paddingLeft: '8px' }}>Health Companion</span>
      </div>

      {/* Navigation Items */}
      <nav className="dua-sidebar-nav">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <button
              key={item.name}
              onClick={() => navigate(item.path)}
              className={`dua-sidebar-item ${isActive ? 'dua-sidebar-item-active' : ''}`}
            >
              <span className="dua-sidebar-item-icon">{item.icon}</span>
              <span className="dua-sidebar-item-text">{item.name}</span>
            </button>
          );
        })}
      </nav>

      {/* Footer User Info */}
      <div className="dua-sidebar-footer">
        <div className="dua-sidebar-user">
          <div className="dua-sidebar-avatar">
            {userName.charAt(0).toUpperCase()}
          </div>
          <div className="dua-sidebar-user-info">
            <h4 className="dua-sidebar-user-name">{userName}</h4>
            <span className="dua-sidebar-user-role">Member</span>
          </div>
        </div>
        <button className="dua-sidebar-logout" onClick={handleLogout}>
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
          Logout
        </button>
      </div>
    </div>
  );
};

// Add sidebar CSS rules
const styleInject = `
  .dua-sidebar {
    width: 260px;
    height: 100vh;
    background: linear-gradient(180deg, var(--primary) 0%, var(--secondary) 100%);
    padding: 32px 20px;
    display: flex;
    flex-direction: column;
    color: var(--white);
    border-top-right-radius: var(--radius-lg);
    border-bottom-right-radius: var(--radius-lg);
    box-shadow: var(--shadow-lg);
    flex-shrink: 0;
  }

  .dua-sidebar-brand {
    display: flex;
    align-items: center;
    gap: 12px;
    cursor: pointer;
    margin-bottom: 48px;
    padding: 0 8px;
  }

  .dua-sidebar-logo {
    width: 40px;
    height: 40px;
    background-color: rgba(255, 255, 255, 0.15);
    border-radius: var(--radius-sm);
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--accent);
    padding: 8px;
  }

  .dua-sidebar-logo svg {
    width: 100%;
    height: 100%;
  }

  .dua-sidebar-title {
    font-size: 1.5rem;
    color: var(--white);
    line-height: 1.1;
  }

  .dua-sidebar-tagline {
    font-size: 0.75rem;
    color: var(--accent);
    font-weight: 500;
  }

  .dua-sidebar-nav {
    display: flex;
    flex-direction: column;
    gap: 8px;
    flex: 1;
  }

  .dua-sidebar-item {
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 14px 18px;
    border-radius: var(--radius-sm);
    border: none;
    background: transparent;
    color: rgba(255, 255, 255, 0.7);
    font-size: 0.95rem;
    font-weight: 600;
    cursor: pointer;
    text-align: left;
    transition: var(--transition-fast);
  }

  .dua-sidebar-item:hover {
    color: var(--white);
    background-color: rgba(255, 255, 255, 0.08);
    transform: translateX(4px);
  }

  .dua-sidebar-item-active {
    color: var(--primary) !important;
    background-color: var(--white) !important;
    box-shadow: var(--shadow-md);
  }

  .dua-sidebar-item-icon {
    display: flex;
    align-items: center;
  }

  .dua-sidebar-footer {
    border-top: 1px solid rgba(255, 255, 255, 0.1);
    padding-top: 24px;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .dua-sidebar-user {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .dua-sidebar-avatar {
    width: 42px;
    height: 42px;
    background-color: var(--accent);
    color: var(--primary);
    font-weight: 700;
    font-size: 1.1rem;
    border-radius: var(--radius-full);
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: var(--shadow-sm);
  }

  .dua-sidebar-user-name {
    font-size: 0.95rem;
    color: var(--white);
    font-weight: 600;
  }

  .dua-sidebar-user-role {
    font-size: 0.75rem;
    color: rgba(255, 255, 255, 0.6);
  }

  .dua-sidebar-logout {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    width: 100%;
    padding: 10px;
    background-color: rgba(255, 255, 255, 0.08);
    color: var(--white);
    border: none;
    border-radius: var(--radius-sm);
    font-weight: 600;
    font-size: 0.9rem;
    cursor: pointer;
    transition: var(--transition-fast);
  }

  .dua-sidebar-logout:hover {
    background-color: var(--error);
    color: var(--white);
  }
`;
if (typeof document !== 'undefined') {
  const sheet = document.createElement('style');
  sheet.innerText = styleInject;
  document.head.appendChild(sheet);
}

export default Sidebar;
