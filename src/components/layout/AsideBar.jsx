import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { 
  Home, 
  User, 
  Users, 
  Bell, 
  Settings,
  ChevronRight,
} from 'lucide-react';

const Sidebar = () => {
  const { user } = useSelector(state => state.dashboard);
  const [activeItem, setActiveItem] = useState('dashboard');
  
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <Home size={20} />, path: '/dashboard' },
    { id: 'profile', label: 'Profile', icon: <User size={20} />, path: '/profile' },
    { id: 'instructors', label: 'Instructors', icon: <Users size={20} />, path: '/instructors' },
    { id: 'notifications', label: 'Notifications', icon: <Bell size={20} />, path: '/notifications', badge: 3 },
    { id: 'settings', label: 'Settings', icon: <Settings size={20} />, path: '/settings' },
  ];

  const handleItemClick = (itemId, path) => {
    setActiveItem(itemId);
    console.log(`Navigating to: ${path}`);
    
  };

  return (
    <aside style={{
      width: '280px',
      background: 'linear-gradient(180deg, #15BE6A 0%, #0FA958 100%)',
      color: 'white',
      padding: '24px',
      display: 'flex',
      flexDirection: 'column',
      height: '100vh',
      position: 'sticky',
      top: 0,
      boxShadow: '2px 0 10px rgba(0, 0, 0, 0.1)'
    }}>
      <div style={{ 
        marginBottom: '32px',
        display: 'flex',
        alignItems: 'center',
        gap: '12px'
      }}>
        <div style={{
          width: '40px',
          height: '40px',
          background: 'white',
          borderRadius: '10px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 'bold',
          color: '#15BE6A',
          fontSize: '18px'
        }}>
          F
        </div>
        <h1 style={{ fontSize: '22px', fontWeight: 'bold', color: 'white' }}>
          Forminnova
        </h1>
      </div>
      
      <div style={{
        background: 'rgba(255, 255, 255, 0.15)',
        padding: '18px',
        borderRadius: '12px',
        marginBottom: '32px',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255, 255, 255, 0.1)'
      }}>
        <h2 style={{ fontSize: '16px', marginBottom: '6px', fontWeight: '600' }}>
          Welcome back, {user?.name || 'User'}
        </h2>
        <p style={{ fontSize: '13px', opacity: 0.9, lineHeight: '1.4' }}>
          Your current sales summary and activity.
        </p>
      </div>
      
      <nav style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        gap: '6px', 
        marginBottom: '32px',
        flex: 1
      }}>
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => handleItemClick(item.id, item.path)}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
              padding: '14px 16px',
              color: activeItem === item.id ? '#15BE6A' : 'white',
              textDecoration: 'none',
              borderRadius: '10px',
              backgroundColor: activeItem === item.id ? 'white' : 'transparent',
              border: 'none',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              position: 'relative',
              overflow: 'hidden'
            }}
            onMouseEnter={(e) => {
              if (activeItem !== item.id) {
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
              }
            }}
            onMouseLeave={(e) => {
              if (activeItem !== item.id) {
                e.currentTarget.style.backgroundColor = 'transparent';
              }
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ 
                color: activeItem === item.id ? '#15BE6A' : 'rgba(255, 255, 255, 0.8)',
                display: 'flex',
                alignItems: 'center'
              }}>
                {item.icon}
              </div>
              <span style={{ 
                fontSize: '14px', 
                fontWeight: activeItem === item.id ? '600' : '500',
                whiteSpace: 'nowrap'
              }}>
                {item.label}
              </span>
            </div>
            
            {item.badge && (
              <span style={{
                background: activeItem === item.id ? '#15BE6A' : 'white',
                color: activeItem === item.id ? 'white' : '#15BE6A',
                fontSize: '11px',
                fontWeight: 'bold',
                padding: '2px 8px',
                borderRadius: '12px',
                minWidth: '20px',
                textAlign: 'center'
              }}>
                {item.badge}
              </span>
            )}
            
            {activeItem === item.id && (
              <ChevronRight size={16} color="#15BE6A" />
            )}
            
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)',
              transform: 'translateX(-100%)',
              transition: 'transform 0.3s ease'
            }} />
          </button>
        ))}
      </nav>
      
      
      
      
    </aside>
  );
};

export default Sidebar;