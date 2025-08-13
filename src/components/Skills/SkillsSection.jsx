import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaCode, FaDatabase, FaCogs, FaBrain, FaToolbox, FaUsers } from 'react-icons/fa';

// Small pill for each skill with hover/tap tooltip
const SkillPill = ({ name, tip, color, index }) => {
  const [showTip, setShowTip] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.05 * index, duration: 0.4 }}
      className={`relative group inline-flex items-center gap-2 px-3 py-2 rounded border border-${color} bg-space-black/60`}
      onMouseLeave={() => setShowTip(false)}
    >
      <span className={`w-2 h-2 rounded-full bg-${color}`}></span>
      <span className="font-vcr text-sm text-white select-none">{name}</span>
      {/* Tooltip */}
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: showTip ? 1 : 0, y: showTip ? 0 : 6 }}
        transition={{ duration: 0.2 }}
        className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 -translate-y-full w-56 bg-gray-900 border border-electric-blue text-white text-xs font-vcr px-3 py-2 rounded shadow-lg hidden group-hover:block md:block"
        style={{ opacity: showTip ? 1 : undefined }}
      >
        {tip}
      </motion.div>
      {/* Tap to toggle tooltip on mobile */}
      <button
        aria-label={`Info about ${name}`}
        onClick={() => setShowTip((s) => !s)}
        className={`ml-2 text-${color} md:hidden`}
      >
        i
      </button>
    </motion.div>
  );
};

// Accordion card per category; collapsible on mobile, always open on md+
const CategoryCard = ({ title, color, Icon, skills, defaultOpen = true, delay = 0 }) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.6 }}
      className={`bg-space-black rounded-lg border-2 border-${color} overflow-hidden`}
    >
      <button
        onClick={() => setOpen((o) => !o)}
        className={`w-full flex items-center justify-between px-5 py-4 text-left`}
      >
        <div className="flex items-center gap-3">
          <Icon className={`text-${color}`} size={18} />
          <h3 className={`font-vcr text-base md:text-lg text-${color}`}> &gt; {title}</h3>
        </div>
        <span className={`font-press-start text-xs text-${color}`}>{open ? '[-]' : '[+]'}</span>
      </button>

      <div className={`${open ? 'block' : 'hidden'} md:block px-5 pb-5`}>
        <div className="flex flex-wrap gap-3">
          {skills.map((s, i) => (
            <SkillPill key={s.name} name={s.name} tip={s.tip} color={color} index={i} />)
          )}
        </div>
      </div>
    </motion.div>
  );
};

const SkillsSection = () => {
  // Source of truth: only the provided skills, grouped by category
  const categories = [
    {
      title: 'Programming Languages',
      color: 'electric-blue',
      Icon: FaCode,
      skills: [
        { name: 'Python', tip: 'APIs and automation for TalentExpo and grading system.' },
        { name: 'C++', tip: 'Algorithms and systems foundations.' },
        { name: 'JavaScript', tip: 'Frontend/Backend for MERN apps and CAPS AMS.' },
        { name: 'Dart', tip: 'SyncSavr Flutter mobile app development.' },
      ],
    },
    {
      title: 'AI / Data',
      color: 'neon-green',
      Icon: FaBrain,
      skills: [
        { name: 'Computer Vision', tip: 'Processed scans with Google Vision in grading system.' },
        { name: 'Natural Language Processing', tip: 'Answer evaluation and chatbot intents.' },
        { name: 'PowerBI', tip: 'Interactive dashboards for reporting and insights.' },
        { name: 'Excel', tip: 'Data modeling, analysis, and reporting.' },
      ],
    },
    {
      title: 'Frameworks & Stacks',
      color: 'neon-pink',
      Icon: FaCogs,
      skills: [
        { name: 'MERN Stack', tip: 'Full‑stack Automated Assessment Grading platform.' },
        { name: 'Django REST Framework', tip: 'TalentExpo APIs and auth.' },
        { name: 'FastAPI', tip: 'Lightweight AI/automation services.' },
        { name: 'Flutter', tip: 'SyncSavr mobile UI and features.' },
      ],
    },
    {
      title: 'Databases & Cloud',
      color: 'deep-purple',
      Icon: FaDatabase,
      skills: [
        { name: 'PostgreSQL', tip: 'Relational data for Django apps (TalentExpo).' },
        { name: 'MySQL', tip: 'Structured storage for app backends.' },
        { name: 'MongoDB', tip: 'NoSQL store in MERN applications.' },
        { name: 'Firebase', tip: 'Auth and realtime data for SyncSavr.' },
      ],
    },
    {
      title: 'Soft Skills',
      color: 'electric-blue',
      Icon: FaUsers,
      skills: [
        { name: 'Critical Thinking', tip: 'Designed robust, scalable system architectures.' },
        { name: 'Problem Solving', tip: 'Shipped features under tight constraints.' },
        { name: 'Team Work', tip: 'Collaborated across roles (e.g., CAPS AMS).' },
      ],
    },
  ];

  return (
    <div className="space-section pt-28">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-10 text-center"
        >
          <h1 className="text-3xl md:text-5xl font-vcr text-neon-pink mb-4">Skills & Proficiencies</h1>
          <div className="h-1 w-48 bg-electric-blue mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.map((c, idx) => (
            <CategoryCard key={c.title} title={c.title} color={c.color} Icon={c.Icon} skills={c.skills} delay={0.1 * idx} />
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.8 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-8 text-center text-sm text-white/70 font-vcr"
        >
          Tap [+] on mobile to expand categories. Tap the i-icon on a skill for a quick usage note.
        </motion.p>
      </div>
    </div>
  );
};

export default SkillsSection;