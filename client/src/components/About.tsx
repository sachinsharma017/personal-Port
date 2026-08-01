import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

/**
 * About Section
 * Design: Ethereal Minimalism
 * - Asymmetric layout with text and visual elements
 * - Scroll-triggered animations
 * - Elegant typography and spacing
 */

export default function About() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section
      id="about"
      ref={ref}
      className="relative py-20 md:py-32 bg-background overflow-hidden"
    >
      <div className="container">
        {/* Section Header */}
        <motion.div
          className="mb-16 md:mb-24"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <motion.div variants={itemVariants} className="mb-4">
            <span className="inline-block px-4 py-2 bg-accent/10 text-accent rounded-full text-xs font-semibold tracking-wide">
              About Me
            </span>
          </motion.div>
          <motion.h2 variants={itemVariants} className="text-heading mb-4">
            Where Creativity Meets{' '}
            <span className="text-primary">Technology</span>
          </motion.h2>
          <motion.div variants={itemVariants} className="divider-gradient w-16 mb-6" />
        </motion.div>

        {/* Content Grid */}
        <motion.div
          className="grid md:grid-cols-2 gap-12 md:gap-16 items-center"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Left: Text Content */}
          <motion.div variants={itemVariants} className="space-y-6">
            <p className="text-body text-muted-foreground leading-relaxed">
              A Computer Science & Engineering graduate from the College of Technology and Engineering (CTAE), Udaipur in 2025, specializing in software development, web applications, and backend automation systems.
            </p>

            <p className="text-body text-muted-foreground leading-relaxed">
              Hands-on experience includes completing multiple web development internships, building responsive frontends, and setting up robust Express/Node backends. Key project achievements include engineering an enterprise-grade AI-powered SEO suite and crawler platform.
            </p>

            <p className="text-body text-muted-foreground leading-relaxed">
              Driven by a strong passion for coding, algorithms, and exploring AI and cloud computing concepts. Focus is placed on building efficient automation tools, optimizing software performance, and designing clean database schemas to solve real-world problems.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border">
              <motion.div
                variants={itemVariants}
                className="text-center"
              >
                <div className="text-2xl md:text-3xl font-bold text-primary mb-1">
                  7.16
                </div>
                <p className="text-xs md:text-sm text-muted-foreground">
                  B.Tech OGPA
                </p>
              </motion.div>
              <motion.div
                variants={itemVariants}
                className="text-center"
              >
                <div className="text-2xl md:text-3xl font-bold text-primary mb-1">
                  3+
                </div>
                <p className="text-xs md:text-sm text-muted-foreground">
                  Internships
                </p>
              </motion.div>
              <motion.div
                variants={itemVariants}
                className="text-center"
              >
                <div className="text-2xl md:text-3xl font-bold text-primary mb-1">
                  5+
                </div>
                <p className="text-xs md:text-sm text-muted-foreground">
                  Core Projects
                </p>
              </motion.div>
            </div>
          </motion.div>

          {/* Right: Visual Element */}
          <motion.div
            variants={itemVariants}
            className="relative h-96 md:h-full min-h-96"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/5 to-background rounded-2xl overflow-hidden">
              {/* Decorative elements */}
              <div className="absolute top-10 right-10 w-32 h-32 bg-accent/20 rounded-full blur-3xl" />
              <div className="absolute bottom-20 left-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl" />

              {/* Content */}
              <div className="relative h-full flex flex-col items-center justify-center p-8 text-center">
                <div className="text-6xl mb-4">🎨</div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  Design & Development
                </h3>
                <p className="text-sm text-muted-foreground">
                  Crafting elegant solutions with modern technologies
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
