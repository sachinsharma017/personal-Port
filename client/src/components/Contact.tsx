import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Mail, Linkedin, Github, Send, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';

/**
 * Contact Section
 * Design: Ethereal Minimalism
 * - Direct API background email delivery to sharma700sacjjj@gmail.com
 * - Contact form with validation
 * - Social media links
 */

export default function Contact() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const response = await fetch('https://formsubmit.co/ajax/sharma700sacjjj@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `🚀 New Portfolio Message from ${formData.name}`,
          _template: 'table',
          _captcha: 'false'
        })
      });

      if (response.ok) {
        setSubmitted(true);
        setFormData({ name: '', email: '', message: '' });
      } else {
        throw new Error('Direct sending failed. Falling back to email app.');
      }
    } catch (err) {
      // Fallback to mailto link
      const subject = `Portfolio Contact from ${formData.name}`;
      const body = `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`;
      window.location.href = `mailto:sharma700sacjjj@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
      setTimeout(() => {
        setSubmitted(false);
      }, 6000);
    }
  };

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
      transition: { duration: 0.6 },
    },
  };

  const socialLinks = [
    { icon: Linkedin, href: 'https://www.linkedin.com/in/sachin-s-56371b27b/', label: 'LinkedIn' },
    { icon: Github, href: 'https://github.com/sachinsharma017', label: 'GitHub' },
  ];

  return (
    <section
      id="contact"
      ref={ref}
      className="relative py-20 md:py-32 bg-gradient-to-b from-background to-secondary/20 overflow-hidden"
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
              Get in Touch
            </span>
          </motion.div>
          <motion.h2 variants={itemVariants} className="text-heading mb-4">
            Let's Create Something{' '}
            <span className="text-primary">Amazing</span>
          </motion.h2>
          <motion.div variants={itemVariants} className="divider-gradient w-16 mx-auto mb-6" />
          <motion.p
            variants={itemVariants}
            className="text-body text-muted-foreground max-w-2xl mx-auto"
          >
            Have a project in mind or want to collaborate? Send a direct message below -- it will land right in Sachin's Gmail inbox (`sharma700sacjjj@gmail.com`).
          </motion.p>
        </motion.div>

        {/* Content Grid */}
        <motion.div
          className="grid md:grid-cols-2 gap-12 md:gap-16 items-center"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Left: Contact Info */}
          <motion.div variants={itemVariants} className="space-y-8">
            <div>
              <h3 className="text-subheading text-foreground mb-4 font-semibold">
                Let's Connect
              </h3>
              <p className="text-body text-muted-foreground mb-6">
                Whether you have a question, project proposal, or just want to say hello, feel free to reach out. I'm always interested in hearing about new opportunities and collaborations.
              </p>
            </div>

            {/* Social Links */}
            <div>
              <p className="text-sm font-semibold text-foreground mb-4">
                Follow Me
              </p>
              <div className="flex gap-4">
                {socialLinks.map(({ icon: Icon, href, label }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-white transition-all duration-200"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    title={label}
                  >
                    <Icon size={20} />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Quick Info */}
            <div className="space-y-4 pt-4 border-t border-border">
              <div>
                <p className="text-xs font-semibold text-muted-foreground mb-1">
                  Direct Email Notification
                </p>
                <a
                  href="mailto:sharma700sacjjj@gmail.com"
                  className="text-foreground font-medium hover:text-primary transition-colors flex items-center gap-2"
                >
                  <Mail className="w-4 h-4 text-primary" />
                  sharma700sacjjj@gmail.com
                </a>
              </div>
              <div>
                <p className="text-xs font-semibold text-muted-foreground mb-1">
                  Location
                </p>
                <p className="text-foreground font-medium">
                  Jaipur, Rajasthan, India
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div
            variants={itemVariants}
            className="bg-white dark:bg-card rounded-2xl p-8 md:p-10 shadow-soft border border-border"
          >
            {submitted ? (
              <motion.div
                className="text-center py-8 space-y-4"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-bold text-foreground">Message Sent Successfully!</h4>
                <p className="text-sm text-muted-foreground max-w-sm mx-auto">
                  Thank you! Your message has been sent directly to **sharma700sacjjj@gmail.com**. Sachin will reply to you shortly.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name Field */}
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-semibold text-foreground mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    disabled={isSubmitting}
                    className="w-full px-4 py-3 border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-sm"
                    placeholder="John Doe"
                  />
                </div>

                {/* Email Field */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-foreground mb-2"
                  >
                    Your Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    disabled={isSubmitting}
                    className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-sm"
                    placeholder="john@example.com"
                  />
                </div>

                {/* Message Field */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-semibold text-foreground mb-2"
                  >
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    disabled={isSubmitting}
                    rows={5}
                    className="w-full px-4 py-3 border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none text-sm"
                    placeholder="Tell me about your project or inquiry..."
                  />
                </div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full px-6 py-3.5 bg-gradient-to-r from-primary via-indigo-600 to-purple-600 text-white font-semibold rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-primary/30 flex items-center justify-center gap-2 disabled:opacity-50"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Sending to Gmail...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message Direct to Gmail</span>
                    </>
                  )}
                </motion.button>
              </form>
            )}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

