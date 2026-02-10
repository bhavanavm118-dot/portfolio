import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  FaCertificate,
  FaTrophy,
  FaAward,
  FaMedal,
  FaStar,
} from 'react-icons/fa';

const certificationsData = [
  {
    title: 'Internship Completion Certificate',
    issuer: 'Aroha Technologies',
    date: 'Completed',
    icon: <FaCertificate />,
    gradient: 'from-cyan-600 to-blue-600',
    iconGradient: 'from-cyan-500 to-blue-500',
    emoji: '🏆',
    category: 'Professional Experience',
  },
  {
    title: 'Specialization in Data Analytics',
    issuer: 'PES University',
    date: 'Certified',
    icon: <FaAward />,
    gradient: 'from-violet-600 to-purple-600',
    iconGradient: 'from-violet-500 to-purple-500',
    emoji: '🎓',
    category: 'Academic Achievement',
  },
  {
    title: 'Data Science with AI',
    issuer: 'ACTE Technologies',
    date: 'Certified',
    icon: <FaMedal />,
    gradient: 'from-emerald-600 to-teal-600',
    iconGradient: 'from-emerald-500 to-teal-500',
    emoji: '🤖',
    category: 'Technical Training',
  },
];

const Certifications = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section
      id="certifications"
      className="py-32 relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950"
    >
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      
      {/* Gradient Orbs */}
      <div className="absolute top-40 right-1/4 w-96 h-96 bg-gradient-to-r from-cyan-600/10 to-blue-600/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-40 left-1/4 w-96 h-96 bg-gradient-to-r from-violet-600/10 to-purple-600/10 rounded-full blur-3xl"></div>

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
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 rounded-full text-cyan-300 text-sm font-medium backdrop-blur-sm mb-6"
          >
            <FaTrophy className="text-lg" />
            Achievements & Recognition
          </motion.div>
          
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="text-white">Awards & </span>
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400 bg-clip-text text-transparent">
              Certifications
            </span>
          </h2>
          
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Recognition of continuous learning and professional growth
          </p>
        </motion.div>

        {/* Certifications Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {certificationsData.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group relative"
            >
              {/* Animated glow border */}
              <div className={`absolute -inset-0.5 bg-gradient-to-r ${cert.gradient} rounded-3xl blur opacity-20 group-hover:opacity-40 transition duration-500`}></div>
              
              {/* Card */}
              <div className="relative bg-slate-900 rounded-3xl p-8 border border-slate-800 hover:border-slate-700 transition-all duration-300 h-full flex flex-col">
                
                {/* Badge Icon */}
                <div className="flex items-start justify-between mb-6">
                  <div className="relative flex-shrink-0">
                    <div className={`absolute inset-0 bg-gradient-to-r ${cert.iconGradient} rounded-2xl blur-md opacity-50`}></div>
                    <div className={`relative w-16 h-16 bg-gradient-to-br ${cert.gradient} rounded-2xl flex items-center justify-center shadow-lg border border-white/10 group-hover:scale-110 transition-transform duration-300`}>
                      <span className="text-white text-3xl">
                        {cert.emoji}
                      </span>
                    </div>
                  </div>
                  
                  {/* Category badge */}
                  <div className="relative">
                    <div className={`absolute inset-0 bg-gradient-to-r ${cert.iconGradient} rounded-lg blur-sm opacity-30`}></div>
                    <div className="relative text-white text-xl opacity-50 group-hover:opacity-100 transition-opacity">
                      {cert.icon}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 flex flex-col">
                  {/* Category Tag */}
                  <div className="mb-3">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${cert.gradient} bg-opacity-10 border border-white/10`}>
                      <span className={`bg-gradient-to-r ${cert.iconGradient} bg-clip-text text-transparent`}>
                        {cert.category}
                      </span>
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-white mb-3 leading-tight group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-slate-300 group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                    {cert.title}
                  </h3>
                  
                  {/* Issuer */}
                  <div className="flex items-center gap-2 mb-4">
                    <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${cert.gradient}`}></div>
                    <p className="text-slate-400 text-sm font-medium">
                      {cert.issuer}
                    </p>
                  </div>

                  {/* Date badge */}
                  <div className="mt-auto pt-4 border-t border-slate-800">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500 text-xs uppercase tracking-wider font-semibold">
                        {cert.date}
                      </span>
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={inView ? { scale: 1 } : {}}
                        transition={{ duration: 0.5, delay: index * 0.15 + 0.3 }}
                        className="flex items-center gap-1"
                      >
                        {[...Array(3)].map((_, i) => (
                          <FaStar
                            key={i}
                            className={`text-xs bg-gradient-to-r ${cert.iconGradient} bg-clip-text text-transparent`}
                          />
                        ))}
                      </motion.div>
                    </div>
                  </div>
                </div>

                {/* Bottom decorative element */}
                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${cert.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-b-3xl`}></div>
              </div>
            </motion.div>
          ))}
        </div>

    

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="text-center"
        >
          <div className="relative inline-block">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-violet-500/20 rounded-2xl blur-xl"></div>
            <div className="relative bg-slate-900/50 border border-slate-800 rounded-2xl px-8 py-6 backdrop-blur-sm">
              <div className="flex items-center gap-3 text-slate-300">
                <FaStar className="text-cyan-400 text-xl" />
                <p className="text-lg font-medium">
                  Active continuous learner committed to professional development
                </p>
                <FaStar className="text-violet-400 text-xl" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Certifications;