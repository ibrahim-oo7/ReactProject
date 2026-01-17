import React from 'react';
import { useSelector } from 'react-redux';

const Header = () => {
  const { user } = useSelector(state => state.auth);

  return (
        <div className="header">
            <div className="logo">
            <img src="/images/logoF.jpeg" alt="" className="img"/>
            <h2 className="titre">FormInnova</h2>
            </div>
            <ul className="nav-links">
                <li>Home</li>
                <li>About'us</li>
                <li>Courses</li>
            </ul>
            <div className="auth-buttons">
            <button className="signup">Sign Up</button>
            <button className="login">Login</button>

            <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          padding: '8px 16px',
          background: 'white',
          border: '1px solid #e5e7eb',
          borderRadius: '8px',
          cursor: 'pointer'
        }}>
          <div style={{
            width: '36px',
            height: '36px',
            background: 'linear-gradient(135deg, #15BE6A, #1e6b44)',
            color: 'white',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 'bold'
          }}>
            {user.name.split(' ').map(n => n[0]).join('')}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontWeight: '500', fontSize: '14px' }}>{user.name}</span>
            <span style={{ fontSize: '12px', color: '#6b7280' }}>{user.role}</span>
          </div>
        </div>
        </div>
        </div>       
  );
};

export default Header;