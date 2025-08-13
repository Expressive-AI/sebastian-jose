import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-space-black border-t-2 border-neon-pink mt-20 py-6">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="text-electric-blue font-vcr mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} SEBASTIAN JOSE
          </div>
          
          <div className="flex space-x-6">
            <a 
              href="mailto:sebastianjose12.m@gmail.com" 
              className="text-neon-green hover:text-neon-pink transition duration-300"
              aria-label="Email"
            >
              <span className="font-vcr">@EMAIL</span>
            </a>
            <a 
              href="https://github.com/Sebastianx0808" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-neon-green hover:text-neon-pink transition duration-300"
              aria-label="GitHub"
            >
              <span className="font-vcr">@GITHUB</span>
            </a>
            <a 
              href="http://www.linkedin.com/in/sebastian-jose-13492a23b" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-neon-green hover:text-neon-pink transition duration-300"
              aria-label="LinkedIn"
            >
              <span className="font-vcr">@LINKEDIN</span>
            </a>
          </div>
          
          <div className="mt-4 md:mt-0 text-xs text-electric-blue font-vcr">
            <span>SYSTEM v2.5.0</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;