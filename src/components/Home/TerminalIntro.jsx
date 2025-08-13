import React, { useEffect, useState } from 'react';
import { TypeAnimation } from 'react-type-animation';
import { motion } from 'framer-motion';
import { DotLottiePlayer } from '@dotlottie/react-player';
import { FiDownload } from 'react-icons/fi';

const TerminalIntro = () => {
  const [showContent, setShowContent] = useState(false);
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowContent(true);
    }, 4000);
    
    return () => clearTimeout(timer);
  }, []);

  // Space background with enhanced animation
  const SpaceBackground = () => (
    <div className="space-background absolute inset-0 z-0 overflow-hidden">
      <svg className="stars-mesh" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="star-glow" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>
          
          {/* Add a glow filter for stars */}
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        
        {/* Generate 150 animated stars with varying sizes */}
        {[...Array(150)].map((_, i) => (
          <circle
            key={i}
            className="star"
            cx={`${Math.random() * 100}%`}
            cy={`${Math.random() * 100}%`}
            r={Math.random() * 2 + 0.2}
            fill="url(#star-glow)"
            filter="url(#glow)"
            opacity={Math.random() * 0.8 + 0.2}
            style={{
              animation: `twinkle ${Math.random() * 4 + 2}s infinite ${Math.random() * 3}s ease-in-out`,
            }}
          />
        ))}
        
        {/* Add a few shooting stars */}
        {[...Array(3)].map((_, i) => (
          <motion.line
            key={`shooting-star-${i}`}
            x1={`${Math.random() * 80}%`}
            y1={`${Math.random() * 30}%`}
            x2={`${Math.random() * 80 + 10}%`}
            y2={`${Math.random() * 30 + 10}%`}
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            initial={{ opacity: 0, pathLength: 0 }}
            animate={{ 
              opacity: [0, 1, 0],
              pathLength: [0, 1, 1]
            }}
            transition={{
              duration: 2,
              delay: i * 5 + Math.random() * 10,
              repeat: Infinity,
              repeatDelay: Math.random() * 15 + 10
            }}
            filter="url(#glow)"
          />
        ))}
      </svg>
    </div>
  );

  // Rocket Lottie animation component (replaces SVG)
  const RocketLottie = () => (
    <motion.div
      className="absolute right-10 top-1/3 -rotate-12 z-10 hidden md:block"
      initial={{ y: 50, opacity: 0, rotate: -20 }}
      animate={{ y: [0, -15, 0], opacity: 1, rotate: [-15, -10, -15] }}
      transition={{
        y: { duration: 4, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' },
        rotate: { duration: 6, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' },
        opacity: { duration: 1 }
      }}
      aria-label="Rocket launch animation"
    >
  <DotLottiePlayer
        autoplay
        loop
        src="/rocket-launch.lottie"
        style={{ width: 160, height: 160 }}
      />
    </motion.div>
  );

  // Add a floating planet component
  const FloatingPlanet = () => (
    <motion.div
      className="absolute left-10 bottom-1/4 hidden md:block z-5"
      initial={{ opacity: 0 }}
      animate={{ 
        opacity: 1,
        y: [0, -10, 0]
      }}
      transition={{
        opacity: { duration: 2 },
        y: { 
          duration: 8,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut"
        }
      }}
    >
      <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-700 to-indigo-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-70">
          <div className="absolute top-3 left-2 w-4 h-4 rounded-full bg-purple-400 opacity-50"></div>
          <div className="absolute top-10 left-12 w-6 h-3 rounded-full bg-indigo-400 opacity-50"></div>
          <div className="absolute top-5 right-3 w-3 h-3 rounded-full bg-purple-300 opacity-40"></div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent to-purple-900 opacity-40"></div>
        <motion.div 
          className="absolute -right-10 -top-10 w-20 h-20 bg-white opacity-5 rounded-full blur-md"
          animate={{ 
            rotate: 360
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
        ></motion.div>
      </div>
    </motion.div>
  );

  return (
    <div className="space-section flex flex-col items-center justify-center pt-24 md:pt-16 relative min-h-screen">
      {/* Space background with animated stars */}
      <SpaceBackground />
      
  {/* Add rocket lottie */}
  <RocketLottie />
      
      {/* Add floating planet */}
      <FloatingPlanet />

      <div className="max-w-4xl mx-auto text-center p-4 relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="mb-4"
        >
          <TypeAnimation
            sequence={[
              'SYSTEM BOOT SEQUENCE INITIATED...',
              1000,
              'LOADING SEBASTIAN.EXE...',
              1000,
              'ACCESS GRANTED',
              500,
            ]}
            wrapper="div"
            speed={50}
            className="font-vcr text-lg md:text-xl text-electric-blue mb-6 glow-text"
          />
        </motion.div>

        {showContent && (
          <>
            {/* Profile Picture Instead of ASCII Art */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="flex flex-col items-center justify-center mb-8"
            >
              <div className="profile-picture-container mb-4">
                <picture>
                  <source srcSet="/sebastian.avif" type="image/avif" />
                  <source srcSet="/sebastian.webp" type="image/webp" />
                  <img 
                    src="/sebastian.jpg"
                    alt="Portrait of Sebastian Jose"
                    width="224" height="224"
                    loading="lazy"
                    decoding="async"
                    className="profile-picture w-40 h-40 md:w-56 md:h-56 object-cover rounded-full"
                  />
                </picture>
                <div className="neon-border"></div>
              </div>
              <h1 className="text-xl md:text-2xl font-press-start text-electric-blue glow-text mt-4">
                SEBASTIAN JOSE
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="mb-8"
            >
              <TypeAnimation
                sequence={[
                  'Full Stack Developer',
                  1200,
                  '',
                  300,
                  'AI Engineer',
                  1200,
                  '',
                  300,
                ]}
                wrapper="h2"
                speed={45}
                deletionSpeed={50}
                repeat={Infinity}
                className="text-xl md:text-2xl font-vcr text-electric-blue glow-text terminal-type"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
              className="font-vcr text-white max-w-2xl mx-auto mb-10 p-6 border-2 border-neon-pink rounded-lg bg-black/30 terminal-box"
            >
              <TypeAnimation
                sequence={[
                  '"IN SPACE, NO ONE CAN HEAR YOU DEBUG."',
                  1000,
                ]}
                wrapper="p"
                speed={50}
                repeat={0}
                className="text-xl text-neon-pink font-vcr tracking-wide"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5, duration: 1 }}
              className="flex flex-wrap justify-center gap-6"
            >
              <a href="#navigation" className="retro-btn group">
                <span className="mr-2">EXPLORE SPACE</span>
                <svg width="20" height="20" viewBox="0 0 24 24" className="inline-block transform group-hover:translate-x-1 transition-transform">
                  <path fill="currentColor" d="M5,21V23H19V21H5M12,2A2,2 0 0,0 10,4V16.5A2,2 0 0,0 12,18.5A2,2 0 0,0 14,16.5V4A2,2 0 0,0 12,2M7,9V15H9V9H7M15,9V15H17V9H15Z" />
                </svg>
              </a>
              <a href="/contact" className="retro-btn group">
                <span className="mr-2">MAKE CONTACT</span>
                <svg width="20" height="20" viewBox="0 0 24 24" className="inline-block transform group-hover:translate-y-[-2px] transition-transform">
                  <path fill="currentColor" d="M21,9L17,5V8H10V10H17V13M7,11L3,15L7,19V16H14V14H7V11Z" />
                </svg>
              </a>
              <a
                href="/SebastianJose.pdf"
                download
                className="retro-btn group"
                aria-label="Download Resume"
              >
                <FiDownload className="w-5 h-5 mr-2 inline-block transform transition-transform group-hover:-translate-y-0.5" />
                <span>DOWNLOAD RESUME</span>
              </a>
            </motion.div>
            
            {/* Add social media links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2, duration: 1 }}
              className="mt-8 flex justify-center space-x-6"
            >
              {/* GitHub */}
              <a href="https://github.com/sebastianjose" className="social-icon-btn" aria-label="GitHub Profile">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>
              
              {/* LinkedIn */}
              <a href="https://linkedin.com/in/sebastianjose" className="social-icon-btn" aria-label="LinkedIn Profile">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
            </motion.div>
          </>
        )}
      </div>
      
      {/* Enhanced infinite grid animation */}
      <div className="grid-floor mt-20 w-full h-96 relative perspective-1000">
        <div className="grid-floor-inner absolute inset-0 bg-gradient-to-b from-transparent to-indigo-900">
          <div className="grid-lines"></div>
          
          {/* Add horizon glow */}
          <div className="absolute bottom-1/3 left-0 right-0 h-4 bg-gradient-to-b from-cyan-500/30 to-transparent"></div>
        </div>
      </div>
      
  {/* Add CSS for enhanced UI effects */}
  <style>{`
        .space-background {
          background: linear-gradient(to bottom, #0d1128, #20135c, #350b4e);
        }
        
        @keyframes twinkle {
          0%, 100% { opacity: 0.2; transform: scale(0.8); }
          50% { opacity: 1; transform: scale(1.1); }
        }
        
        .grid-floor {
          overflow: hidden;
        }
        
        .grid-floor-inner {
          transform-style: preserve-3d;
          transform: rotateX(60deg);
        }
        
        .grid-lines {
          position: absolute;
          inset: 0;
          background-image: 
            linear-gradient(to right, rgba(66, 211, 255, 0.5) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(66, 211, 255, 0.5) 1px, transparent 1px);
          background-size: 40px 40px;
          animation: grid-move 15s linear infinite;
          box-shadow: 0 0 20px rgba(66, 211, 255, 0.5);
        }
        
        @keyframes grid-move {
          0% { background-position: 0 0; }
          100% { background-position: 0 800px; }
        }
        
        .retro-btn {
          display: inline-flex;
          align-items: center;
          background: linear-gradient(to bottom, #ff00aa, #9900ff);
          color: white;
          font-family: 'Press Start 2P', monospace;
          font-size: 14px;
          padding: 12px 24px;
          border: 2px solid #00eeff;
          box-shadow: 0 0 15px #00eeff, inset 0 0 8px #00eeff;
          text-shadow: 0 0 5px #00eeff;
          transition: all 0.3s;
          border-radius: 4px;
          position: relative;
          overflow: hidden;
          letter-spacing: 1px;
        }
        
        .retro-btn:hover {
          background: linear-gradient(to bottom, #ff00ff, #aa00ff);
          box-shadow: 0 0 25px #00eeff, inset 0 0 15px #00eeff;
          transform: translateY(-3px);
        }
        
        .retro-btn:active {
          transform: translateY(1px);
          box-shadow: 0 0 10px #00eeff, inset 0 0 5px #00eeff;
        }
        
        .retro-btn::after {
          content: '';
          position: absolute;
          top: -50%;
          left: -60%;
          width: 20px;
          height: 200%;
          background: rgba(255, 255, 255, 0.4);
          transform: rotate(30deg);
          transition: all 0.6s;
        }
        
        .retro-btn:hover::after {
          left: 130%;
        }
        
        .glow-text {
          text-shadow: 0 0 10px rgba(30, 144, 255, 0.8);
        }
        
        .glow-text-green {
          text-shadow: 0 0 10px rgba(0, 255, 150, 0.7);
        }
        
        .terminal-box {
          box-shadow: 0 0 20px rgba(255, 0, 150, 0.4);
          position: relative;
          backdrop-filter: blur(4px);
        }
        
        .terminal-box::before {
          content: '';
          position: absolute;
          top: -2px;
          left: -2px;
          right: -2px;
          bottom: -2px;
          background: linear-gradient(45deg, #ff00aa, transparent, #00eeff, transparent, #ff00aa);
          z-index: -1;
          animation: border-glow 8s linear infinite;
          border-radius: inherit;
        }
        
        @keyframes border-glow {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }
        
        .social-icon-btn {
          color: #00eeff;
          filter: drop-shadow(0 0 5px rgba(0, 238, 255, 0.6));
          transition: all 0.3s;
          transform: scale(1);
        }
        
        .social-icon-btn:hover {
          color: #ff00aa;
          filter: drop-shadow(0 0 8px rgba(255, 0, 170, 0.8));
          transform: scale(1.2) rotate(5deg);
        }
        
        /* Profile picture styles */
        .profile-picture-container {
          position: relative;
          width: 300px;
          height: 300px;
          border-radius: 50%;
          overflow: hidden;
          margin: 0 auto;
        }
        
        .profile-picture {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 50%;
          z-index: 1;
          position: relative;
        }
        
        .neon-border {
          position: absolute;
          top: -4px;
          left: -4px;
          right: -4px;
          bottom: -4px;
          border-radius: 50%;
          background: linear-gradient(45deg, #ff00aa, #00eeff, #ff00aa, #00eeff);
          z-index: 0;
          animation: rotate-border 8s linear infinite;
          box-shadow: 0 0 20px rgba(0, 238, 255, 0.8), inset 0 0 20px rgba(255, 0, 170, 0.8);
          filter: blur(4px);
        }
        
        @keyframes rotate-border {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
        
        /* Responsive adjustments */
        @media (max-width: 640px) {
          .profile-picture-container {
            width: 150px;
            height: 150px;
          }
        }

  /* Terminal-style type effect */
  .terminal-type { letter-spacing: 0.02em; line-height: 1.4; }
  /* react-type-animation cursor */
  .TypeAnimation__cursor { opacity: 0.7; color: #39FF14; animation: cursor-blink 1.1s step-end infinite; }
  @keyframes cursor-blink { 0%, 100% { opacity: 0.2; } 50% { opacity: 0.9; } }
  `}</style>
    </div>
  );
};

export default TerminalIntro;