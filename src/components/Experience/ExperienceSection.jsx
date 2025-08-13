import React from 'react';
import { motion } from 'framer-motion';
import { FaCertificate, FaAward, FaCloud } from 'react-icons/fa';

const TimelineItem = ({ position, company, period, description, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.3, duration: 0.8 }}
      className="flex flex-col md:flex-row"
    >
      {/* Timeline connector */}
      <div className="hidden md:flex flex-col items-center mr-4">
        <div className="w-6 h-6 rounded-full bg-neon-pink border-2 border-electric-blue z-10"></div>
        <div className="h-full w-0.5 bg-neon-green"></div>
      </div>
      
      {/* Content */}
      <div className="md:w-full mb-10">
        <div className="bg-space-black border-2 border-electric-blue p-5 rounded-lg">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
            <h3 className="font-vcr text-neon-green text-xl">{position}</h3>
            <span className="font-press-start text-xs text-neon-pink italic mt-2 md:mt-0">{period}</span>
          </div>

          <h4 className="font-vcr text-white font-bold mb-4">{company}</h4>

          <ul className="list-disc pl-5 space-y-2">
            {description.map((item, i) => (
              <li key={i} className="font-vcr text-electric-blue text-sm leading-relaxed">{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
};

const ExperienceSection = () => {
  const experiences = [
    {
      position: "Tech Intern",
      company: "Christ Incubation and Consulting Foundation",
      period: "June 2025 – Present",
      description: [
        "Collaborate on daily operations and technical workshops to support external clients’ technical requirements, delivering comprehensive solutions and improving client satisfaction.",
        "Contribute to internal initiatives, enhancing social media visibility and strengthening alumni engagement."
      ]
    },
    {
      position: "Software Developer",
      company: "CAPS (Christ Deemed to be University)",
      period: "April 2025 – May 2025",
      description: [
        "Developed a comprehensive Attendance Management System for 300+ institutional users, reducing manual tracking time by 75% and improving data accuracy to 99%.",
        "Implemented backend logic and real-time dashboards with role-based access using Google Apps Script and Google Sheets."
      ]
    },
    {
      position: "Web Developer",
      company: "Santhisoft Technologies",
      period: "May 2024 – June 2024",
      description: [
        "Engineered a talent-focused social platform (Django, HTML, CSS) enabling users to create profiles, publish media, and manage operations.",
        "Enabled viewer/director engagement to explore profiles, access content, and build connections—growing a vibrant talent ecosystem."
      ]
    }
  ];

  return (
    <div className="space-section pt-28">
      <div className="max-w-5xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-12 text-center"
        >
          <h1 className="text-3xl md:text-5xl font-vcr text-neon-pink mb-6">EXPERIENCE:LOG</h1>
          <div className="h-1 w-40 bg-electric-blue mx-auto"></div>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Experience timeline (left, wider) */}
          <div className="md:col-span-2">
            <div className="space-y-6">
              {experiences.map((exp, index) => (
                <TimelineItem
                  key={index}
                  position={exp.position}
                  company={exp.company}
                  period={exp.period}
                  description={exp.description}
                  index={index}
                />
              ))}
            </div>
          </div>

          {/* Certifications sidebar (right, sticky) */}
          <motion.aside
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="md:col-span-1"
          >
            <div className="bg-space-black border-2 border-neon-green p-5 rounded-lg md:sticky md:top-24">
              <h2 className="font-vcr text-lg text-neon-green mb-4">&gt; CERTIFICATIONS</h2>
              <div className="space-y-3">
                {/* Certificate items */}
                <div className="flex items-start gap-3 bg-gray-900/40 border border-electric-blue rounded p-3">
                  <FaAward className="text-neon-pink mt-1" />
                  <div>
                    <div className="font-vcr text-white">Data Analysis using Python</div>
                    <div className="font-vcr text-xs text-electric-blue">Swayam NPTEL</div>
                  </div>
                </div>
                <div className="flex items-start gap-3 bg-gray-900/40 border border-electric-blue rounded p-3">
                  <FaCertificate className="text-neon-pink mt-1" />
                  <div>
                    <div className="font-vcr text-white">Business Fundamentals for Entrepreneurs</div>
                    <div className="font-vcr text-xs text-electric-blue">NPTEL</div>
                  </div>
                </div>
                <div className="flex items-start gap-3 bg-gray-900/40 border border-electric-blue rounded p-3">
                  <FaCertificate className="text-neon-pink mt-1" />
                  <div>
                    <div className="font-vcr text-white">Data Structures & Algorithms</div>
                    <div className="font-vcr text-xs text-electric-blue">Udemy</div>
                  </div>
                </div>
                <div className="flex items-start gap-3 bg-gray-900/40 border border-electric-blue rounded p-3">
                  <FaCertificate className="text-neon-pink mt-1" />
                  <div>
                    <div className="font-vcr text-white">TechA Machine Learning with Python Certification</div>
                    <div className="font-vcr text-xs text-electric-blue">Infosys Springboard</div>
                  </div>
                </div>
                <div className="flex items-start gap-3 bg-gray-900/40 border border-electric-blue rounded p-3">
                  <FaCertificate className="text-neon-pink mt-1" />
                  <div>
                    <div className="font-vcr text-white">TechA Deep Learning and Neural Netw</div>
                    <div className="font-vcr text-xs text-electric-blue">TechA</div>
                  </div>
                </div>
                <div className="flex items-start gap-3 bg-gray-900/40 border border-electric-blue rounded p-3">
                  <FaCloud className="text-neon-pink mt-1" />
                  <div>
                    <div className="font-vcr text-white">AWS Academy Graduate - AWS Academy Cloud Foundation</div>
                    <div className="font-vcr text-xs text-electric-blue">AWS Academy</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </div>
  );
};

export default ExperienceSection;