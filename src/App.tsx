import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, 
  Play, 
  TrendingUp, 
  Clock, 
  Users, 
  Zap, 
  MessageCircle, 
  ArrowRight, 
  Star, 
  ShieldCheck,
  Menu,
  X,
  Youtube,
  Facebook,
  Instagram,
  ChevronRight,
  AlertCircle,
  Eye,
  Layers,
  MousePointer2,
  Sparkles
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'glass-nav py-4' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
            <Play className="text-zinc-950 fill-current ml-0.5" size={18} />
          </div>
          <span className="text-xl font-bold tracking-tighter">VideoEdits.bd</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {['About Us', 'Portfolio', 'How it works', 'Pricing', 'Courses', 'FAQ'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase().replace(/\s+/g, '-')}`} 
              className="text-xs font-semibold text-zinc-400 hover:text-white transition-colors uppercase tracking-widest"
            >
              {item}
            </a>
          ))}
          <a href="#cta" className="bg-white/10 hover:bg-white/20 text-white text-xs font-bold py-2.5 px-6 rounded-full border border-white/10 transition-all uppercase tracking-widest">
            Contact Us
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-zinc-100" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-zinc-950 border-b border-zinc-800 absolute top-full left-0 right-0 p-8 flex flex-col gap-6"
          >
            {['About Us', 'Portfolio', 'How it works', 'Pricing', 'Courses', 'FAQ'].map((item) => (
              <a key={item} href={`#${item.toLowerCase().replace(/\s+/g, '-')}`} onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium">{item}</a>
            ))}
            <a href="#cta" onClick={() => setIsMobileMenuOpen(false)} className="btn-primary w-full">Contact Us</a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const SectionHeading = ({ badge, title, subtitle, centered = true }: { badge?: string, title: React.ReactNode, subtitle?: string, centered?: boolean }) => (
  <div className={`mb-16 ${centered ? 'text-center' : ''}`}>
    {badge && (
      <span className="inline-block px-4 py-1.5 rounded-full bg-white/5 text-zinc-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-6 border border-white/10">
        {badge}
      </span>
    )}
    <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-[1.1] tracking-tight">
      {title}
    </h2>
    {subtitle && (
      <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
        {subtitle}
      </p>
    )}
  </div>
);

// --- Main App ---

export default function App() {
  const [activeCategory, setActiveCategory] = useState('Short Form');

  return (
    <div className="min-h-screen selection:bg-white selection:text-zinc-950">
      <Navbar />

      {/* 1️⃣ HERO SECTION */}
      <section className="relative pt-40 pb-20 md:pt-56 md:pb-32 overflow-hidden">
        {/* Background Abstract Shapes */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
          <div className="absolute top-[-20%] right-[-10%] w-[80%] h-[80%] bg-emerald-500/10 blur-[150px] rounded-full opacity-30" />
          <div className="absolute bottom-[-20%] left-[-10%] w-[60%] h-[60%] bg-emerald-500/5 blur-[150px] rounded-full opacity-20" />
          
          {/* Animated lines/curves inspired by reference */}
          <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 1000 1000" preserveAspectRatio="none">
            <path d="M-100,500 C200,300 400,700 1100,400" stroke="white" strokeWidth="0.5" fill="none" className="animate-pulse" />
            <path d="M-100,600 C300,400 600,800 1100,500" stroke="white" strokeWidth="0.5" fill="none" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <h1 className="text-5xl md:text-8xl font-bold mb-10 leading-[1.05] tracking-tight">
                Get Your Video <span className="italic-serif">Go Viral</span> <br />
                With VideoEdits.bd
              </h1>
              <p className="text-lg md:text-xl text-zinc-400 mb-12 leading-relaxed max-w-2xl mx-auto">
                Tired of posting videos that don't get noticed? VideoEdits.bd helps you craft scroll-stopping content with video editing.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-20">
                <a href="#cta" className="btn-primary group">
                  Get A Free Strategy Call
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </a>
              </div>

              {/* Hero Video Preview */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, duration: 1 }}
                className="relative max-w-5xl mx-auto rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl shadow-emerald-500/5 group"
              >
                <div className="aspect-video bg-zinc-900 relative">
                  <img 
                    src="https://picsum.photos/seed/hero-video/1200/675" 
                    alt="Hero Video" 
                    className="w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-1000"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-24 h-24 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 group-hover:scale-110 transition-transform duration-500">
                      <Play className="text-white fill-current ml-1" size={32} />
                    </div>
                  </div>
                  
                  {/* Overlay Labels inspired by reference */}
                  <div className="absolute top-1/2 left-10 -translate-y-1/2 text-left">
                    <h2 className="text-6xl md:text-8xl font-black text-white/90 tracking-tighter">AVVAL</h2>
                  </div>
                  <div className="absolute top-1/2 right-10 -translate-y-1/2 text-right">
                    <h2 className="text-6xl md:text-8xl font-black text-white/90 tracking-tighter">KEYIN</h2>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trusted By Section */}
      <section className="py-12 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <p className="text-center text-[10px] uppercase tracking-[0.3em] text-zinc-500 font-bold mb-10">Trusted By</p>
          <div className="flex flex-wrap items-center justify-center gap-12 md:gap-20 opacity-40 grayscale">
            {['Spotify', 'Coinbase', 'Slack', 'Webflow', 'Dropbox', 'Zoom'].map(brand => (
              <span key={brand} className="text-xl md:text-2xl font-bold tracking-tighter">{brand}</span>
            ))}
          </div>
        </div>
      </section>

      {/* 2️⃣ ABOUT US / STATS SECTION */}
      <section id="about-us" className="section-padding">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div
              whileInView={{ opacity: 1, x: 0 }}
              initial={{ opacity: 0, x: -30 }}
              viewport={{ once: true }}
              className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden border border-white/10"
            >
              <img 
                src="https://picsum.photos/seed/founder/800/1000" 
                alt="Founder" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </motion.div>

            <motion.div
              whileInView={{ opacity: 1, x: 0 }}
              initial={{ opacity: 0, x: 30 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl md:text-7xl font-bold mb-8 tracking-tight">
                About <span className="italic-serif">Us</span>
              </h2>
              <p className="text-zinc-400 text-lg mb-12 leading-relaxed max-w-xl">
                We have edited shortform that gone viral in less then 24 hours. Our team is dedicated to pushing the boundaries of visual storytelling.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  { value: "300+", label: "Creator Served", desc: "We've delivered 50+ projects that help companies generate real results." },
                  { value: "300+", label: "Video Delivered", desc: "We've delivered 50+ projects that help companies generate real results." },
                  { value: "450M+", label: "Total View", desc: "We've delivered 50+ projects that help companies generate real results." }
                ].map((stat, i) => (
                  <div key={i} className="stat-card">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-3xl font-bold">{stat.value}</h3>
                      <span className="text-[10px] text-zinc-600 font-bold">0{i+1}</span>
                    </div>
                    <p className="text-sm font-bold text-zinc-300 mb-3">{stat.label}</p>
                    <p className="text-xs text-zinc-500 leading-relaxed">{stat.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3️⃣ FEATURED WORKS / PORTFOLIO */}
      <section id="portfolio" className="section-padding bg-zinc-950/30">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div>
              <h2 className="text-5xl md:text-7xl font-bold tracking-tight">
                Featured <span className="italic-serif">Works</span>
              </h2>
              <p className="text-zinc-500 mt-4">We have edited shortform that gone viral in less then 24 hours.</p>
            </div>
            
            <div className="flex flex-wrap gap-3">
              {['Short Form', 'Long Form', 'Ad & VSL', 'SaaS Video'].map(cat => (
                <button 
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 ${activeCategory === cat ? 'bg-white text-zinc-950' : 'bg-zinc-900 text-zinc-500 hover:text-white border border-white/5'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((item) => (
              <motion.div 
                key={item}
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 20 }}
                viewport={{ once: true }}
                transition={{ delay: item * 0.1 }}
                className="portfolio-card group"
              >
                <img 
                  src={`https://picsum.photos/seed/portfolio-${item}/600/800`} 
                  alt={`Project ${item}`} 
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4">
                  <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20">
                    <Play size={16} className="text-white fill-current ml-0.5" />
                  </div>
                </div>
                <div className="portfolio-overlay">
                  <div className="flex items-center gap-2 text-white/60 text-xs mb-2">
                    <Eye size={14} />
                    <span className="font-bold">1.2M Views</span>
                  </div>
                  <h4 className="text-xl font-bold text-white uppercase tracking-tighter">Project Title {item}</h4>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-16 flex justify-center gap-4">
            <button className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors">
              <ChevronRight size={20} className="rotate-180" />
            </button>
            <button className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* 4️⃣ CLIENT TESTIMONIALS */}
      <section id="testimonials" className="section-padding">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-end justify-between mb-16">
            <h2 className="text-5xl md:text-7xl font-bold tracking-tight">
              Client <span className="italic-serif">Testimonials</span>
            </h2>
            <div className="hidden md:flex gap-4">
              <button className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors text-zinc-500">
                <ChevronRight size={20} className="rotate-180" />
              </button>
              <button className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors text-zinc-500">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 items-center">
            <div className="card bg-zinc-900/40 p-10 h-full flex flex-col justify-between">
              <p className="text-lg text-zinc-300 leading-relaxed mb-10">
                "Thanks To Gence, We Reached A Larger Audience. Their Team Crafted Campaigns That Told Our Story And Inspired Action."
              </p>
              <div className="flex items-center gap-4">
                <img src="https://i.pravatar.cc/100?img=1" className="w-12 h-12 rounded-full" alt="Client" referrerPolicy="no-referrer" />
                <div>
                  <h5 className="font-bold text-sm">Jane Smith</h5>
                  <p className="text-xs text-zinc-500">HomeNest Interiors</p>
                </div>
              </div>
            </div>

            <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden border border-white/10 group">
              <img src="https://picsum.photos/seed/testimonial-main/800/1000" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" alt="Client Highlight" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent p-8 flex flex-col justify-end">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 mb-6">
                  <Play size={20} className="text-white fill-current ml-0.5" />
                </div>
                <p className="text-lg font-medium text-white mb-4">"It Saves Hours On Tasks, Allowing Our Team To Focus On Strategic Initiatives!"</p>
                <p className="text-sm font-bold text-white/60">Rafid Anmon, Founder and CEO</p>
              </div>
            </div>

            <div className="card bg-zinc-900/40 p-10 h-full flex flex-col justify-between">
              <p className="text-lg text-zinc-300 leading-relaxed mb-10">
                "Thanks To Gence, We Reached A Larger Audience. Their Team Crafted Campaigns That Told Our Story And Inspired Action."
              </p>
              <div className="flex items-center gap-4">
                <img src="https://i.pravatar.cc/100?img=2" className="w-12 h-12 rounded-full" alt="Client" referrerPolicy="no-referrer" />
                <div>
                  <h5 className="font-bold text-sm">Jane Smith</h5>
                  <p className="text-xs text-zinc-500">HomeNest Interiors</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5️⃣ OUR SERVICES */}
      <section id="services" className="section-padding bg-zinc-950/30">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <SectionHeading 
            title={<>Our <span className="italic-serif">services</span></>}
            subtitle="From basic edits to full post-production, our services cover everything you need to bring your story to life."
          />

          <div className="grid md:grid-cols-2 gap-6">
            {[
              { id: "01", icon: <Sparkles className="text-emerald-400" />, title: "Short Video", desc: "Snappy, scroll-stopping edits for reels, shorts, and ads. We craft fast-paced visuals with impact and clarity. Perfect for social media that demands attention in seconds." },
              { id: "02", icon: <Layers className="text-blue-400" />, title: "Long Video", desc: "Full-length edits that tell your story without losing focus. Ideal for YouTube, interviews, documentaries, and tutorials. Smooth pacing, clean transitions, and consistent flow." },
              { id: "03", icon: <MousePointer2 className="text-purple-400" />, title: "Graphic Design", desc: "Striking visuals that strengthen your content's identity. From thumbnails to social assets, we edit your videos look as good outside the player as they do inside." },
              { id: "04", icon: <Zap className="text-orange-400" />, title: "Motion Graphics", desc: "Add energy with animated logos, text, and effects. Bring still elements to life and make intros unforgettable. Custom motion design that gives your videos a polished, professional edge." }
            ].map((service, i) => (
              <motion.div 
                key={i}
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 20 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card group hover:bg-zinc-900/60"
              >
                <div className="flex justify-between items-start mb-8">
                  <div className="w-14 h-14 rounded-2xl bg-zinc-950 flex items-center justify-center border border-white/5 group-hover:border-white/20 transition-all">
                    {service.icon}
                  </div>
                  <span className="text-[10px] text-zinc-700 font-black uppercase tracking-widest">{service.id}</span>
                </div>
                <h4 className="text-2xl font-bold mb-4">{service.title}</h4>
                <p className="text-zinc-500 text-sm leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <button className="btn-primary mx-auto">
              Book A Call
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* 6️⃣ OUR PROCESS */}
      <section id="how-it-works" className="section-padding">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <SectionHeading 
            title={<>Our <span className="italic-serif">Process</span></>}
            subtitle="A streamlined workflow designed for speed and quality."
          />

          <div className="grid md:grid-cols-4 gap-12">
            {[
              { step: "01", title: "Strategy", desc: "We define your goals and target audience." },
              { step: "02", title: "Filming", desc: "You record the raw footage (or we use assets)." },
              { step: "03", title: "Editing", desc: "Our team applies the Viral Framework." },
              { step: "04", title: "Growth", desc: "Upload and watch your metrics climb." }
            ].map((item, i) => (
              <div key={i} className="relative">
                <div className="text-6xl font-black text-white/5 mb-6">{item.step}</div>
                <h4 className="text-xl font-bold mb-4">{item.title}</h4>
                <p className="text-zinc-500 text-sm">{item.desc}</p>
                {i < 3 && <div className="hidden md:block absolute top-1/2 -right-6 w-12 h-px bg-zinc-800" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7️⃣ CTA SECTION */}
      <section id="cta" className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 bg-emerald-500/5 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <div className="card bg-zinc-900/50 border-white/5 p-16 md:p-24 text-center rounded-[3rem]">
            <span className="text-zinc-500 font-bold uppercase tracking-[0.3em] text-[10px] mb-8 block">Ready to Scale?</span>
            <h2 className="text-5xl md:text-8xl font-bold mb-10 leading-[1.05] tracking-tight">
              Stop Editing. <br />
              Start <span className="italic-serif">Growing</span>.
            </h2>
            <p className="text-zinc-400 text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
              We only onboard 10 clients per month to maintain quality. 
              Secure your spot before we're fully booked for March.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
              <button className="btn-primary px-12 py-5 text-lg">
                Book Free Strategy Call
              </button>
              <div className="flex items-center gap-4">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map(i => (
                    <img 
                      key={i} 
                      src={`https://i.pravatar.cc/100?img=${i+10}`} 
                      className="w-12 h-12 rounded-full border-2 border-zinc-950" 
                      alt="User"
                      referrerPolicy="no-referrer"
                    />
                  ))}
                </div>
                <p className="text-sm font-medium text-zinc-500">Joined by 45+ creators</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-20 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-4 gap-16 mb-20">
            <div className="col-span-2">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                  <Play className="text-zinc-950 fill-current ml-0.5" size={14} />
                </div>
                <span className="text-lg font-bold tracking-tighter">VideoEdits.bd</span>
              </div>
              <p className="text-zinc-500 max-w-sm leading-relaxed">
                The #1 retention-based video editing service for creators who want to dominate the algorithm.
              </p>
            </div>
            <div>
              <h5 className="text-xs font-bold uppercase tracking-widest text-white mb-8">Quick Links</h5>
              <ul className="space-y-4 text-sm text-zinc-500">
                <li><a href="#about-us" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#portfolio" className="hover:text-white transition-colors">Portfolio</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
                <li><a href="#cta" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h5 className="text-xs font-bold uppercase tracking-widest text-white mb-8">Contact</h5>
              <ul className="space-y-4 text-sm text-zinc-500">
                <li className="flex items-center gap-3"><MessageCircle size={16} /> +880 1700 000000</li>
                <li>hello@videoedits.bd</li>
                <li>Dhaka, Bangladesh</li>
              </ul>
            </div>
          </div>
          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] text-zinc-600 font-bold uppercase tracking-[0.2em]">
            <p>© 2026 VideoEdits.bd. All Rights Reserved.</p>
            <div className="flex gap-10">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* WhatsApp Button */}
      <a 
        href="https://wa.me/8801700000000" 
        target="_blank" 
        rel="noopener noreferrer"
        className="whatsapp-float"
      >
        <MessageCircle size={28} />
      </a>
    </div>
  );
}
