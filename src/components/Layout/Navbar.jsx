import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  
  const navItems = [
    { name: "HOME", path: "/" },
    { name: "ABOUT", path: "/about" },
    { name: "SKILLS", path: "/skills" },
    { name: "PROJECTS", path: "/projects" },
    { name: "EXPERIENCE", path: "/experience" },
    { name: "EDUCATION", path: "/education" },
    { name: "CONTACT", path: "/contact" },
  ];

  return (
    <nav className="bg-space-black border-b-2 border-neon-pink px-4 py-3 fixed w-full z-40">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="text-neon-green font-vcr text-xl md:text-2xl">
          <Link to="/" className="flex items-center">
            <span className="text-electric-blue">&lt;</span>
            SEBASTIAN.DEV
            <span className="text-electric-blue">/&gt;</span>
          </Link>
        </div>
        
        {/* Mobile menu button */}
        <button 
          className="md:hidden text-neon-pink border-2 border-neon-pink p-2"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? 'CLOSE' : 'MENU'}
        </button>
        
        {/* Desktop navigation */}
        <div className="hidden md:flex space-x-8">
          {navItems.map((item) => (
            <Link 
              key={item.name}
              to={item.path}
              className={`font-press-start text-xs hover:text-neon-pink transition duration-300
                ${location.pathname === item.path ? 'text-neon-pink' : 'text-electric-blue'}`}
            >
              {item.name}
            </Link>
          ))}
        </div>
      </div>
      
      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-space-black border-b-2 border-neon-pink">
          <div className="flex flex-col items-center py-4">
            {navItems.map((item) => (
              <Link 
                key={item.name}
                to={item.path}
                className={`font-press-start text-xs py-3 hover:text-neon-pink transition duration-300
                  ${location.pathname === item.path ? 'text-neon-pink' : 'text-electric-blue'}`}
                onClick={() => setMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;