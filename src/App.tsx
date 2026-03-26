/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Zap, 
  ShieldCheck, 
  Brain, 
  CheckCircle2, 
  ArrowRight, 
  Menu, 
  X, 
  Star, 
  ChevronDown,
  Leaf,
  Clock,
  Activity,
  Mail,
  Phone,
  MapPin,
  Send
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Utility for tailwind classes
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Components ---

const Home = () => (
  <>
    <Hero />
    <Features />
    <Products />
    <ScienceSection />
    <FAQ />
  </>
);

const About = () => {
  const values = [
    {
      icon: <Zap className="w-8 h-8 text-amber-500" />,
      title: "Innovation",
      description: "We're constantly pushing the boundaries of nutritional science to find better ways to fuel your body."
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-emerald-500" />,
      title: "Purity",
      description: "Only the cleanest, most effective ingredients make it into our gum. No fillers, no junk, ever."
    },
    {
      icon: <Leaf className="w-8 h-8 text-emerald-600" />,
      title: "Sustainability",
      description: "We believe in health for you and the planet. Our packaging is 100% recyclable and our sourcing is ethical."
    },
    {
      icon: <Activity className="w-8 h-8 text-blue-500" />,
      title: "Transparency",
      description: "Honest formulas, real results. We share every ingredient and the science behind why it's there."
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-24"
    >
      {/* About Hero */}
      <section className="max-w-7xl mx-auto px-6 mb-24">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-6">
              Our Story
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold leading-[1.1] mb-8 text-slate-900">
              Wellness that <br />
              <span className="gradient-text">Moves with You.</span>
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed mb-6">
              VITA-GUM was born from a simple observation: the world is moving faster, but our supplements are stuck in the past. Swallowing large pills and mixing powders isn't just inconvenient—it's inefficient.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed">
              We spent three years in the lab perfecting a sublingual delivery system that tastes like premium gum but performs like a high-end supplement. The result is VITA-GUM: the future of vitamins.
            </p>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-[3rem] overflow-hidden shadow-2xl rotate-3">
              <img 
                src="https://picsum.photos/seed/about-story/1000/1000" 
                className="w-full h-full object-cover"
                alt="Our Story"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-amber-400 rounded-full blur-3xl opacity-20 -z-10" />
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="bg-slate-900 text-white py-24 mb-24 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-emerald-500/10 blur-[120px] rounded-full translate-x-1/2" />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-3xl lg:text-5xl font-bold mb-8">Our Mission</h2>
          <p className="text-xl lg:text-2xl text-slate-300 leading-relaxed italic">
            "To empower individuals to take control of their health through innovative, science-backed delivery systems that fit seamlessly into a modern, active life."
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-slate-900 mb-4">Our Core Values</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">The principles that guide every batch we brew and every piece we pack.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((v, i) => (
            <div key={i} className="p-8 rounded-3xl border border-slate-100 bg-white shadow-sm hover:shadow-md transition-shadow">
              <div className="mb-6">{v.icon}</div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{v.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{v.description}</p>
            </div>
          ))}
        </div>
      </section>
    </motion.div>
  );
};

const Contact = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '', _honey: '' });
  const [isSent, setIsSent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("https://formsubmit.co/ajax/ganeye3343@jsncos.com", {
        method: "POST",
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          ...formState,
          _captcha: "false",
          _subject: "New Contact Form Submission - VITA-GUM"
        })
      });

      if (response.ok) {
        setIsSent(true);
        setFormState({ name: '', email: '', message: '', _honey: '' });
        setTimeout(() => setIsSent(false), 5000);
      }
    } catch (error) {
      console.error("Form submission error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-24"
    >
      <section className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-6">
            Get in Touch
          </div>
          <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 mb-6">
            We're Here to <span className="gradient-text">Help.</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Have questions about our blends, shipping, or the science behind VITA-GUM? Our team is ready to assist you.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Contact Info */}
          <div className="lg:col-span-5 space-y-8">
            <div className="p-8 rounded-3xl bg-slate-50 border border-slate-100">
              <h3 className="text-2xl font-bold text-slate-900 mb-8">Contact Information</h3>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-100 flex items-center justify-center flex-shrink-0">
                    <Mail className="text-emerald-600 w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">Email Us</p>
                    <p className="text-lg font-bold text-slate-900">hello@vitagum.com</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-amber-100 flex items-center justify-center flex-shrink-0">
                    <Phone className="text-amber-600 w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">Call Us</p>
                    <p className="text-lg font-bold text-slate-900">+1 (888) VITA-GUM</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-blue-100 flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-blue-600 w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">Visit Us</p>
                    <p className="text-lg font-bold text-slate-900">123 Wellness Way, Suite 100<br />San Francisco, CA 94105</p>
                  </div>
                </div>
              </div>

              <div className="mt-12 pt-12 border-t border-slate-200">
                <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6">Follow Us</p>
                <div className="flex gap-4">
                  {['Twitter', 'Instagram', 'Facebook', 'LinkedIn'].map(s => (
                    <div key={s} className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:bg-emerald-50 hover:text-emerald-600 cursor-pointer transition-colors">
                      <Star className="w-5 h-5" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-8 lg:p-12 rounded-[2.5rem] bg-white border border-slate-100 shadow-xl shadow-slate-200/50">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* FormSubmit Configuration */}
                <input type="hidden" name="_captcha" value="false" />
                <input 
                  type="text" 
                  name="_honey" 
                  style={{ display: 'none' }} 
                  value={formState._honey}
                  onChange={(e) => setFormState({ ...formState, _honey: e.target.value })}
                />

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Full Name</label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      placeholder="John Doe"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Email Address</label>
                    <input 
                      type="email" 
                      name="email"
                      required
                      placeholder="john@example.com"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Message</label>
                  <textarea 
                    name="message"
                    required
                    rows={6}
                    placeholder="How can we help you?"
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all resize-none"
                  />
                </div>

                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-emerald-600 text-white py-5 rounded-2xl font-bold text-lg hover:bg-emerald-700 transition-all flex items-center justify-center gap-2 group shadow-lg shadow-emerald-200 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                  {!isSubmitting && <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
                </button>

                <AnimatePresence>
                  {isSent && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="p-4 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-700 text-sm font-bold flex items-center gap-2"
                    >
                      <CheckCircle2 className="w-5 h-5" />
                      Your message has been sent successfully! We'll get back to you soon.
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

const Navbar = ({ onNavigate, currentPage }: { onNavigate: (page: string) => void, currentPage: string }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: 'home' },
    { name: 'About', href: 'about' },
    { name: 'Contact', href: 'contact' },
    { name: 'Products', href: 'products' },
    { name: 'Science', href: 'science' },
  ];

  const handleLinkClick = (e: React.MouseEvent, href: string) => {
    if (href === 'home' || href === 'about' || href === 'contact') {
      e.preventDefault();
      onNavigate(href);
      window.scrollTo(0, 0);
      setIsMobileMenuOpen(false);
    } else if (currentPage !== 'home') {
      e.preventDefault();
      onNavigate('home');
      setTimeout(() => {
        const element = document.getElementById(href);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }, 100);
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
      isScrolled ? "glass shadow-sm py-3" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => onNavigate('home')}
        >
          <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-200">
            <Zap className="text-white w-6 h-6 fill-current" />
          </div>
          <span className="text-2xl font-bold tracking-tight text-slate-900">VITA<span className="text-emerald-500">GUM</span></span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href === 'home' || link.href === 'about' ? '#' : `#${link.href}`}
              onClick={(e) => handleLinkClick(e, link.href)}
              className={cn(
                "text-sm font-medium transition-colors",
                currentPage === link.href ? "text-emerald-600" : "text-slate-600 hover:text-emerald-600"
              )}
            >
              {link.name}
            </a>
          ))}
          <button className="bg-emerald-600 text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-emerald-700 transition-all shadow-md hover:shadow-lg active:scale-95">
            Shop Now
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2 text-slate-600"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 glass border-t border-slate-100 p-6 md:hidden flex flex-col gap-4"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href === 'home' || link.href === 'about' ? '#' : `#${link.href}`}
                className={cn(
                  "text-lg font-medium",
                  currentPage === link.href ? "text-emerald-600" : "text-slate-700"
                )}
                onClick={(e) => handleLinkClick(e, link.href)}
              >
                {link.name}
              </a>
            ))}
            <button className="bg-emerald-600 text-white w-full py-4 rounded-xl font-bold mt-2">
              Shop Now
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Accents */}
      <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[600px] h-[600px] bg-emerald-50 rounded-full blur-3xl opacity-50 -z-10" />
      <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[400px] h-[400px] bg-amber-50 rounded-full blur-3xl opacity-50 -z-10" />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-6">
            <Activity className="w-3 h-3" />
            Next-Gen Wellness
          </div>
          <h1 className="text-5xl lg:text-7xl font-bold leading-[1.1] mb-6 text-slate-900">
            Vitamins, <br />
            <span className="gradient-text">Reimagined.</span>
          </h1>
          <p className="text-lg text-slate-600 mb-10 max-w-lg leading-relaxed">
            Stop swallowing pills. Our vitamin-infused chewing gum delivers essential nutrients 5x faster through sublingual absorption. Pure, portable, and delicious.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-emerald-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-emerald-700 transition-all flex items-center justify-center gap-2 group">
              Start Your Routine
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="bg-white border-2 border-slate-100 text-slate-700 px-8 py-4 rounded-full font-bold text-lg hover:border-emerald-200 hover:bg-emerald-50 transition-all">
              How It Works
            </button>
          </div>
          
          <div className="mt-12 flex items-center gap-4">
            <div className="flex -space-x-3">
              {[1,2,3,4].map(i => (
                <img 
                  key={i}
                  src={`https://picsum.photos/seed/user${i}/100/100`} 
                  className="w-10 h-10 rounded-full border-2 border-white"
                  alt="User"
                  referrerPolicy="no-referrer"
                />
              ))}
            </div>
            <div className="text-sm">
              <div className="flex text-amber-400">
                {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-slate-500 font-medium">Trusted by 50,000+ happy chewers</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: 5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative"
        >
          <div className="relative z-10 aspect-square rounded-[2rem] overflow-hidden shadow-2xl shadow-emerald-200/50">
            <img 
              src="https://picsum.photos/seed/vitagum-hero/1200/1200" 
              className="w-full h-full object-cover"
              alt="Vita-Gum Product"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Floating Badges */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-6 -right-6 glass p-4 rounded-2xl shadow-xl z-20 flex items-center gap-3"
          >
            <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
              <Zap className="text-amber-600 w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase">Absorption</p>
              <p className="text-lg font-bold text-slate-900">5X Faster</p>
            </div>
          </motion.div>
          
          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute -bottom-6 -left-6 glass p-4 rounded-2xl shadow-xl z-20 flex items-center gap-3"
          >
            <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
              <Leaf className="text-emerald-600 w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase">Formula</p>
              <p className="text-lg font-bold text-slate-900">100% Vegan</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const Features = () => {
  const features = [
    {
      icon: <Clock className="w-8 h-8 text-emerald-600" />,
      title: "Instant Delivery",
      description: "Chewing releases nutrients directly into your bloodstream through the lining of your mouth."
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-blue-600" />,
      title: "Bioavailable",
      description: "Skip the digestive system. Our sublingual formula ensures maximum nutrient retention."
    },
    {
      icon: <Zap className="w-8 h-8 text-amber-600" />,
      title: "Sugar-Free",
      description: "Sweetened with Xylitol for dental health. No artificial colors, flavors, or fillers."
    }
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-slate-900 mb-4">Why Choose VITA-GUM?</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">The most convenient and effective way to get your daily vitamins, designed for your busy lifestyle.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100"
            >
              <div className="mb-6">{f.icon}</div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{f.title}</h3>
              <p className="text-slate-600 leading-relaxed">{f.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Products = () => {
  const products = [
    {
      id: 'energy',
      name: 'Energy Boost',
      flavor: 'Citrus Mint',
      ingredients: 'B12 + Caffeine + L-Theanine',
      color: 'bg-amber-500',
      image: 'https://picsum.photos/seed/energy-gum/600/600'
    },
    {
      id: 'immune',
      name: 'Immune Shield',
      flavor: 'Wild Berry',
      ingredients: 'Vitamin C + Zinc + Elderberry',
      color: 'bg-emerald-500',
      image: 'https://picsum.photos/seed/immune-gum/600/600'
    },
    {
      id: 'focus',
      name: 'Calm Focus',
      flavor: 'Cool Peppermint',
      ingredients: 'Magnesium + B6 + Ashwagandha',
      color: 'bg-blue-500',
      image: 'https://picsum.photos/seed/focus-gum/600/600'
    }
  ];

  return (
    <section id="products" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-3xl lg:text-5xl font-bold text-slate-900 mb-4">Our Signature Blends</h2>
            <p className="text-slate-600 max-w-xl">Scientifically formulated for specific needs. Pick your power.</p>
          </div>
          <button className="text-emerald-600 font-bold flex items-center gap-2 hover:gap-3 transition-all">
            View All Products <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {products.map((p) => (
            <div key={p.id} className="group cursor-pointer">
              <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden mb-6">
                <img 
                  src={p.image} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  alt={p.name}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                  <button className="w-full bg-white text-slate-900 py-4 rounded-2xl font-bold shadow-xl">
                    Add to Cart
                  </button>
                </div>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-1">{p.name}</h3>
                  <p className="text-slate-500 font-medium mb-2">{p.flavor}</p>
                  <div className="flex items-center gap-2">
                    <span className={cn("w-2 h-2 rounded-full", p.color)} />
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{p.ingredients}</span>
                  </div>
                </div>
                <p className="text-xl font-bold text-emerald-600">$19.99</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ScienceSection = () => {
  return (
    <section id="science" className="py-24 bg-brand-dark text-white overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-emerald-500/20 via-transparent to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div className="order-2 lg:order-1">
          <div className="aspect-video rounded-3xl overflow-hidden bg-slate-800 border border-slate-700 shadow-2xl relative group">
            <img 
              src="https://picsum.photos/seed/science/800/600" 
              className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-1000"
              alt="Science"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center shadow-xl shadow-emerald-500/20 cursor-pointer hover:scale-110 transition-transform">
                <Activity className="w-10 h-10 text-white" />
              </div>
            </div>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <h2 className="text-3xl lg:text-5xl font-bold mb-8">The Science of <span className="text-emerald-400">Sublingual</span> Absorption</h2>
          <div className="space-y-8">
            <div className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                <Zap className="text-emerald-400 w-6 h-6" />
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2">Bypasses Digestion</h4>
                <p className="text-slate-400 leading-relaxed">Pills lose up to 60% of their potency in the stomach. Our gum releases nutrients that enter the bloodstream directly through the oral mucosa.</p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                <Brain className="text-emerald-400 w-6 h-6" />
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2">Cognitive Precision</h4>
                <p className="text-slate-400 leading-relaxed">Chewing increases blood flow to the brain, enhancing the effectiveness of nootropics like L-Theanine and Caffeine.</p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                <Leaf className="text-emerald-400 w-6 h-6" />
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2">Clean Ingredients</h4>
                <p className="text-slate-400 leading-relaxed">No binders, no glazes, no synthetic fillers. Just pure vitamins and natural sweeteners that are good for your teeth.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "How many pieces should I chew daily?",
      a: "We recommend 1-2 pieces per day depending on your specific needs. Each piece contains a balanced daily dose of the target vitamins."
    },
    {
      q: "Is it safe for children?",
      a: "While our ingredients are clean, VITA-GUM is formulated for adult nutritional needs. Please consult a pediatrician before giving to children."
    },
    {
      q: "Does it contain sugar?",
      a: "No. We use Xylitol and Stevia, which are tooth-friendly sweeteners that don't cause insulin spikes."
    },
    {
      q: "How long should I chew it?",
      a: "For maximum absorption, chew for at least 5-10 minutes. Most of the vitamins are released within the first 3 minutes."
    }
  ];

  return (
    <section id="faq" className="py-24 bg-slate-50">
      <div className="max-w-3xl mx-auto px-6">
        <h2 className="text-3xl lg:text-5xl font-bold text-slate-900 mb-12 text-center">Common Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm">
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full p-6 flex items-center justify-between text-left"
              >
                <span className="font-bold text-slate-900">{faq.q}</span>
                <ChevronDown className={cn("w-5 h-5 text-slate-400 transition-transform", openIndex === i && "rotate-180")} />
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                  >
                    <div className="px-6 pb-6 text-slate-600 leading-relaxed">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = ({ onNavigate }: { onNavigate: (page: string) => void }) => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setEmail('');
      setTimeout(() => setIsSubmitted(false), 5000);
    }
  };

  const handleLinkClick = (e: React.MouseEvent, page: string) => {
    e.preventDefault();
    onNavigate(page);
    window.scrollTo(0, 0);
  };

  return (
    <footer className="bg-white pt-24 pb-12 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-12 gap-12 mb-16">
          <div className="md:col-span-4">
            <div 
              className="flex items-center gap-2 mb-6 cursor-pointer"
              onClick={() => onNavigate('home')}
            >
              <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center">
                <Zap className="text-white w-6 h-6 fill-current" />
              </div>
              <span className="text-2xl font-bold tracking-tight text-slate-900">VITA<span className="text-emerald-500">GUM</span></span>
            </div>
            <p className="text-slate-500 max-w-xs mb-8">
              Revolutionizing daily wellness through innovative delivery systems. Better health, one chew at a time.
            </p>
            <div className="flex gap-4">
              {['Twitter', 'Instagram', 'Facebook'].map(s => (
                <div key={s} className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-emerald-50 hover:text-emerald-600 cursor-pointer transition-colors">
                  <Star className="w-5 h-5" />
                </div>
              ))}
            </div>
          </div>
          
          <div className="md:col-span-2">
            <h4 className="font-bold text-slate-900 mb-6 uppercase text-xs tracking-widest">Shop</h4>
            <ul className="space-y-4 text-slate-500 font-medium">
              <li><a href="#" onClick={(e) => handleLinkClick(e, 'home')} className="hover:text-emerald-600">Energy Boost</a></li>
              <li><a href="#" onClick={(e) => handleLinkClick(e, 'home')} className="hover:text-emerald-600">Immune Shield</a></li>
              <li><a href="#" onClick={(e) => handleLinkClick(e, 'home')} className="hover:text-emerald-600">Calm Focus</a></li>
              <li><a href="#" onClick={(e) => handleLinkClick(e, 'home')} className="hover:text-emerald-600">Bundle & Save</a></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-bold text-slate-900 mb-6 uppercase text-xs tracking-widest">Company</h4>
            <ul className="space-y-4 text-slate-500 font-medium">
              <li><a href="#" onClick={(e) => handleLinkClick(e, 'about')} className="hover:text-emerald-600">Our Story</a></li>
              <li><a href="#" onClick={(e) => handleLinkClick(e, 'home')} className="hover:text-emerald-600">Science</a></li>
              <li><a href="#" onClick={(e) => handleLinkClick(e, 'home')} className="hover:text-emerald-600">Sustainability</a></li>
              <li><a href="#" onClick={(e) => handleLinkClick(e, 'contact')} className="hover:text-emerald-600">Contact</a></li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="font-bold text-slate-900 mb-6 uppercase text-xs tracking-widest">Newsletter</h4>
            <p className="text-slate-500 text-sm mb-6">
              Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.
            </p>
            <form onSubmit={handleSubmit} className="relative">
              <input 
                type="email" 
                placeholder="Enter your email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
              />
              <button 
                type="submit"
                className="absolute right-2 top-2 bottom-2 bg-emerald-600 text-white px-4 rounded-xl hover:bg-emerald-700 transition-colors flex items-center justify-center"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>
            <AnimatePresence>
              {isSubmitted && (
                <motion.p 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="text-emerald-600 text-xs font-bold mt-3 flex items-center gap-1"
                >
                  <CheckCircle2 className="w-3 h-3" /> Thanks for subscribing!
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>
        
        <div className="pt-12 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-slate-400 font-medium">
          <p>© 2026 VITA-GUM Inc. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-slate-600">Privacy Policy</a>
            <a href="#" className="hover:text-slate-600">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  return (
    <div className="min-h-screen selection:bg-emerald-100 selection:text-emerald-900">
      <Navbar onNavigate={setCurrentPage} currentPage={currentPage} />
      <main>
        <AnimatePresence mode="wait">
          {currentPage === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Home />
            </motion.div>
          )}
          {currentPage === 'about' && <About key="about" />}
          {currentPage === 'contact' && <Contact key="contact" />}
        </AnimatePresence>
      </main>
      <Footer onNavigate={setCurrentPage} />
    </div>
  );
}
