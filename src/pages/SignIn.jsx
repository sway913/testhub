import React, { useState } from 'react';
import { Mail, Check, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function SignIn() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      // Logic to handle magic link or password would go here
    }
  };

  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center', 
      minHeight: '100vh', 
      backgroundColor: '#f9fafb',
      padding: '2rem'
    }}>
      <div style={{ 
        width: '100%', 
        maxWidth: '400px', 
        backgroundColor: 'white', 
        borderRadius: '1rem', 
        padding: '2.5rem', 
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
      }}>
        
        {/* Logo */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem' }}>
          <div style={{ 
            width: '48px', 
            height: '48px', 
            backgroundColor: '#4f46e5', 
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontWeight: 'bold',
            fontSize: '1.5rem'
          }}>L</div>
        </div>

        <h1 className="text-center font-bold" style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: '#111827' }}>
          Sign in to ListenHub
        </h1>
        <p className="text-center" style={{ color: '#6b7280', marginBottom: '2rem' }}>
          Welcome back! Please sign in to continue.
        </p>

        {isSubmitted ? (
          <div style={{ textAlign: 'center', padding: '2rem 0' }}>
            <div style={{ 
              width: '64px', 
              height: '64px', 
              backgroundColor: '#d1fae5', 
              color: '#059669', 
              borderRadius: '50%', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              margin: '0 auto 1.5rem' 
            }}>
              <Check size={32} />
            </div>
            <h3 className="font-bold" style={{ fontSize: '1.125rem', marginBottom: '0.5rem' }}>Check your email</h3>
            <p style={{ color: '#6b7280' }}>
              We've sent a magic link to <span style={{ fontWeight: '600', color: '#111827' }}>{email}</span>.
            </p>
            <button 
              onClick={() => setIsSubmitted(false)}
              style={{ marginTop: '2rem', color: '#4f46e5', fontWeight: '500' }}
            >
              Back to sign in
            </button>
          </div>
        ) : (
          <>
            {/* Social Logins */}
            <div className="flex flex-col gap-3" style={{ marginBottom: '1.5rem' }}>
              <button style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                gap: '0.75rem', 
                padding: '0.75rem', 
                border: '1px solid #e5e7eb', 
                borderRadius: '0.5rem', 
                backgroundColor: 'white',
                fontWeight: '500',
                color: '#374151',
                transition: 'background-color 0.2s'
              }} className="hover:bg-gray-50">
                <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" width="20" height="20" />
                Continue with Google
              </button>
              
              <button style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                gap: '0.75rem', 
                padding: '0.75rem', 
                border: '1px solid #e5e7eb', 
                borderRadius: '0.5rem', 
                backgroundColor: 'white',
                fontWeight: '500',
                color: '#374151',
                transition: 'background-color 0.2s'
              }} className="hover:bg-gray-50">
                <img src="https://www.svgrepo.com/show/511330/apple-173.svg" alt="Apple" width="20" height="20" />
                Continue with Apple
              </button>
            </div>

            <div style={{ position: 'relative', textAlign: 'center', marginBottom: '1.5rem' }}>
              <div style={{ position: 'absolute', left: 0, top: '50%', width: '100%', height: '1px', backgroundColor: '#e5e7eb' }}></div>
              <span style={{ position: 'relative', backgroundColor: 'white', padding: '0 0.75rem', color: '#9ca3af', fontSize: '0.875rem' }}>OR</span>
            </div>

            {/* Email Form */}
            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', marginBottom: '0.5rem', color: '#374151' }}>
                  Email address
                </label>
                <div style={{ position: 'relative' }}>
                  <Mail style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} size={20} />
                  <input 
                    type="email" 
                    required
                    placeholder="you@example.com" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{ 
                      width: '100%', 
                      padding: '0.75rem 0.75rem 0.75rem 2.5rem', 
                      borderRadius: '0.5rem', 
                      border: '1px solid #d1d5db',
                      fontSize: '1rem' 
                    }}
                  />
                </div>
              </div>

              <button 
                type="submit"
                style={{ 
                  width: '100%', 
                  padding: '0.75rem', 
                  borderRadius: '0.5rem', 
                  backgroundColor: '#4f46e5', 
                  color: 'white', 
                  fontWeight: '600',
                  fontSize: '1rem'
                }}
              >
                Continue with Email
              </button>
            </form>
          </>
        )}

        <div style={{ marginTop: '2rem', textAlign: 'center', fontSize: '0.75rem', color: '#9ca3af' }}>
          By clicking continue, you agree to our <Link to="#" style={{ textDecoration: 'underline' }}>Terms of Use</Link> and <Link to="#" style={{ textDecoration: 'underline' }}>Privacy Policy</Link>.
        </div>
      </div>
      
      <div style={{ marginTop: '2rem', color: '#9ca3af', fontSize: '0.875rem' }}>
        &copy; {new Date().getFullYear()} MarsWave.
      </div>
    </div>
  );
}
