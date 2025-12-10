import React from 'react';
import { Play, MoreVertical, Download, Share2, Trash2, Clock, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

const MOCK_LIBRARY_ITEMS = [
  { 
    id: 1, 
    title: "Project Alpha: Overview", 
    duration: "14:20", 
    date: "2023-10-24", 
    type: "Podcast",
    status: "Ready"
  },
  { 
    id: 2, 
    title: "Weekly Tech Digest", 
    duration: "08:45", 
    date: "2023-10-22", 
    type: "Podcast",
    status: "Processing"
  },
  { 
    id: 3, 
    title: "My Cloned Voice Sample", 
    duration: "01:30", 
    date: "2023-10-20", 
    type: "Voice Sample",
    status: "Ready"
  },
];

export default function Library() {
  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <div className="flex justify-between items-center" style={{ marginBottom: '2rem' }}>
        <div>
          <h1 className="font-bold" style={{ fontSize: '2rem', color: '#111827' }}>Library</h1>
          <p style={{ color: '#6b7280' }}>Manage your generated content.</p>
        </div>
        <Link to="/" style={{ 
          backgroundColor: '#4f46e5', 
          color: 'white', 
          padding: '0.75rem 1.5rem', 
          borderRadius: '0.5rem', 
          fontWeight: '600',
          fontSize: '0.9rem'
        }}>
          Create New
        </Link>
      </div>

      {/* Content List */}
      <div style={{ backgroundColor: 'white', border: '1px solid #e5e7eb', borderRadius: '0.75rem', overflow: 'hidden' }}>
        {MOCK_LIBRARY_ITEMS.length > 0 ? (
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead style={{ backgroundColor: '#f9fafb', borderBottom: '1px solid #e5e7eb' }}>
              <tr>
                <th style={{ padding: '1rem', fontSize: '0.875rem', color: '#6b7280', fontWeight: '600' }}>Title</th>
                <th style={{ padding: '1rem', fontSize: '0.875rem', color: '#6b7280', fontWeight: '600' }}>Type</th>
                <th style={{ padding: '1rem', fontSize: '0.875rem', color: '#6b7280', fontWeight: '600' }}>Date</th>
                <th style={{ padding: '1rem', fontSize: '0.875rem', color: '#6b7280', fontWeight: '600' }}>Status</th>
                <th style={{ padding: '1rem', fontSize: '0.875rem', color: '#6b7280', fontWeight: '600', textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {MOCK_LIBRARY_ITEMS.map((item) => (
                <tr key={item.id} style={{ borderBottom: '1px solid #f3f4f6' }}>
                  <td style={{ padding: '1rem' }}>
                    <div className="flex items-center gap-3">
                      <div style={{ 
                        width: '40px', 
                        height: '40px', 
                        backgroundColor: '#e0e7ff', 
                        borderRadius: '0.5rem', 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center',
                        color: '#4f46e5'
                      }}>
                        <Play size={20} fill="currentColor" />
                      </div>
                      <div>
                        <div className="font-bold" style={{ color: '#1f2937' }}>{item.title}</div>
                        <div style={{ fontSize: '0.8rem', color: '#9ca3af', display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <Clock size={12} /> {item.duration}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '1rem', color: '#4b5563' }}>{item.type}</td>
                  <td style={{ padding: '1rem', color: '#6b7280', fontSize: '0.9rem' }}>
                    <div className="flex items-center gap-2">
                       <Calendar size={14} /> {item.date}
                    </div>
                  </td>
                  <td style={{ padding: '1rem' }}>
                    <span style={{ 
                      padding: '0.25rem 0.75rem', 
                      borderRadius: '9999px', 
                      fontSize: '0.75rem', 
                      fontWeight: '600',
                      backgroundColor: item.status === 'Ready' ? '#d1fae5' : '#fef3c7',
                      color: item.status === 'Ready' ? '#059669' : '#d97706'
                    }}>
                      {item.status}
                    </span>
                  </td>
                  <td style={{ padding: '1rem', textAlign: 'right' }}>
                    <div className="flex items-center justify-end gap-2">
                      <button style={{ padding: '0.5rem', color: '#6b7280' }} title="Download">
                        <Download size={18} />
                      </button>
                      <button style={{ padding: '0.5rem', color: '#6b7280' }} title="Share">
                        <Share2 size={18} />
                      </button>
                      <button style={{ padding: '0.5rem', color: '#ef4444' }} title="Delete">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div style={{ padding: '4rem 2rem', textAlign: 'center' }}>
            <div style={{ backgroundColor: '#f3f4f6', width: '64px', height: '64px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', color: '#9ca3af' }}>
              <Play size={32} />
            </div>
            <h3 className="font-bold" style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>No content yet</h3>
            <p style={{ color: '#6b7280', marginBottom: '2rem' }}>Start by creating your first podcast.</p>
            <Link to="/" style={{ 
              backgroundColor: '#4f46e5', 
              color: 'white', 
              padding: '0.75rem 1.5rem', 
              borderRadius: '0.5rem', 
              fontWeight: '600' 
            }}>
              Create Podcast
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
