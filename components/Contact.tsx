'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useState } from 'react'
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  Github, 
  Linkedin, 
  Twitter, 
  Instagram,
  MessageSquare,
  CheckCircle,
  AlertCircle
} from 'lucide-react'

export default function Contact() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'coderohan100@gmail.com',
      link: 'mailto:coderohan100@gmail.com'
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+91 92536 18704',
      link: 'tel:+919253618704'
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Haryana, India',
      link: null
    }
  ]

  const socialLinks = [
    {
      name: 'GitHub',
      icon: Github,
      url: 'https://github.com/rohantanwar2126',
      color: 'hover:text-gray-400'
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      url: 'https://www.linkedin.com/in/rohan-tanwar-751528318/',
      color: 'hover:text-blue-400'
    },
    {
      name: 'Twitter',
      icon: Twitter,
      url: 'https://x.com/coderohan100',
      color: 'hover:text-blue-400'
    },
    {
      name: 'Instagram',
      icon: Instagram,
      url: 'https://www.instagram.com/rohan.tanwar15/',
      color: 'hover:text-pink-400'
    }
  ]

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setFormStatus('sending')

    // Simulate form submission
    setTimeout(() => {
      setFormStatus('success')
      setFormData({ name: '', email: '', subject: '', message: '' })
      
      setTimeout(() => {
        setFormStatus('idle')
      }, 3000)
    }, 2000)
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
          CONTACT
        </h2>
        <div className="w-24 h-1 bg-glow-red mx-auto mb-8"></div>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
          Let's connect and build something amazing together. I'm always open to new opportunities and collaborations.
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Contact Information */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-8"
        >
          <div>
            <h3 className="text-3xl font-orbitron font-bold text-glow-red mb-6">
              Get In Touch
            </h3>
            <p className="text-gray-300 leading-relaxed mb-8">
              Whether you have a project in mind, want to collaborate, or just want to say hello, 
              I'd love to hear from you. Let's discuss how we can work together to bring your ideas to life.
            </p>
          </div>

          {/* Contact Details */}
          <div className="space-y-6">
            {contactInfo.map((info, index) => (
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
                  {info.link ? (
                    <a
                      href={info.link}
                      className="text-white font-rajdhani font-medium hover:text-glow-red transition-colors duration-300"
                    >
                      {info.value}
                    </a>
                  ) : (
                    <p className="text-white font-rajdhani font-medium">{info.value}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-xl font-orbitron font-bold text-white mb-4">
              Follow Me
            </h4>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                  whileHover={{ scale: 1.2, y: -5 }}
                  whileTap={{ scale: 0.9 }}
                  className={`text-gray-400 transition-colors duration-300 ${social.color}`}
                >
                  <social.icon size={28} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Availability Status */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 1.2 }}
            className="bg-gradient-to-r from-cyber-gray to-cyber-dark p-6 rounded-lg glow-border"
          >
            <h4 className="text-lg font-orbitron font-bold text-glow-red mb-3">
              Current Status
            </h4>
            <div className="flex items-center space-x-2 mb-2">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-green-400 font-rajdhani font-medium">Available for new projects</span>
            </div>
            <p className="text-gray-400 text-sm">
              I'm currently accepting new opportunities and collaborations. 
              Let's discuss your project!
            </p>
          </motion.div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="bg-cyber-gray rounded-lg p-8 glow-border"
        >
          <h3 className="text-2xl font-orbitron font-bold text-glow-red mb-6">
            Send Message
          </h3>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-gray-300 font-rajdhani font-medium mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-cyber-dark border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-glow-red focus:outline-none transition-colors duration-300"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-gray-300 font-rajdhani font-medium mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-cyber-dark border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-glow-red focus:outline-none transition-colors duration-300"
                  placeholder="your.email@example.com"
                />
              </div>
            </div>

            <div>
              <label htmlFor="subject" className="block text-gray-300 font-rajdhani font-medium mb-2">
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 bg-cyber-dark border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-glow-red focus:outline-none transition-colors duration-300"
                placeholder="What's this about?"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-gray-300 font-rajdhani font-medium mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                required
                rows={6}
                className="w-full px-4 py-3 bg-cyber-dark border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-glow-red focus:outline-none transition-colors duration-300 resize-none"
                placeholder="Tell me about your project or idea..."
              />
            </div>

            <motion.button
              type="submit"
              disabled={formStatus === 'sending'}
              whileHover={formStatus === 'idle' ? { scale: 1.05 } : {}}
              whileTap={formStatus === 'idle' ? { scale: 0.95 } : {}}
              className={`w-full cyber-button flex items-center justify-center gap-2 ${
                formStatus === 'sending' ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              {formStatus === 'sending' && (
                <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
              )}
              {formStatus === 'success' && <CheckCircle size={20} />}
              {formStatus === 'error' && <AlertCircle size={20} />}
              {formStatus === 'idle' && <Send size={20} />}
              {formStatus === 'sending' && 'Sending...'}
              {formStatus === 'success' && 'Message Sent!'}
              {formStatus === 'error' && 'Error! Try Again'}
              {formStatus === 'idle' && 'Send Message'}
            </motion.button>
          </form>

          {/* Form Status Message */}
          {formStatus === 'success' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 p-4 bg-green-500 bg-opacity-20 border border-green-500 rounded-lg"
            >
              <p className="text-green-400 text-center">
                Thank you! Your message has been sent successfully. I'll get back to you soon.
              </p>
            </motion.div>
          )}

          {formStatus === 'error' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 p-4 bg-red-500 bg-opacity-20 border border-red-500 rounded-lg"
            >
              <p className="text-red-400 text-center">
                Oops! Something went wrong. Please try again or contact me directly via email.
              </p>
            </motion.div>
          )}
        </motion.div>
      </div>

      {/* Call to Action */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 1.4 }}
        className="text-center mt-16"
      >
        <div className="bg-gradient-to-r from-cyber-gray to-cyber-dark p-8 rounded-lg glow-border">
          <h3 className="text-2xl font-orbitron font-bold text-glow-red mb-4">
            Ready to Start a Project?
          </h3>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            I'm excited to hear about your ideas and help bring them to life. 
            Let's create something amazing together!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
                         <motion.a
               href="mailto:coderohan100@gmail.com"
               whileHover={{ scale: 1.05 }}
               whileTap={{ scale: 0.95 }}
               className="cyber-button"
             >
               <Mail size={20} />
               Send Email
             </motion.a>
             <motion.a
               href="https://www.linkedin.com/in/rohan-tanwar-751528318/"
               target="_blank"
               rel="noopener noreferrer"
               whileHover={{ scale: 1.05 }}
               whileTap={{ scale: 0.95 }}
               className="cyber-button border-gray-600 text-gray-300 hover:border-glow-red hover:text-glow-red"
             >
               <Linkedin size={20} />
               Connect on LinkedIn
             </motion.a>
          </div>
        </div>
      </motion.div>
    </div>
  )
} 