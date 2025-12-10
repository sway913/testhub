import React, { useState } from 'react';
import { Upload, Users, Sparkles, Play, Clock, Headphones } from 'lucide-react';
import { Link } from 'react-router-dom';

const TABS = ["AI Podcast", "FlowSpeech", "Explainer Video", "Slide Deck"];

const MOCK_TRENDING = [
  { id: 1, title: "Not Greed: China's Generational Drive", category: "Society", author: "ListenHub AI", duration: "12:45", listens: "1.2k" },
  { id: 2, title: "Florida Family Law: A Master Outline", category: "Legal", author: "Legal AI", duration: "45:10", listens: "856" },
  { id: 3, title: "L.A. 1983: Santiago Brothers", category: "History", author: "History Bot", duration: "28:30", listens: "2.5k" },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState("AI Podcast");

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
      {/* Hero Section */}
      <section style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h1 style={{ fontSize: '3rem', fontWeight: '800', marginBottom: '2rem', lineHeight: 1.1 }}>
          Turn Your Ideas Into <span className="text-primary">Podcasts</span>
        </h1>

        {/* Tabs */}
        <div className="flex justify-center gap-2" style={{ marginBottom: '2rem' }}>
          {TABS.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                padding: '0.5rem 1rem',
                borderRadius: '9999px',
                fontWeight: '500',
                fontSize: '0.9rem',
                backgroundColor: activeTab === tab ? '#1f2937' : 'transparent',
                color: activeTab === tab ? 'white' : '#4b5563',
                border: activeTab === tab ? 'none' : '1px solid #e5e7eb',
                transition: 'all 0.2s'
              }}
            >
              {tab}
            </button>
          ))}
        </div>
        
        {/* Upload & Create Area */}
        <div style={{ 
          maxWidth: '700px', 
          margin: '0 auto',
          backgroundColor: 'white',
          borderRadius: '1.5rem',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
          overflow: 'hidden',
          border: '1px solid #f3f4f6'
        }}>
          {/* Drop Zone */}
          <div style={{ 
            padding: '3rem 2rem', 
            borderBottom: '1px solid #f3f4f6',
            backgroundColor: '#f9fafb',
            cursor: 'pointer',
            transition: 'background-color 0.2s'
          }} className="hover:bg-gray-100">
            <div className="flex flex-col items-center gap-4">
              <div style={{ padding: '1rem', backgroundColor: '#e0e7ff', borderRadius: '50%', color: '#4f46e5' }}>
                <Upload size={32} />
              </div>
              <h3 className="font-bold" style={{ fontSize: '1.25rem' }}>Drop files here to upload</h3>
              <p style={{ color: '#6b7280', fontSize: '0.875rem', maxWidth: '400px' }}>
                Only supports .pdf, .txt, .docx, .epub, .md, .jpg, .jpeg, .png, .webp file
              </p>
            </div>
          </div>

          {/* Controls */}
          <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="flex flex-col md-flex-row gap-4 items-center justify-between">
              
              {/* Voice Selection */}
              <div style={{ flex: 1, width: '100%' }}>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '600', marginBottom: '0.5rem', textAlign: 'left', color: '#374151' }}>
                  Select 2 Voices
                </label>
                <div className="flex gap-2">
                   <button className="flex items-center gap-2" style={{ flex: 1, padding: '0.5rem', border: '1px solid #d1d5db', borderRadius: '0.5rem', fontSize: '0.875rem', justifyContent: 'center' }}>
                     <Users size={16} /> <span>Host 1</span>
                   </button>
                   <button className="flex items-center gap-2" style={{ flex: 1, padding: '0.5rem', border: '1px solid #d1d5db', borderRadius: '0.5rem', fontSize: '0.875rem', justifyContent: 'center' }}>
                     <Users size={16} /> <span>Host 2</span>
                   </button>
                </div>
              </div>

              {/* Create Button */}
              <div style={{ width: '100%', md: { width: 'auto' } }}>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '600', marginBottom: '0.5rem', opacity: 0 }}>
                  Action
                </label>
                <button style={{ 
                  width: '100%',
                  backgroundColor: '#4f46e5', 
                  color: 'white', 
                  padding: '0.6rem 2rem', 
                  borderRadius: '0.5rem', 
                  fontWeight: '600',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                  fontSize: '1rem'
                }}>
                  <Sparkles size={18} />
                  <span>Create</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Explore Section */}
      <section>
        <div className="flex justify-between items-center" style={{ marginBottom: '2rem' }}>
          <div className="flex items-center gap-4">
             <h2 className="font-bold" style={{ fontSize: '1.5rem' }}>Explore</h2>
             <button style={{ 
               display: 'flex', 
               alignItems: 'center', 
               gap: '0.5rem', 
               backgroundColor: 'black', 
               color: 'white', 
               padding: '0.4rem 1rem', 
               borderRadius: '9999px',
               fontSize: '0.875rem',
               fontWeight: '500'
             }}>
               <Play size={14} fill="currentColor" /> Play All
             </button>
          </div>
          <Link to="/explore" className="text-primary font-bold text-sm">View More &rarr;</Link>
        </div>

        <div className="grid grid-cols-1 md-grid-cols-2 lg-grid-cols-3" style={{ gap: '1.5rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}>
            {MOCK_TRENDING.map((item) => (
              <div key={item.id} style={{ 
                border: '1px solid #f3f4f6', 
                borderRadius: '1rem', 
                overflow: 'hidden',
                backgroundColor: 'white',
                boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)'
              }}>
                <div style={{ height: '160px', backgroundColor: '#e5e7eb', position: 'relative' }}>
                   {/* Placeholder for cover art */}
                   <div style={{ position: 'absolute', bottom: '0.75rem', right: '0.75rem', backgroundColor: 'rgba(0,0,0,0.7)', color: 'white', padding: '0.25rem 0.5rem', borderRadius: '4px', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
                     <Clock size={12} /> {item.duration}
                   </div>
                </div>
                <div style={{ padding: '1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                     <span style={{ fontSize: '0.75rem', color: '#4f46e5', fontWeight: '600', backgroundColor: '#eef2ff', padding: '0.1rem 0.5rem', borderRadius: '9999px' }}>
                       {item.category}
                     </span>
                     <span style={{ fontSize: '0.75rem', color: '#6b7280', display: 'flex', alignItems: 'center', gap: '4px' }}>
                       <Headphones size={12} /> {item.listens}
                     </span>
                  </div>
                  <h3 className="font-bold" style={{ fontSize: '1rem', marginBottom: '0.25rem', lineHeight: 1.4 }}>{item.title}</h3>
                  <p style={{ color: '#9ca3af', fontSize: '0.875rem' }}>{item.author}</p>
                </div>
              </div>
            ))}
        </div>
      </section>
    </div>
  );
}
