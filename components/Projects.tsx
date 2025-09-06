'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ExternalLink, Github, Code, Gamepad2, Globe, Database } from 'lucide-react'

export default function Projects() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const projects = [
    {
      title: 'Personal Portfolio Website',
      description: 'A stunning 3D animated portfolio built with Next.js, React Three Fiber, and GSAP. Features dark cyberpunk theme with red glow effects.',
      category: 'Web Development',
      technologies: ['Next.js', 'React Three Fiber', 'TypeScript', 'TailwindCSS', 'GSAP'],
      image: '/api/placeholder/400/250',
      github: 'https://github.com/rohantanwar/portfolio',
      live: '#',
      icon: Globe,
      featured: true
    },
    {
      title: 'C Programming Projects',
      description: 'Collection of C programming projects including data structures, algorithms, and system programming concepts.',
      category: 'Programming',
      technologies: ['C', 'Data Structures', 'Algorithms', 'System Programming'],
      image: '/api/placeholder/400/250',
      github: 'https://github.com/rohantanwar/c-projects',
      live: null,
      icon: Code,
      featured: true
    },
    {
      title: 'Game Development Concepts',
      description: 'Various game development ideas and prototypes using modern game engines and programming concepts.',
      category: 'Game Development',
      technologies: ['Unity', 'C#', 'Game Design', '3D Modeling'],
      image: '/api/placeholder/400/250',
      github: 'https://github.com/rohantanwar/game-dev',
      live: null,
      icon: Gamepad2,
      featured: false
    },
    {
      title: 'AI Learning Projects',
      description: 'Machine learning and AI projects exploring neural networks, computer vision, and natural language processing.',
      category: 'AI/ML',
      technologies: ['Python', 'TensorFlow', 'OpenCV', 'NLP'],
      image: '/api/placeholder/400/250',
      github: 'https://github.com/rohantanwar/ai-projects',
      live: null,
      icon: Database,
      featured: false
    },
    {
      title: 'Web Application Ideas',
      description: 'Full-stack web application concepts including e-commerce, social platforms, and productivity tools.',
      category: 'Web Development',
      technologies: ['React', 'Node.js', 'MongoDB', 'Express'],
      image: '/api/placeholder/400/250',
      github: 'https://github.com/rohantanwar/web-apps',
      live: null,
      icon: Globe,
      featured: false
    },
    {
      title: 'Fitness Tracking App',
      description: 'A comprehensive fitness tracking application with workout planning, progress monitoring, and nutrition tracking.',
      category: 'Mobile Development',
      technologies: ['React Native', 'Firebase', 'Redux', 'Health APIs'],
      image: '/api/placeholder/400/250',
      github: 'https://github.com/rohantanwar/fitness-app',
      live: null,
      icon: Database,
      featured: false
    }
  ]

  const categories = ['All', 'Web Development', 'Programming', 'Game Development', 'AI/ML', 'Mobile Development']

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 50 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <h2 className="text-5xl md:text-6xl font-orbitron font-bold text-glow-red glow-text mb-4">
          PROJECTS
        </h2>
        <div className="w-24 h-1 bg-glow-red mx-auto mb-8"></div>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
          Showcasing my journey through code, from web applications to game development concepts
        </p>
      </motion.div>

      {/* Featured Projects */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="mb-16"
      >
        <h3 className="text-3xl font-orbitron font-bold text-glow-red mb-8 text-center">
          Featured Projects
        </h3>
        <div className="grid lg:grid-cols-2 gap-8">
          {projects.filter(p => p.featured).map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.2 }}
              whileHover={{ y: -10 }}
              className="bg-cyber-gray rounded-lg overflow-hidden glow-border card-hover"
            >
              <div className="h-48 bg-gradient-to-br from-cyber-dark to-cyber-gray relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-glow-red/20 to-transparent"></div>
                <div className="absolute top-4 left-4">
                  <project.icon className="text-glow-red" size={32} />
                </div>
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 bg-glow-red bg-opacity-20 text-glow-red rounded-full text-xs font-rajdhani border border-glow-red">
                    {project.category}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <h4 className="text-xl font-orbitron font-bold text-white mb-3">
                  {project.title}
                </h4>
                <p className="text-gray-400 mb-4 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 bg-cyber-dark text-gray-300 rounded text-xs font-rajdhani border border-gray-600"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 px-4 py-2 bg-cyber-dark text-gray-300 rounded hover:bg-glow-red hover:text-black transition-all duration-300"
                  >
                    <Github size={16} />
                    Code
                  </motion.a>
                  {project.live && (
                    <motion.a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center gap-2 px-4 py-2 bg-glow-red text-black rounded hover:bg-red-600 transition-all duration-300"
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </motion.a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* All Projects Grid */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        <h3 className="text-3xl font-orbitron font-bold text-glow-red mb-8 text-center">
          All Projects
        </h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="bg-cyber-gray rounded-lg overflow-hidden glow-border card-hover"
            >
              <div className="h-40 bg-gradient-to-br from-cyber-dark to-cyber-gray relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-glow-red/10 to-transparent"></div>
                <div className="absolute top-3 left-3">
                  <project.icon className="text-glow-red" size={24} />
                </div>
                <div className="absolute top-3 right-3">
                  <span className="px-2 py-1 bg-glow-red bg-opacity-20 text-glow-red rounded-full text-xs font-rajdhani border border-glow-red">
                    {project.category}
                  </span>
                </div>
              </div>
              
              <div className="p-4">
                <h4 className="text-lg font-orbitron font-bold text-white mb-2">
                  {project.title}
                </h4>
                <p className="text-gray-400 mb-3 text-sm leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-1 mb-4">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 bg-cyber-dark text-gray-300 rounded text-xs font-rajdhani border border-gray-600"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className="px-2 py-1 bg-cyber-dark text-gray-400 rounded text-xs font-rajdhani border border-gray-600">
                      +{project.technologies.length - 3}
                    </span>
                  )}
                </div>

                <div className="flex gap-2">
                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-1 px-3 py-1 bg-cyber-dark text-gray-300 rounded text-sm hover:bg-glow-red hover:text-black transition-all duration-300"
                  >
                    <Github size={14} />
                    Code
                  </motion.a>
                  {project.live && (
                    <motion.a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center gap-1 px-3 py-1 bg-glow-red text-black rounded text-sm hover:bg-red-600 transition-all duration-300"
                    >
                      <ExternalLink size={14} />
                      Demo
                    </motion.a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Call to Action */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 1.4 }}
        className="text-center mt-16"
      >
        <div className="bg-gradient-to-r from-cyber-gray to-cyber-dark p-8 rounded-lg glow-border">
          <h3 className="text-2xl font-orbitron font-bold text-glow-red mb-4">
            Have a Project in Mind?
          </h3>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            I'm always excited to work on new projects and collaborate with like-minded developers. 
            Let's build something amazing together!
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="cyber-button"
          >
            Let's Connect
          </motion.button>
        </div>
      </motion.div>
    </div>
  )
} 