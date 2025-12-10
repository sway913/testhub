import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid #e5e7eb', padding: '3rem 0', marginTop: '3rem' }}>
      <div className="container grid grid-cols-1 md-grid-cols-4" style={{ gap: '2rem' }}>
        <div>
          <h3 className="font-bold" style={{ marginBottom: '1rem' }}>ListenHub</h3>
          <p style={{ color: '#6b7280' }}>Turn Your Ideas Into Podcasts.</p>
        </div>
        
        <div>
          <h4 className="font-bold" style={{ marginBottom: '1rem' }}>Product</h4>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', color: '#6b7280' }}>
            <li><Link to="#">Pricing</Link></li>
            <li><Link to="/explore">Explore</Link></li>
            <li><Link to="#">Voice Cloning</Link></li>
            <li><Link to="#">API</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold" style={{ marginBottom: '1rem' }}>Company</h4>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', color: '#6b7280' }}>
            <li><Link to="#">About</Link></li>
            <li><Link to="#">Blog</Link></li>
            <li><Link to="#">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold" style={{ marginBottom: '1rem' }}>Legal</h4>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', color: '#6b7280' }}>
            <li><Link to="#">Privacy Policy</Link></li>
            <li><Link to="#">Terms of Use</Link></li>
          </ul>
        </div>
      </div>
      <div className="container text-center" style={{ marginTop: '3rem', color: '#9ca3af', fontSize: '0.875rem' }}>
        &copy; {new Date().getFullYear()} ListenHub. All rights reserved.
      </div>
    </footer>
  );
}
