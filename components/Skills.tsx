'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { 
  Code, 
  Database, 
  Globe, 
  Smartphone, 
  Brain, 
  Gamepad2,
  Cpu,
  Zap,
  Layers,
  Palette
} from 'lucide-react'

export default function Skills() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: Code,
      skills: [
        { name: 'C Programming', level: 85, color: '#ff1c1c' },
        { name: 'JavaScript', level: 75, color: '#ff4444' },
        { name: 'HTML/CSS', level: 80, color: '#ff6666' },
        { name: 'Python', level: 60, color: '#ff8888' },
      ]
    },
    {
      title: 'Web Development',
      icon: Globe,
      skills: [
        { name: 'React', level: 70, color: '#ff1c1c' },
        { name: 'Next.js', level: 65, color: '#ff4444' },
        { name: 'Node.js', level: 60, color: '#ff6666' },
        { name: 'TailwindCSS', level: 75, color: '#ff8888' },
      ]
    },
    {
      title: 'Game Development',
      icon: Gamepad2,
      skills: [
        { name: 'Unity', level: 50, color: '#ff1c1c' },
        { name: 'C#', level: 55, color: '#ff4444' },
        { name: 'Game Design', level: 65, color: '#ff6666' },
        { name: '3D Modeling', level: 40, color: '#ff8888' },
      ]
    },
    {
      title: 'AI & Machine Learning',
      icon: Brain,
      skills: [
        { name: 'TensorFlow', level: 45, color: '#ff1c1c' },
        { name: 'OpenCV', level: 40, color: '#ff4444' },
        { name: 'NLP', level: 35, color: '#ff6666' },
        { name: 'Computer Vision', level: 50, color: '#ff8888' },
      ]
    },
    {
      title: 'Mobile Development',
      icon: Smartphone,
      skills: [
        { name: 'React Native', level: 55, color: '#ff1c1c' },
        { name: 'Flutter', level: 40, color: '#ff4444' },
        { name: 'Mobile UI/UX', level: 60, color: '#ff6666' },
        { name: 'App Development', level: 50, color: '#ff8888' },
      ]
    },
    {
      title: 'Tools & Technologies',
      icon: Cpu,
      skills: [
        { name: 'Git/GitHub', level: 80, color: '#ff1c1c' },
        { name: 'VS Code', level: 85, color: '#ff4444' },
        { name: 'Figma', level: 60, color: '#ff6666' },
        { name: 'Docker', level: 45, color: '#ff8888' },
      ]
    }
  ]

  const learningGoals = [
    { name: 'Full Stack Development', progress: 70, target: 100 },
    { name: 'AI/ML Mastery', progress: 40, target: 100 },
    { name: 'Game Development', progress: 55, target: 100 },
    { name: 'Mobile App Development', progress: 60, target: 100 },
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
          SKILLS
        </h2>
        <div className="w-24 h-1 bg-glow-red mx-auto mb-8"></div>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
          My technical expertise and continuous learning journey in the world of technology
        </p>
      </motion.div>

      {/* Skill Categories Grid */}
      <div className="grid lg:grid-cols-2 gap-8 mb-16">
        {skillCategories.map((category, categoryIndex) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 + categoryIndex * 0.1 }}
            className="bg-cyber-gray rounded-lg p-6 glow-border"
          >
            <div className="flex items-center mb-6">
              <category.icon className="text-glow-red mr-3" size={28} />
              <h3 className="text-2xl font-orbitron font-bold text-white">
                {category.title}
              </h3>
            </div>

            <div className="space-y-4">
              {category.skills.map((skill, skillIndex) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + categoryIndex * 0.1 + skillIndex * 0.1 }}
                  className="space-y-2"
                >
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300 font-rajdhani font-medium">
                      {skill.name}
                    </span>
                    <span className="text-glow-red font-orbitron font-bold">
                      {skill.level}%
                    </span>
                  </div>
                  <div className="skill-bar h-3">
                    <motion.div
                      className="skill-progress"
                      initial={{ width: 0 }}
                      animate={inView ? { width: `${skill.level}%` } : {}}
                      transition={{ duration: 1.5, delay: 0.6 + categoryIndex * 0.1 + skillIndex * 0.1 }}
                      style={{ backgroundColor: skill.color }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Learning Goals */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="mb-16"
      >
        <h3 className="text-3xl font-orbitron font-bold text-glow-red mb-8 text-center">
          Learning Goals & Progress
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          {learningGoals.map((goal, index) => (
            <motion.div
              key={goal.name}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 1 + index * 0.1 }}
              className="bg-cyber-gray rounded-lg p-6 glow-border"
            >
              <div className="flex justify-between items-center mb-4">
                <h4 className="text-lg font-orbitron font-bold text-white">
                  {goal.name}
                </h4>
                <span className="text-glow-red font-orbitron font-bold">
                  {goal.progress}/{goal.target}
                </span>
              </div>
              <div className="skill-bar h-4">
                <motion.div
                  className="skill-progress"
                  initial={{ width: 0 }}
                  animate={inView ? { width: `${(goal.progress / goal.target) * 100}%` } : {}}
                  transition={{ duration: 1.5, delay: 1.2 + index * 0.1 }}
                />
              </div>
              <div className="mt-2 text-sm text-gray-400">
                {goal.target - goal.progress}% remaining to master
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Additional Skills */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 1.4 }}
        className="mb-16"
      >
        <h3 className="text-3xl font-orbitron font-bold text-glow-red mb-8 text-center">
          Additional Skills & Tools
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {[
            'Git', 'VS Code', 'Figma', 'Photoshop', 'ChatGPT', 'Google Sheets',
            'Postman', 'MongoDB', 'Firebase', 'AWS', 'Docker', 'Linux'
          ].map((skill, index) => (
            <motion.div
              key={skill}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 1.6 + index * 0.05 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-cyber-dark rounded-lg p-4 text-center glow-border card-hover"
            >
              <span className="text-gray-300 font-rajdhani font-medium text-sm">
                {skill}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Skills Summary */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 1.8 }}
        className="text-center"
      >
        <div className="bg-gradient-to-r from-cyber-gray to-cyber-dark p-8 rounded-lg glow-border">
          <h3 className="text-2xl font-orbitron font-bold text-glow-red mb-4">
            Always Learning, Always Growing
          </h3>
          <p className="text-gray-300 mb-6 max-w-3xl mx-auto">
            Technology evolves rapidly, and so do I. I'm constantly expanding my skill set 
            and exploring new technologies to stay at the forefront of innovation.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-2 px-4 py-2 bg-glow-red bg-opacity-20 text-glow-red rounded-full border border-glow-red"
            >
              <Zap size={16} />
              <span className="font-rajdhani font-medium">Fast Learner</span>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-2 px-4 py-2 bg-glow-red bg-opacity-20 text-glow-red rounded-full border border-glow-red"
            >
              <Layers size={16} />
              <span className="font-rajdhani font-medium">Full Stack</span>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-2 px-4 py-2 bg-glow-red bg-opacity-20 text-glow-red rounded-full border border-glow-red"
            >
              <Palette size={16} />
              <span className="font-rajdhani font-medium">Creative</span>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  )
} 