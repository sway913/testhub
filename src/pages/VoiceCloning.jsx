import React, { useState } from 'react';
import { Mic, Upload, Plus, Play, MoreHorizontal } from 'lucide-react';

const MOCK_VOICES = [
  { id: 1, name: "Professional Narrator", type: "Cloned", status: "Active", language: "English (US)" },
  { id: 2, name: "Casual Talk", type: "Cloned", status: "Active", language: "English (UK)" },
];

export default function VoiceCloning() {
  const [showCloneModal, setShowCloneModal] = useState(false);

  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      
      {/* Header */}
      <div className="flex justify-between items-center" style={{ marginBottom: '2rem' }}>
        <div>
          <h1 className="font-bold" style={{ fontSize: '2rem', color: '#111827' }}>Voice Cloning</h1>
          <p style={{ color: '#6b7280' }}>Clone your voice in seconds — let it speak for you.</p>
        </div>
        <button 
          onClick={() => setShowCloneModal(true)}
          style={{ 
            backgroundColor: '#4f46e5', 
            color: 'white', 
            padding: '0.75rem 1.5rem', 
            borderRadius: '0.5rem', 
            fontWeight: '600',
            fontSize: '0.9rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}
        >
          <Plus size={18} /> New Voice Clone
        </button>
      </div>

      {/* Stats/Quota */}
      <div className="grid grid-cols-1 md-grid-cols-3" style={{ gap: '1.5rem', marginBottom: '3rem' }}>
        <div style={{ padding: '1.5rem', backgroundColor: 'white', borderRadius: '0.75rem', border: '1px solid #e5e7eb' }}>
          <div style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '0.5rem' }}>Total Voices</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>2 / 5</div>
        </div>
        <div style={{ padding: '1.5rem', backgroundColor: 'white', borderRadius: '0.75rem', border: '1px solid #e5e7eb' }}>
          <div style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '0.5rem' }}>Credits Available</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>2,450</div>
        </div>
        <div style={{ padding: '1.5rem', backgroundColor: '#e0e7ff', borderRadius: '0.75rem', border: '1px solid #c7d2fe', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ backgroundColor: 'white', padding: '0.75rem', borderRadius: '0.5rem', color: '#4f46e5' }}>
            <Mic size={24} />
          </div>
          <div>
            <div style={{ fontWeight: 'bold', color: '#3730a3' }}>Instant Cloning</div>
            <div style={{ fontSize: '0.875rem', color: '#4338ca' }}>High fidelity, low latency</div>
          </div>
        </div>
      </div>

      {/* Voice List */}
      <div>
        <h2 className="font-bold" style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Your Voices</h2>
        <div className="grid grid-cols-1 md-grid-cols-2 lg-grid-cols-3" style={{ gap: '1.5rem' }}>
          {/* Add New Card (Alternative) */}
          <button 
            onClick={() => setShowCloneModal(true)}
            style={{ 
              border: '2px dashed #e5e7eb', 
              borderRadius: '0.75rem', 
              height: '200px', 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center', 
              justifyContent: 'center', 
              gap: '1rem',
              backgroundColor: '#f9fafb',
              cursor: 'pointer',
              color: '#6b7280',
              transition: 'border-color 0.2s'
            }}
            className="hover:border-primary"
          >
            <div style={{ padding: '1rem', backgroundColor: 'white', borderRadius: '50%', boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}>
              <Plus size={24} />
            </div>
            <span style={{ fontWeight: '500' }}>Clone New Voice</span>
          </button>

          {/* Voice Cards */}
          {MOCK_VOICES.map(voice => (
            <div key={voice.id} style={{ 
              border: '1px solid #e5e7eb', 
              borderRadius: '0.75rem', 
              backgroundColor: 'white', 
              padding: '1.5rem',
              display: 'flex', 
              flexDirection: 'column',
              justifyContent: 'space-between',
              height: '200px'
            }}>
              <div>
                <div className="flex justify-between items-start" style={{ marginBottom: '1rem' }}>
                  <div style={{ padding: '0.75rem', backgroundColor: '#f3f4f6', borderRadius: '0.5rem', color: '#4b5563' }}>
                    <Mic size={20} />
                  </div>
                  <button style={{ color: '#9ca3af' }}><MoreHorizontal size={20} /></button>
                </div>
                <h3 className="font-bold" style={{ fontSize: '1.125rem', marginBottom: '0.25rem' }}>{voice.name}</h3>
                <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>{voice.language}</p>
              </div>
              
              <div className="flex gap-2">
                 <button style={{ 
                   flex: 1, 
                   display: 'flex', 
                   alignItems: 'center', 
                   justifyContent: 'center', 
                   gap: '0.5rem', 
                   padding: '0.5rem', 
                   border: '1px solid #e5e7eb', 
                   borderRadius: '0.375rem', 
                   fontSize: '0.875rem',
                   fontWeight: '500',
                   color: '#374151'
                 }}>
                   <Play size={14} /> Sample
                 </button>
                 <button style={{ 
                   flex: 1, 
                   padding: '0.5rem', 
                   backgroundColor: '#111827', 
                   color: 'white', 
                   borderRadius: '0.375rem', 
                   fontSize: '0.875rem', 
                   fontWeight: '500' 
                 }}>
                   Use Voice
                 </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal Overlay (Simplified) */}
      {showCloneModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 100
        }} onClick={() => setShowCloneModal(false)}>
          <div style={{
            backgroundColor: 'white',
            borderRadius: '1rem',
            padding: '2rem',
            width: '100%',
            maxWidth: '500px',
            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)'
          }} onClick={e => e.stopPropagation()}>
            <h2 className="font-bold" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Clone a Voice</h2>
            <p style={{ color: '#6b7280', marginBottom: '2rem' }}>
              Upload a clear audio sample of the voice you want to clone.
            </p>
            
            <div style={{ border: '2px dashed #e5e7eb', borderRadius: '0.5rem', padding: '2rem', textAlign: 'center', marginBottom: '2rem', cursor: 'pointer' }}>
               <Upload style={{ margin: '0 auto 1rem', color: '#9ca3af' }} size={32} />
               <div style={{ fontWeight: '500', color: '#374151' }}>Upload Audio File</div>
               <div style={{ fontSize: '0.875rem', color: '#9ca3af' }}>MP3, WAV, M4A up to 10MB</div>
            </div>

            <div className="flex gap-4">
              <button 
                onClick={() => setShowCloneModal(false)}
                style={{ flex: 1, padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '0.5rem', fontWeight: '500' }}
              >
                Cancel
              </button>
              <button 
                style={{ flex: 1, padding: '0.75rem', backgroundColor: '#4f46e5', color: 'white', borderRadius: '0.5rem', fontWeight: '500' }}
              >
                Start Cloning
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
