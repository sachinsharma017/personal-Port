import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  FileText,
  Download,
  GraduationCap,
  Briefcase,
  Code2,
  Award,
  Users,
  ExternalLink,
  CheckCircle2,
  Sparkles,
  Phone,
  Mail,
  Github,
  Linkedin,
  Eye
} from 'lucide-react';

/**
 * Resume Section Component
 * Interactive display of Sachin Sharma's complete resume
 * Features interactive tabs, clean typography, download link, and section breakdowns.
 */

export default function Resume() {
  const [activeTab, setActiveTab] = useState<'all' | 'experience' | 'projects' | 'education' | 'skills_achievements'>('all');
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section
      id="resume"
      ref={ref}
      className="relative py-20 md:py-32 bg-secondary/10 overflow-hidden"
    >
      <div className="container max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          className="mb-12 text-center"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <motion.div variants={itemVariants} className="mb-4">
            <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-primary/10 text-primary rounded-full text-xs font-semibold tracking-wide border border-primary/20">
              <FileText className="w-3.5 h-3.5" />
              Curriculum Vitae
            </span>
          </motion.div>
          <motion.h2 variants={itemVariants} className="text-heading mb-4">
            Interactive <span className="text-primary">Resume</span>
          </motion.h2>
          <motion.div variants={itemVariants} className="divider-gradient w-16 mx-auto mb-6" />
          <motion.p
            variants={itemVariants}
            className="text-body text-muted-foreground max-w-2xl mx-auto"
          >
            Explore my verified qualifications, professional experience, key technical projects including ApexSEO, and leadership achievements.
          </motion.p>

          {/* Download & Print Bar */}
          <motion.div variants={itemVariants} className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href="/Sachin_Sharma_Resume.pdf"
              download="Sachin_Sharma_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary via-indigo-600 to-purple-600 text-white rounded-xl font-semibold text-sm shadow-lg shadow-primary/30 hover:opacity-95 transition-all hover:scale-105"
            >
              <Download className="w-4 h-4" />
              Download Resume (PDF)
            </a>

            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-6 py-3 bg-card border border-border text-foreground hover:text-primary rounded-xl font-semibold text-sm hover:bg-secondary transition-all hover:scale-105 shadow-xs"
            >
              <Eye className="w-4 h-4 text-primary" />
              Printable Version
            </button>
          </motion.div>
        </motion.div>

        {/* Tab Navigation Controls */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {[
            { id: 'all', label: '📄 Full Resume', icon: FileText },
            { id: 'experience', label: '💼 Experience', icon: Briefcase },
            { id: 'projects', label: '🚀 Projects (ApexSEO)', icon: Code2 },
            { id: 'education', label: '🎓 Education', icon: GraduationCap },
            { id: 'skills_achievements', label: '🏆 Skills & Leadership', icon: Award },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-primary text-white shadow-md scale-105'
                    : 'bg-card border border-border text-muted-foreground hover:text-foreground hover:bg-secondary/50'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Main Resume Sheet Container */}
        <motion.div
          className="bg-white dark:bg-card border border-border rounded-2xl shadow-2xl p-6 sm:p-10 transition-all"
          layout
        >
          {/* Resume Document Header */}
          <div className="border-b border-border pb-8 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h1 className="text-3xl font-extrabold text-foreground tracking-tight mb-2">
                Sachin Sharma
              </h1>
              <p className="text-primary font-semibold text-base flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Frontend Developer & SEO Executive
              </p>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs sm:text-sm text-muted-foreground">
              <a href="tel:+919216593093" className="flex items-center gap-1.5 hover:text-primary transition-colors">
                <Phone className="w-4 h-4 text-primary" />
                +91-9216593093
              </a>
              <a href="mailto:sharma700sacjjj@gmail.com" className="flex items-center gap-1.5 hover:text-primary transition-colors">
                <Mail className="w-4 h-4 text-primary" />
                sharma700sacjjj@gmail.com
              </a>
              <a href="https://github.com/sachinsharma017" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-primary transition-colors">
                <Github className="w-4 h-4 text-primary" />
                GitHub
              </a>
              <a href="https://www.linkedin.com/in/sachin-s-56371b27b/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-primary transition-colors">
                <Linkedin className="w-4 h-4 text-primary" />
                LinkedIn
              </a>
            </div>
          </div>

          {/* Section: Education */}
          {(activeTab === 'all' || activeTab === 'education') && (
            <div className="mb-10">
              <div className="flex items-center gap-2 mb-6 border-b border-border pb-2">
                <GraduationCap className="w-5 h-5 text-primary" />
                <h3 className="text-xl font-bold text-foreground uppercase tracking-wide">Education</h3>
              </div>

              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-secondary/30 p-4 rounded-xl border border-border/50">
                  <div>
                    <h4 className="font-bold text-base text-foreground">College of Technology and Engineering (CTAE), Udaipur</h4>
                    <p className="text-sm text-primary font-medium">Bachelor of Technology (B.Tech) in Computer Science & Engineering</p>
                  </div>
                  <div className="mt-2 sm:mt-0 text-right">
                    <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold">OGPA: 7.16</span>
                    <p className="text-xs text-muted-foreground mt-1">2021 – 2025</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-secondary/20 p-4 rounded-xl border border-border/40">
                    <div className="flex justify-between items-start">
                      <div>
                        <h5 className="font-bold text-sm text-foreground">Navjeevan Aca Sr Sec Sch, Sikar</h5>
                        <p className="text-xs text-muted-foreground">Board of Secondary Education, Rajasthan (12th)</p>
                      </div>
                      <span className="px-2.5 py-0.5 bg-accent/20 text-accent-foreground font-semibold text-xs rounded-md">75.60%</span>
                    </div>
                    <p className="text-[11px] text-muted-foreground mt-2">Passed 2020</p>
                  </div>

                  <div className="bg-secondary/20 p-4 rounded-xl border border-border/40">
                    <div className="flex justify-between items-start">
                      <div>
                        <h5 className="font-bold text-sm text-foreground">Navjeevan Aca Sr Sec Sch, Sikar</h5>
                        <p className="text-xs text-muted-foreground">Board of Secondary Education, Rajasthan (10th)</p>
                      </div>
                      <span className="px-2.5 py-0.5 bg-accent/20 text-accent-foreground font-semibold text-xs rounded-md">75.00%</span>
                    </div>
                    <p className="text-[11px] text-muted-foreground mt-2">Passed 2018</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Section: Experience */}
          {(activeTab === 'all' || activeTab === 'experience') && (
            <div className="mb-10">
              <div className="flex items-center gap-2 mb-6 border-b border-border pb-2">
                <Briefcase className="w-5 h-5 text-primary" />
                <h3 className="text-xl font-bold text-foreground uppercase tracking-wide">Work Experience</h3>
              </div>

              <div className="space-y-8">
                {/* Role 1 */}
                <div className="relative pl-6 border-l-2 border-primary/30">
                  <span className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary ring-4 ring-background" />
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-2">
                    <div>
                      <h4 className="font-bold text-lg text-foreground flex flex-wrap items-center gap-2">
                        Orange Designer (Pure Vanya)
                        <a
                          href="https://purevanya.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-medium text-primary underline underline-offset-2 hover:opacity-80"
                        >
                          purevanya.com ↗
                        </a>
                      </h4>
                      <p className="text-sm font-semibold text-primary">Website Developer</p>
                    </div>
                    <div className="text-right mt-1 sm:mt-0">
                      <span className="text-xs font-semibold px-2.5 py-1 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-md">09/2026 – Present</span>
                      <p className="text-xs text-muted-foreground mt-0.5">Jaipur, Rajasthan</p>
                    </div>
                  </div>

                  <ul className="mt-3 space-y-2 text-xs sm:text-sm text-muted-foreground list-disc pl-4">
                    <li>Built and manage the <strong>Pure Vanya</strong> D2C e-commerce website (<a href="https://purevanya.com" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2">purevanya.com</a>) for handcrafted women’s ethnic wear (kurta sets, suit sets, sharara sets, co-ord sets, and muslin shirts) using <strong>Shopify (OS 2.0 / Minimog theme)</strong>.</li>
                    <li>Structured the catalog across <strong>15+ collections</strong> (68+ products), including occasion-based edits (Festive Wear, Wedding Favourites, Bestsellers) and price-tier filters (Under ₹2,000–₹7,500), with mega-menu navigation, search, and product filtering.</li>
                    <li>Implemented conversion and shopping UX features including slide-out cart drawer, quick-view, wishlist, <strong>Influencer Closet</strong>, <strong>Judge.me</strong> product reviews, FAQ section, <strong>WhatsApp</strong> integration, and COD/UPI checkout flows.</li>
                    <li>Built technical SEO and content foundations with meta/Open Graph tags, <strong>JSON-LD structured data</strong> (<em>Organization</em>, <em>WebSite</em>, <em>SearchAction</em>), analytics/pixel tracking (<em>gtag</em>), policy pages, and the <strong>Pure Vanya Style Guide</strong> blog.</li>
                  </ul>
                </div>

                {/* Role 2 */}
                <div className="relative pl-6 border-l-2 border-primary/25">
                  <span className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary/70 ring-4 ring-background" />
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-2">
                    <div>
                      <h4 className="font-bold text-lg text-foreground">Angara E-commerce Pvt. Ltd.</h4>
                      <p className="text-sm font-semibold text-primary">Frontend Developer & SEO Executive</p>
                    </div>
                    <div className="text-right mt-1 sm:mt-0">
                      <span className="text-xs font-semibold px-2.5 py-1 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-md">05/2026 – Present</span>
                      <p className="text-xs text-muted-foreground mt-0.5">Jaipur, Rajasthan</p>
                    </div>
                  </div>

                  <ul className="mt-3 space-y-2 text-xs sm:text-sm text-muted-foreground list-disc pl-4">
                    <li>Developed highly responsive and user-friendly frontend interfaces using JavaScript, HTML5, and React.js, ensuring clean code for high-traffic e-commerce environments.</li>
                    <li>Integrated headless CMS (<strong>Builder.io</strong>) with Next.js, streamlining content management and enabling landing page deployment <strong>40% faster</strong>.</li>
                    <li>Optimized web performance using code splitting and lazy loading, improving Core Web Vitals and Lighthouse scores by <strong>25%</strong>.</li>
                    <li>Executed on-page SEO activities and semantic structure improvements, driving a <strong>15% increase</strong> in organic traffic.</li>
                    <li>Built dynamic features including personalized product recommendations and multi-attribute filtering.</li>
                  </ul>
                </div>

                {/* Role 2 */}
                <div className="relative pl-6 border-l-2 border-primary/20">
                  <span className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-secondary-foreground/30 ring-4 ring-background" />
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-2">
                    <div>
                      <h4 className="font-bold text-base text-foreground">AI and Cloud Computing</h4>
                      <p className="text-sm font-medium text-primary">Project-Based Developer</p>
                    </div>
                    <div className="text-right mt-1 sm:mt-0">
                      <span className="text-xs text-muted-foreground">08/2025 – 11/2025</span>
                      <p className="text-xs text-muted-foreground">Remote</p>
                    </div>
                  </div>
                  <ul className="mt-2 space-y-1.5 text-xs sm:text-sm text-muted-foreground list-disc pl-4">
                    <li>Worked on Artificial Intelligence fundamentals using Python, focusing on data handling and basic AI workflows.</li>
                    <li>Gained hands-on exposure to cloud computing concepts including cloud storage, deployment basics, and API integration.</li>
                    <li>Utilized Cloudinary API to implement cloud-based media storage solutions.</li>
                  </ul>
                </div>

                {/* Role 3 */}
                <div className="relative pl-6 border-l-2 border-primary/10">
                  <span className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-secondary-foreground/20 ring-4 ring-background" />
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-2">
                    <div>
                      <h4 className="font-bold text-base text-foreground">SkillCraft Technology</h4>
                      <p className="text-sm font-medium text-primary">Web Development Intern</p>
                    </div>
                    <div className="text-right mt-1 sm:mt-0">
                      <span className="text-xs text-muted-foreground">08/2024 – 11/2024</span>
                      <p className="text-xs text-muted-foreground">Udaipur, Rajasthan</p>
                    </div>
                  </div>
                  <ul className="mt-2 space-y-1.5 text-xs sm:text-sm text-muted-foreground list-disc pl-4">
                    <li>Designed, developed, and maintained web applications utilizing HTML5, CSS3, and JavaScript.</li>
                    <li>Integrated Cloudinary API for asset management and used Git/GitHub for version control.</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Section: Personal Projects (ApexSEO highlighted!) */}
          {(activeTab === 'all' || activeTab === 'projects') && (
            <div className="mb-10">
              <div className="flex items-center gap-2 mb-6 border-b border-border pb-2">
                <Code2 className="w-5 h-5 text-primary" />
                <h3 className="text-xl font-bold text-foreground uppercase tracking-wide">Personal Projects</h3>
              </div>

              <div className="space-y-6">
                {/* Project 1: WorkFlow Pro */}
                <div className="p-5 rounded-2xl bg-gradient-to-br from-primary/5 via-card to-indigo-500/5 border-2 border-primary/30 relative overflow-hidden">
                  <div className="absolute top-3 right-3 px-3 py-1 bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-full text-[11px] font-bold shadow-xs">
                    Solo Project
                  </div>
                  <h4 className="font-bold text-lg text-foreground flex items-center gap-2 pr-24">
                    WorkFlow Pro: Task &amp; Performance Management App
                  </h4>
                  <p className="text-xs sm:text-sm font-medium text-primary mb-3">
                    HTML, CSS, JavaScript, Tailwind CSS, Supabase (PostgreSQL, Auth, Storage, Realtime, Edge Functions), Groq LLM, PWA (2026)
                  </p>

                  <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground list-disc pl-4">
                    <li>Built a mobile-first web app where an owner assigns timed tasks to employees, and employees submit <strong>Work Done</strong> proof with live <strong>GPS location</strong> and a <strong>photo</strong>.</li>
                    <li>Designed a role-based system (<strong>Owner</strong> and <strong>Employee</strong>) with <strong>Supabase Auth</strong> and <strong>PostgreSQL Row Level Security</strong>, so each employee sees only their own data. Sensitive actions (approvals, hand-overs) run through server-side functions.</li>
                    <li>Built approval workflows for <strong>Not Done</strong> requests and employee-to-employee task hand-overs, with live updates across devices using <strong>Supabase Realtime</strong>.</li>
                    <li>Added an <strong>AI voice command</strong> feature: the owner speaks a task in Hindi or English, a <strong>Groq LLM</strong> turns it into a structured task, and the owner confirms before assigning.</li>
                    <li>Built <strong>AI performance reports</strong> per employee, with the API key kept on the server in a <strong>Supabase Edge Function</strong>.</li>
                    <li>Made it an installable <strong>PWA</strong> with a responsive, app-like UI for phones, and deployed it on <strong>Netlify</strong>.</li>
                  </ul>
                </div>

                {/* Project 2: InstaPlus */}
                <div className="p-5 rounded-2xl bg-gradient-to-br from-pink-500/5 via-card to-purple-500/5 border border-pink-500/25 relative overflow-hidden">
                  <div className="absolute top-3 right-3 px-3 py-1 bg-gradient-to-r from-pink-600 to-purple-600 text-white rounded-full text-[11px] font-bold shadow-xs">
                    Personal Project
                  </div>
                  <h4 className="font-bold text-lg text-foreground flex items-center gap-2 pr-28">
                    InstaPlus – Instagram Analytics Dashboard
                  </h4>
                  <p className="text-xs sm:text-sm font-medium text-primary mb-3">
                    React.js, Vite, Tailwind CSS, Recharts, Node.js, Express.js, Playwright, Puppeteer, Cheerio, Groq AI, jsPDF, xlsx (08/2026 – 09/2026)
                  </p>
                  <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground list-disc pl-4">
                    <li>Built a full-stack Instagram analytics dashboard extracting live metrics (<strong>Likes, Views, Comments, Shares, Saves, ER%</strong>) from public Post/Reel URLs, with <strong>bulk extraction of up to 100 URLs</strong> at once.</li>
                    <li>Engineered a backend scraping pipeline using <strong>Node.js</strong>, <strong>Express.js</strong>, Instagram public embed/GraphQL endpoints, <strong>Playwright</strong>, <strong>Puppeteer</strong>, and <strong>Cheerio</strong>, plus an image proxy route for media previews.</li>
                    <li>Created interactive <strong>Recharts</strong> dashboards for follower, engagement, reach, content performance, and audience/timing analytics with full dark-mode UI.</li>
                    <li>Added head-to-head <strong>Competitor Comparison</strong> by URL, <strong>AI Content Ideas</strong> &amp; strategy chat powered by <strong>Groq LLM</strong> (<em>llama-3.1-8b-instant</em>), and <strong>Excel/PDF</strong> report exports (<em>xlsx</em>, <em>jsPDF</em>, <em>html2canvas</em>).</li>
                  </ul>
                </div>

                {/* Project 3: ApexSEO */}
                <div className="p-5 rounded-2xl bg-gradient-to-br from-primary/5 via-card to-purple-500/5 border border-primary/25 relative overflow-hidden">
                  <div className="absolute top-3 right-3 px-3 py-1 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-full text-[11px] font-bold shadow-xs">
                    Featured Project
                  </div>
                  <h4 className="font-bold text-lg text-foreground flex items-center gap-2 pr-28">
                    ApexSEO – Free Semrush Alternative SEO Suite
                  </h4>
                  <p className="text-xs sm:text-sm font-medium text-primary mb-3">
                    Built a 100% Free, Full-Featured Semrush Alternative SEO & Marketing Analytics Suite (01/2026 – 03/2026)
                  </p>

                  <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground list-disc pl-4">
                    <li>Engineered a full-featured Semrush alternative SEO suite featuring <strong>Domain Overview</strong>, <strong>Keyword Magic Tool</strong>, <strong>Keyword & Backlink Gap Analysis</strong>, <strong>Real-Time Site Auditor</strong>, <strong>Backlink Analytics</strong>, <strong>SERP Rank Tracker</strong>, <strong>PPC Ad Research</strong>, <strong>Local SEO</strong>, and <strong>Report Builder</strong>.</li>
                    <li>Integrated <strong>Live Google Autocomplete API</strong> for real-time search volume, query suggestions, keyword difficulty scoring, and CPC ad cost analysis.</li>
                    <li>Implemented multi-domain overlap matrix algorithms to identify Shared, Missing, Weak, and Untapped keywords & backlinks between competitor websites.</li>
                    <li>Built an automated real-time site auditor inspecting page HTML meta tags, Core Web Vitals, 404 broken links, and site speed with actionable health scores.</li>
                    <li>Designed a high-performance interactive 3D glassmorphic UI using <strong>React.js</strong>, <strong>Vite</strong>, <strong>Chart.js</strong>, <strong>TailwindCSS</strong>, and integrated <strong>jsPDF</strong> for white-label PDF report exports.</li>
                  </ul>
                </div>

                {/* Project 2: AI SEO Suite */}
                <div className="p-5 rounded-2xl bg-secondary/30 border border-border/50">
                  <h4 className="font-bold text-base text-foreground">AI-Powered SEO Suite & Tools Platform</h4>
                  <p className="text-xs sm:text-sm font-medium text-primary mb-2">
                    All-in-one SEO platform with AI writing & crawling engines (11/2025 – 01/2026)
                  </p>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-muted-foreground list-disc pl-4">
                    <li>Developed an SEO Suite featuring an <strong>AI Blog Generator & Content Optimizer</strong>, an <strong>SEO Audit Tool</strong> (27K+ URL capacity), and a high-scale <strong>SEO Spider</strong>.</li>
                    <li>Integrated AI content generation capabilities to automatically write SEO-friendly articles and optimize existing content for keyword density.</li>
                    <li>Engineered the high-performance SEO Spider using <strong>Cheerio</strong> and <strong>Playwright (stealth mode)</strong> to perform deep crawls on static and JS-heavy dynamic websites.</li>
                    <li>Optimized Node.js backend scaling using custom V8 garbage collection and disk-based auto-save checkpointing to crawl thousands of pages without memory leaks.</li>
                  </ul>
                </div>

                {/* Project 3: College Event Management */}
                <div className="p-5 rounded-2xl bg-secondary/20 border border-border/40">
                  <h4 className="font-bold text-base text-foreground">College Event Management Application</h4>
                  <p className="text-xs sm:text-sm font-medium text-primary mb-2">Academic 3-Tier Web Application (01/2025 – 04/2025)</p>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-muted-foreground list-disc pl-4">
                    <li>Designed a scalable three-tier architecture consisting of Presentation Layer, Business Logic Layer, and Database Layer.</li>
                    <li>Technologies used: HTML, CSS, React.js, Node.js, Express.js, MySQL / MongoDB.</li>
                    <li>Created UML diagrams (Use Case, Class, Sequence) and ER/DFD diagrams to define data flow between Admin, Organizers, and Users.</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Section: Technical Skills & Leadership */}
          {(activeTab === 'all' || activeTab === 'skills_achievements') && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Skills Box */}
              <div>
                <div className="flex items-center gap-2 mb-4 border-b border-border pb-2">
                  <Code2 className="w-5 h-5 text-primary" />
                  <h3 className="text-lg font-bold text-foreground uppercase tracking-wide">Technical Skills</h3>
                </div>

                <div className="space-y-3 text-xs sm:text-sm">
                  <div>
                    <span className="font-bold text-foreground block mb-1">Languages & Core:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {['JavaScript (ES6+)', 'HTML5', 'CSS3', 'Python', 'Java', 'SQL'].map(s => (
                        <span key={s} className="px-2.5 py-1 bg-secondary rounded-md text-foreground font-medium text-xs">{s}</span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="font-bold text-foreground block mb-1">Frameworks & Libraries:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {['React.js', 'Next.js', 'Node.js', 'Express.js', 'Vite', 'Chart.js', 'TailwindCSS', 'Supabase', 'PostgreSQL', 'Playwright', 'Cheerio'].map(s => (
                        <span key={s} className="px-2.5 py-1 bg-primary/10 text-primary border border-primary/20 rounded-md font-semibold text-xs">{s}</span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="font-bold text-foreground block mb-1">Tools & APIs:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {['Git', 'GitHub', 'Shopify', 'Builder.io CMS', 'Cloudinary API', 'Google APIs', 'Groq LLM', 'PWA', 'Netlify', 'jsPDF', 'VS Code'].map(s => (
                        <span key={s} className="px-2.5 py-1 bg-secondary rounded-md text-muted-foreground text-xs">{s}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Leadership & Achievements Box */}
              <div>
                <div className="flex items-center gap-2 mb-4 border-b border-border pb-2">
                  <Award className="w-5 h-5 text-primary" />
                  <h3 className="text-lg font-bold text-foreground uppercase tracking-wide">Achievements & Roles</h3>
                </div>

                <div className="space-y-3 text-xs sm:text-sm">
                  <div className="p-3 bg-secondary/30 rounded-xl border border-border/40">
                    <h5 className="font-bold text-foreground">College Joint Secretary (CJS)</h5>
                    <p className="text-xs text-muted-foreground">Student coordination, leadership, & tech event execution (2022–2023)</p>
                  </div>

                  <div className="p-3 bg-secondary/30 rounded-xl border border-border/40">
                    <h5 className="font-bold text-foreground">Tech-Team Co-Lead -- College Techfest</h5>
                    <p className="text-xs text-muted-foreground">Managed technical operations & cross-functional teams (08/2023)</p>
                  </div>

                  <div className="p-3 bg-secondary/30 rounded-xl border border-border/40">
                    <h5 className="font-bold text-foreground">NSS Community Volunteer</h5>
                    <p className="text-xs text-muted-foreground">National Service Scheme volunteer for community engagement (2022)</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
