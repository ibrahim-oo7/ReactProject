import React from 'react';
import Header from './Header';
import Sidebar from './AsideBar';

const Layout = ({ children }) => {
  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar/>
      <div style={{ flex: 1, backgroundColor: '#f8f9fa' }}>
        <Header />
        <main style={{ padding: '24px' }}>
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;