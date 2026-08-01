import React, { Suspense } from 'react';
import { motion } from 'framer-motion';
import OrbitingOrbs from './OrbitingOrbs';

/**
 * Hero Section
 * Design: Ethereal Minimalism
 * - Large 3D canvas with floating orbs
 * - Compelling headline and CTA
 * - Scroll indicator animation
 */

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      }
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-background via-background to-secondary/20">
      {/* 3D Canvas Background */}
      <div className="absolute inset-0 w-full h-full">
        <Suspense fallback={<div className="w-full h-full bg-background" />}>
          <OrbitingOrbs />
        </Suspense>
      </div>

      {/* Content Overlay */}
      <motion.div
        className="relative z-10 container flex flex-col items-center justify-center text-center px-4 md:px-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Subtitle */}
        <motion.div
          variants={itemVariants}
          className="mb-4 md:mb-6"
        >
          <span className="inline-block px-4 py-2 bg-accent/10 text-accent rounded-full text-xs md:text-sm font-semibold tracking-wide">
            Welcome to My Digital Space
          </span>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          variants={itemVariants}
          className="text-display mb-4 md:mb-6 max-w-4xl"
        >
          Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-primary">Sachin Sharma</span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          variants={itemVariants}
          className="text-body max-w-2xl mb-8 md:mb-12 text-muted-foreground"
        >
          A Computer Science & Engineering graduate and Software Developer specializing in building scalable web applications, automation scrapers, and intelligent AI tools.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 md:gap-6"
        >
          <motion.a
            href="#projects"
            className="px-8 py-3 md:py-4 bg-primary text-white rounded-lg font-semibold text-base transition-all duration-200 hover:shadow-soft-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Explore My Work
          </motion.a>
          <motion.a
            href="#contact"
            className="px-8 py-3 md:py-4 border-2 border-primary text-primary rounded-lg font-semibold text-base transition-all duration-200 hover:bg-primary/5"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Get in Touch
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs text-muted-foreground font-medium">Scroll to explore</span>
          <svg
            className="w-5 h-5 text-primary"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </motion.div>
    </section>
  );
}
