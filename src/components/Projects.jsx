import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaExternalLinkAlt, FaGithub, FaRocket, FaDatabase, FaLightbulb, FaCode } from 'react-icons/fa';

const Projects = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const projectsData = [
    {
      title: 'Smart Grid Monitoring System',
      description:
        'Developed an end-to-end data analytics pipeline to process and analyze smart grid datasets for monitoring energy usage and sensor health. Implemented data preprocessing, cleaning, and transformation techniques to ensure high data quality and support real-time decision-making.',
      tags: ['Data Engineering', 'ETL', 'Analytics'],
      technologies: ['Python', 'Pandas', 'AWS S3', 'AWS Glue', 'SQL'],
      gradient: 'from-violet-600 to-purple-600',
      iconGradient: 'from-violet-500 to-purple-500',
      icon: '⚡',
      accentColor: 'violet',
      category: 'Data Engineering',
    },
    {
      title: 'ReadNest – Intelligent eBook Platform',
      description:
        'Designed and developed a web and Android-based eBook platform with personalized book recommendations using cosine similarity. Implemented multilingual search, EPUB reading, offline access, and real-time reading progress tracking to enhance user engagement.',
      tags: ['Machine Learning', 'Web Application', 'Recommendation System'],
      technologies: [
        'Python',
        'Cosine Similarity',
        'Google Books API',
        'Open Library API',
        'JavaScript',
      ],
      gradient: 'from-fuchsia-600 to-pink-600',
      iconGradient: 'from-fuchsia-500 to-pink-500',
      icon: '📚',
      accentColor: 'fuchsia',
      category: 'Machine Learning',
    },
    {
      title: 'Number Conversion System',
      description:
        'Built an interactive number conversion tool supporting Binary, Decimal, Octal, and Hexadecimal formats. Focused on efficient algorithm design, input validation, and user-friendly UI for accurate real-time conversions.',
      tags: ['Algorithms', 'Problem Solving', 'Web Development'],
      technologies: ['JavaScript', 'HTML', 'CSS'],
      gradient: 'from-cyan-600 to-blue-600',
      iconGradient: 'from-cyan-500 to-blue-500',
      icon: '🔢',
      accentColor: 'cyan',
      category: 'Web Development',
    }
  ];

  return (
    <section id="projects" className="py-32 relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      
      {/* Gradient Orbs */}
      <div className="absolute top-40 left-1/4 w-96 h-96 bg-gradient-to-r from-violet-600/10 to-purple-600/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-40 right-1/4 w-96 h-96 bg-gradient-to-r from-fuchsia-600/10 to-pink-600/10 rounded-full blur-3xl"></div>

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
            Featured Work
          </motion.div>
          
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="text-white">My </span>
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Showcasing real-world solutions in data engineering, machine learning, and web development
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {projectsData.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              className="group relative"
            >
              {/* Animated gradient border */}
              <div className={`absolute -inset-0.5 bg-gradient-to-r ${project.gradient} rounded-3xl blur-lg opacity-20 group-hover:opacity-40 transition duration-500`}></div>

              {/* Card */}
              <div className="relative bg-slate-900 rounded-3xl border border-slate-800 hover:border-slate-700 transition-all duration-500 overflow-hidden h-full flex flex-col">
                
                {/* Project Header/Banner */}
                <div className={`relative h-56 bg-gradient-to-br ${project.gradient} overflow-hidden`}>
                  {/* Overlay Pattern */}
                  <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMC41IiBvcGFjaXR5PSIwLjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-20"></div>
                  
                  {/* Dark overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent"></div>

                  {/* Category Badge */}
                  <div className="absolute top-6 left-6">
                    <span className="px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl text-white text-sm font-semibold shadow-lg">
                      {project.category}
                    </span>
                  </div>

                  {/* Icon */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="absolute bottom-6 left-6"
                  >
                    <div className="relative">
                      <div className="absolute inset-0 bg-white/30 rounded-2xl blur-md"></div>
                      <div className="relative w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl border border-white/30 flex items-center justify-center text-4xl shadow-xl">
                        {project.icon}
                      </div>
                    </div>
                  </motion.div>

                  {/* Tags */}
                  <div className="absolute bottom-6 right-6 flex flex-wrap gap-2 justify-end max-w-xs">
                    {project.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-white/10 backdrop-blur-md border border-white/20 rounded-lg text-white text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Content */}
                <div className="p-8 flex-1 flex flex-col">
                  {/* Title */}
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:bg-gradient-to-r group-hover:from-violet-400 group-hover:to-fuchsia-400 group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-400 leading-relaxed mb-6 flex-1">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="mb-6">
                    <div className="flex items-center gap-2 mb-3">
                      <FaCode className={`text-${project.accentColor}-400 text-sm`} />
                      <span className="text-xs uppercase tracking-wider text-slate-500 font-semibold">Technologies</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, idx) => (
                        <motion.span
                          key={idx}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={inView ? { opacity: 1, scale: 1 } : {}}
                          transition={{ duration: 0.3, delay: 0.4 + index * 0.1 + idx * 0.05 }}
                          whileHover={{ scale: 1.1, y: -2 }}
                          className={`px-3 py-1.5 bg-slate-800/60 border border-slate-700 rounded-lg text-slate-300 text-sm hover:border-${project.accentColor}-500/50 hover:bg-slate-800 hover:text-white transition-all duration-200 cursor-default`}
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    {project.liveDemo && (
                      <a
                        href={project.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex-1 px-6 py-3 bg-gradient-to-r ${project.gradient} rounded-xl font-semibold text-white text-center hover:shadow-2xl hover:shadow-${project.accentColor}-500/50 transition-all duration-300 flex items-center justify-center gap-2 group/btn`}
                      >
                        <FaExternalLinkAlt className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                        Live Demo
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${
                          project.liveDemo ? 'px-6' : 'flex-1 px-6'
                        } py-3 bg-slate-800/60 border border-slate-700 rounded-xl font-semibold text-white text-center hover:border-${project.accentColor}-500/50 hover:bg-slate-800 transition-all duration-300 flex items-center justify-center gap-2 group/btn`}
                      >
                        <FaGithub className="group-hover/btn:rotate-12 transition-transform" />
                        {project.liveDemo ? '' : 'View Code'}
                      </a>
                    )}
                  </div>
                </div>

                {/* Bottom Accent */}
                <div className={`h-1 bg-gradient-to-r ${project.gradient}`}></div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-16"
        >
          <div className="inline-flex flex-col items-center gap-4 p-8 bg-gradient-to-r from-violet-500/5 via-fuchsia-500/5 to-pink-500/5 border border-violet-500/20 rounded-3xl backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <FaLightbulb className="text-3xl text-violet-400" />
              <div className="text-left">
                <h4 className="text-xl font-bold text-white mb-1">Have a Project in Mind?</h4>
                <p className="text-slate-400">Let's collaborate and build something amazing together</p>
              </div>
            </div>
            <a
              href="#contact"
              className="px-8 py-4 bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-xl font-semibold text-white hover:shadow-2xl hover:shadow-violet-500/50 transition-all duration-300 flex items-center gap-2 group"
            >
              Get In Touch
              <svg 
                className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;