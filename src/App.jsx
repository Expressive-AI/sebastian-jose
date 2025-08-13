import React, { useState, useEffect, useMemo } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Layout/Navbar';
import Footer from './components/Layout/Footer';
import LoadingAnimation from './components/Layout/LoadingAnimation';
import TerminalIntro from './components/Home/TerminalIntro';
import SpaceNavigation from './components/Home/SpaceNavigation';
import AboutSection from './components/About/AboutSection';
import SkillsSection from './components/Skills/SkillsSection';
import ProjectsSection from './components/Projects/ProjectsSection';
import ExperienceSection from './components/Experience/ExperienceSection';
import EducationSection from './components/Education/EducationSection';
import ContactSection from './components/Contact/ContactSection';

function App() {
  const [initialLoading, setInitialLoading] = useState(true);
  const [hasLoaded, setHasLoaded] = useState(false);
  const location = useLocation();

  // Starfield generation helpers (stable via useMemo)
  const gen = (count, minSize, maxSize, twinkleMin = 1.6, twinkleMax = 2.8, driftMin = 60, driftMax = 130) =>
    Array.from({ length: count }, () => {
      const size = Math.random() * (maxSize - minSize) + minSize;
      const twinkle = Math.random() * (twinkleMax - twinkleMin) + twinkleMin;
      const drift = Math.random() * (driftMax - driftMin) + driftMin;
      return {
        width: `${size}px`,
        height: `${size}px`,
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        animationDelay: `${(Math.random() * 2).toFixed(2)}s`,
        '--twinkle': `${twinkle}s`,
        '--driftFar': `${drift}s`,
        '--driftMid': `${drift}s`,
        '--driftNear': `${drift}s`,
      };
    });

  const far = useMemo(() => gen(140, 1, 2.2, 2.0, 3.2, 110, 160), []);
  const mid = useMemo(() => gen(100, 1.5, 3.0, 1.8, 2.8, 80, 120), []);
  const near = useMemo(() => gen(60, 2.5, 4.2, 1.5, 2.4, 60, 90), []);

  // Handle initial page load only
  useEffect(() => {
    // Check if this is the first load
    if (!hasLoaded) {
      const timer = setTimeout(() => {
        setInitialLoading(false);
        setHasLoaded(true);
      }, 2000);
      
      return () => clearTimeout(timer);
    }
  }, [hasLoaded]);

  return (
    <div className="app bg-space-black text-white min-h-screen">
      {initialLoading ? (
        <LoadingAnimation />
      ) : (
        <>
          <Navbar />
          {/* Space background layers */}
          <div className="space-bg">
            <div className="nebula nebula-1" />
            <div className="nebula nebula-2" />
            {/* Simple satellite silhouettes */}
            <svg className="satellite satellite-1" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="45" y="30" width="10" height="40" fill="#9ca3af" opacity="0.5"/>
              <rect x="20" y="40" width="25" height="20" fill="#a78bfa" opacity="0.35"/>
              <rect x="55" y="40" width="25" height="20" fill="#60a5fa" opacity="0.35"/>
              <circle cx="50" cy="50" r="6" fill="#e5e7eb" opacity="0.6"/>
            </svg>
            <svg className="satellite satellite-2" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="48" y="28" width="4" height="44" fill="#9ca3af" opacity="0.5"/>
              <rect x="18" y="44" width="24" height="12" fill="#60a5fa" opacity="0.35"/>
              <rect x="58" y="44" width="24" height="12" fill="#a78bfa" opacity="0.35"/>
              <circle cx="50" cy="50" r="5" fill="#e5e7eb" opacity="0.6"/>
            </svg>
          </div>

          {/* Layered starfields for parallax */}
          <div className="stars stars-far">
            {far.map((style, i) => (
              <div key={`far-${i}`} className="star" style={style} />
            ))}
          </div>
          <div className="stars stars-mid">
            {mid.map((style, i) => (
              <div key={`mid-${i}`} className="star" style={style} />
            ))}
          </div>
          <div className="stars stars-near">
            {near.map((style, i) => (
              <div key={`near-${i}`} className="star" style={style} />
            ))}
          </div>
          <main className="relative z-10">
            <Routes>
              <Route path="/" element={
                <>
                  <TerminalIntro />
                  <SpaceNavigation />
                </>
              } />
              <Route path="/about" element={<AboutSection />} />
              <Route path="/skills" element={<SkillsSection />} />
              <Route path="/projects" element={<ProjectsSection />} />
              <Route path="/experience" element={<ExperienceSection />} />
              <Route path="/education" element={<EducationSection />} />
              <Route path="/contact" element={<ContactSection />} />
            </Routes>
          </main>
          <div className="relative z-10">
            <Footer />
          </div>
        </>
      )}
    </div>
  );
}

export default App;