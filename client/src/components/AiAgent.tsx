import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bot,
  Sparkles,
  X,
  Send,
  Volume2,
  VolumeX,
  User,
  Zap,
  Briefcase,
  Code,
  GraduationCap,
  Mail,
  ChevronRight,
  ExternalLink,
  MessageSquare,
  Flame
} from 'lucide-react';

interface Message {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  timestamp: string;
  category?: string;
  quickActions?: { label: string; action: string }[];
}

// Global state emitter so Header or other components can trigger the AI Agent
export const openAiAgentGlobal = () => {
  window.dispatchEvent(new CustomEvent('open-ai-agent'));
};

export default function AiAgent() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [unreadBadge, setUnreadBadge] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const initialMessages: Message[] = [
    {
      id: 'welcome-1',
      sender: 'ai',
      text: `👋 Namaste & Welcome! I am **Sachin's AI Portfolio Assistant**.\n\nI can introduce you to **Sachin Sharma**, give you an in-depth tour of his projects like **ApexSEO** (the free Semrush alternative), detail his work experience at Angara E-commerce, or share his tech stack and contact info!`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      quickActions: [
        { label: '🚀 Tell me about ApexSEO', action: 'apexseo' },
        { label: '👤 Who is Sachin?', action: 'whois' },
        { label: '💼 Work Experience', action: 'experience' },
        { label: '🛠️ Technical Skills', action: 'skills' },
        { label: '✉️ Contact Details', action: 'contact' }
      ]
    }
  ];

  const [messages, setMessages] = useState<Message[]>(initialMessages);

  // Listen for global open event
  useEffect(() => {
    const handleGlobalOpen = () => {
      setIsOpen(true);
      setUnreadBadge(false);
    };
    window.addEventListener('open-ai-agent', handleGlobalOpen);
    return () => window.removeEventListener('open-ai-agent', handleGlobalOpen);
  }, []);

  // Auto scroll to bottom of chat
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, isTyping]);

  const handleOpen = () => {
    setIsOpen(true);
    setUnreadBadge(false);
  };

  const handleClose = () => {
    setIsOpen(false);
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  // Text-to-speech toggle
  const speakText = (text: string) => {
    if (!('speechSynthesis' in window)) return;

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    // Clean markdown symbols for speech
    const cleanText = text
      .replace(/[*_#`~]/g, '')
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/https?:\/\/\S+/g, '');

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = 1.0;
    utterance.pitch = 1.0;

    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  // Knowledge base query engine - Clean section-by-section responses
  const generateResponse = (query: string): { text: string; quickActions?: { label: string; action: string }[] } => {
    const lower = query.toLowerCase().trim();

    // 0. WorkFlow Pro Project Section
    if (lower.includes('workflow') || lower.includes('task') || lower.includes('supabase') || lower.includes('groq') || lower.includes('pwa') || lower.includes('voice command') || lower.includes('attendance') || lower.includes('employee')) {
      return {
        text: `⚡ **WorkFlow Pro: Task & Performance Management App (Solo Project)**\n\n` +
          `A mobile-first web app where a business owner assigns tasks with deadlines, tracks them live, and verifies completed work with **GPS and a photo**.\n\n` +
          `✨ **Key Features:**\n` +
          `• **Owner & Employee Logins**: Supabase Auth + PostgreSQL Row Level Security\n` +
          `• **Multi-Person Assignment & Timers**: Live overdue & escalation tracking\n` +
          `• **Approvals & Hand-overs**: Not Done requests & task transfers synced via Supabase Realtime\n` +
          `• **AI Voice Command**: Speak in Hindi or English; Groq (Llama 3.3 70B) fills the task\n` +
          `• **AI Performance Reports**: Server-side Edge Function (Deno) with CSV export\n` +
          `• **Installable PWA**: Responsive app-like UI deployed on Netlify\n\n` +
          `💻 **Tech**: HTML, CSS, JavaScript, Tailwind CSS, Supabase, PostgreSQL, Groq LLM, Web Speech API, PWA, Netlify`,
        quickActions: [
          { label: '🚀 View ApexSEO Project', action: 'apexseo' },
          { label: '🛠️ View Technical Skills', action: 'skills' },
          { label: '💼 View Experience', action: 'experience' },
          { label: '✉️ View Contact Details', action: 'contact' }
        ]
      };
    }

    // 0b. InstaPlus Project Section
    if (lower.includes('insta') || lower.includes('instagram') || lower.includes('reel') || lower.includes('competitor')) {
      return {
        text: `📊 **InstaPlus -- Instagram Analytics Dashboard**\n\n` +
          `A full-stack Instagram analytics dashboard that extracts real metrics from public posts and reels via URL scraping.\n\n` +
          `✨ **Key Features:**\n` +
          `• **URL & Bulk Extractor**: Likes, Views, Comments, Shares, Saves, ER% — up to **100 URLs** at once\n` +
          `• **Scraping Pipeline**: Instagram public embed/GraphQL, Playwright, Puppeteer & Cheerio\n` +
          `• **Charts & Competitors**: Recharts dashboards, audience/timing insights & head-to-head comparison\n` +
          `• **AI & Exports**: Groq LLM (*llama-3.1-8b-instant*) content ideas/chat + Excel/PDF exports\n\n` +
          `💻 **Tech**: React.js, Vite, Tailwind CSS, Recharts, Node.js, Express.js, Playwright, Puppeteer, Cheerio, Groq AI, jsPDF, xlsx`,
        quickActions: [
          { label: '⚡ WorkFlow Pro', action: 'workflow' },
          { label: '🚀 View ApexSEO Project', action: 'apexseo' },
          { label: '🛠️ View Technical Skills', action: 'skills' },
          { label: '✉️ View Contact Details', action: 'contact' }
        ]
      };
    }

    // 1. ApexSEO Project Section
    if (lower.includes('apex') || lower.includes('seo') || lower.includes('semrush') || lower.includes('keyword magic')) {
      return {
        text: `🚀 **ApexSEO -- Free Semrush Alternative SEO Suite**\n\n` +
          `Built a 100% free, production-ready SEO & marketing analytics platform.\n\n` +
          `✨ **Features:**\n` +
          `• **Domain Overview & Rank Tracker**: Real-time organic metrics & SERP monitoring\n` +
          `• **Keyword Magic Tool**: Live Google Autocomplete API integration for volume & CPC data\n` +
          `• **Keyword & Backlink Gap**: Overlap matrix algorithms for competitor gaps\n` +
          `• **Technical Auditor**: Automated DOM crawler for Core Web Vitals & broken links\n` +
          `• **White-Label PDF Reports**: Chart.js visualizations + jsPDF export\n\n` +
          `💻 **Tech**: React.js, Vite, Chart.js, Google APIs, TailwindCSS, jsPDF`,
        quickActions: [
          { label: '🛠️ View Technical Skills', action: 'skills' },
          { label: '💼 View Experience', action: 'experience' },
          { label: '✉️ View Contact Details', action: 'contact' }
        ]
      };
    }

    // 2. Education Section
    if (lower.includes('education') || lower.includes('college') || lower.includes('degree') || lower.includes('school') || lower.includes('ctae') || lower.includes('btech') || lower.includes('padhai') || lower.includes('12th') || lower.includes('10th')) {
      return {
        text: `🎓 **Education Qualification**\n\n` +
          `• 🎓 **Bachelor of Technology (B.Tech) in Computer Science & Engineering**\n` +
          `  *College of Technology and Engineering (CTAE), Udaipur* (2021 – 2025)\n` +
          `  **OGPA**: 7.16 / 10\n\n` +
          `• 🏫 **Senior Secondary (12th Board - RBSE)**\n` +
          `  *Navjeevan Academy, Sikar* -- **75.60%** (2020)\n\n` +
          `• 🏫 **Secondary (10th Board - RBSE)**\n` +
          `  *Navjeevan Academy, Sikar* -- **75.00%** (2018)`,
        quickActions: [
          { label: '🛠️ View Skills', action: 'skills' },
          { label: '💼 View Experience', action: 'experience' },
          { label: '🚀 View ApexSEO', action: 'apexseo' },
          { label: '✉️ View Contact Details', action: 'contact' }
        ]
      };
    }

    // 3. Technical Skills Section
    if (lower.includes('skill') || lower.includes('tech') || lower.includes('stack') || lower.includes('react') || lower.includes('language') || lower.includes('node') || lower.includes('python') || lower.includes('code')) {
      return {
        text: `🛠️ **Technical Skills & Stack**\n\n` +
          `• **Frontend**: React.js, Next.js, JavaScript (ES6+), Vite, HTML5, CSS3, TailwindCSS, Chart.js, Framer Motion\n` +
          `• **Backend & Automation**: Node.js, Express.js, Python, Java, SQL, Playwright (Stealth), Cheerio, REST APIs\n` +
          `• **Cloud & CMS**: Builder.io Headless CMS, Cloudinary API, MySQL, MongoDB, Git/GitHub`,
        quickActions: [
          { label: '🚀 View ApexSEO Project', action: 'apexseo' },
          { label: '💼 View Experience', action: 'experience' },
          { label: '🎓 View Education', action: 'education' },
          { label: '✉️ View Contact Details', action: 'contact' }
        ]
      };
    }

    // 4. Contact & Hire Section
    if (lower.includes('contact') || lower.includes('hire') || lower.includes('email') || lower.includes('phone') || lower.includes('linkedin') || lower.includes('github') || lower.includes('reach') || lower.includes('call') || lower.includes('message') || lower.includes('number') || lower.includes('address') || lower.includes('location')) {
      return {
        text: `📬 **Direct Contact Details**\n\n` +
          `• 📧 **Email**: [sharma700sacjjj@gmail.com](mailto:sharma700sacjjj@gmail.com)\n` +
          `• 📞 **Phone**: [+91-9216593093](tel:+919216593093)\n` +
          `• 📍 **Location**: Jaipur, Rajasthan, India\n` +
          `• 🐙 **GitHub**: [github.com/sachinsharma017](https://github.com/sachinsharma017)\n` +
          `• 💼 **LinkedIn**: [linkedin.com/in/sachin-s-56371b27b](https://www.linkedin.com/in/sachin-s-56371b27b/)`,
        quickActions: [
          { label: '🚀 View ApexSEO', action: 'apexseo' },
          { label: '💼 View Experience', action: 'experience' },
          { label: '🛠️ View Skills', action: 'skills' }
        ]
      };
    }

    // 5. Work Experience Section
    if (lower.includes('experience') || lower.includes('job') || lower.includes('orange') || lower.includes('pure vanya') || lower.includes('purevanya') || lower.includes('shopify') || lower.includes('angara') || lower.includes('work') || lower.includes('intern') || lower.includes('company')) {
      return {
        text: `💼 **Work Experience**\n\n` +
          `1️⃣ **Website Developer**\n` +
          `  *Orange Designer (Pure Vanya), Jaipur* (Sep 2026 – Present)\n` +
          `  • Built & manage [purevanya.com](https://purevanya.com) (Shopify OS 2.0 / Minimog) for handcrafted women's ethnic wear (15+ collections, 68+ products), Judge.me reviews, WhatsApp integration, JSON-LD schema & Style Guide blog.\n\n` +
          `2️⃣ **Frontend Developer & SEO Executive**\n` +
          `  *Angara E-commerce Pvt. Ltd., Jaipur* (May 2026 – Aug 2026)\n` +
          `  • React/Next.js frontend development, Builder.io CMS integration (40% faster landing page launches), Core Web Vitals performance (+25%), organic traffic surge (+15%).\n\n` +
          `3️⃣ **Project-Based Developer**\n` +
          `  *AI and Cloud Computing* (Aug 2025 – Nov 2025)\n` +
          `  • Python AI workflows & Cloudinary cloud storage integrations.\n\n` +
          `4️⃣ **Web Development Intern**\n` +
          `  *SkillCraft Technology, Udaipur* (Aug 2024 – Nov 2024)\n` +
          `  • HTML5, CSS3, JavaScript web applications & Git version control.`,
        quickActions: [
          { label: '🚀 View ApexSEO Project', action: 'apexseo' },
          { label: '🛠️ View Technical Skills', action: 'skills' },
          { label: '🎓 View Education', action: 'education' },
          { label: '✉️ View Contact Details', action: 'contact' }
        ]
      };
    }

    // 6. Resume / CV Section
    if (lower.includes('resume') || lower.includes('cv') || lower.includes('pdf') || lower.includes('download')) {
      return {
        text: `📄 **Official Resume (PDF)**\n\n` +
          `Aap Sachin ka official **Resume (PDF)** directly portfolio se view ya download kar sakte ho!\n\n` +
          `• **Degree**: B.Tech CSE (CTAE Udaipur, OGPA 7.16)\n` +
          `• **Role**: Frontend Developer & SEO Executive @ Angara E-commerce\n` +
          `• **Key Projects**: ApexSEO Suite, AI SEO Spider`,
        quickActions: [
          { label: '💼 View Experience', action: 'experience' },
          { label: '🚀 View ApexSEO', action: 'apexseo' },
          { label: '✉️ View Contact Details', action: 'contact' }
        ]
      };
    }

    // 7. Who is Sachin / Profile & Bio
    if (lower.includes('who') || lower.includes('about') || lower.includes('sachin') || lower.includes('intro') || lower.includes('bio') || lower.includes('whois') || lower.includes('kaun') || lower.includes('profile')) {
      return {
        text: `👨‍💻 **Sachin Sharma -- Profile**\n\n` +
          `Sachin is a **Frontend Developer & SEO Executive** at *Angara E-commerce Pvt. Ltd.* (Jaipur) and a B.Tech Computer Science Engineering Graduate.\n\n` +
          `🌟 **Core Expertise:**\n` +
          `• High-performance React.js & Next.js frontend web development\n` +
          `• Technical SEO engines & Core Web Vitals optimization (+25% score boost)\n` +
          `• Creator of **ApexSEO** (Free Semrush alternative) & AI Web Scrapers`,
        quickActions: [
          { label: '🎓 View Education', action: 'education' },
          { label: '🛠️ View Skills', action: 'skills' },
          { label: '🚀 View ApexSEO Project', action: 'apexseo' },
          { label: '💼 View Experience', action: 'experience' },
          { label: '✉️ View Contact Details', action: 'contact' }
        ]
      };
    }

    // 8. Standalone Greetings & Friendly chat
    if (lower.match(/^(hi|hello|hey|namaste|hlo|hii|helo)$/i)) {
      return {
        text: `👋 Namaste! Main Sachin Sharma ka **AI Assistant** hoon.\n\nAapko Sachin ke baare mein kya janna hai? Niche button daba kar section select karein:`,
        quickActions: [
          { label: '👤 Profile & Bio', action: 'whois' },
          { label: '⚡ WorkFlow Pro', action: 'workflow' },
          { label: '🎓 Education', action: 'education' },
          { label: '🛠️ Technical Skills', action: 'skills' },
          { label: '🚀 ApexSEO Project', action: 'apexseo' },
          { label: '💼 Experience', action: 'experience' },
          { label: '✉️ Contact Details', action: 'contact' }
        ]
      };
    }

    // Default Fallback
    return {
      text: `🤖 Main Sachin ka **AI Assistant** hoon! Niche button daba kar kisi bhi specific section ki details dekhein:`,
      quickActions: [
        { label: '👤 Profile & Bio', action: 'whois' },
        { label: '🎓 Education', action: 'education' },
        { label: '🛠️ Technical Skills', action: 'skills' },
        { label: '🚀 ApexSEO Project', action: 'apexseo' },
        { label: '💼 Experience', action: 'experience' },
        { label: '✉️ Contact Details', action: 'contact' }
      ]
    };
  };

  const handleSend = (textToSend?: string) => {
    const userQuery = textToSend || input;
    if (!userQuery.trim() || isTyping) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: userQuery,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    if (!textToSend) setInput('');
    setIsTyping(true);

    // Simulate AI thinking and typing response
    setTimeout(() => {
      const responseData = generateResponse(userQuery);
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: responseData.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        quickActions: responseData.quickActions
      };

      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 600);
  };

  const handleQuickAction = (actionKey: string) => {
    let queryText = 'Tell me about ApexSEO';
    if (actionKey === 'workflow') queryText = 'Tell me about WorkFlow Pro project';
    else if (actionKey === 'apexseo') queryText = 'Tell me about ApexSEO project';
    else if (actionKey === 'whois') queryText = 'Who is Sachin Sharma?';
    else if (actionKey === 'experience') queryText = "What is Sachin's work experience?";
    else if (actionKey === 'skills') queryText = 'What are Sachin\'s technical skills?';
    else if (actionKey === 'contact') queryText = 'How can I contact or hire Sachin?';
    else if (actionKey === 'education') queryText = 'Tell me about Sachin\'s education';
    else if (actionKey === 'spider') queryText = 'Tell me about the AI SEO Spider & Scraper';

    handleSend(queryText);
  };

  return (
    <>
      {/* Floating Action Trigger Button (Bottom Right) */}
      {!isOpen && (
        <motion.div
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        >
          {/* Animated Callout Badge */}
          {unreadBadge && (
            <motion.div
              className="hidden sm:flex items-center gap-2 px-3.5 py-2 bg-white/95 dark:bg-card/95 backdrop-blur-md shadow-lg rounded-full border border-primary/20 text-xs font-medium text-foreground cursor-pointer"
              onClick={handleOpen}
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 1 }}
            >
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              <span>Ask AI about <strong>Sachin &amp; Projects</strong></span>
              <X
                className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors ml-1"
                onClick={(e) => {
                  e.stopPropagation();
                  setUnreadBadge(false);
                }}
              />
            </motion.div>
          )}

          {/* Main Floating Trigger Button */}
          <motion.button
            onClick={handleOpen}
            className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-primary via-indigo-600 to-purple-600 text-white shadow-xl shadow-primary/30 flex items-center justify-center relative overflow-hidden group hover:scale-105 transition-transform"
            whileTap={{ scale: 0.95 }}
            aria-label="Open AI Assistant"
          >
            <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            <Bot className="w-7 h-7 relative z-10 text-white" />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-accent rounded-full border-2 border-background flex items-center justify-center">
              <Sparkles className="w-2.5 h-2.5 text-accent-foreground" />
            </span>
          </motion.button>
        </motion.div>
      )}

      {/* Main AI Agent Modal Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 w-[calc(100vw-32px)] sm:w-[420px] h-[580px] max-h-[85vh] bg-white/95 dark:bg-card/95 backdrop-blur-2xl rounded-2xl shadow-2xl border border-border z-50 flex flex-col overflow-hidden"
            initial={{ opacity: 0, y: 40, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          >
            {/* Modal Header */}
            <div className="px-5 py-4 bg-gradient-to-r from-primary/10 via-accent/5 to-primary/10 border-b border-border flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-purple-600 flex items-center justify-center text-white shadow-md">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-sm text-foreground">Sachin's AI Agent</h3>
                    <span className="px-2 py-0.5 bg-primary/10 text-primary rounded-full text-[10px] font-bold">
                      v2.0
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block animate-pulse" />
                    Live Portfolio Guide & ApexSEO Intro
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                {/* Voice Intro / Text to Speech Toggle */}
                <button
                  onClick={() => {
                    const lastAiMsg = [...messages].reverse().find(m => m.sender === 'ai');
                    if (lastAiMsg) speakText(lastAiMsg.text);
                  }}
                  className={`p-2 rounded-lg transition-colors ${
                    isSpeaking
                      ? 'bg-accent text-accent-foreground animate-bounce'
                      : 'hover:bg-secondary text-muted-foreground hover:text-foreground'
                  }`}
                  title={isSpeaking ? 'Stop Voice' : 'Listen Voice Response'}
                >
                  {isSpeaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>

                {/* Close Modal Button */}
                <button
                  onClick={handleClose}
                  className="p-2 rounded-lg hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Chat Body Messages Container */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 text-sm">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  className={`flex gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Sender Avatar */}
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 text-xs font-bold ${
                      msg.sender === 'ai'
                        ? 'bg-primary/10 text-primary border border-primary/20'
                        : 'bg-accent/20 text-accent-foreground'
                    }`}
                  >
                    {msg.sender === 'ai' ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
                  </div>

                  {/* Message Content Bubble */}
                  <div className={`max-w-[82%] ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                    <div
                      className={`p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                        msg.sender === 'user'
                          ? 'bg-primary text-white rounded-tr-none shadow-sm'
                          : 'bg-secondary/70 dark:bg-card border border-border text-foreground rounded-tl-none shadow-xs'
                      }`}
                    >
                      <div className="whitespace-pre-line">
                        {msg.text.split('\n').map((line, i) => {
                          // Format bold text (**bold**) and markdown links
                          let formattedLine: React.ReactNode = line;

                          // Parse markdown links [Label](url)
                          const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
                          const parts = [];
                          let lastIdx = 0;
                          let match;

                          while ((match = linkRegex.exec(line)) !== null) {
                            if (match.index > lastIdx) {
                              parts.push(line.substring(lastIdx, match.index));
                            }
                            parts.push(
                              <a
                                key={match.index}
                                href={match[2]}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-semibold text-primary underline underline-offset-2 hover:opacity-80 inline-flex items-center gap-0.5"
                              >
                                {match[1]}
                                <ExternalLink className="w-3 h-3 inline" />
                              </a>
                            );
                            lastIdx = match.index + match[0].length;
                          }

                          if (parts.length > 0) {
                            if (lastIdx < line.length) {
                              parts.push(line.substring(lastIdx));
                            }
                            formattedLine = parts;
                          }

                          return (
                            <React.Fragment key={i}>
                              {i > 0 && <br />}
                              {formattedLine}
                            </React.Fragment>
                          );
                        })}
                      </div>
                    </div>

                    <span className="text-[10px] text-muted-foreground mt-1 block px-1">
                      {msg.timestamp}
                    </span>

                    {/* Quick Suggestion Chips */}
                    {msg.quickActions && msg.quickActions.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {msg.quickActions.map((qa, index) => (
                          <button
                            key={index}
                            onClick={() => handleQuickAction(qa.action)}
                            className="px-2.5 py-1 bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20 rounded-lg text-xs font-medium transition-all hover:scale-105 active:scale-95 text-left"
                          >
                            {qa.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}

              {/* Typing Indicator */}
              {isTyping && (
                <motion.div
                  className="flex gap-3 items-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center border border-primary/20">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div className="p-3 bg-secondary/70 rounded-2xl rounded-tl-none flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-2 h-2 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-2 h-2 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Action Bar (Static at Bottom) */}
            <div className="px-4 py-2 bg-secondary/40 border-t border-border flex items-center gap-2 overflow-x-auto no-scrollbar text-xs">
              <span className="text-muted-foreground font-semibold flex items-center gap-1 whitespace-nowrap">
                <Flame className="w-3.5 h-3.5 text-amber-500" />
                Quick:
              </span>
              <button
                onClick={() => handleQuickAction('apexseo')}
                className="px-2 py-1 bg-card hover:bg-primary/10 border border-border rounded-md whitespace-nowrap text-foreground hover:text-primary transition-colors"
              >
                🚀 ApexSEO Demo
              </button>
              <button
                onClick={() => handleQuickAction('experience')}
                className="px-2 py-1 bg-card hover:bg-primary/10 border border-border rounded-md whitespace-nowrap text-foreground hover:text-primary transition-colors"
              >
                💼 Experience
              </button>
              <button
                onClick={() => handleQuickAction('skills')}
                className="px-2 py-1 bg-card hover:bg-primary/10 border border-border rounded-md whitespace-nowrap text-foreground hover:text-primary transition-colors"
              >
                🛠️ Skills
              </button>
              <button
                onClick={() => handleQuickAction('contact')}
                className="px-2 py-1 bg-card hover:bg-primary/10 border border-border rounded-md whitespace-nowrap text-foreground hover:text-primary transition-colors"
              >
                ✉️ Contact
              </button>
            </div>

            {/* Input Footer Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="p-3 border-t border-border bg-white dark:bg-card flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask AI about ApexSEO, Sachin's skills or experience..."
                className="flex-1 bg-secondary/50 focus:bg-background border border-border focus:border-primary rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-foreground focus:outline-none transition-all"
                disabled={isTyping}
              />
              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                className="p-2.5 bg-primary text-white rounded-xl hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
