import React, { useEffect, useState, useMemo } from 'react';
import { motion } from 'framer-motion';

const LoadingAnimation = () => {
  const [loadingText, setLoadingText] = useState('LOADING PROGRAM');
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [currentPhase, setCurrentPhase] = useState(0);
  
  const loadingPhases = [
    'INITIALIZING SYSTEMS',
    'LOADING NEURAL NETWORKS',
    'CALIBRATING INTERFACES',
    'BUILDING PORTFOLIO MATRIX',
    'FINALIZING EXPERIENCE'
  ];

  // Generate floating particles for background effect
  const particles = useMemo(() => 
    Array.from({ length: 25 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 8 + 6,
      delay: Math.random() * 2
    })), []
  );
  
  useEffect(() => {
    const textInterval = setInterval(() => {
      setLoadingText(prev => prev.endsWith('...') ? prev.slice(0, -3) : prev + '.');
    }, 400);
    
    const progressInterval = setInterval(() => {
      setLoadingProgress(prev => {
        const newProgress = prev < 100 ? prev + 1 : 0;
        setCurrentPhase(Math.floor(newProgress / 20));
        return newProgress;
      });
    }, 18);
    
    return () => {
      clearInterval(textInterval);
      clearInterval(progressInterval);
    };
  }, []);

  return (
    <motion.div 
      className="cassette-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      {/* Animated particle background */}
      <div className="particles-bg">
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="particle"
            initial={{ 
              x: `${particle.x}vw`, 
              y: `${particle.y}vh`,
              opacity: 0 
            }}
            animate={{ 
              y: [`${particle.y}vh`, `${particle.y - 20}vh`],
              opacity: [0, 0.6, 0],
              scale: [0.5, 1, 0.5]
            }}
            transition={{ 
              duration: particle.duration,
              delay: particle.delay,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            style={{
              width: `${particle.size}px`,
              height: `${particle.size}px`,
            }}
          />
        ))}
      </div>

      {/* Enhanced scanlines and effects */}
      <div className="retro-scanlines"></div>
      <div className="crt-flicker"></div>
      <div className="holographic-overlay"></div>
      
      <motion.div 
        className="loading-content"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
      >
        <motion.svg 
          className="cassette" 
          width="320" 
          height="200" 
          viewBox="0 0 320 200"
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Enhanced cassette body with gradient */}
          <defs>
            <linearGradient id="cassetteGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1a1a2e" />
              <stop offset="50%" stopColor="#16213e" />
              <stop offset="100%" stopColor="#0f0f23" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          
          <rect x="10" y="10" width="300" height="180" rx="15" fill="url(#cassetteGrad)" stroke="#39FF14" strokeWidth="3" filter="url(#glow)" />
          
          {/* Enhanced cassette holes with depth */}
          <circle cx="100" cy="100" r="32" fill="#0a0a0a" stroke="#333" strokeWidth="3" />
          <circle cx="220" cy="100" r="32" fill="#0a0a0a" stroke="#333" strokeWidth="3" />
          
          {/* Enhanced spinning reels */}
          <motion.circle 
            cx="100" cy="100" r="28" fill="none" stroke="#39FF14" strokeWidth="2" strokeDasharray="4,2"
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          />
          <circle cx="100" cy="100" r="6" fill="#39FF14" />
          
          <motion.circle 
            cx="220" cy="100" r="28" fill="none" stroke="#00BFFF" strokeWidth="2" strokeDasharray="4,2"
            animate={{ rotate: -360 }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
          />
          <circle cx="220" cy="100" r="6" fill="#00BFFF" />
          
          {/* Dynamic tape animation */}
          <motion.path 
            d="M72 100 H128"
            stroke="#39FF14" 
            strokeWidth="3"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
          <motion.path 
            d="M192 100 H248"
            stroke="#00BFFF" 
            strokeWidth="3"
            animate={{ opacity: [1, 0.5, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
          
          <motion.path 
            className="moving-tape" 
            d="M128 100 C 140 85, 180 115, 192 100" 
            stroke="#FF1493" 
            strokeWidth="3"
            animate={{ 
              d: [
                "M128 100 C 140 85, 180 115, 192 100",
                "M128 100 C 140 115, 180 85, 192 100",
                "M128 100 C 140 85, 180 115, 192 100"
              ]
            }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
          
          {/* Enhanced label with glow */}
          <rect x="60" y="140" width="200" height="40" rx="8" fill="#0a0a0a" stroke="#39FF14" strokeWidth="2" filter="url(#glow)" />
          <text x="160" y="166" fill="#39FF14" fontSize="12" textAnchor="middle" fontFamily="'Press Start 2P', monospace">
            SEBASTIAN.EXE
          </text>
          
          {/* Animated corner screws */}
          {[
            { x: 30, y: 30 }, { x: 290, y: 30 }, 
            { x: 30, y: 170 }, { x: 290, y: 170 }
          ].map((screw, i) => (
            <motion.circle 
              key={i}
              cx={screw.x} cy={screw.y} r="6" fill="#555"
              animate={{ rotate: 360 }}
              transition={{ duration: 8, delay: i * 0.5, repeat: Infinity, ease: "linear" }}
            />
          ))}
          
          {/* Windows with depth */}
          <rect x="65" y="65" width="70" height="70" rx="8" fill="rgba(0,0,0,0.3)" stroke="#444" strokeWidth="2" />
          <rect x="185" y="65" width="70" height="70" rx="8" fill="rgba(0,0,0,0.3)" stroke="#444" strokeWidth="2" />
        </motion.svg>
        
        <motion.div 
          className="loading-status"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <div className="progress-container">
            <motion.div 
              className="progress-bar" 
              style={{ width: `${loadingProgress}%` }}
              animate={{ boxShadow: ["0 0 10px #39FF14", "0 0 20px #39FF14", "0 0 10px #39FF14"] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
            <div className="progress-glow"></div>
          </div>
          
          <motion.div 
            className="loading-text font-vcr"
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 1.2, repeat: Infinity }}
          >
            {loadingPhases[currentPhase] || loadingText}
            <span className="byte-counter">
              {loadingProgress.toString().padStart(3, '0')}%
            </span>
          </motion.div>
          
          <motion.div 
            className="system-info"
            animate={{ opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            NEURAL CORE: ONLINE | MATRIX: {loadingProgress < 50 ? 'LOADING' : 'ACTIVE'} | STATUS: {loadingProgress === 100 ? 'COMPLETE' : 'PROCESSING'}
          </motion.div>
        </motion.div>
      </motion.div>
      
      {/* Enhanced grid floor */}
      <div className="grid-floor">
        <motion.div 
          className="grid-floor-inner"
          animate={{ 
            backgroundPosition: ["0% 0%", "100% 100%"] 
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        />
      </div>
    </motion.div>
  );
};

export default LoadingAnimation;

// Enhanced styles for the loading animation
const styles = `
  .cassette-container {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    background: radial-gradient(
      ellipse at center,
      #0a0a0a 0%,
      #000 40%,
      #000 100%
    );
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    z-index: 9999;
    overflow: hidden;
  }

  /* Enhanced Particle System */
  .particle {
    position: absolute;
    background: radial-gradient(circle, rgba(57, 255, 20, 0.8) 0%, transparent 70%);
    border-radius: 50%;
    pointer-events: none;
    filter: blur(0.5px);
  }

  .particles-bg {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    overflow: hidden;
    z-index: 1;
  }

  /* Enhanced Holographic and CRT Effects */
  .holographic-overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(
      45deg,
      transparent 30%,
      rgba(57, 255, 20, 0.03) 35%,
      rgba(0, 191, 255, 0.05) 40%,
      transparent 45%,
      transparent 55%,
      rgba(255, 20, 147, 0.03) 60%,
      transparent 65%
    );
    animation: hologram-shift 4s ease-in-out infinite;
    pointer-events: none;
    z-index: 5;
  }

  @keyframes hologram-shift {
    0%, 100% { transform: translateX(0) skewX(0deg); opacity: 0.3; }
    25% { transform: translateX(2px) skewX(0.5deg); opacity: 0.6; }
    50% { transform: translateX(-1px) skewX(-0.3deg); opacity: 0.4; }
    75% { transform: translateX(1px) skewX(0.2deg); opacity: 0.5; }
  }

  .crt-flicker {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: repeating-linear-gradient(
      0deg,
      transparent,
      transparent 2px,
      rgba(57, 255, 20, 0.02) 2px,
      rgba(57, 255, 20, 0.02) 4px
    );
    animation: crt-flicker 0.1s linear infinite alternate;
    pointer-events: none;
    z-index: 4;
  }

  @keyframes crt-flicker {
    0% { opacity: 0.95; }
    100% { opacity: 1; }
  }

  /* Enhanced Scanlines */
  .retro-scanlines {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: repeating-linear-gradient(
      0deg,
      transparent,
      transparent 1px,
      rgba(0, 0, 0, 0.1) 1px,
      rgba(0, 0, 0, 0.1) 3px
    );
    animation: scanlines-flicker 2s linear infinite;
    pointer-events: none;
    z-index: 3;
  }

  @keyframes scanlines-flicker {
    0%, 98% { opacity: 0.8; }
    99%, 100% { opacity: 0.95; }
  }

  .loading-content {
    position: relative;
    z-index: 10;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2rem;
  }

  .cassette {
    filter: drop-shadow(0 10px 20px rgba(57, 255, 20, 0.3));
    transition: all 0.3s ease;
  }

  .cassette:hover {
    filter: drop-shadow(0 15px 30px rgba(57, 255, 20, 0.5));
  }

  .loading-status {
    text-align: center;
    min-height: 80px;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .progress-container {
    position: relative;
    width: 320px;
    height: 8px;
    background: rgba(57, 255, 20, 0.1);
    border: 2px solid #39FF14;
    border-radius: 4px;
    overflow: hidden;
  }

  .progress-bar {
    height: 100%;
    background: linear-gradient(90deg, #39FF14, #00BFFF, #FF1493);
    transition: width 0.3s ease;
    position: relative;
  }

  .progress-glow {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(90deg, transparent, rgba(57, 255, 20, 0.5), transparent);
    animation: progress-glow 2s ease-in-out infinite;
  }

  @keyframes progress-glow {
    0%, 100% { transform: translateX(-100%); }
    50% { transform: translateX(100%); }
  }

  .loading-text {
    color: #39FF14;
    font-size: 1.1rem;
    font-weight: bold;
    text-shadow: 0 0 10px rgba(57, 255, 20, 0.5);
    letter-spacing: 2px;
    display: flex;
    gap: 1rem;
    align-items: center;
    justify-content: center;
  }

  .byte-counter {
    color: #00BFFF;
    font-size: 1rem;
    text-shadow: 0 0 8px rgba(0, 191, 255, 0.7);
  }

  .system-info {
    color: #FF1493;
    font-size: 0.75rem;
    opacity: 0.8;
    font-family: 'Courier New', monospace;
    text-shadow: 0 0 5px rgba(255, 20, 147, 0.5);
    letter-spacing: 1px;
  }

  /* Enhanced Grid Floor */
  .grid-floor {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 50vh;
    perspective: 1000px;
    z-index: 2;
  }

  .grid-floor-inner {
    width: 200%;
    height: 200%;
    background-image: 
      linear-gradient(rgba(57, 255, 20, 0.3) 1px, transparent 1px),
      linear-gradient(90deg, rgba(57, 255, 20, 0.3) 1px, transparent 1px);
    background-size: 50px 50px;
    transform: rotateX(85deg) translateZ(-100px);
    transform-origin: bottom;
    opacity: 0.6;
  }

  /* Responsive Design */
  @media (max-width: 768px) {
    .cassette {
      width: 280px;
      height: auto;
    }
    
    .progress-container {
      width: 280px;
    }
    
    .loading-text {
      font-size: 1rem;
      flex-direction: column;
      gap: 0.5rem;
    }
    
    .system-info {
      font-size: 0.65rem;
    }
  }

  @media (max-width: 480px) {
    .cassette {
      width: 240px;
    }
    
    .progress-container {
      width: 240px;
    }
    
    .loading-text {
      font-size: 0.9rem;
    }
    
    .particle {
      display: none; /* Hide particles on very small screens for performance */
    }
  }
`;

// Inject styles
if (typeof document !== 'undefined') {
  const styleSheet = document.createElement('style');
  styleSheet.textContent = styles;
  document.head.appendChild(styleSheet);
}