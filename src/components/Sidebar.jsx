import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Compass, Library, Mic, CreditCard, Settings, Code, LogIn, ChevronLeft, ChevronRight } from 'lucide-react';

const MAIN_NAV_ITEMS = [
  { icon: Home, label: 'Home', path: '/' },
  { icon: Library, label: 'Library', path: '/library' },
  { icon: Compass, label: 'Explore', path: '/explore' },
  { icon: Mic, label: 'Voice Cloning', path: '/voice-cloning' },
];

const BOTTOM_NAV_ITEMS = [
  { icon: CreditCard, label: 'Pricing', path: '/pricing' },
  { icon: Code, label: 'API & MCP', path: '#' },
  { icon: Settings, label: 'Settings', path: '#' },
];

export default function Sidebar({ isCollapsed, toggleSidebar }) {
  const location = useLocation();

  const NavItem = ({ item }) => {
    const Icon = item.icon;
    const isActive = location.pathname === item.path;
    return (
      <li>
        <Link to={item.path} style={{
          display: 'flex',
          alignItems: 'center',
          gap: isCollapsed ? '0' : '0.75rem',
          justifyContent: isCollapsed ? 'center' : 'flex-start',
          padding: '0.75rem',
          borderRadius: '0.5rem',
          color: isActive ? '#4f46e5' : '#4b5563',
          backgroundColor: isActive ? '#eef2ff' : 'transparent',
          fontWeight: isActive ? '600' : '500',
          transition: 'all 0.2s',
          textDecoration: 'none'
        }} title={isCollapsed ? item.label : ''}>
          <Icon size={20} style={{ minWidth: '20px' }} />
          {!isCollapsed && <span style={{ whiteSpace: 'nowrap', overflow: 'hidden' }}>{item.label}</span>}
        </Link>
      </li>
    );
  };

  return (
    <aside style={{ 
      width: isCollapsed ? '80px' : '240px', 
      height: '100vh', 
      borderRight: '1px solid #e5e7eb', 
      padding: '1.5rem 1rem',
      position: 'fixed',
      left: 0,
      top: 0,
      backgroundColor: 'white',
      display: 'flex',
      flexDirection: 'column',
      zIndex: 50,
      transition: 'width 0.3s ease-in-out'
    }} className="hidden md-flex">
      
      {/* Top Section */}
      <div style={{ position: 'relative' }}>
         {/* Toggle Button */}
         <button 
           onClick={toggleSidebar}
           style={{
             position: 'absolute',
             top: '-0.5rem',
             right: isCollapsed ? '-0.5rem' : '-1.5rem', // Adjust position based on state
             backgroundColor: 'white',
             border: '1px solid #e5e7eb',
             borderRadius: '50%',
             width: '24px',
             height: '24px',
             display: 'flex',
             alignItems: 'center',
             justifyContent: 'center',
             cursor: 'pointer',
             color: '#6b7280',
             boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
             zIndex: 60,
             transition: 'right 0.3s'
           }}
         >
           {isCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
         </button>

        {/* Logo */}
        <Link to="/" style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '0.75rem', 
          marginBottom: '2rem', 
          paddingLeft: isCollapsed ? '0' : '0.75rem',
          justifyContent: isCollapsed ? 'center' : 'flex-start',
          textDecoration: 'none',
          color: 'inherit'
        }}>
          <div style={{ 
            width: '32px', 
            height: '32px', 
            backgroundColor: '#4f46e5', 
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontWeight: 'bold',
            flexShrink: 0
          }}>L</div>
          {!isCollapsed && <span style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>ListenHub</span>}
        </Link>

        {/* Main Navigation */}
        <nav>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {MAIN_NAV_ITEMS.map((item) => (
              <NavItem key={item.label} item={item} />
            ))}
          </ul>
        </nav>
      </div>

      {/* Spacer to push content down */}
      <div style={{ flex: 1 }}></div>

      {/* Bottom Navigation & Actions */}
      <div>
        <nav style={{ marginBottom: '1rem' }}>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {BOTTOM_NAV_ITEMS.map((item) => (
              <NavItem key={item.label} item={item} />
            ))}
          </ul>
        </nav>

        <div style={{ borderTop: '1px solid #e5e7eb', paddingTop: '1rem' }}>
          <Link to="/signin" style={{
            display: 'flex',
            alignItems: 'center',
            gap: isCollapsed ? '0' : '0.75rem',
            justifyContent: isCollapsed ? 'center' : 'flex-start',
            padding: '0.75rem',
            color: '#4b5563',
            fontWeight: '500',
            textDecoration: 'none'
          }} title={isCollapsed ? "Sign In" : ""}>
            <LogIn size={20} style={{ minWidth: '20px' }} />
            {!isCollapsed && <span style={{ whiteSpace: 'nowrap', overflow: 'hidden' }}>Sign In</span>}
          </Link>
        </div>
      </div>
    </aside>
  );
}
