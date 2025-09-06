'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useState } from 'react'
import { X, ChevronLeft, ChevronRight, Camera, Dumbbell, Code, Brain } from 'lucide-react'

export default function Gallery() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  const galleryItems = [
    {
      id: 1,
      title: 'Gym Progress',
      category: 'Fitness',
      description: 'My fitness journey and bodybuilding progress',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop',
      icon: Dumbbell
    },
    {
      id: 2,
      title: 'Coding Sessions',
      category: 'Programming',
      description: 'Late night coding sessions and project development',
      image: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=400&h=300&fit=crop',
      icon: Code
    },
    {
      id: 3,
      title: 'AI Learning',
      category: 'Technology',
      description: 'Exploring AI and machine learning concepts',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=300&fit=crop',
      icon: Brain
    },
    {
      id: 4,
      title: 'Workout Routine',
      category: 'Fitness',
      description: 'Daily workout routines and training sessions',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop',
      icon: Dumbbell
    },
    {
      id: 5,
      title: 'Project Development',
      category: 'Programming',
      description: 'Building and testing new project ideas',
      image: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=400&h=300&fit=crop',
      icon: Code
    },
    {
      id: 6,
      title: 'Tech Setup',
      category: 'Technology',
      description: 'My development environment and tech workspace',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=300&fit=crop',
      icon: Brain
    },
    {
      id: 7,
      title: 'Fitness Goals',
      category: 'Fitness',
      description: 'Achieving fitness milestones and personal records',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop',
      icon: Dumbbell
    },
    {
      id: 8,
      title: 'Code Reviews',
      category: 'Programming',
      description: 'Reviewing and improving code quality',
      image: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=400&h=300&fit=crop',
      icon: Code
    },
    {
      id: 9,
      title: 'Learning Sessions',
      category: 'Technology',
      description: 'Continuous learning and skill development',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=300&fit=crop',
      icon: Brain
    }
  ]

  const categories = ['All', 'Fitness', 'Programming', 'Technology']

  const [activeCategory, setActiveCategory] = useState('All')

  const filteredItems = activeCategory === 'All' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeCategory)

  const openModal = (index: number) => {
    setSelectedImage(index)
  }

  const closeModal = () => {
    setSelectedImage(null)
  }

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % filteredItems.length)
    }
  }

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === 0 ? filteredItems.length - 1 : selectedImage - 1)
    }
  }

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
          GALLERY
        </h2>
        <div className="w-24 h-1 bg-glow-red mx-auto mb-8"></div>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
          A visual journey through my fitness progress, coding sessions, and learning adventures
        </p>
      </motion.div>

      {/* Category Filter */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="flex flex-wrap justify-center gap-4 mb-12"
      >
        {categories.map((category) => (
          <motion.button
            key={category}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveCategory(category)}
            className={`px-6 py-3 rounded-full font-rajdhani font-medium transition-all duration-300 ${
              activeCategory === category
                ? 'bg-glow-red text-black'
                : 'bg-cyber-gray text-gray-300 hover:bg-cyber-dark border border-gray-600'
            }`}
          >
            {category}
          </motion.button>
        ))}
      </motion.div>

      {/* Gallery Grid */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16"
      >
        {filteredItems.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
            whileHover={{ scale: 1.05, y: -10 }}
            className="group relative overflow-hidden rounded-lg glow-border cursor-pointer"
            onClick={() => openModal(index)}
          >
            {/* Image */}
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="flex items-center gap-2 mb-2">
                  <item.icon className="text-glow-red" size={20} />
                  <span className="text-glow-red text-sm font-rajdhani font-medium">
                    {item.category}
                  </span>
                </div>
                <h3 className="text-white font-orbitron font-bold text-lg mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-300 text-sm">
                  {item.description}
                </p>
              </div>
            </div>

            {/* Camera Icon */}
            <div className="absolute top-4 right-4 bg-black/50 rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <Camera className="text-glow-red" size={20} />
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Gallery Stats */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 1.2 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16"
      >
        {[
          { label: 'Fitness Photos', count: '50+', icon: Dumbbell },
          { label: 'Coding Sessions', count: '100+', icon: Code },
          { label: 'Learning Moments', count: '200+', icon: Brain }
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 1.4 + index * 0.1 }}
            className="bg-cyber-gray rounded-lg p-6 text-center glow-border"
          >
            <stat.icon className="text-glow-red mx-auto mb-4" size={32} />
            <h3 className="text-2xl font-orbitron font-bold text-white mb-2">
              {stat.count}
            </h3>
            <p className="text-gray-400 font-rajdhani">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </motion.div>

      {/* Call to Action */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 1.6 }}
        className="text-center"
      >
        <div className="bg-gradient-to-r from-cyber-gray to-cyber-dark p-8 rounded-lg glow-border">
          <h3 className="text-2xl font-orbitron font-bold text-glow-red mb-4">
            More Than Just Code
          </h3>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            My journey isn't just about programming. It's about building a balanced life 
            with fitness, learning, and continuous growth in all areas.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="cyber-button"
          >
            Follow My Journey
          </motion.button>
        </div>
      </motion.div>

      {/* Modal */}
      {selectedImage !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={closeModal}
        >
          <div className="relative max-w-4xl max-h-full">
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 z-10 text-white hover:text-glow-red transition-colors duration-300"
            >
              <X size={32} />
            </button>
            
            <div className="relative">
              <img
                src={filteredItems[selectedImage].image}
                alt={filteredItems[selectedImage].title}
                className="max-w-full max-h-[80vh] object-contain rounded-lg"
                onClick={(e) => e.stopPropagation()}
              />
              
              <button
                onClick={(e) => { e.stopPropagation(); prevImage(); }}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white hover:text-glow-red transition-colors duration-300"
              >
                <ChevronLeft size={32} />
              </button>
              
              <button
                onClick={(e) => { e.stopPropagation(); nextImage(); }}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white hover:text-glow-red transition-colors duration-300"
              >
                <ChevronRight size={32} />
              </button>
            </div>

            <div className="mt-4 text-center">
              <h3 className="text-white font-orbitron font-bold text-xl mb-2">
                {filteredItems[selectedImage].title}
              </h3>
              <p className="text-gray-300">
                {filteredItems[selectedImage].description}
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  )
} 