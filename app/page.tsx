'use client';
import React, { useState, useEffect } from 'react';
// @ts-ignore


import { Code2, TrendingUp, Search, Monitor, Rocket, ArrowUp, Terminal } from 'lucide-react';

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    setMounted(true);

    // Logic for the Scroll to Top button
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main className="min-h-screen bg-slate-950 font-sans selection:bg-blue-500 selection:text-white text-slate-200">
      
      
      {/* Ultra-Premium Glassmorphism Navigation */}
      <nav className="fixed w-full z-50 transition-all">
        {/* Contact Info Top Bar (Now visible on mobile with flex-wrap) */}
        <div className="bg-slate-950/95 border-b border-white/5 py-2 px-4 text-[10px] sm:text-xs font-medium text-slate-400">
          <div className="max-w-7xl mx-auto flex flex-wrap justify-center sm:justify-end gap-3 sm:gap-6">
            <a href="mailto:enquiry@pixelmedia.space" className="hover:text-blue-400 transition-colors flex items-center gap-1.5">
              ✉️ enquiry@pixelmedia.space
            </a>
            <a href="tel:+447882722135" className="hover:text-blue-400 transition-colors flex items-center gap-1.5">
              📞 UK: +44 7882 722135
            </a>
            <a href="tel:+13433070707" className="hover:text-blue-400 transition-colors flex items-center gap-1.5">
              📞 US: +1 343 307 07 07
            </a>
          </div>
        </div>

        {/* Main Navigation */}
        <div className="bg-slate-950/70 backdrop-blur-xl border-b border-white/10 p-5">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <h1 className="text-2xl font-black tracking-tighter text-white flex items-center gap-2">
              PixelMedia<span className="text-blue-500">.space</span>
            </h1>
            <div className="hidden md:flex gap-8 font-semibold text-sm text-slate-400">
              <a href="#about" className="hover:text-blue-400 transition-colors">The Developer</a>
              <a href="#services" className="hover:text-blue-400 transition-colors">Expertise</a>
              <a href="#contact" className="hover:text-blue-400 transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section - Dark & Elite */}
      <section className="relative pt-40 pb-32 px-4 flex items-center justify-center min-h-[95vh] overflow-hidden">
        {/* Abstract Developer Background Elements */}
        <div className="absolute inset-0 z-0 opacity-20">
          <div className="absolute top-0 -left-4 w-72 h-72 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
          <div className="absolute top-0 -right-4 w-72 h-72 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-20 w-72 h-72 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000"></div>
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
        </div>
        
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-xs font-bold tracking-widest uppercase">
            Europe's Elite Engineering Standard
          </div>
          <h2 className="text-5xl md:text-7xl font-black mb-6 tracking-tight text-white leading-tight">
            Architecting <br className="hidden md:block"/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300 drop-shadow-[0_0_15px_rgba(56,189,248,0.3)]">Digital Dominance.</span>
          </h2>
          <p className="text-xl md:text-2xl text-slate-400 mb-10 max-w-3xl mx-auto leading-relaxed">
            Premium Full-Stack Application Development and Data-Driven SEO Marketing built from the ground up for businesses demanding exceptional code.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#contact" className="bg-blue-600 text-white px-8 py-4 rounded-lg font-bold shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:bg-blue-500 hover:shadow-[0_0_30px_rgba(37,99,235,0.6)] hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2 border border-blue-400/50">
              <Rocket size={20} /> Initialize Project
            </a>
            <a href="#services" className="bg-slate-900 border-2 border-slate-700 text-white px-8 py-4 rounded-lg font-bold hover:border-slate-500 hover:bg-slate-800 transition-all duration-300">
              View Architecture
            </a>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 px-4 max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h3 className="text-4xl font-black mb-4 text-white">End-to-End Solutions</h3>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">Bridging the gap between high-performance software engineering and revenue-generating digital marketing.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="bg-slate-900/50 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-slate-800 hover:border-blue-500/50 hover:-translate-y-2 hover:bg-slate-900 transition-all duration-300 group">
            <div className="bg-blue-900/30 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors border border-blue-500/20">
              <Code2 className="text-blue-400 group-hover:text-white transition-colors" size={32} />
            </div>
            <h4 className="text-2xl font-bold mb-4 text-white">Full-Stack Engineering</h4>
            <ul className="space-y-3 text-slate-400 mb-6">
              <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">✓</span> React & Next.js SPAs</li>
              <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">✓</span> Secure Node.js Backend</li>
              <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">✓</span> API Integrations</li>
            </ul>
          </div>

          {/* Card 2 */}
          <div className="bg-slate-900/50 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-slate-800 hover:border-blue-500/50 hover:-translate-y-2 hover:bg-slate-900 transition-all duration-300 group">
            <div className="bg-blue-900/30 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors border border-blue-500/20">
              <Monitor className="text-blue-400 group-hover:text-white transition-colors" size={32} />
            </div>
            <h4 className="text-2xl font-bold mb-4 text-white">UI/UX Architecture</h4>
            <ul className="space-y-3 text-slate-400 mb-6">
              <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">✓</span> Flawless Mobile Design</li>
              <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">✓</span> High-Conversion Layouts</li>
              <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">✓</span> Interactive Interfaces</li>
            </ul>
          </div>

          {/* Card 3 */}
          <div className="bg-slate-900/50 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-slate-800 hover:border-blue-500/50 hover:-translate-y-2 hover:bg-slate-900 transition-all duration-300 group">
            <div className="bg-blue-900/30 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors border border-blue-500/20">
              <TrendingUp className="text-blue-400 group-hover:text-white transition-colors" size={32} />
            </div>
            <h4 className="text-2xl font-bold mb-4 text-white">SEO Marketing</h4>
            <ul className="space-y-3 text-slate-400 mb-6">
              <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">✓</span> Deep Market SEO (UK & EU)</li>
              <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">✓</span> Technical Audits</li>
              <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">✓</span> Performance Analytics</li>
            </ul>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-slate-900 px-4 border-y border-slate-800">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-4xl font-black mb-6 text-white">Engineered by an Expert.</h3>
            <p className="text-lg text-slate-400 mb-6 leading-relaxed">
              The difference between a good website and a great one is the architecture behind it. PixelMedia is spearheaded by a rigorously trained Full-Stack Developer. No templates. No cut corners. Just pure, clean code that performs at scale.
            </p>
            <div className="flex gap-6 mt-8">
              <a href="https://github.com/rajankumar-ai" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 font-bold text-blue-400 hover:text-blue-300 transition-colors">
                <Code2 size={20} /> Inspect GitHub
              </a>
              <a href="https://rajankumar.space/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 font-bold text-blue-400 hover:text-blue-300 transition-colors">
                <Search size={20} /> View Profile
              </a>
            </div>
          </div>
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-slate-800 border border-slate-700">
              <img src="https://images.unsplash.com/photo-1555099962-4199c345e5dd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Developer Coding" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-slate-950 px-4 relative">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-4xl font-black mb-4 text-white">Initiate a Project</h3>
            <p className="text-slate-400">Securely transmit your project details. Responses within 24 hours.</p>
          </div>
          
          <form action="https://api.web3forms.com/submit" method="POST" className="space-y-6 bg-slate-900/80 backdrop-blur-md p-8 md:p-12 rounded-2xl shadow-2xl border border-slate-800 relative z-10">
            <input type="hidden" name="access_key" value="1facf6f5-e50d-40d9-84b5-e89c2dcf8c48" />
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-slate-300 mb-2">Full Name</label>
                <input type="text" name="name" required className="w-full p-4 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-300 mb-2">Email Address</label>
                <input type="email" name="email" required className="w-full p-4 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all" />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-bold text-slate-300 mb-2">Project Specifications</label>
              <textarea name="message" rows={5} required className="w-full p-4 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"></textarea>
            </div>
            
            <div className="flex items-start gap-3 p-4 bg-slate-950/50 rounded-lg border border-slate-800">
              <input type="checkbox" required id="gdpr" className="mt-1 w-4 h-4 text-blue-500 rounded border-slate-700 bg-slate-900 focus:ring-blue-500 focus:ring-offset-slate-950" />
              <label htmlFor="gdpr" className="text-sm text-slate-400">I consent to the processing of my data in accordance with European GDPR standards.</label>
            </div>
            
            <button type="submit" className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-blue-500 transition-all shadow-[0_0_15px_rgba(37,99,235,0.3)] hover:shadow-[0_0_25px_rgba(37,99,235,0.5)]">
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-slate-500 py-12 px-4 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="font-bold tracking-wider">&copy; {new Date().getFullYear()} PIXELMEDIA.SPACE</p>
          <div className="flex gap-6 text-sm font-semibold">
            <a href="/privacy" className="hover:text-blue-400 transition-colors">Privacy Policy</a>
            <a href="/terms" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="/gdpr" className="hover:text-white transition-colors">GDPR</a>
          </div>
        </div>
      </footer>

      {/* Floating Scroll to Top Button (Bottom Left) */}
      <button 
        onClick={scrollToTop}
        className={`fixed bottom-6 left-6 p-4 bg-slate-800 hover:bg-blue-600 text-white rounded-full shadow-lg border border-slate-700 hover:border-blue-500 transition-all duration-300 z-50 ${showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}
        aria-label="Scroll to top"
      >
        <ArrowUp size={24} />
      </button>

    
    </main>
  );
}
