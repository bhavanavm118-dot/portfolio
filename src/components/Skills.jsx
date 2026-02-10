import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  FaCode,
  FaDatabase,
  FaTools,
  FaBrain,
  FaChartLine,
  FaCloud,
} from 'react-icons/fa';

const skillsData = [
  {
    category: 'Programming Languages',
    icon: <FaCode />,
    gradient: 'from-violet-600 to-purple-600',
    iconGradient: 'from-violet-500 to-purple-500',
    skills: [
      { name: 'Python', level: 90, icon: '🐍' },
      { name: 'SQL', level: 88, icon: '💾' },
      { name: 'Java', level: 75, icon: '☕' },
      { name: 'JavaScript', level: 70, icon: '⚡' },
    ],
  },
  {
    category: 'Data & ML Libraries',
    icon: <FaBrain />,
    gradient: 'from-fuchsia-600 to-pink-600',
    iconGradient: 'from-fuchsia-500 to-pink-500',
    skills: [
      { name: 'Pandas', level: 88, icon: '🐼' },
      { name: 'NumPy', level: 85, icon: '🔢' },
      { name: 'Scikit-learn', level: 78, icon: '🤖' },
      { name: 'Matplotlib', level: 80, icon: '📊' },
      { name: 'NLP', level: 70, icon: '💬' },
      { name: 'CNN', level: 68, icon: '🧠' },
    ],
  },
  {
    category: 'Databases',
    icon: <FaDatabase />,
    gradient: 'from-cyan-600 to-blue-600',
    iconGradient: 'from-cyan-500 to-blue-500',
    skills: [
      { name: 'MySQL', level: 85, icon: '🗄️' },
      { name: 'MongoDB', level: 72, icon: '🍃' },
    ],
  },
  {
    category: 'Cloud & ETL',
    icon: <FaCloud />,
    gradient: 'from-orange-600 to-rose-600',
    iconGradient: 'from-orange-500 to-rose-500',
    skills: [
      { name: 'AWS Glue', level: 80, icon: '🔗' },
      { name: 'AWS S3', level: 82, icon: '☁️' },
      { name: 'ETL Pipelines', level: 85, icon: '⚙️' },
      { name: 'Data Transformation', level: 88, icon: '🔄' },
    ],
  },
  {
    category: 'Core Competencies',
    icon: <FaChartLine />,
    gradient: 'from-emerald-600 to-teal-600',
    iconGradient: 'from-emerald-500 to-teal-500',
    skills: [
      { name: 'Data Analysis', level: 85, icon: '📈' },
      { name: 'Power BI', level: 80, icon: '📊' },
      { name: 'Machine Learning', level: 78, icon: '🤖' },
      { name: 'SQL Optimization', level: 82, icon: '⚡' },
      { name: 'Problem Solving', level: 88, icon: '🎯' },
    ],
  },
];

const Skills = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section
      id="skills"
      className="py-32 relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950"
    >
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      
      {/* Gradient Orbs */}
      <div className="absolute top-40 left-1/4 w-96 h-96 bg-gradient-to-r from-violet-600/10 to-purple-600/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-40 right-1/4 w-96 h-96 bg-gradient-to-r from-fuchsia-600/10 to-pink-600/10 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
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
            <FaTools className="text-lg" />
            Technical Expertise
          </motion.div>
          
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="text-white">My </span>
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
              Skills
            </span>
          </h2>
          
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            A comprehensive toolkit for transforming data into actionable insights
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillsData.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              className="group relative"
            >
              {/* Animated glow border */}
              <div className={`absolute -inset-0.5 bg-gradient-to-r ${category.gradient} rounded-3xl blur opacity-20 group-hover:opacity-40 transition duration-500`}></div>
              
              {/* Card */}
              <div className="relative bg-slate-900 rounded-3xl p-6 border border-slate-800 hover:border-slate-700 transition-all duration-300">
                
                {/* Category Header */}
                <div className="flex items-center gap-4 mb-6 pb-4 border-b border-slate-800">
                  {/* Icon */}
                  <div className="relative flex-shrink-0">
                    <div className={`absolute inset-0 bg-gradient-to-r ${category.iconGradient} rounded-xl blur-md opacity-50`}></div>
                    <div className={`relative w-14 h-14 bg-gradient-to-br ${category.gradient} rounded-xl flex items-center justify-center shadow-lg border border-white/10`}>
                      <span className="text-white text-2xl">
                        {category.icon}
                      </span>
                    </div>
                  </div>
                  
                  {/* Title */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-bold text-white leading-tight">
                      {category.category}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">
                      {category.skills.length} skills
                    </p>
                  </div>
                </div>

                {/* Skills List */}
                <div className="space-y-5">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex}>
                      {/* Skill Info */}
                      <div className="flex justify-between items-center mb-2">
                        <div className="flex items-center gap-2">
                          <span className="text-xl">{skill.icon}</span>
                          <span className="text-slate-300 text-sm font-medium">
                            {skill.name}
                          </span>
                        </div>
                        <motion.span
                          initial={{ opacity: 0, scale: 0 }}
                          animate={inView ? { opacity: 1, scale: 1 } : {}}
                          transition={{
                            duration: 0.5,
                            delay: categoryIndex * 0.1 + skillIndex * 0.05 + 0.3,
                          }}
                          className={`text-sm font-bold bg-gradient-to-r ${category.iconGradient} bg-clip-text text-transparent`}
                        >
                          {skill.level}%
                        </motion.span>
                      </div>
                      
                      {/* Progress Bar */}
                      <div className="relative h-2 bg-slate-800 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={inView ? { width: `${skill.level}%` } : {}}
                          transition={{
                            duration: 1.2,
                            delay: categoryIndex * 0.1 + skillIndex * 0.05,
                            ease: "easeOut"
                          }}
                          className={`h-full bg-gradient-to-r ${category.gradient} relative`}
                        >
                          {/* Shine effect */}
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer"></div>
                        </motion.div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Bottom decorative element */}
                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${category.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-b-3xl`}></div>
              </div>
            </motion.div>
          ))}
        </div>


          

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.3 }}
          className="text-center mt-16"
        >
          <p className="text-slate-400 text-lg mb-6">
            Ready to see these skills in action?
          </p>
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-xl font-semibold text-white hover:shadow-2xl hover:shadow-violet-500/50 transition-all duration-300 group"
          >
            View My Projects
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

      {/* Shimmer animation */}
      <style jsx>{`
        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
      `}</style>
    </section>
  );
};

export default Skills;