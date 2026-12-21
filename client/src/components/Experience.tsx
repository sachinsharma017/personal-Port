import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

interface Job {
  company: string;
  location: string;
  role: string;
  duration: string;
  link?: string;
  linkLabel?: string;
  points: string[];
}

const experiences: Job[] = [
  {
    company: 'Orange Designer (Pure Vanya)',
    location: 'Jaipur, Rajasthan',
    role: 'Website Developer',
    duration: 'Sep 2026 - Present',
    link: 'https://purevanya.com',
    linkLabel: 'purevanya.com',
    points: [
      'Built and manage the Pure Vanya D2C e-commerce website (purevanya.com) for handcrafted women’s ethnic wear — including kurta sets, suit sets, sharara sets, co-ord sets, and muslin shirts — using Shopify (OS 2.0 / Minimog theme).',
      'Structured the catalog across 15+ collections (68+ products) with occasion edits (Festive Wear, Wedding Favourites, Bestsellers) and price-tier filters (Under ₹2,000–₹7,500), plus mega-menu navigation, smart search, and product filtering.',
      'Implemented shopping and conversion features including a slide-out cart drawer, quick-view, wishlist, product compare, Influencer Closet, Judge.me reviews, FAQ section, WhatsApp integration, and COD/UPI checkout messaging.',
      'Set up technical SEO and content foundations including meta/Open Graph tags, JSON-LD structured data (Organization, WebSite, SearchAction), gtag/pixel tracking, policy pages, and the Pure Vanya Style Guide blog.'
    ]
  },
  {
    company: 'Angara E-commerce Pvt. Ltd.',
    location: 'Jaipur, Rajasthan',
    role: 'Frontend Developer & SEO Executive',
    duration: 'May 2026 - Aug 2026',
    points: [
      'Developed highly responsive and user-friendly frontend interfaces using JavaScript, HTML5, and React.js, ensuring clean and scalable code for high-traffic e-commerce environments.',
      'Integrated headless CMS (Builder.io) with Next.js, streamlining content management and enabling landing page deployment 40% faster.',
      'Optimized web performance and Core Web Vitals using code splitting and lazy loading, improving scores by 25%.',
      'Executed on-page SEO activities and semantic structure improvements, driving a 15% increase in organic traffic.'
    ]
  },
  {
    company: 'AI and Cloud Computing',
    location: 'Remote',
    role: 'Project-Based Developer',
    duration: 'Aug 2025 - Nov 2025',
    points: [
      'Explored fundamentals of Artificial Intelligence using Python, researching and building workflows for data handling and EDA.',
      'Utilized Cloudinary API to implement cloud-based media storage solutions, analyzing real-world cloud application architectures.'
    ]
  },
  {
    company: 'SkillCraft Technology',
    location: 'Udaipur, Rajasthan',
    role: 'Web Development Intern',
    duration: 'Aug 2024 - Nov 2024',
    points: [
      'Designed, developed, and maintained web applications utilizing HTML5, CSS3, and JavaScript.',
      'Integrated Cloudinary API for optimized asset management and utilized Git/GitHub for collaborative coding and version control.'
    ]
  }
];

export default function Experience() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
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
      id="experience"
      ref={ref}
      className="relative py-20 md:py-32 bg-secondary/10 overflow-hidden"
    >
      <div className="container max-w-5xl">
        {/* Section Header */}
        <motion.div
          className="mb-16 md:mb-24 text-center"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <motion.div variants={itemVariants} className="mb-4">
            <span className="inline-block px-4 py-2 bg-accent/10 text-accent rounded-full text-xs font-semibold tracking-wide">
              Professional Journey
            </span>
          </motion.div>
          <motion.h2 variants={itemVariants} className="text-heading mb-4">
            Work <span className="text-primary">Experience</span>
          </motion.h2>
          <motion.div variants={itemVariants} className="divider-gradient w-16 mx-auto mb-6" />
          <motion.p
            variants={itemVariants}
            className="text-body text-muted-foreground max-w-2xl mx-auto"
          >
            My professional career path, highlighting internships, core development roles, and automation projects.
          </motion.p>
        </motion.div>

        {/* Timeline */}
        <motion.div
          className="relative border-l-2 border-primary/20 ml-4 md:ml-8 pl-6 md:pl-10 space-y-12"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {experiences.map((job, idx) => (
            <motion.div
              key={job.company + idx}
              variants={itemVariants}
              className="relative group bg-white rounded-xl p-6 md:p-8 shadow-soft hover:shadow-soft-lg transition-all duration-300 border border-border/50"
            >
              {/* Timeline dot */}
              <div className="absolute -left-[35px] md:-left-[51px] top-6 w-5 h-5 rounded-full bg-background border-4 border-primary group-hover:scale-125 transition-transform duration-200" />

              {/* Job Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {job.role}
                  </h3>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-accent font-semibold mt-1">
                    <span>{job.company}</span>
                    {job.link && (
                      <a
                        href={job.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-medium text-primary underline underline-offset-2 hover:opacity-80 transition-opacity"
                      >
                        {job.linkLabel || job.link} ↗
                      </a>
                    )}
                  </div>
                </div>
                
                {/* Meta: Duration & Location */}
                <div className="flex flex-wrap gap-3 text-xs text-muted-foreground mt-1 md:mt-0 md:text-right">
                  <span className="flex items-center gap-1">
                    <Calendar size={14} />
                    {job.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin size={14} />
                    {job.location}
                  </span>
                </div>
              </div>

              {/* Responsibilities */}
              <ul className="space-y-2 list-disc list-inside text-sm text-muted-foreground leading-relaxed pl-1">
                {job.points.map((pt, pIdx) => (
                  <li key={pIdx}>{pt}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
