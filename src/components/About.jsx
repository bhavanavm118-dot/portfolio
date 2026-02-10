import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import profileImg from "../assets/im.png";

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const stats = [
    { 
      number: '6', 
      suffix: 'months', 
      label: 'Internship Experience', 
      icon: '💼',
      gradient: 'from-violet-500 to-purple-500'
    },
    { 
      number: '2', 
      suffix: '+', 
      label: 'Projects Delivered', 
      icon: '🚀',
      gradient: 'from-fuchsia-500 to-pink-500'
    },
    { 
      number: '2', 
      suffix: '+', 
      label: 'Certifications', 
      icon: '🏆',
      gradient: 'from-cyan-500 to-blue-500'
    },
    { 
      number: '5', 
      suffix: '+', 
      label: 'Tech Skills', 
      icon: '💻',
      gradient: 'from-orange-500 to-rose-500'
    },
  ];

  const expertise = [
    {
      title: 'Data Analysis',
      description: 'Extract meaningful patterns from complex datasets',
      icon: '📊',
      color: 'violet'
    },
    {
      title: 'Machine Learning',
      description: 'Build predictive models and AI solutions',
      icon: '🤖',
      color: 'fuchsia'
    },
    {
      title: 'Visualization',
      description: 'Create compelling data stories with Power BI',
      icon: '📈',
      color: 'cyan'
    },
    {
      title: 'ETL Pipelines',
      description: 'Design efficient data transformation workflows',
      icon: '⚙️',
      color: 'pink'
    },
  ];

  return (
    <section id="about" className="py-32 relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      
      {/* Gradient Orbs */}
      <div className="absolute top-20 left-0 w-96 h-96 bg-gradient-to-r from-violet-600/10 to-purple-600/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-0 w-96 h-96 bg-gradient-to-r from-fuchsia-600/10 to-pink-600/10 rounded-full blur-3xl"></div>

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
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-violet-500"></span>
            </span>
            About Me
          </motion.div>
          
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="text-white">Turning Data Into</span>
            <br />
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
              Actionable Insights
            </span>
          </h2>
          
          <div className="flex items-center justify-center gap-3 mt-6">
            <div className="h-1 w-20 bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-full"></div>
            <p className="text-slate-400 text-lg">Data • Analytics • Impact</p>
            <div className="h-1 w-20 bg-gradient-to-r from-fuchsia-500 to-pink-500 rounded-full"></div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start mb-20">
          
          {/* Left - Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative group">
              {/* Animated border gradient */}
              <div className="absolute -inset-1 bg-gradient-to-r from-violet-600 via-fuchsia-600 to-pink-600 rounded-3xl blur-lg opacity-50 group-hover:opacity-75 transition duration-1000 group-hover:duration-200 animate-pulse"></div>
              
              {/* Main card */}
              <div className="relative bg-slate-900 rounded-3xl p-8 border border-slate-800">
                {/* Image container */}
                <div className="relative w-full aspect-square mb-6 rounded-2xl overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-violet-600/20 to-fuchsia-600/20"></div>
                  <img
                    src={profileImg}
                    alt="Bhavana M"
                    className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      const placeholder = document.createElement('div');
                      placeholder.className = 'w-full h-full bg-gradient-to-br from-violet-600 to-fuchsia-600 flex items-center justify-center flex-col';
                      placeholder.innerHTML = `
                        <div class="text-8xl mb-6">📊</div>
                        <p class="text-2xl font-bold mb-2 text-white">Data Analyst</p>
                        <p class="text-lg opacity-80 text-white">Insights Creator</p>
                      `;
                      e.target.parentElement.appendChild(placeholder);
                    }}
                  />
                  
                  {/* Corner decorations */}
                  <div className="absolute top-4 right-4 w-16 h-16 bg-violet-500/20 backdrop-blur-md rounded-xl border border-violet-400/30 flex items-center justify-center text-2xl">
                    ✨
                  </div>
                </div>

                {/* Info section */}
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-white">Bhavana M</h3>
                  <p className="text-violet-400 font-semibold text-lg">Data Analyst & Scientist</p>
                  
                  <div className="pt-4 space-y-3">
                    <div className="flex items-center gap-3 text-slate-400">
                      <span className="text-violet-400">📍</span>
                      <span>Karnataka, India</span>
                    </div>
                    <div className="flex items-center gap-3 text-slate-400">
                      <span className="text-fuchsia-400">💼</span>
                      <span>Open to opportunities</span>
                    </div>
                    <div className="flex items-center gap-3 text-slate-400">
                      <span className="text-pink-400">🎯</span>
                      <span>Data-driven problem solver</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating elements */}
              <motion.div
                animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-6 -right-6 w-20 h-20 bg-gradient-to-br from-violet-500 to-purple-600 rounded-2xl flex items-center justify-center text-3xl shadow-2xl shadow-violet-500/50 border border-violet-400/20"
              >
                🎓
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0], rotate: [0, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-6 -left-6 w-16 h-16 bg-gradient-to-br from-fuchsia-500 to-pink-600 rounded-xl flex items-center justify-center text-2xl shadow-2xl shadow-fuchsia-500/50 border border-fuchsia-400/20"
              >
                💡
              </motion.div>
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-8"
          >
            {/* Bio */}
            <div className="space-y-6">
              <p className="text-slate-300 text-lg leading-relaxed">
                I'm a <span className="text-violet-400 font-semibold">data analyst and scientist</span> passionate about transforming complex datasets into clear, actionable insights. With expertise in <span className="text-fuchsia-400 font-semibold">Python, SQL, and machine learning</span>, I build solutions that drive real business impact.
              </p>
              
              <p className="text-slate-300 text-lg leading-relaxed">
                My experience spans <span className="text-pink-400 font-semibold">ETL pipeline development</span>, predictive modeling, and creating compelling visualizations with Power BI. I thrive on solving complex analytical challenges and delivering data-driven strategies that empower smarter decision-making.
              </p>

              <div className="flex items-start gap-4 p-6 bg-gradient-to-r from-violet-500/5 to-fuchsia-500/5 border border-violet-500/20 rounded-2xl backdrop-blur-sm">
                <span className="text-3xl">🎯</span>
                <div>
                  <h4 className="text-white font-semibold text-lg mb-2">Mission Statement</h4>
                  <p className="text-slate-400">
                    Bridging the gap between raw data and strategic business decisions through innovative analytics and continuous learning.
                  </p>
                </div>
              </div>
            </div>

            {/* Expertise Grid */}
            <div className="grid grid-cols-2 gap-4">
              {expertise.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="p-5 bg-slate-800/50 border border-slate-700 rounded-xl backdrop-blur-sm hover:border-violet-500/50 hover:shadow-lg hover:shadow-violet-500/10 transition-all duration-300 group cursor-pointer"
                >
                  <div className={`text-3xl mb-3 transform group-hover:scale-110 transition-transform`}>
                    {item.icon}
                  </div>
                  <h4 className={`text-${item.color}-400 font-semibold mb-2`}>{item.title}</h4>
                  <p className="text-slate-500 text-sm group-hover:text-slate-400 transition-colors">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <div className="relative">
            {/* Background glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-violet-500/5 via-fuchsia-500/5 to-pink-500/5 rounded-3xl blur-xl"></div>
            
            {/* Stats grid */}
            <div className="relative grid grid-cols-2 lg:grid-cols-4 gap-6 p-8 bg-slate-900/50 border border-slate-800 rounded-3xl backdrop-blur-sm">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 1 + index * 0.1 }}
                  whileHover={{ 
                    scale: 1.1,
                    transition: { type: 'spring', stiffness: 400, damping: 10 }
                  }}
                  className="text-center group cursor-pointer"
                >
                  <div className="relative inline-block mb-4">
                    <div className={`absolute inset-0 bg-gradient-to-r ${stat.gradient} rounded-full blur-lg opacity-20 group-hover:opacity-40 transition-opacity`}></div>
                    <div className="relative text-5xl transform group-hover:scale-110 transition-transform">
                      {stat.icon}
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className={`text-4xl font-bold bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent`}>
                      {stat.number}<span className="text-2xl">{stat.suffix}</span>
                    </div>
                    <p className="text-slate-400 text-sm font-medium group-hover:text-slate-300 transition-colors">
                      {stat.label}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="text-center mt-16"
        >
          <p className="text-slate-400 text-lg mb-6">
            Want to know more about my journey and skills?
          </p>
          <a
            href="#skills"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-xl font-semibold text-white hover:shadow-2xl hover:shadow-violet-500/50 transition-all duration-300 group"
          >
            Explore My Skills
            <svg 
              className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default About;