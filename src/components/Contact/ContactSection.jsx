import React, { useState } from 'react';
import { motion } from 'framer-motion';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
      
      setTimeout(() => {
        setSubmitted(false);
      }, 3000);
    }, 1500);
  };

  return (
    <div className="space-section pt-28">
      <div className="max-w-5xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-12 text-center"
        >
          <h1 className="text-3xl md:text-5xl font-vcr text-neon-pink mb-6">CONTACT:TERMINAL</h1>
          <div className="h-1 w-40 bg-electric-blue mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="bg-space-black border-2 border-electric-blue p-6 rounded-lg"
        >
          <h2 className="font-vcr text-xl text-electric-blue mb-6">&gt; COMMUNICATION CHANNELS</h2>
          
          <div className="space-y-6">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-neon-pink rounded flex items-center justify-center mr-4">
                <span className="text-space-black text-xl">📧</span>
              </div>
              <div>
                <h3 className="font-vcr text-white">EMAIL</h3>
                <a href="mailto:sebastianjose12.m@gmail.com" className="font-vcr text-sm text-neon-green hover:text-neon-pink transition-colors">
                  sebastianjose12.m@gmail.com
                </a>
              </div>
            </div>
            
            <div className="flex items-center">
              <div className="w-10 h-10 bg-electric-blue rounded flex items-center justify-center mr-4">
                <span className="text-space-black text-xl">📱</span>
              </div>
              <div>
                <h3 className="font-vcr text-white">PHONE</h3>
                <p className="font-vcr text-sm text-neon-green">+91 7356711236</p>
              </div>
            </div>
            
            <div className="flex items-center">
              <div className="w-10 h-10 bg-neon-green rounded flex items-center justify-center mr-4">
                <span className="text-space-black text-xl">🌐</span>
              </div>
              <div>
                <h3 className="font-vcr text-white">SOCIAL</h3>
                <div className="flex space-x-4 mt-1">
                  <a 
                    href="https://github.com/Sebastianx0808" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-electric-blue hover:text-neon-pink transition-colors"
                  >
                    <span className="font-vcr text-sm">GITHUB</span>
                  </a>
                  <a 
                    href="http://www.linkedin.com/in/sebastian-jose-13492a23b" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-electric-blue hover:text-neon-pink transition-colors"
                  >
                    <span className="font-vcr text-sm">LINKEDIN</span>
                  </a>
                </div>
              </div>
            </div>
            
            <div className="flex items-center">
              <div className="w-10 h-10 bg-deep-purple rounded flex items-center justify-center mr-4">
                <span className="text-space-black text-xl">📍</span>
              </div>
              <div>
                <h3 className="font-vcr text-white">LOCATION</h3>
                <p className="font-vcr text-sm text-neon-green">Bengaluru, Karnataka, India</p>
              </div>
            </div>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="bg-space-black border-2 border-neon-pink p-6 rounded-lg"
        >
          <h2 className="font-vcr text-xl text-neon-pink mb-6">&gt; ESTABLISH COMMUNICATION</h2>
          
          {submitted ? (
            <div className="text-center py-10">
              <div className="text-neon-green font-vcr text-xl mb-4">TRANSMISSION SUCCESSFUL</div>
              <p className="text-electric-blue font-vcr">Thank you for your message. I will respond shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block font-vcr text-electric-blue mb-1">NAME</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-gray-900 border-2 border-electric-blue p-3 rounded text-white font-vcr focus:border-neon-pink focus:outline-none"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block font-vcr text-electric-blue mb-1">EMAIL</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-gray-900 border-2 border-electric-blue p-3 rounded text-white font-vcr focus:border-neon-pink focus:outline-none"
                />
              </div>
              
              <div>
                <label htmlFor="subject" className="block font-vcr text-electric-blue mb-1">SUBJECT</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full bg-gray-900 border-2 border-electric-blue p-3 rounded text-white font-vcr focus:border-neon-pink focus:outline-none"
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block font-vcr text-electric-blue mb-1">MESSAGE</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="w-full bg-gray-900 border-2 border-electric-blue p-3 rounded text-white font-vcr focus:border-neon-pink focus:outline-none"
                ></textarea>
              </div>
              
              <button
                type="submit"
                disabled={isSubmitting}
                className="retro-btn w-full"
              >
                {isSubmitting ? 'SENDING...' : 'ESTABLISH COMMUNICATION'}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </div>
  </div>
);
};

export default ContactSection;