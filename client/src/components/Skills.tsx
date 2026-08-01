import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

/**
 * Skills Section
 * Design: Ethereal Minimalism
 * - Grid layout with skill cards
 * - Hover animations and depth effects
 * - Organized by categories
 */

interface SkillCategory {
  title: string;
  skills: string[];
}

const skillCategories: SkillCategory[] = [
  {
    title: 'Programming Languages',
    skills: ['Java', 'Python', 'C/C++', 'SQL', 'JavaScript', 'TypeScript'],
  },
  {
    title: 'Web Development',
    skills: ['React.js', 'Node.js', 'Express.js', 'Next.js', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    title: 'Core CS Subjects',
    skills: ['Data Structures & Algorithms (DSA)', 'OOPs', 'DBMS', 'Operating Systems (OS)'],
  },
  {
    title: 'Tools & Cloud Platforms',
    skills: ['Git & GitHub', 'Cloudinary API', 'Playwright', 'Crawlee', 'Cloud Computing', 'Basic AI Concepts'],
  },
];

export default function Skills() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section
      id="skills"
      ref={ref}
      className="relative py-20 md:py-32 bg-secondary/30 overflow-hidden"
    >
      <div className="container">
        {/* Section Header */}
        <motion.div
          className="mb-16 md:mb-24 text-center"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <motion.div variants={itemVariants} className="mb-4">
            <span className="inline-block px-4 py-2 bg-accent/10 text-accent rounded-full text-xs font-semibold tracking-wide">
              Skills & Expertise
            </span>
          </motion.div>
          <motion.h2 variants={itemVariants} className="text-heading mb-4">
            Technologies I Work With
          </motion.h2>
          <motion.div variants={itemVariants} className="divider-gradient w-16 mx-auto mb-6" />
          <motion.p
            variants={itemVariants}
            className="text-body text-muted-foreground max-w-2xl mx-auto"
          >
            A comprehensive toolkit of modern technologies and design practices
          </motion.p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          className="grid md:grid-cols-2 gap-8 md:gap-12"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {skillCategories.map((category) => (
            <motion.div
              key={category.title}
              variants={itemVariants}
              className="bg-white rounded-xl p-6 md:p-8 shadow-soft hover:shadow-soft-lg transition-all duration-300"
            >
              <h3 className="text-subheading text-foreground mb-6 font-semibold">
                {category.title}
              </h3>

              {/* Skills Tags */}
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <motion.span
                    key={skill}
                    className="px-4 py-2 bg-gradient-to-r from-primary/10 to-accent/10 text-primary rounded-full text-sm font-medium border border-primary/20 hover:border-primary/50 transition-all duration-200"
                    whileHover={{
                      scale: 1.05,
                      backgroundColor: 'rgba(79, 70, 229, 0.15)',
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Info */}
        <motion.div
          className="mt-16 md:mt-24 text-center"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <motion.p
            variants={itemVariants}
            className="text-body text-muted-foreground mb-6"
          >
            Always learning and exploring new technologies to stay at the forefront of web development and design.
          </motion.p>
          <motion.a
            href="#contact"
            variants={itemVariants}
            className="inline-block px-8 py-3 bg-primary text-white rounded-lg font-semibold transition-all duration-200 hover:shadow-soft-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Let's Collaborate
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
