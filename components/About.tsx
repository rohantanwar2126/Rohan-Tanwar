'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Canvas } from '@react-three/fiber'
import { Box, OrbitControls } from '@react-three/drei'
import { 
  Code, 
  Gamepad2, 
  Brain, 
  Dumbbell, 
  BookOpen, 
  Target,
  MapPin,
  GraduationCap,
  Calendar
} from 'lucide-react'

export default function About() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const interests = [
    { icon: Code, title: 'Web Development', description: 'Building modern web applications' },
    { icon: Gamepad2, title: 'Game Development', description: 'Creating interactive gaming experiences' },
    { icon: Brain, title: 'AI & Machine Learning', description: 'Exploring the future of technology' },
    { icon: Dumbbell, title: 'Bodybuilding', description: 'Building strength and discipline' },
    { icon: BookOpen, title: 'Learning Programming', description: 'C, JavaScript, HTML/CSS' },
    { icon: Target, title: 'Building Projects', description: 'Turning ideas into reality' },
  ]

  const personalInfo = [
    { icon: MapPin, label: 'Location', value: 'Haryana, India' },
    { icon: GraduationCap, label: 'Education', value: 'BCA at Lovely Professional University' },
    { icon: Calendar, label: 'Age', value: '18 years old' },
  ]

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
          ABOUT ME
        </h2>
        <div className="w-24 h-1 bg-glow-red mx-auto mb-8"></div>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
          A passionate young developer with a vision to become a Full Stack Developer and AI expert
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Column - 3D Avatar & Personal Info */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-8"
        >
          {/* 3D Avatar */}
          <div className="h-96 bg-cyber-gray rounded-lg overflow-hidden glow-border">
            <Canvas camera={{ position: [0, 0, 5] }}>
              <ambientLight intensity={0.3} />
              <pointLight position={[10, 10, 10]} intensity={0.8} color="#ff1c1c" />
              <Box args={[2, 2, 2]} position={[0, 0, 0]}>
                <meshStandardMaterial 
                  color="#ff1c1c" 
                  wireframe 
                  transparent 
                  opacity={0.8}
                />
              </Box>
              <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={2} />
            </Canvas>
          </div>

          {/* Personal Information */}
          <div className="space-y-4">
            {personalInfo.map((info, index) => (
              <motion.div
                key={info.label}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                className="flex items-center space-x-4 p-4 bg-cyber-gray rounded-lg glow-border"
              >
                <info.icon className="text-glow-red" size={24} />
                <div>
                  <p className="text-sm text-gray-400 font-rajdhani">{info.label}</p>
                  <p className="text-white font-rajdhani font-medium">{info.value}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right Column - Interests & Goals */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="space-y-8"
        >
          {/* Mission Statement */}
          <div className="bg-cyber-gray p-6 rounded-lg glow-border">
            <h3 className="text-2xl font-orbitron font-bold text-glow-red mb-4">
              My Mission
            </h3>
            <p className="text-gray-300 leading-relaxed">
              To become a Full Stack Developer and AI expert while building a strong online presence. 
              I believe in continuous learning and pushing the boundaries of what's possible with technology.
            </p>
          </div>

          {/* Interests Grid */}
          <div>
            <h3 className="text-2xl font-orbitron font-bold text-glow-red mb-6">
              What I'm Passionate About
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {interests.map((interest, index) => (
                <motion.div
                  key={interest.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="p-4 bg-cyber-gray rounded-lg glow-border card-hover"
                >
                  <div className="flex items-start space-x-3">
                    <interest.icon className="text-glow-red mt-1" size={20} />
                    <div>
                      <h4 className="font-rajdhani font-semibold text-white mb-1">
                        {interest.title}
                      </h4>
                      <p className="text-sm text-gray-400">
                        {interest.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Current Focus */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 1.2 }}
            className="bg-gradient-to-r from-cyber-gray to-cyber-dark p-6 rounded-lg glow-border"
          >
            <h3 className="text-xl font-orbitron font-bold text-glow-red mb-3">
              Currently Learning
            </h3>
            <div className="flex flex-wrap gap-2">
              {['C Programming', 'JavaScript', 'HTML/CSS', 'React', 'Node.js', 'AI/ML'].map((skill, index) => (
                <span
                  key={skill}
                  className="px-3 py-1 bg-glow-red bg-opacity-20 text-glow-red rounded-full text-sm font-rajdhani border border-glow-red"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Quote */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 1.4 }}
        className="text-center mt-16"
      >
        <blockquote className="text-2xl font-rajdhani font-medium text-gray-300 italic">
          "The best way to predict the future is to invent it."
        </blockquote>
        <p className="text-glow-red font-orbitron mt-2">- Alan Kay</p>
      </motion.div>
    </div>
  )
} 