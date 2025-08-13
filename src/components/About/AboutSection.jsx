import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from 'react-icons/fa';

const AboutSection = () => {
  return (
    <div className="space-section pt-28">
      <div className="max-w-5xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-12 text-center"
        >
          <h1 className="text-3xl md:text-5xl font-vcr text-neon-pink mb-6">ABOUT:SEBASTIAN</h1>
          <div className="h-1 w-40 bg-electric-blue mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="md:col-span-2 flex justify-center"
          >
            <div className="w-full max-w-xs h-72 md:max-w-sm md:h-80 border-4 border-neon-green rounded-lg overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-b from-electric-blue/30 to-transparent"></div>
              <div className="p-4 text-neon-green font-mono text-xs">
                <pre className="text-center">
{`
  ████████╗███████╗ ██████╗██╗  ██╗
  ╚══██╔══╝██╔════╝██╔════╝██║  ██║
     ██║   █████╗  ██║     ███████║
     ██║   ██╔══╝  ██║     ██╔══██║
     ██║   ███████╗╚██████╗██║  ██║
     ╚═╝   ╚══════╝ ╚═════╝╚═╝  ╚═╝
           D E V E L O P E R
`}
                </pre>
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-space-black bg-opacity-70 p-3">
                <div className="font-vcr text-sm text-electric-blue text-center">SEBASTIAN.EXE</div>
                <div className="font-vcr text-xs text-neon-green text-center mt-1">SYS.VER 1.2.5</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="md:col-span-3"
          >
            <div className="bg-space-black p-6 border-2 border-electric-blue rounded-lg">
              <h2 className="font-vcr text-xl text-neon-green mb-4">&gt; USER PROFILE</h2>
              
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="space-y-4 font-vcr text-white"
              >
                <p className="leading-relaxed">
                  Results-driven AI Engineer with comprehensive full-stack development expertise. I innovate
                  user-centric, impactful AI solutions, transforming complex technological challenges into
                  accessible and intuitive tools. Passionate about pushing boundaries, continuous learning,
                  and redefining industry standards to drive positive societal change.
                </p>
                <p className="leading-relaxed">
                  Additionally, I design scalable system architectures, build production-grade APIs, and craft
                  polished front-ends that prioritize performance and usability. My work spans multi-agent
                  systems, NLP, and real-time apps—shipping features end-to-end from concept to deployment.
                </p>
              </motion.div>
              
              <div className="mt-8">
                <h3 className="font-vcr text-lg text-neon-pink mb-4">&gt; CONTACT COORDINATES</h3>
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-4"
                >
                  <div className="flex flex-col items-start gap-1 min-w-0">
                    <span className="text-electric-blue">@EMAIL:</span>
                    <a href="mailto:sebastianjose12.m@gmail.com" className="hover:underline break-words">sebastianjose12.m@gmail.com</a>
                  </div>
                  <div className="flex flex-col items-start gap-1 min-w-0">
                    <span className="text-electric-blue">@PHONE:</span>
                    <a href="tel:+917356711236" className="hover:underline">+91 7356711236</a>
                  </div>
                </motion.div>

                {/* CTAs */}
                <div className="mt-6 flex flex-wrap gap-3">
                  <motion.a
                    whileHover={{ y: -2, scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    href="mailto:sebastianjose12.m@gmail.com"
                    className="retro-btn inline-flex items-center gap-2"
                  >
                    <FaEnvelope /> Email
                  </motion.a>
                  <motion.a
                    whileHover={{ y: -2, scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    href="tel:+917356711236"
                    className="retro-btn inline-flex items-center gap-2"
                  >
                    <FaPhone /> Call
                  </motion.a>
                  <motion.a
                    whileHover={{ y: -2, scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    href="https://github.com/Sebastianx0808"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="retro-btn inline-flex items-center gap-2"
                  >
                    <FaGithub /> GitHub
                  </motion.a>
                  <motion.a
                    whileHover={{ y: -2, scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    href="http://www.linkedin.com/in/sebastian-jose-13492a23b"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="retro-btn inline-flex items-center gap-2"
                  >
                    <FaLinkedin /> LinkedIn
                  </motion.a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AboutSection;