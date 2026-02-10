import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaBriefcase, FaCalendar, FaCheckCircle, FaCode, FaRocket, FaAward, FaMapMarkerAlt } from 'react-icons/fa';

const Experience = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [isHovered, setIsHovered] = useState(false);

  const experienceData = {
    position: 'Data Engineer Intern',
    company: 'Aroha Technologies',
    duration: 'Mar 2025 - Jul 2025',
    location: 'Bengaluru',
    type: 'Internship',
    responsibilities: [
      'Designed and automated ETL pipelines using AWS Glue and Python to efficiently process large datasets and reduce manual data handling.',
      'Wrote and optimized SQL queries to extract and transform data from multiple sources, ensuring accuracy and consistency for analytics.',
      'Managed structured data in AWS S3, following best practices for data organization, storage, and accessibility.',
      'Cleaned, validated, and transformed data using Pandas to deliver reliable, analytics-ready datasets.'
    ],
    technologies: ['Python', 'AWS Glue', 'AWS S3', 'SQL', 'Pandas', 'Jupyter Notebook'],
    achievements: [
      'Enhanced data reliability and analytics readiness',
      'Reduced manual data handling through automation',
      'Optimized data transformation workflows'
    ]
  };

  return (
    <section id="experience" className="py-32 relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      
      {/* Gradient Orbs */}
      <div className="absolute top-40 right-1/4 w-96 h-96 bg-gradient-to-r from-violet-600/10 to-purple-600/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-40 left-1/4 w-96 h-96 bg-gradient-to-r from-fuchsia-600/10 to-pink-600/10 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-violet-500/10 to-fuchsia-500/10 border border-violet-500/20 rounded-full text-violet-300 text-sm font-medium backdrop-blur-sm mb-6"
          >
            <FaRocket className="text-lg" />
            Professional Journey
          </motion.div>
          
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="text-white">Work </span>
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
              Experience
            </span>
          </h2>
          
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Building real-world solutions with modern data engineering technologies
          </p>
        </motion.div>

        {/* Timeline Container */}
        <div className="max-w-5xl mx-auto">
          <div className="relative">
            
            {/* Vertical Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 overflow-hidden hidden md:block">
              <motion.div
                initial={{ height: 0 }}
                animate={inView ? { height: '100%' } : {}}
                transition={{ duration: 1.2, delay: 0.3 }}
                className="w-full bg-gradient-to-b from-violet-500 via-fuchsia-500 to-pink-500"
              ></motion.div>
            </div>

            {/* Experience Entry */}
            <div className="relative md:pl-24 pb-16">
              
              {/* Timeline Dot */}
              <motion.div
                initial={{ scale: 0 }}
                animate={inView ? { scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.5, type: "spring", stiffness: 200 }}
                className="absolute left-[23px] top-12 z-20 hidden md:block"
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-full animate-ping opacity-50"></div>
                  <div className="relative w-8 h-8 bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-full border-4 border-slate-950 shadow-lg shadow-violet-500/50"></div>
                </div>
              </motion.div>

              {/* Date and Status Badges */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="flex flex-wrap gap-3 mb-8"
              >
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-violet-500/10 to-purple-500/10 border border-violet-500/30 rounded-xl backdrop-blur-sm">
                  <FaCalendar className="text-violet-400" />
                  <span className="text-sm text-violet-300 font-semibold">
                    {experienceData.duration}
                  </span>
                </div>
                
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-fuchsia-500/10 to-pink-500/10 border border-fuchsia-500/30 rounded-xl backdrop-blur-sm">
                  <FaMapMarkerAlt className="text-fuchsia-400" />
                  <span className="text-sm text-fuchsia-300 font-semibold">
                    {experienceData.location}
                  </span>
                </div>

                <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/30 rounded-xl backdrop-blur-sm">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
                  <span className="text-sm text-cyan-300 font-semibold">
                    {experienceData.type}
                  </span>
                </div>
              </motion.div>

              {/* Main Experience Card */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.7 }}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                className="relative group"
              >
                {/* Animated Glow Border */}
                <div className={`absolute -inset-1 bg-gradient-to-r from-violet-600 via-fuchsia-600 to-pink-600 rounded-3xl blur-lg transition-opacity duration-500 ${isHovered ? 'opacity-40' : 'opacity-20'}`}></div>

                {/* Card Content */}
                <div className="relative bg-slate-900 rounded-3xl border border-slate-800 overflow-hidden">
                  
                  {/* Header Section */}
                  <div className="p-8 bg-gradient-to-br from-violet-500/5 via-fuchsia-500/5 to-transparent">
                    <div className="flex items-start gap-6">
                      {/* Icon */}
                      <motion.div
                        whileHover={{ rotate: 360, scale: 1.1 }}
                        transition={{ duration: 0.6 }}
                        className="relative flex-shrink-0"
                      >
                        <div className="absolute inset-0 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-2xl blur-md opacity-50"></div>
                        <div className="relative w-20 h-20 bg-gradient-to-br from-violet-600 to-fuchsia-600 rounded-2xl flex items-center justify-center shadow-lg border border-white/10">
                          <FaBriefcase className="text-3xl text-white" />
                        </div>
                      </motion.div>

                      {/* Title & Company */}
                      <div className="flex-1 min-w-0">
                        <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 leading-tight">
                          {experienceData.position}
                        </h3>
                        <div className="flex items-center gap-2 mb-4">
                          <span className="text-slate-500 text-lg">@</span>
                          <span className="text-xl font-semibold bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                            {experienceData.company}
                          </span>
                        </div>
                      </div>

                      {/* Decorative Element */}
                      <motion.div
                        animate={{ 
                          rotate: [0, 10, -10, 0],
                          scale: [1, 1.1, 1]
                        }}
                        transition={{ 
                          duration: 4, 
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                        className="hidden lg:block text-6xl opacity-10"
                      >
                        <FaCode />
                      </motion.div>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent"></div>

                  {/* Responsibilities Section */}
                  <div className="p-8">
                    <h4 className="text-sm uppercase tracking-wider text-slate-500 font-bold mb-6 flex items-center gap-2">
                      <div className="h-px flex-1 bg-gradient-to-r from-violet-500/50 to-transparent"></div>
                      Key Responsibilities
                      <div className="h-px flex-1 bg-gradient-to-l from-violet-500/50 to-transparent"></div>
                    </h4>

                    <div className="space-y-4">
                      {experienceData.responsibilities.map((responsibility, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, x: -30 }}
                          animate={inView ? { opacity: 1, x: 0 } : {}}
                          transition={{ duration: 0.5, delay: 0.9 + idx * 0.1 }}
                          className="flex items-start gap-4 group/item"
                        >
                          <div className="mt-1 flex-shrink-0">
                            <div className="relative">
                              <div className="absolute inset-0 bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-full blur-sm opacity-0 group-hover/item:opacity-50 transition-opacity"></div>
                              <FaCheckCircle className="relative text-violet-400 group-hover/item:text-fuchsia-400 transition-colors text-lg" />
                            </div>
                          </div>
                          <p className="text-slate-300 leading-relaxed group-hover/item:text-white transition-colors">
                            {responsibility}
                          </p>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="h-px bg-gradient-to-r from-transparent via-fuchsia-500/30 to-transparent"></div>

                  {/* Technologies Section */}
                  <div className="p-8 bg-gradient-to-br from-transparent to-fuchsia-500/5">
                    <h4 className="text-sm uppercase tracking-wider text-slate-500 font-bold mb-4 flex items-center gap-2">
                      <FaCode className="text-fuchsia-400" />
                      Technologies & Tools
                    </h4>
                    
                    <div className="flex flex-wrap gap-3">
                      {experienceData.technologies.map((tech, idx) => (
                        <motion.span
                          key={idx}
                          initial={{ opacity: 0, scale: 0 }}
                          animate={inView ? { opacity: 1, scale: 1 } : {}}
                          transition={{ 
                            duration: 0.4, 
                            delay: 1.2 + idx * 0.05,
                            type: "spring",
                            stiffness: 200
                          }}
                          whileHover={{ scale: 1.1, y: -3 }}
                          className="px-4 py-2 bg-slate-800/60 border border-slate-700 rounded-xl text-slate-300 text-sm font-medium hover:border-violet-500/50 hover:bg-slate-800 hover:text-white hover:shadow-lg hover:shadow-violet-500/20 transition-all duration-300 cursor-pointer"
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Accent */}
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={inView ? { scaleX: 1 } : {}}
                    transition={{ duration: 1, delay: 1.5 }}
                    className="h-1 bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-500 origin-left"
                  ></motion.div>
                </div>
              </motion.div>

              {/* Achievement Cards */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 1.6 }}
                className="mt-8 grid md:grid-cols-3 gap-4"
              >
                {experienceData.achievements.map((achievement, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 1.7 + idx * 0.1 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="p-4 bg-gradient-to-br from-slate-900/50 to-slate-800/50 border border-slate-700 rounded-2xl backdrop-blur-sm hover:border-violet-500/50 transition-all duration-300 group cursor-pointer"
                  >
                    <div className="flex items-start gap-3">
                      <FaAward className="text-violet-400 text-xl mt-1 group-hover:text-fuchsia-400 transition-colors flex-shrink-0" />
                      <p className="text-slate-400 text-sm leading-relaxed group-hover:text-slate-300 transition-colors">
                        {achievement}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>

          {/* Call to Action */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 2 }}
            className="text-center mt-12"
          >
            <div className="inline-flex items-center gap-3 px-6 py-4 bg-gradient-to-r from-violet-500/10 via-fuchsia-500/10 to-pink-500/10 border border-violet-500/20 rounded-2xl backdrop-blur-sm">
              <div className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-violet-500"></span>
              </div>
              <p className="text-slate-400">
                <span className="font-semibold text-violet-400"> Seeking</span> new opportunities to apply my skills
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Experience;