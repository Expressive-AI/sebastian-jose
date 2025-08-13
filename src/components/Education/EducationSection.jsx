import React from 'react';
import { motion } from 'framer-motion';

const EducationCard = ({ education, index }) => {
  const colors = [
    { bg: 'deep-purple', text: 'neon-pink' },
    { bg: 'neon-pink', text: 'electric-blue' },
    { bg: 'electric-blue', text: 'neon-green' },
  ];
  
  const color = colors[index % colors.length];
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.3, duration: 0.8 }}
      className={`bg-space-black border-2 border-${color.text} rounded-lg overflow-hidden`}
    >
      <div className={`bg-${color.bg} py-3 px-4`}>
        <h3 className="font-vcr text-white text-lg">{education.institution}</h3>
      </div>
      
      <div className="p-5">
        <div className="flex justify-between mb-4">
          <span className="font-press-start text-xs text-electric-blue">{education.period}</span>
          <span className={`font-press-start text-xs text-${color.text}`}>{education.location}</span>
        </div>
        
        <h4 className="font-vcr text-white mb-2">{education.degree}</h4>
        {education.score && (
          <div className="mt-4">
            <div className="flex justify-between font-vcr text-sm mb-1">
              <span className="text-electric-blue">ACHIEVEMENT</span>
              <span className={`text-${color.text}`}>{education.score}</span>
            </div>
            <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: education.scorePercent }}
                transition={{ delay: index * 0.3 + 0.5, duration: 1 }}
                className={`h-full bg-${color.text} rounded-full`}
              ></motion.div>
            </div>
          </div>
        )}
        
        {education.courses && (
          <div className="mt-4">
            <h5 className="font-vcr text-sm text-electric-blue mb-2">KEY COURSES</h5>
            <div className="flex flex-wrap gap-2">
              {education.courses.map((course, i) => (
                <span 
                  key={i}
                  className={`text-xs font-vcr bg-${color.bg} bg-opacity-30 text-white px-2 py-1 rounded`}
                >
                  {course}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

const EducationSection = () => {
  const educations = [
    {
      institution: "Christ University",
      location: "Bengaluru",
      period: "June 2023 - Present",
      degree: "Bachelor of Computer Applications",
      score: "GPA: 3.5/4.0",
      scorePercent: "87.5%",
      courses: ["Data Structures", "Web Technologies", "Database Management", "Object-Oriented Programming", "AI Fundamentals"]
    },
    {
      institution: "DePaul Public School",
      location: "Thodupuzha, Kerala",
      period: "June 2021 - March 2023",
      degree: "Senior School Certificate",
      score: "Percentage: 86%",
      scorePercent: "86%",
      courses: ["Computer Science", "Mathematics", "Physics", "English"]
    },
    {
      institution: "Sanjo CMI Public School",
      location: "Thodupuzha",
      period: "- March 2021",
      degree: "Secondary School Certificate",
      score: "Percentage: 96%",
      scorePercent: "96%",
      courses: ["Mathematics", "Science", "Computer Applications", "English"]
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
          <h1 className="text-3xl md:text-5xl font-vcr text-neon-pink mb-6">EDUCATION:DATABASE</h1>
          <div className="h-1 w-40 bg-electric-blue mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {educations.map((education, index) => (
            <EducationCard key={index} education={education} index={index} />
          ))}
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="md:col-span-2 bg-space-black border-2 border-neon-green p-6 rounded-lg"
          >
            <h2 className="font-vcr text-xl text-neon-green mb-4">&gt; ADDITIONAL TRAINING</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-start">
                <div className="w-10 h-10 bg-electric-blue rounded flex items-center justify-center mr-4">
                  <span className="text-space-black text-xl font-bold">🧠</span>
                </div>
                <div>
                  <h3 className="font-vcr text-white">Advanced JavaScript Masterclass</h3>
                  <p className="font-vcr text-sm text-electric-blue">Online Course - Udemy</p>
                  <p className="mt-2 font-vcr text-xs text-white">Completed advanced topics in JavaScript including closures, prototypes, and asynchronous programming.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-10 h-10 bg-neon-pink rounded flex items-center justify-center mr-4">
                  <span className="text-space-black text-xl font-bold">🚀</span>
                </div>
                <div>
                  <h3 className="font-vcr text-white">Flutter App Development Bootcamp</h3>
                  <p className="font-vcr text-sm text-electric-blue">Online Workshop - AppBrewery</p>
                  <p className="mt-2 font-vcr text-xs text-white">Intensive training on building cross-platform mobile applications using Flutter and Firebase.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default EducationSection;