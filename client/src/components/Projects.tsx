import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ExternalLink, Github } from 'lucide-react';

/**
 * Projects Section
 * Design: Ethereal Minimalism
 * - Project cards with hover effects and depth
 * - Links to live projects and GitHub repositories
 * - Responsive grid layout
 */

interface Project {
  title: string;
  description: string;
  features?: string[];
  challenges?: string[];
  tags: string[];
  link?: string;
  github?: string;
  color: string;
  image?: string;
  images?: string[];
  video?: string;
}

const projects: Project[] = [
  {
    title: 'WorkFlow Pro: Task & Performance Management App',
    description:
      'WorkFlow Pro helps a business owner assign tasks with deadlines, track them live, and verify completed work with GPS and a photo. Employees get their own login and see only their tasks. The owner can approve requests, hand tasks over between employees, assign tasks by voice in Hindi or English, and get AI-written performance reviews.',
    features: [
      'Owner and Employee logins, with accounts created by the owner',
      'Multi-person task assignment and deadline-based timers',
      'GPS and photo proof, with overdue and escalation tracking',
      'Approval flow for Not Done requests and task hand-overs',
      'Real-time sync across phones',
      'Voice command with AI task filling',
      'AI performance report with CSV export',
      'Installable on the phone home screen (PWA)',
    ],
    challenges: [
      'Keeping employees from changing task data directly, using Row Level Security and checked database functions.',
      'Letting the owner create employee logins safely without opening public signup.',
      'Keeping the AI key off the browser by calling the model through a server function.',
    ],
    tags: [
      'HTML',
      'CSS',
      'JavaScript',
      'Tailwind CSS',
      'Supabase',
      'PostgreSQL',
      'Groq (Llama 3.3 70B)',
      'Edge Functions (Deno)',
      'Web Speech API',
      'PWA',
      'Netlify',
    ],
    github: 'https://github.com/sachinsharma017',
    color: 'from-violet-600 to-indigo-600',
    image: '/workflow_dashboard.jpg',
    images: [
      '/workflow_dashboard.jpg',
      '/workflow_ai_report.jpg',
      '/workflow_approvals.png',
      '/workflow_team.png',
    ],
  },
  {
    title: 'InstaPlus - Instagram Analytics Dashboard',
    description:
      'A full-stack Instagram analytics dashboard that extracts real metrics from public posts and reels via URL scraping, supporting bulk extraction of up to 100 URLs, competitor comparisons, AI content ideas, and exportable reports.',
    features: [
      'URL & Bulk Extractor: Extract Likes, Views, Comments, Shares, Saves, and ER% for up to 100 Instagram Post/Reel URLs at once',
      'Hybrid Scraping Pipeline: Instagram public embed/GraphQL endpoints backed by Playwright, Puppeteer, and Cheerio',
      'Analytics & Competitors: Interactive Recharts visualizations, content/audience insights, and head-to-head competitor comparison',
      'AI Strategy & Exports: Groq LLM (llama-3.1-8b-instant) content ideas & assistant chat, dark mode UI, and Excel/PDF exports',
    ],
    tags: [
      'React.js',
      'Vite',
      'Tailwind CSS',
      'Recharts',
      'Node.js',
      'Express.js',
      'Playwright',
      'Puppeteer',
      'Cheerio',
      'Groq AI',
      'jsPDF',
      'xlsx',
    ],
    github: 'https://github.com/sachinsharma017',
    color: 'from-pink-600 to-purple-600',
    video: '/instaplus_demo.mp4',
  },
  {
    title: 'ApexSEO - Free Semrush Alternative SEO Suite',
    description: 'A 100% free, full-featured Semrush alternative SEO suite offering Domain Overview, Keyword Magic Tool, Keyword Gap Analysis, Real-time Technical Site Auditor, Backlink Analytics, SERP Rank Tracker, PPC Ad Research, Local SEO & Branded PDF Report Generator.',
    features: [
      'Live Google API Integration: Direct connection with Google Autocomplete API for real-time search volume & query suggestions',
      'Multi-Domain Keyword & Backlink Gap: Side-by-side overlap matrices (Shared, Missing, Weak & Untapped keywords)',
      'Real-time Technical Site Crawler: Automated crawler inspecting page HTML tags, 404 broken links, Core Web Vitals & speed',
      'Interactive 3D Glassmorphic UI: High-performance 3D perspective tilt animations, Chart.js visualizations, and white-label PDF export'
    ],
    tags: ['React.js', 'Vite', 'Chart.js', 'Google APIs', 'TailwindCSS', 'JavaScript', 'SEO Engine'],
    link: 'http://127.0.0.1:3001/',
    github: 'https://github.com/sachinsharma017',
    color: 'from-purple-600 to-indigo-600',
    image: '/semrush_plus.png',
  },
  {
    title: 'AI-Powered SEO Suite & Tools Platform',
    description: 'An all-in-one SEO platform containing a technical SEO Audit Tool, a Screaming Frog alternative SEO Spider, and an AI-powered Blog Writer and Content Optimizer.',
    features: [
      'Dual Engine Scraper: Cheerio for static parsing & Playwright for JS-heavy SPAs',
      'AI Blog Generator & Optimizer: Automatically writes and evaluates content quality',
      'Stealth Crawling: Utilizes puppeteer stealth plugin to bypass anti-bot filters',
      'Memory Safe Scaling: Disk checkpointing and V8 GC to scale up to 27K+ URLs'
    ],
    tags: ['Node.js', 'Express.js', 'Playwright', 'Crawlee', 'Puppeteer Stealth', 'JavaScript'],
    link: '#',
    github: 'https://github.com/sachinsharma017',
    color: 'from-indigo-500 to-blue-500',
    image: '/seo_spider.png',
    video: '/seo_spider_demo.mp4',
    images: ['/seo_spider.png', '/blog_optimize.png', '/blog_generate.png', '/blog_analyze.png'],
  },
  {
    title: 'College Event Management Application',
    description: 'A three-tier web application built to streamline academic event registration, management, and tracking with roles for Admins, Users, and Organizers.',
    features: [
      '3-Tier Architecture: Presentation Layer, Business Logic, and Database Layer',
      'System UML Diagrams: Developed Use Case, Class, and Sequence diagrams',
      'ER & Data Flow Design: Modeled clean tables and relations for event flow',
      'User Capabilities: Separate panels for Admin controls, Organizers, and Users'
    ],
    tags: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'MongoDB', 'UML Design'],
    link: '#',
    github: 'https://github.com/sachinsharma017',
    color: 'from-purple-500 to-pink-500',
  },
];

export default function Projects() {
  const [activeIndices, setActiveIndices] = React.useState<Record<string, number>>({});
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section
      id="projects"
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
              Featured Work
            </span>
          </motion.div>
          <motion.h2 variants={itemVariants} className="text-heading mb-4">
            Projects That Make an{' '}
            <span className="text-primary">Impact</span>
          </motion.h2>
          <motion.div variants={itemVariants} className="divider-gradient w-16 mb-6" />
          <motion.p
            variants={itemVariants}
            className="text-body text-muted-foreground max-w-2xl"
          >
            A selection of recent projects showcasing my expertise in design, development, and problem-solving.
          </motion.p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          className="grid md:grid-cols-2 gap-6 md:gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {projects.map((project) => {
            const mediaItems = [
              ...(project.video ? [project.video] : []),
              ...(project.images || []),
            ];
            const activeIdx = activeIndices[project.title] || 0;
            const activeSrc = mediaItems[activeIdx];
            const isActiveVideo = Boolean(activeSrc && /\.(mp4|webm|ogg)$/i.test(activeSrc));

            return (
            <motion.div
              key={project.title}
              variants={itemVariants}
              className="group relative bg-white rounded-xl overflow-hidden shadow-soft hover:shadow-soft-lg transition-all duration-300 flex flex-col h-full"
              whileHover={{ y: -8 }}
            >
              {/* Project Media Header / Carousel (Video + Images) */}
              {mediaItems.length > 0 ? (
                <div className="relative z-10 aspect-video w-full overflow-hidden bg-muted border-b border-border/40 group/carousel">
                  {isActiveVideo ? (
                    <>
                      <video
                        key={activeSrc}
                        src={activeSrc}
                        poster={project.image}
                        controls
                        muted
                        playsInline
                        preload="metadata"
                        className="h-full w-full object-contain bg-black"
                      />
                      <span className="pointer-events-none absolute top-2 left-2 px-2.5 py-0.5 rounded-full bg-black/65 text-white text-[10px] font-semibold tracking-wide">
                        Demo Video
                      </span>
                    </>
                  ) : (
                    <img
                      src={activeSrc}
                      alt={project.title}
                      className="h-full w-full object-cover object-center transition-transform duration-300"
                    />
                  )}
                  {mediaItems.length > 1 && (
                    <>
                      {/* Left Button */}
                      <button
                        type="button"
                        aria-label="Previous slide"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setActiveIndices((prev) => {
                            const curr = prev[project.title] || 0;
                            const nextIdx = (curr - 1 + mediaItems.length) % mediaItems.length;
                            return { ...prev, [project.title]: nextIdx };
                          });
                        }}
                        className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center transition-all opacity-80 md:opacity-0 md:group-hover/carousel:opacity-100 cursor-pointer select-none z-20"
                      >
                        ‹
                      </button>
                      {/* Right Button */}
                      <button
                        type="button"
                        aria-label="Next slide"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setActiveIndices((prev) => {
                            const curr = prev[project.title] || 0;
                            const nextIdx = (curr + 1) % mediaItems.length;
                            return { ...prev, [project.title]: nextIdx };
                          });
                        }}
                        className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center transition-all opacity-80 md:opacity-0 md:group-hover/carousel:opacity-100 cursor-pointer select-none z-20"
                      >
                        ›
                      </button>
                      {/* Dot Indicators (top on video so controls remain unobstructed) */}
                      <div
                        className={`absolute left-1/2 -translate-x-1/2 flex gap-1.5 z-20 bg-black/45 px-2 py-1 rounded-full ${
                          isActiveVideo ? 'top-2' : 'bottom-2'
                        }`}
                      >
                        {mediaItems.map((item, dotIdx) => {
                          const isDotVideo = /\.(mp4|webm|ogg)$/i.test(item);
                          return (
                            <button
                              key={item + dotIdx}
                              type="button"
                              aria-label={isDotVideo ? 'Show demo video' : `Show image ${dotIdx + 1}`}
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                setActiveIndices((prev) => ({ ...prev, [project.title]: dotIdx }));
                              }}
                              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                                isDotVideo ? 'w-3' : 'w-1.5'
                              } ${
                                activeIdx === dotIdx
                                  ? 'bg-white scale-125'
                                  : 'bg-white/45 hover:bg-white/75'
                              }`}
                            />
                          );
                        })}
                      </div>
                    </>
                  )}
                </div>
              ) : project.image ? (
                <div className="relative z-10 aspect-video w-full overflow-hidden bg-muted border-b border-border/40">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover object-center group-hover:scale-102 transition-transform duration-300"
                  />
                </div>
              ) : null}

              {/* Gradient Background */}
              <div
                className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
              />

              {/* Content */}
              <div className="relative p-6 md:p-8 flex-grow flex flex-col">
                {/* Icon/Color Indicator (Hidden if project has a cover image or demo video) */}
                {!project.image && !project.video && (
                  <div
                    className={`w-12 h-12 rounded-lg bg-gradient-to-br ${project.color} mb-4 opacity-80 group-hover:opacity-100 transition-opacity`}
                  />
                )}

                {/* Title */}
                <h3 className="text-subheading text-foreground mb-3 font-semibold group-hover:text-primary transition-colors">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Key Features */}
                {project.features && (
                  <ul className="text-xs text-muted-foreground mb-5 space-y-1.5 list-disc list-inside pl-1 flex-grow">
                    {project.features.map((feat) => {
                      const colonIdx = feat.indexOf(':');
                      return (
                        <li key={feat} className="leading-relaxed">
                          {colonIdx !== -1 ? (
                            <>
                              <span className="text-foreground/85 font-medium">
                                {feat.slice(0, colonIdx)}:
                              </span>
                              <span>{feat.slice(colonIdx + 1)}</span>
                            </>
                          ) : (
                            <span>{feat}</span>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                )}

                {/* Challenges Solved */}
                {project.challenges && project.challenges.length > 0 && (
                  <div className="mb-5 p-3.5 rounded-lg bg-secondary/50 border border-border/60">
                    <h4 className="text-xs font-semibold text-foreground mb-2">
                      Challenges Solved
                    </h4>
                    <ul className="text-xs text-muted-foreground space-y-1.5 list-disc list-inside pl-0.5">
                      {project.challenges.map((challenge) => (
                        <li key={challenge} className="leading-relaxed">
                          {challenge}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-secondary text-xs text-muted-foreground rounded-full font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-3 pt-4 border-t border-border">
                  {project.link && (
                    <motion.a
                      href={project.link}
                      className="flex items-center gap-2 text-primary text-sm font-semibold hover:gap-3 transition-all"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <span>View Project</span>
                      <ExternalLink size={16} />
                    </motion.a>
                  )}
                  {project.github && (
                    <motion.a
                      href={project.github}
                      className="flex items-center gap-2 text-muted-foreground text-sm font-semibold hover:text-primary transition-colors"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Github size={16} />
                    </motion.a>
                  )}
                </div>
              </div>
            </motion.div>
            );
          })}
        </motion.div>

        {/* CTA */}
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
            Interested in seeing more? Check out my GitHub for additional projects and contributions.
          </motion.p>
          <motion.a
            href="#"
            variants={itemVariants}
            className="inline-block px-8 py-3 border-2 border-primary text-primary rounded-lg font-semibold transition-all duration-200 hover:bg-primary hover:text-white"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View All Projects
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
