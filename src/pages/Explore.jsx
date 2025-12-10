import React, { useState } from 'react';
import { Search, Play } from 'lucide-react';

const MOCK_PODCASTS = [
  { id: 1, title: "Not Greed: China's Generational Drive", category: "Society", author: "ListenHub AI" },
  { id: 2, title: "Florida Family Law: A Master Outline", category: "Legal", author: "Legal AI" },
  { id: 3, title: "L.A. 1983: Santiago Brothers", category: "History", author: "History Bot" },
  { id: 4, title: "The Great Deception: South Africa", category: "Politics", author: "News AI" },
  { id: 5, title: "Modernizing JavaScript", category: "Technology", author: "Tech Talk" },
  { id: 6, title: "The Elusive 'Enough'", category: "Psychology", author: "Mind Matters" },
  { id: 7, title: "Understanding Quantum Computing", category: "Technology", author: "Science Daily" },
  { id: 8, title: "Healthy Eating Habits", category: "Health", author: "Wellness Way" },
];

const CATEGORIES = ["All", "Technology", "Society", "Legal", "History", "Health"];

export default function Explore() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredPodcasts = MOCK_PODCASTS.filter(podcast => {
    const matchesSearch = podcast.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || podcast.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div style={{ padding: '2rem 0' }}>
      <div className="container">
        <h1 className="font-bold" style={{ fontSize: '2rem', marginBottom: '2rem' }}>Explore Podcasts</h1>

        {/* Search and Filter */}
        <div className="flex flex-col md-flex-row gap-4 items-center justify-between" style={{ marginBottom: '2rem' }}>
          <div style={{ position: 'relative', width: '100%', maxWidth: '400px' }}>
            <Search style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} size={20} />
            <input 
              type="text" 
              placeholder="Search podcasts..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ 
                width: '100%', 
                padding: '0.75rem 1rem 0.75rem 3rem', 
                borderRadius: '0.5rem', 
                border: '1px solid #d1d5db',
                fontSize: '1rem'
              }}
            />
          </div>

          <div className="flex gap-2" style={{ overflowX: 'auto', paddingBottom: '0.5rem', width: '100%', md: { width: 'auto' } }}>
            {CATEGORIES.map(category => (
              <button 
                key={category}
                onClick={() => setSelectedCategory(category)}
                style={{ 
                  padding: '0.5rem 1rem', 
                  borderRadius: '2rem', 
                  backgroundColor: selectedCategory === category ? '#4f46e5' : '#f3f4f6',
                  color: selectedCategory === category ? 'white' : '#4b5563',
                  whiteSpace: 'nowrap'
                }}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Results Grid */}
        <div className="grid grid-cols-1 md-grid-cols-2 lg:grid-cols-3" style={{ gap: '2rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}>
          {filteredPodcasts.map(podcast => (
            <div key={podcast.id} style={{ border: '1px solid #e5e7eb', borderRadius: '0.75rem', overflow: 'hidden', transition: 'box-shadow 0.2s' }}>
              <div style={{ height: '180px', backgroundColor: '#f3f4f6', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                <span style={{ fontSize: '3rem', color: '#d1d5db' }}>🎧</span>
                <button style={{ 
                  position: 'absolute', 
                  bottom: '1rem', 
                  right: '1rem', 
                  backgroundColor: 'white', 
                  borderRadius: '50%', 
                  width: '40px', 
                  height: '40px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                }}>
                  <Play size={20} fill="currentColor" className="text-primary" />
                </button>
              </div>
              <div style={{ padding: '1.5rem' }}>
                <div style={{ fontSize: '0.75rem', color: '#6b7280', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  {podcast.category}
                </div>
                <h3 className="font-bold" style={{ fontSize: '1.125rem', marginBottom: '0.5rem', lineHeight: 1.4 }}>
                  {podcast.title}
                </h3>
                <p style={{ color: '#9ca3af', fontSize: '0.875rem' }}>By {podcast.author}</p>
              </div>
            </div>
          ))}
        </div>

        {filteredPodcasts.length === 0 && (
          <div className="text-center" style={{ padding: '4rem 0', color: '#6b7280' }}>
            No podcasts found matching your search.
          </div>
        )}
      </div>
    </div>
  );
}
