import React from 'react';

function Navbar({ onNavigate, userName, onLogout }) {
  return (
    <nav style={{ 
      backgroundColor: '#282c34', 
      color: 'white', 
      padding: '1rem 2rem', 
      display: 'flex', 
      justifyContent: 'space-between',
      alignItems: 'center',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
        <h2 style={{ margin: 0 }}>📦 Supply Chain</h2>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button onClick={() => onNavigate('home')} style={{ backgroundColor: 'transparent', color: 'white', border: 'none', cursor: 'pointer', fontSize: '1rem', padding: '0.5rem 1rem', borderRadius: '4px', transition: 'background-color 0.3s' }} onMouseOver={(e) => e.target.style.backgroundColor = '#3a3f47'} onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}>Home</button>
          <button onClick={() => onNavigate('about')} style={{ backgroundColor: 'transparent', color: 'white', border: 'none', cursor: 'pointer', fontSize: '1rem', padding: '0.5rem 1rem', borderRadius: '4px', transition: 'background-color 0.3s' }} onMouseOver={(e) => e.target.style.backgroundColor = '#3a3f47'} onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}>About</button>
          <button onClick={() => onNavigate('assets')} style={{ backgroundColor: 'transparent', color: 'white', border: 'none', cursor: 'pointer', fontSize: '1rem', padding: '0.5rem 1rem', borderRadius: '4px', transition: 'background-color 0.3s' }} onMouseOver={(e) => e.target.style.backgroundColor = '#3a3f47'} onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}>Assets</button>
        </div>
      </div>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <span style={{ fontSize: '0.9rem', opacity: 0.8 }}>👤 {userName}</span>
        <button 
          onClick={onLogout} 
          style={{ 
            backgroundColor: '#e74c3c', 
            color: 'white', 
            border: 'none', 
            cursor: 'pointer', 
            fontSize: '0.9rem',
            padding: '0.5rem 1rem',
            borderRadius: '4px',
            transition: 'all 0.3s'
          }}
          onMouseOver={(e) => {
            e.target.style.backgroundColor = '#c0392b';
            e.target.style.transform = 'translateY(-2px)';
          }}
          onMouseOut={(e) => {
            e.target.style.backgroundColor = '#e74c3c';
            e.target.style.transform = 'translateY(0)';
          }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;