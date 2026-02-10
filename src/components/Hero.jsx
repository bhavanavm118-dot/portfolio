import React from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPhone, FaWhatsapp, FaLinkedin, FaGithub } from 'react-icons/fa';
import { HiDownload, HiEye, HiSparkles, HiChartBar, HiCode } from 'react-icons/hi';
import { Link } from 'react-scroll';
import profileImg from "../assets/profile_photo.jpeg";

const Hero = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const scaleIn = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: [0.6, 0.05, 0.01, 0.9]
      }
    }
  };

  const socialLinks = [
    { icon: <FaEnvelope />, href: 'mailto:bhavanavm118@gmail.com', label: 'Email', color: 'hover:bg-red-500/10 hover:text-red-400' },
    { icon: <FaPhone />, href: 'tel:+916364648576', label: 'Phone', color: 'hover:bg-green-500/10 hover:text-green-400' },
    { icon: <FaWhatsapp />, href: 'https://wa.me/916364648576', label: 'WhatsApp', color: 'hover:bg-emerald-500/10 hover:text-emerald-400' },
    { icon: <FaLinkedin />, href: 'https://www.linkedin.com/in/bhavana-m-b4956a1bb/', label: 'LinkedIn', color: 'hover:bg-blue-500/10 hover:text-blue-400' },
    { icon: <FaGithub />, href: 'https://github.com/bhavanavm118-dot', label: 'GitHub', color: 'hover:bg-purple-500/10 hover:text-purple-400' },
  ];

  const skills = [
    { icon: <HiChartBar />, label: 'Data Analysis', color: 'from-blue-500 to-cyan-500' },
    { icon: <HiCode />, label: 'SQL & Python', color: 'from-purple-500 to-pink-500' },
    { icon: <HiSparkles />, label: 'Visualization', color: 'from-orange-500 to-yellow-500' },
  ];

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950"
    >
      {/* Modern Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      
      {/* Gradient Orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-r from-violet-600/20 to-indigo-600/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-r from-fuchsia-600/20 to-purple-600/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column - Text Content */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            {/* Badge */}
            <motion.div variants={fadeInUp}>
              <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-violet-500/10 to-fuchsia-500/10 border border-violet-500/20 rounded-full text-violet-300 text-sm font-medium backdrop-blur-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-violet-500"></span>
                </span>
                Open to opportunities
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.div variants={fadeInUp} className="space-y-4">
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold leading-tight">
                <span className="block text-white">Hello,</span>
                <span className="block bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
                  I'm Bhavana
                </span>
              </h1>
              
              <div className="flex items-center gap-3">
                <div className="h-1 w-20 bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-full"></div>
                <p className="text-2xl md:text-3xl font-semibold text-violet-300">
                  Data Analyst
                </p>
              </div>
            </motion.div>

            {/* Description */}
            <motion.p variants={fadeInUp} className="text-lg text-slate-400 leading-relaxed max-w-lg">
              Transforming raw data into actionable insights through advanced analytics, 
              visualization, and technical innovation to empower data-driven decisions.
            </motion.p>

            {/* Skill Pills */}
            <motion.div variants={fadeInUp} className="flex flex-wrap gap-3">
              {skills.map((skill, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 px-4 py-2 bg-slate-800/50 border border-slate-700/50 rounded-lg backdrop-blur-sm"
                >
                  <span className={`text-lg bg-gradient-to-r ${skill.color} bg-clip-text text-transparent`}>
                    {skill.icon}
                  </span>
                  <span className="text-sm text-slate-300 font-medium">{skill.label}</span>
                </div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div variants={fadeInUp} className="flex flex-wrap gap-4 pt-4">
              <Link
                to="projects"
                spy={true}
                smooth={true}
                duration={500}
                offset={-70}
                className="group relative px-8 py-4 bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-xl font-semibold text-white overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-2xl hover:shadow-violet-500/50"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <HiEye className="text-xl" />
                  View My Work
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-fuchsia-600 to-violet-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </Link>
              
              <a
                href="Bhavana_M_Resume(1).pdf"
                download
                className="group px-8 py-4 bg-slate-800/50 border-2 border-slate-700 rounded-xl font-semibold text-white hover:border-violet-500 hover:bg-slate-800 transition-all duration-300 flex items-center gap-2 backdrop-blur-sm"
              >
                <HiDownload className="text-xl group-hover:animate-bounce" />
                Resume
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div variants={fadeInUp} className="pt-6">
              <p className="text-sm text-slate-500 font-medium mb-4 uppercase tracking-wider">Connect With Me</p>
              <div className="flex gap-3">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-12 h-12 bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl flex items-center justify-center text-xl text-slate-400 transition-all duration-300 ${social.color} hover:scale-110 hover:border-transparent`}
                    aria-label={social.label}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column - Profile Image */}
          <motion.div
            variants={scaleIn}
            initial="hidden"
            animate="visible"
            className="relative flex items-center justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Main Image Container */}
              <div className="relative w-80 h-80 md:w-96 md:h-96">
                {/* Animated Border */}
                <div className="absolute inset-0 bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-500 rounded-[3rem] animate-spin-slow opacity-75 blur-sm"></div>
                
                {/* Image */}
                <div className="relative w-full h-full p-2">
                  <div className="w-full h-full rounded-[2.8rem] overflow-hidden bg-slate-800 border-4 border-slate-900">
                    <img
                      src={profileImg}
                      alt="Bhavana M"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.parentElement.innerHTML = `
                          <div class="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-violet-600 to-fuchsia-600">
                            <div class="text-8xl mb-4 text-white">📊</div>
                            <p class="text-xl text-white font-semibold">Data Analyst</p>
                          </div>
                        `;
                      }}
                    />
                  </div>
                </div>

                {/* Floating Elements */}
                <motion.div
                  animate={{ y: [0, -20, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-br from-violet-500 to-purple-600 rounded-2xl flex items-center justify-center text-4xl shadow-2xl shadow-violet-500/50 backdrop-blur-sm border border-violet-400/20"
                >
                  📈
                </motion.div>

                <motion.div
                  animate={{ y: [0, 20, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                  className="absolute -bottom-6 -left-6 w-20 h-20 bg-gradient-to-br from-fuchsia-500 to-pink-600 rounded-xl flex items-center justify-center text-3xl shadow-2xl shadow-fuchsia-500/50 backdrop-blur-sm border border-fuchsia-400/20"
                >
                  💡
                </motion.div>

                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute top-1/2 -right-12 w-16 h-16 bg-gradient-to-br from-pink-500 to-rose-600 rounded-full opacity-20 blur-xl"
                ></motion.div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -z-10 top-10 -left-10 w-72 h-72 bg-violet-500/10 rounded-full blur-3xl"></div>
              <div className="absolute -z-10 bottom-10 -right-10 w-72 h-72 bg-fuchsia-500/10 rounded-full blur-3xl"></div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2"
        >
          <p className="text-xs text-slate-500 uppercase tracking-wider">Scroll</p>
          <div className="w-6 h-10 border-2 border-violet-500/50 rounded-full flex justify-center p-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1 h-2 bg-gradient-to-b from-violet-500 to-fuchsia-500 rounded-full"
            ></motion.div>
          </div>
        </motion.div>
      </motion.div>

      {/* Custom CSS for slow spin animation */}
      <style jsx>{`
        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default Hero;