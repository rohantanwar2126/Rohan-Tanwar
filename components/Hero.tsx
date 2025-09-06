'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { Canvas } from '@react-three/fiber'
import { Text3D, OrbitControls } from '@react-three/drei'
import { ChevronDown, Download, Github, Linkedin, Twitter, Instagram } from 'lucide-react'

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const { clientX, clientY } = e
        const { width, height } = containerRef.current.getBoundingClientRect()
        const x = (clientX - width / 2) / width
        const y = (clientY - height / 2) / height

        containerRef.current.style.transform = `perspective(1000px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg)`
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const scrollToAbout = () => {
    const aboutSection = document.getElementById('about')
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="relative w-full h-screen flex items-center justify-center overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-32 h-32 bg-glow-red rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-24 h-24 bg-glow-red rounded-full opacity-30 animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-glow-red rounded-full opacity-25 animate-pulse delay-500"></div>
      </div>

      {/* Main Content */}
      <div ref={containerRef} className="text-center z-10 transition-transform duration-300">
        {/* 3D Name */}
        <div className="h-32 mb-8">
          <Canvas camera={{ position: [0, 0, 5] }}>
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={1} color="#ff1c1c" />
            <Text3D
              font="/fonts/helvetiker_regular.typeface.json"
              size={1}
              height={0.2}
              curveSegments={12}
              bevelEnabled
              bevelThickness={0.02}
              bevelSize={0.02}
              bevelOffset={0}
              bevelSegments={5}
            >
              ROHAN TANWAR
              <meshStandardMaterial color="#ff1c1c" />
            </Text3D>
            <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
          </Canvas>
        </div>

        {/* Typing Animation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mb-6"
        >
          <TypeAnimation
            sequence={[
              'Hi, I\'m Rohan, a Future Full Stack Dev 💻',
              1000,
              'Passionate about Web Development 🚀',
              1000,
              'Game Development Enthusiast 🎮',
              1000,
              'AI & Machine Learning Explorer 🤖',
              1000,
            ]}
            wrapper="h2"
            speed={50}
            repeat={Infinity}
            className="text-2xl md:text-3xl font-rajdhani font-medium text-gray-300"
          />
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto px-4"
        >
          From Haryana, India • BCA Student at Lovely Professional University
          <br />
          Building the future, one line of code at a time
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="cyber-button flex items-center gap-2"
          >
            <Download size={20} />
            Download CV
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToAbout}
            className="cyber-button border-gray-600 text-gray-300 hover:border-glow-red hover:text-glow-red"
          >
            Learn More
          </motion.button>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.8 }}
          className="flex justify-center space-x-6"
        >
          <motion.a
            href="https://github.com/rohantanwar2126"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.2, y: -5 }}
            whileTap={{ scale: 0.9 }}
            className="text-gray-400 hover:text-glow-red transition-colors duration-300"
          >
            <Github size={28} />
          </motion.a>
          <motion.a
            href="https://www.linkedin.com/in/rohan-tanwar-751528318/"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.2, y: -5 }}
            whileTap={{ scale: 0.9 }}
            className="text-gray-400 hover:text-glow-red transition-colors duration-300"
          >
            <Linkedin size={28} />
          </motion.a>
          <motion.a
            href="https://x.com/coderohan100"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.2, y: -5 }}
            whileTap={{ scale: 0.9 }}
            className="text-gray-400 hover:text-glow-red transition-colors duration-300"
          >
            <Twitter size={28} />
          </motion.a>
          <motion.a
            href="https://www.instagram.com/rohan.tanwar15/"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.2, y: -5 }}
            whileTap={{ scale: 0.9 }}
            className="text-gray-400 hover:text-glow-red transition-colors duration-300"
          >
            <Instagram size={28} />
          </motion.a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.button
          onClick={scrollToAbout}
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-glow-red hover:text-white transition-colors duration-300"
        >
          <ChevronDown size={32} />
        </motion.button>
      </motion.div>

      {/* Floating Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute top-1/4 right-1/4 w-2 h-2 bg-glow-red rounded-full opacity-60"
        />
        <motion.div
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute bottom-1/4 left-1/4 w-1 h-1 bg-glow-red rounded-full opacity-40"
        />
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 2.5, repeat: Infinity }}
          className="absolute top-1/2 right-1/3 w-1.5 h-1.5 bg-glow-red rounded-full opacity-50"
        />
      </div>
    </div>
  )
} 