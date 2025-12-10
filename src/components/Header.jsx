import React from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <header style={{ borderBottom: '1px solid #e5e7eb', padding: '1rem 0', backgroundColor: 'white', position: 'sticky', top: 0, zIndex: 40 }}>
      <div className="container flex items-center justify-between">
        {/* Logo - Mobile Only */}
        <Link to="/" className="md-hidden" style={{ fontSize: '1.5rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span>ListenHub</span>
        </Link>
        
        {/* Spacer for Desktop to push content to right if logo is hidden */}
        <div className="hidden md-block"></div>

        <div className="flex items-center gap-4">
           <Link to="/signin" className="text-primary hidden md-block">Sign In</Link>
           <button className="bg-primary rounded px-4 py-2 text-white">Get Started</button>
           
           {/* Mobile Menu Toggle */}
           <button 
             className="md-hidden"
             onClick={() => setIsMenuOpen(!isMenuOpen)} 
           >
             {isMenuOpen ? <X /> : <Menu />}
           </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="container md-hidden" style={{ padding: '1rem 0', borderTop: '1px solid #f3f4f6', marginTop: '1rem', backgroundColor: 'white' }}>
           <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <li><Link to="/" onClick={() => setIsMenuOpen(false)}>Home</Link></li>
            <li><Link to="/library" onClick={() => setIsMenuOpen(false)}>Library</Link></li>
            <li><Link to="/explore" onClick={() => setIsMenuOpen(false)}>Explore</Link></li>
            <li><Link to="/voice-cloning" onClick={() => setIsMenuOpen(false)}>Voice Cloning</Link></li>
            <li><Link to="/pricing" onClick={() => setIsMenuOpen(false)}>Pricing</Link></li>
            <li><Link to="#" onClick={() => setIsMenuOpen(false)}>API & MCP</Link></li>
            <li><Link to="#" onClick={() => setIsMenuOpen(false)}>Settings</Link></li>
             <li><Link to="/signin" className="text-primary" onClick={() => setIsMenuOpen(false)}>Sign In</Link></li>
           </ul>
        </div>
      )}
    </header>
  );
}