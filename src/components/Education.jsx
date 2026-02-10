import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaGraduationCap, FaCalendar, FaStar, FaBook, FaUniversity } from 'react-icons/fa';

const Education = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const educationData = [
    {
      degree: 'Master of Computer Applications',
      institution: 'PES University',
      duration: 'Oct 2023 - Jul 2025',
      cgpa: '7.29',
      maxCgpa: '10',
      coursework: [
        'Object-Oriented Programming',
        'Database Management',
        'Data Structures & Algorithms',
        'Operating Systems',
        'Data Communication & Networks',
        'Machine Learning',
        'Data Mining',
        'Algorithms',
        'CNN & NLP'
      ],
      gradient: 'from-violet-600 to-purple-600',
      iconGradient: 'from-violet-500 to-purple-500',
      accentColor: 'violet',
      icon: '🎓',
    },
    {
      degree: 'Bachelor of Science',
      institution: 'JSS College of Arts Commerce and Science',
      duration: 'Jul 2020 - Jun 2023',
      cgpa: '8.4',
      maxCgpa: '10',
      coursework: [
        'Biochemistry',
        'Microbiology',
        'Biotechnology',
        'Genetics',
        'Molecular Biology'
      ],
      gradient: 'from-fuchsia-600 to-pink-600',
      iconGradient: 'from-fuchsia-500 to-pink-500',
      accentColor: 'fuchsia',
      icon: '🔬',
    },
  ];

  return (
    <section id="education" className="py-32 relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      
      {/* Gradient Orbs */}
      <div className="absolute top-20 right-1/4 w-96 h-96 bg-gradient-to-r from-violet-600/10 to-purple-600/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-1/4 w-96 h-96 bg-gradient-to-r from-fuchsia-600/10 to-pink-600/10 rounded-full blur-3xl"></div>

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
            <FaGraduationCap className="text-lg" />
            Academic Journey
          </motion.div>
          
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="text-white">My </span>
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
              Education
            </span>
          </h2>
          
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Building a strong foundation in technology and science through continuous learning
          </p>
        </motion.div>

        {/* Education Cards */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {educationData.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group relative"
            >
              {/* Animated gradient border */}
              <div className={`absolute -inset-0.5 bg-gradient-to-r ${edu.gradient} rounded-3xl blur opacity-20 group-hover:opacity-40 transition duration-500`}></div>
              
              {/* Main card */}
              <div className="relative bg-slate-900 rounded-3xl p-8 border border-slate-800 hover:border-slate-700 transition-all duration-300">
                
                {/* Header */}
                <div className="flex items-start gap-6 mb-8">
                  {/* Icon */}
                  <div className="relative">
                    <div className={`absolute inset-0 bg-gradient-to-r ${edu.iconGradient} rounded-2xl blur-md opacity-50`}></div>
                    <div className={`relative w-20 h-20 bg-gradient-to-br ${edu.gradient} rounded-2xl flex items-center justify-center text-4xl shadow-lg border border-white/10`}>
                      {edu.icon}
                    </div>
                  </div>

                  {/* Title */}
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-2 leading-tight">
                      {edu.degree}
                    </h3>
                    <div className="flex items-center gap-2 text-slate-400 mb-3">
                      <FaUniversity className={`text-${edu.accentColor}-400`} />
                      <p className="font-medium">{edu.institution}</p>
                    </div>
                  </div>
                </div>

                {/* Info Grid */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                  {/* Duration */}
                  <div className={`p-4 bg-gradient-to-br from-slate-800/50 to-slate-800/30 rounded-xl border border-slate-700/50 backdrop-blur-sm`}>
                    <div className="flex items-center gap-2 mb-2">
                      <FaCalendar className={`text-${edu.accentColor}-400`} />
                      <span className="text-xs text-slate-500 uppercase font-semibold tracking-wider">Duration</span>
                    </div>
                    <p className="text-white font-semibold text-sm">{edu.duration}</p>
                  </div>

                  {/* CGPA */}
                  <div className={`p-4 bg-gradient-to-br from-slate-800/50 to-slate-800/30 rounded-xl border border-slate-700/50 backdrop-blur-sm`}>
                    <div className="flex items-center gap-2 mb-2">
                      <FaStar className={`text-${edu.accentColor}-400`} />
                      <span className="text-xs text-slate-500 uppercase font-semibold tracking-wider">CGPA</span>
                    </div>
                    <p className="text-white font-semibold">
                      <span className={`text-xl bg-gradient-to-r ${edu.iconGradient} bg-clip-text text-transparent`}>
                        {edu.cgpa}
                      </span>
                      <span className="text-slate-400 text-sm">/{edu.maxCgpa}</span>
                    </p>
                  </div>
                </div>

                {/* Coursework */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-slate-400">
                    <FaBook className={`text-${edu.accentColor}-400`} />
                    <span className="text-xs uppercase font-semibold tracking-wider">Key Coursework</span>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {edu.coursework.map((course, idx) => (
                      <span
                        key={idx}
                        className={`px-3 py-1.5 bg-slate-800/60 border border-slate-700 rounded-lg text-sm text-slate-300 hover:border-${edu.accentColor}-500/50 hover:text-white transition-all duration-200 cursor-default`}
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Decorative corner element */}
                <div className={`absolute top-8 right-8 w-16 h-16 bg-gradient-to-br ${edu.gradient} rounded-full opacity-5 group-hover:opacity-10 transition-opacity blur-2xl`}></div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Timeline Connector */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex items-center justify-center mb-16"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-500 rounded-full blur-md opacity-50"></div>
            <div className="relative px-8 py-4 bg-slate-900 border border-slate-800 rounded-full backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  <div className="w-3 h-3 bg-violet-500 rounded-full border-2 border-slate-900"></div>
                  <div className="w-3 h-3 bg-fuchsia-500 rounded-full border-2 border-slate-900"></div>
                  <div className="w-3 h-3 bg-pink-500 rounded-full border-2 border-slate-900"></div>
                </div>
                <span className="text-slate-400 text-sm font-medium">
                  Continuous Learning Journey
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Stats/Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {[
            { 
              icon: '📚', 
              label: 'Interdisciplinary', 
              description: 'Tech & Science background',
              gradient: 'from-violet-500 to-purple-500'
            },
            { 
              icon: '🎯', 
              label: 'Focused Learning', 
              description: 'Data Science & Analytics',
              gradient: 'from-fuchsia-500 to-pink-500'
            },
            { 
              icon: '⚡', 
              label: 'Quick Learner', 
              description: 'Adapting to new technologies',
              gradient: 'from-cyan-500 to-blue-500'
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 1 + index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="p-6 bg-slate-900/50 border border-slate-800 rounded-2xl backdrop-blur-sm hover:border-slate-700 transition-all duration-300 text-center group cursor-pointer"
            >
              <div className="relative inline-block mb-4">
                <div className={`absolute inset-0 bg-gradient-to-r ${item.gradient} rounded-full blur-lg opacity-30 group-hover:opacity-50 transition-opacity`}></div>
                <div className="relative text-5xl transform group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
              </div>
              <h4 className="text-white font-bold text-lg mb-2">{item.label}</h4>
              <p className="text-slate-400 text-sm">{item.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Education;