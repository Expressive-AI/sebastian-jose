import React from 'react';
import { motion } from 'framer-motion';

const ProjectCard = ({ project, index }) => {
  
  const cardColors = [
    { bg: 'deep-purple', border: 'neon-pink', text: 'electric-blue' },
    { bg: 'neon-pink', border: 'electric-blue', text: 'neon-green' },
    { bg: 'electric-blue', border: 'neon-green', text: 'deep-purple' },
    { bg: 'neon-green', border: 'deep-purple', text: 'neon-pink' },
  ];
  
  const colorScheme = cardColors[index % cardColors.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.2, duration: 0.8 }}
      className={`bg-space-black border-2 border-${colorScheme.border} rounded-lg overflow-hidden transform transition-all duration-300 hover:scale-[1.02]`}
    >
      <div className={`bg-${colorScheme.bg} py-3 px-4 flex justify-between items-center`}>
        <h3 className="font-vcr text-white text-lg truncate">{project.title}</h3>
        <span className={`text-${colorScheme.text} font-press-start text-xs`}>{project.date}</span>
      </div>
      
      <div className="p-5">
        <div className={`space-y-4`}>
          {project.description.map((desc, i) => (
            <p key={i} className="font-vcr text-white text-sm leading-relaxed">{desc}</p>
          ))}
          
          {project.tech && (
            <div className="flex flex-wrap gap-2 mt-3">
              {project.tech.map((tech, i) => (
                <span 
                  key={i} 
                  className={`text-xs font-vcr bg-${colorScheme.bg} bg-opacity-30 text-${colorScheme.text} px-2 py-1 rounded`}
                >
                  {tech}
                </span>
              ))}
            </div>
          )}
        </div>

        {project.demoLink && (
          <a
            href={project.demoLink}
            target="_blank"
            rel="noopener noreferrer"
            className="retro-btn inline-block mt-4"
          >
            SEE DEMO
          </a>
        )}
      </div>
    </motion.div>
  );
};

const ProjectsSection = () => {
  const projects = [
    {
      title: "SyncSavr: Smart Kitchen Management App",
      date: "Feb 2025",
      description: [
        "Built a Flutter mobile app for kitchen management with QR-based inventory tracking.",
        "Implemented multi-user system with personalized fridges and recipes using Firebase.",
        "Designed modern UI with custom navigation and real-time data synchronization."
      ],
      tech: ["Flutter", "Firebase", "QR Code Scanner", "Real-time Database"]
    },
    {
      title: "CAPS Attendance Management System (AMS)",
  date: "April 2025",
      description: [
        "Developed a role-based AMS using Google Apps Script, HTML, CSS, and JavaScript for 300+ users.",
        "Integrated Google OAuth for secure, user-specific access across Admins, Mentors, Team Leads, and Volunteers.",
        "Authored technical documentation covering setup, usage, and scalability guidelines."
      ],
      tech: ["Google Apps Script", "OAuth", "HTML", "CSS", "JavaScript"]
    },
    {
      title: "CogniSys OS",
      date: "July 2025",
      description: [
        "Architected a multi-agent AI system as an 'Agentic Operating System'.",
        "Translated natural language goals into complex, multi-app workflows."
      ]
    },
    {
      title: "Solace - Personalized Mental Health Chatbot",
      date: "December 2024",
      description: [
        "Engineered an AI-driven mental health companion.",
        "Provided emotional support, guided journaling, and personalized task management."
      ]
    },
    {
      title: "The Syllables - E-commerce Shopping Platform",
      date: "June 2025",
      description: [
        "Developed a modern, responsive e-commerce platform for clothing.",
        "Built with a minimalist UI/UX and mobile-first design."
      ],
      demoLink: "https://syllables-two.vercel.app/"
    },
    {
      title: "TalentExpo",
      date: "May 2023",
      description: [
        "Designed a talent-hunting platform connecting talent with employers using Django and Python.",
        "Implemented user authentication, profile management, and job matching algorithms.",
        "Created an intuitive interface for talent discovery and application tracking."
      ],
      tech: ["Django", "Python", "PostgreSQL", "Bootstrap"]
    },
    {
      title: "Automated Assessment Grading System",
      date: "Dec 2024",
      description: [
        "Built an automated grading platform leveraging MERN Stack, Google Vision API, and NLP for evaluating scanned answer scripts.",
        "Developed machine learning models to recognize handwriting and evaluate answers against rubrics.",
        "Created an admin dashboard for instructors to manage assessments and review automated grading."
      ],
      tech: ["MongoDB", "Express", "React", "Node.js", "Google Vision API", "NLP"]
    },
    {
      title: "Daksh 2025 Chatbot",
      date: "Jan 2025",
      description: [
        "Created a chatbot for university career fair queries using React, Express, AWS TTS, Google STT, and a pretrained Gemini model.",
        "Implemented voice interaction capabilities for natural conversation flow.",
        "Designed a knowledge base of career fair information and company profiles."
      ],
      tech: ["React", "Express", "AWS TTS", "Google STT", "Gemini AI"]
    }
  ];

  return (
    <div className="space-section pt-28">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-12 text-center"
        >
          <h1 className="text-3xl md:text-5xl font-vcr text-neon-pink mb-6">PROJECT:ARCHIVE</h1>
          <div className="h-1 w-40 bg-electric-blue mx-auto"></div>
          <p className="mt-6 font-vcr text-neon-green text-lg">&gt; SELECT PROJECT TO VIEW DETAILS</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="text-center mt-16"
        >
          <a 
            href="https://github.com/Sebastianx0808" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="retro-btn inline-block"
          >
            VIEW MORE ON GITHUB
          </a>
        </motion.div>
      </div>
    </div>
  );
};

export default ProjectsSection;