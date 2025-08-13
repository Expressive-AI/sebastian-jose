import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const SpaceNavigation = () => {
  const planets = [
    {
      name: "ABOUT",
      path: "/about",
      color: "bg-deep-purple",
      border: "border-neon-pink",
      size: "w-32 h-32 md:w-40 md:h-40",
      description: "PERSONAL DATA ARCHIVE",
      orbitRadius: 240,
      orbitSpeed: 160,
      textureColor: "rgba(147, 51, 234, 0.7)"
    },
    {
      name: "SKILLS",
      path: "/skills",
      color: "bg-electric-blue",
      border: "border-neon-green",
      size: "w-28 h-28 md:w-36 md:h-36",
      description: "ABILITY MATRIX",
      orbitRadius: 200,
      orbitSpeed: 120,
      textureColor: "rgba(59, 130, 246, 0.7)"
    },
    {
      name: "PROJECTS",
      path: "/projects",
      color: "bg-neon-pink",
      border: "border-electric-blue",
      size: "w-36 h-36 md:w-44 md:h-44",
      description: "CREATION DATABASE",
      orbitRadius: 280,
      orbitSpeed: 200,
      textureColor: "rgba(236, 72, 153, 0.7)"
    },
    {
      name: "EXPERIENCE",
      path: "/experience",
      color: "bg-neon-green",
      border: "border-deep-purple",
      size: "w-24 h-24 md:w-32 md:h-32",
      description: "WORK LOG",
      orbitRadius: 180,
      orbitSpeed: 140,
      textureColor: "rgba(34, 197, 94, 0.7)"
    },
    {
      name: "EDUCATION",
      path: "/education",
      color: "bg-deep-purple",
      border: "border-electric-blue",
      size: "w-28 h-28 md:w-36 md:h-36",
      description: "KNOWLEDGE ACQUISITION",
      orbitRadius: 260,
      orbitSpeed: 180,
      textureColor: "rgba(147, 51, 234, 0.7)"
    },
    {
      name: "CONTACT",
      path: "/contact",
      color: "bg-neon-pink",
      border: "border-neon-green",
      size: "w-28 h-28 md:w-32 md:h-32",
      description: "COMMUNICATION PORTAL",
      orbitRadius: 220,
      orbitSpeed: 160,
      textureColor: "rgba(236, 72, 153, 0.7)"
    }
  ];

  return (
    <section id="navigation" className="space-section pt-28 pb-28 min-h-screen flex flex-col justify-center overflow-hidden bg-black">
      <div className="max-w-7xl mx-auto px-4 relative">
        <motion.h2 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-center text-2xl md:text-4xl font-vcr text-neon-green mb-16 relative z-10"
        >
          &lt; NAVIGATE THE PORTFOLIO GALAXY &gt;
        </motion.h2>
        
        {/* Star field background */}
        <div className="stars-small"></div>
        <div className="stars-medium"></div>
        <div className="stars-large"></div>
        
        {/* Space dust nebula effects */}
        <div className="nebula nebula-1"></div>
        <div className="nebula nebula-2"></div>
        <div className="nebula nebula-3"></div>
        
  <div className="relative h-[560px] md:h-[700px] w-full scale-[0.9] sm:scale-95 md:scale-100 origin-center">
          {/* Sun in center */}
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-20 h-20 md:w-28 md:h-28 rounded-full z-10 sun-glow"
          >
            <div className="sun-surface">
              <div className="sun-flare"></div>
              <div className="sun-flare flare-2"></div>
              <div className="sun-flare flare-3"></div>
              <div className="h-full w-full flex items-center justify-center font-vcr text-xs text-white text-shadow">CORE</div>
            </div>
          </motion.div>
          
          {/* Orbital rings */}
          {planets.map((planet, index) => (
            <div 
              key={`orbit-${index}`}
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rounded-full border border-slate-700 opacity-30"
              style={{ 
                width: planet.orbitRadius * 2, 
                height: planet.orbitRadius * 2,
                borderWidth: '1px',
                animationDelay: `${index * 0.2}s`
              }}
            ></div>
          ))}
          
          {/* Planets */}
          {planets.map((planet, index) => {
            const angle = index * (360 / planets.length);
            const phaseOffset = index * 30;
            const delay = -((angle + phaseOffset) / 360) * planet.orbitSpeed;
            return (
              <div
                key={index}
                className="planet-orbit-wrapper"
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  width: 0,
                  height: 0,
                  animation: `orbit ${planet.orbitSpeed}s linear infinite`,
                  animationDelay: `${delay}s`
                }}
              >
                <div
                  style={{
                    transform: `translateX(${planet.orbitRadius}px)`,
                    position: 'absolute'
                  }}
                >
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 + index * 0.3, duration: 1 }}
                    className="planet-orbit"
                    style={{ transform: 'translate(-50%, -50%)' }}
                  >
                    <Link to={planet.path} className="group block" style={{ touchAction: 'manipulation' }}>
                      <motion.div 
                        whileHover={{ scale: 1.12 }}
                        whileTap={{ scale: 0.96 }}
                        className={`${planet.size} ${planet.color} rounded-full border-4 ${planet.border} flex items-center justify-center relative transition-all duration-500`}
                      >
                        <div className="absolute inset-0 rounded-full overflow-hidden">
                          <div className="planet-texture" style={{ backgroundColor: planet.textureColor }}></div>
                          <div className="planet-atmosphere"></div>
                          {(index === 2 || index === 4) && <div className="planet-rings"></div>}
                          <div className="planet-features"></div>
                        </div>
                        <div className="absolute inset-0 rounded-full planet-rotation"></div>
                        <div
                          className="planet-label font-press-start text-xs md:text-sm text-white drop-shadow-lg relative z-10 text-center px-1"
                          style={{ animation: `counter-orbit ${planet.orbitSpeed}s linear infinite` }}
                        >
                          {planet.name}
                        </div>
                      </motion.div>
                      <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="font-vcr text-xs text-electric-blue bg-black bg-opacity-70 px-4 py-2 rounded-md whitespace-nowrap">
                          {planet.description}
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      
      {/* CSS */}
  <style>{`
        /* Existing styles remain unchanged until the orbit animation */
        .text-shadow { text-shadow: 0 0 5px rgba(255,255,255,0.8); }
        .stars-small, .stars-medium, .stars-large {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          pointer-events: none;
        }
        .stars-small {
          background-image: radial-gradient(1px 1px at 100px 100px, white, rgba(0,0,0,0)),
                           radial-gradient(1px 1px at 200px 200px, white, rgba(0,0,0,0)),
                           radial-gradient(1px 1px at 300px 300px, white, rgba(0,0,0,0));
          background-size: 600px 600px;
          animation: twinkle 4s ease-in-out infinite alternate;
        }
        .stars-medium {
          background-image: radial-gradient(2px 2px at 150px 150px, white, rgba(0,0,0,0)),
                           radial-gradient(2px 2px at 250px 250px, white, rgba(0,0,0,0)),
                           radial-gradient(2px 2px at 350px 350px, white, rgba(0,0,0,0));
          background-size: 700px 700px;
          animation: twinkle 6s ease-in-out infinite alternate;
        }
        .stars-large {
          background-image: radial-gradient(3px 3px at 120px 120px, white, rgba(0,0,0,0)),
                           radial-gradient(3px 3px at 220px 220px, white, rgba(0,0,0,0)),
                           radial-gradient(3px 3px at 320px 320px, white, rgba(0,0,0,0));
          background-size: 800px 800px;
          animation: twinkle 8s ease-in-out infinite alternate;
        }
        .nebula {
          position: absolute;
          border-radius: 50%;
          filter: blur(60px);
          opacity: 0.15;
          pointer-events: none;
        }
        .nebula-1 {
          top: 10%;
          left: 5%;
          width: 500px;
          height: 500px;
          background: radial-gradient(circle, rgba(138,43,226,0.4) 0%, rgba(0,0,0,0) 70%);
          animation: pulsate 15s ease-in-out infinite alternate;
        }
        .nebula-2 {
          bottom: 5%;
          right: 10%;
          width: 600px;
          height: 600px;
          background: radial-gradient(circle, rgba(0,191,255,0.4) 0%, rgba(0,0,0,0) 70%);
          animation: pulsate 20s ease-in-out infinite alternate;
        }
        .nebula-3 {
          top: 40%;
          right: 5%;
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, rgba(255,105,180,0.4) 0%, rgba(0,0,0,0) 70%);
          animation: pulsate 17s ease-in-out infinite alternate;
        }
        .sun-glow {
          box-shadow: 0 0 60px rgba(255,215,0,0.8), 0 0 100px rgba(255,165,0,0.5);
          animation: pulse 4s ease-in-out infinite alternate;
        }
        .sun-surface {
          height: 100%;
          width: 100%;
          border-radius: 50%;
          background: radial-gradient(circle at 30% 30%, #FDB813 0%, #F57C00 60%, #FF6D00 100%);
          position: relative;
          overflow: hidden;
          animation: rotate 20s linear infinite;
        }
        .sun-flare {
          position: absolute;
          background: rgba(255,255,255,0.4);
          height: 35%;
          width: 20%;
          border-radius: 50%;
          filter: blur(5px);
          top: 15%;
          left: 25%;
          animation: flare 8s ease-in-out infinite alternate;
        }
        .flare-2 { height: 25%; width: 15%; top: 65%; left: 15%; animation-delay: 2s; }
        .flare-3 { height: 30%; width: 20%; top: 40%; left: 65%; animation-delay: 4s; }
        .planet-texture {
          height: 100%;
          width: 100%;
          background-blend-mode: overlay;
          background-image: 
            radial-gradient(circle at 70% 70%, rgba(255,255,255,0.1) 0%, transparent 20%),
            repeating-linear-gradient(220deg, rgba(0,0,0,0.2) 0px, rgba(0,0,0,0.2) 2px, transparent 2px, transparent 4px);
          animation: rotate 40s linear infinite;
        }
        .planet-atmosphere {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          border-radius: 50%;
          background: radial-gradient(circle at 30% 30%, transparent 0%, rgba(0,0,0,0.3) 80%);
          opacity: 0.7;
        }
        .planet-features {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          opacity: 0.6;
          background-image: 
            radial-gradient(circle at 20% 30%, rgba(255,255,255,0.3) 0%, transparent 8%),
            radial-gradient(circle at 70% 65%, rgba(255,255,255,0.3) 0%, transparent 10%),
            radial-gradient(circle at 40% 80%, rgba(255,255,255,0.3) 0%, transparent 6%),
            radial-gradient(circle at 80% 20%, rgba(255,255,255,0.3) 0%, transparent 8%);
        }
        .planet-rings {
          position: absolute;
          width: 150%;
          height: 30px;
          left: -25%;
          top: calc(50% - 15px);
          border-radius: 50%;
          border: 4px solid rgba(255,255,255,0.3);
          border-top: 4px solid transparent;
          border-bottom: 4px solid transparent;
          transform: rotate(-20deg);
          box-shadow: inset 0 0 10px rgba(0,0,0,0.5);
        }
        .planet-rotation {
          background-image: radial-gradient(circle at 30% 30%, rgba(255,255,255,0.1) 0%, transparent 80%);
          animation: rotate 60s linear infinite;
        }

        /* Keep labels upright by counter-rotating at the same speed */
        @keyframes counter-orbit {
          from { transform: rotate(0deg); }
          to { transform: rotate(-360deg); }
        }
        .planet-label { text-shadow: 0 0 6px rgba(0,0,0,0.6), 0 0 10px rgba(59,130,246,0.4); }
        .planet-orbit-wrapper { will-change: transform; }
        .planet-orbit { filter: drop-shadow(0 0 8px rgba(147,112,219,0.35)) drop-shadow(0 0 16px rgba(14,165,233,0.2)); }

        /* Updated orbit animation */
        @keyframes orbit {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes rotate { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes pulse { 0% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.05); opacity: 1; } 100% { transform: scale(1); opacity: 1; } }
        @keyframes twinkle { 0% { opacity: 0.3; } 50% { opacity: 0.8; } 100% { opacity: 0.3; } }
        @keyframes pulsate { 0% { opacity: 0.1; transform: scale(1); } 50% { opacity: 0.2; transform: scale(1.05); } 100% { opacity: 0.1; transform: scale(1); } }
        @keyframes flare { 0% { opacity: 0.4; transform: scale(1); } 50% { opacity: 0.6; transform: scale(1.2); } 100% { opacity: 0.4; transform: scale(1); } }
      `}</style>
    </section>
  );
};

export default SpaceNavigation;