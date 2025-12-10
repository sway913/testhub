import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Explore from './pages/Explore';
import Pricing from './pages/Pricing';
import Library from './pages/Library';
import VoiceCloning from './pages/VoiceCloning';
import SignIn from './pages/SignIn';

function App() {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  return (
    <div className="flex min-h-screen">
      {/* Sidebar - Desktop Only */}
      <Sidebar isCollapsed={isSidebarCollapsed} toggleSidebar={() => setIsSidebarCollapsed(!isSidebarCollapsed)} />

      {/* Main Content Area */}
      <div 
        style={{ 
          flex: 1, 
          display: 'flex', 
          flexDirection: 'column', 
          minHeight: '100vh',
          marginLeft: isSidebarCollapsed ? '80px' : '240px',
          transition: 'margin-left 0.3s ease-in-out'
        }} 
        className="hidden md-block"
      >
        <Header />
        
        <main style={{ flex: 1, padding: '0' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/search" element={<Explore />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/library" element={<Library />} />
            <Route path="/voice-cloning" element={<VoiceCloning />} />
            <Route path="/signin" element={<SignIn />} />
          </Routes>
        </main>
        
        <Footer />
      </div>

       {/* Mobile Layout (No Sidebar shift) */}
       <div className="md-hidden w-full flex flex-col min-h-screen">
          <Header />
          <main style={{ flex: 1 }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/explore" element={<Explore />} />
              <Route path="/search" element={<Explore />} />
              <Route path="/pricing" element={<Pricing />} />
              <Route path="/library" element={<Library />} />
              <Route path="/voice-cloning" element={<VoiceCloning />} />
              <Route path="/signin" element={<SignIn />} />
            </Routes>
          </main>
          <Footer />
       </div>
    </div>
  );
}

export default App;