/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, 
  TrendingUp, 
  DollarSign, 
  CheckCircle, 
  ArrowRight, 
  BarChart, 
  Cpu, 
  Globe, 
  Menu, 
  X,
  Linkedin,
  Youtube,
  Clock,
  Zap
} from 'lucide-react';

// Reusable Animation Component for Scroll Reveal
interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
}

const Reveal: React.FC<RevealProps> = ({ children, delay = 0, direction = 'up' }) => {
  const [isVisible, setVisible] = useState(false);
  const domRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    const currentRef = domRef.current;
    if (currentRef) observer.observe(currentRef);
    return () => { if (currentRef) observer.unobserve(currentRef); }
  }, []);

  const baseClasses = "transition-all duration-1000 ease-out";
  const visibleClasses = isVisible ? "opacity-100 translate-y-0 translate-x-0" : "opacity-0";
  
  let hiddenClasses = "";
  if (!isVisible) {
    if (direction === 'up') hiddenClasses = "translate-y-16";
    if (direction === 'down') hiddenClasses = "-translate-y-16";
    if (direction === 'left') hiddenClasses = "-translate-x-16";
    if (direction === 'right') hiddenClasses = "translate-x-16";
  }

  return (
    <div ref={domRef} className={`${baseClasses} ${visibleClasses} ${hiddenClasses}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const linkedinUrl = "https://www.linkedin.com/in/ahmad-awan-3890023bb/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#05050a] text-slate-50 font-sans selection:bg-red-500/30 selection:text-red-200 overflow-hidden">
      
      {/* Background Ambient Glows */}
      <div className="fixed top-[-20%] left-[-10%] w-[50%] h-[50%] bg-red-600/10 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="fixed bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-blue-600/10 rounded-full blur-[150px] pointer-events-none"></div>

      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-[#05050a]/80 backdrop-blur-xl border-b border-white/5 py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            
            {/* YouTube-Focused Logo */}
            <div className="flex items-center gap-3 cursor-pointer group">
              <div className="bg-gradient-to-tr from-red-600 to-red-500 p-2.5 rounded-xl group-hover:shadow-[0_0_20px_rgba(220,38,38,0.5)] transition-all duration-300 group-hover:scale-110">
                <Youtube className="w-6 h-6 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-xl tracking-tight leading-none">Ahmad <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">Awan</span></span>
                <span className="text-[10px] text-red-500 font-medium tracking-widest uppercase mt-1">YT Automation Specialist</span>
              </div>
            </div>
            
            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8 bg-white/5 border border-white/10 px-8 py-3 rounded-full backdrop-blur-md">
              <a href="#process" className="text-sm font-medium text-slate-300 hover:text-red-400 transition-colors">The System</a>
              <a href="#programs" className="text-sm font-medium text-slate-300 hover:text-red-400 transition-colors">Pricing</a>
              <a href="#results" className="text-sm font-medium text-slate-300 hover:text-red-400 transition-colors">Results</a>
            </div>

            <div className="hidden md:flex items-center gap-4">
              <a 
                href={linkedinUrl}
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2.5 text-slate-300 hover:text-white bg-white/5 hover:bg-[#0A66C2] border border-white/10 rounded-full transition-all"
                title="Connect on LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a href={linkedinUrl} target="_blank" className="bg-red-600 text-white hover:bg-red-500 font-bold px-6 py-2.5 rounded-full transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(220,38,38,0.3)]">
                Connect on LinkedIn
              </a>
            </div>

            {/* Mobile Nav Toggle */}
            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-slate-300 p-2 bg-white/5 rounded-full border border-white/10">
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-[#05050a]/95 backdrop-blur-xl border-b border-white/10 px-4 py-6 flex flex-col gap-4">
            <a href="#process" className="text-lg text-slate-300 hover:text-red-400 py-2">The System</a>
            <a href="#programs" className="text-lg text-slate-300 hover:text-red-400 py-2">Offer & Pricing</a>
            <a href="#results" className="text-lg text-slate-300 hover:text-red-400 py-2">Student Results</a>
            <a 
              href={linkedinUrl}
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-lg text-[#0A66C2] py-2"
            >
              <Linkedin className="w-5 h-5" /> DM Me on LinkedIn
            </a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 lg:pt-56 lg:pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            {/* Hero Text */}
            <div className="max-w-2xl">
              <Reveal direction="up" delay={100}>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 font-medium text-sm mb-8 backdrop-blur-sm">
                  <Zap className="w-4 h-4 animate-pulse" />
                  80% DISCOUNT ENDING SOON
                </div>
              </Reveal>
              
              <Reveal direction="up" delay={200}>
                <h1 className="text-5xl lg:text-7xl font-black tracking-tighter mb-6 leading-[0.95]">
                  Scale Your <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-orange-500 to-red-600">
                    YouTube Assets
                  </span>
                </h1>
              </Reveal>

              <Reveal direction="up" delay={300}>
                <p className="text-lg lg:text-xl text-slate-400 mb-10 leading-relaxed font-light max-w-lg">
                  I help brands and entrepreneurs build faceless channels that generate consistent monthly revenue. No filming. No editing. Just pure, scalable systems.
                </p>
              </Reveal>

              <Reveal direction="up" delay={400}>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a 
                    href="#programs"
                    className="flex items-center justify-center gap-2 bg-red-600 text-white font-black px-8 py-4 rounded-2xl text-lg shadow-[0_10px_30px_-10px_rgba(220,38,38,0.5)] transition-transform hover:-translate-y-1 hover:bg-red-500"
                  >
                    Claim 80% Discount <ArrowRight className="w-5 h-5" />
                  </a>
                  <a 
                    href={linkedinUrl}
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-3 bg-white/5 hover:bg-white/10 text-white font-bold px-8 py-4 rounded-2xl text-lg border border-white/10 transition-transform hover:-translate-y-1 backdrop-blur-sm"
                  >
                    <Linkedin className="w-5 h-5 text-[#0A66C2]" /> DM Me on LinkedIn
                  </a>
                </div>
              </Reveal>
            </div>

            {/* Hero Visual */}
            <Reveal direction="left" delay={300}>
              <div className="relative mx-auto w-full max-w-lg aspect-square flex items-center justify-center">
                <div className="absolute inset-0 bg-red-600/20 rounded-full blur-[100px] animate-pulse"></div>
                <div className="relative w-72 h-72 md:w-80 md:h-80 bg-[#0d0d12] rounded-[4rem] border border-white/10 shadow-2xl flex items-center justify-center overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-br from-red-600/10 to-transparent"></div>
                  <div className="relative z-10 transition-transform duration-500 group-hover:scale-110">
                    <svg viewBox="0 0 24 24" className="w-40 h-40 drop-shadow-[0_10px_30px_rgba(220,38,38,0.5)]" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2C5.12 19.5 12 19.5 12 19.5s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z" fill="#FF0000"/>
                      <path d="M9.75 15.02l5.75-3.27-5.75-3.27v6.54z" fill="white"/>
                    </svg>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20">
                      <Play className="w-8 h-8 text-white fill-white ml-1" />
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-4 -right-4 md:-bottom-8 md:-right-8 bg-white/10 backdrop-blur-xl border border-white/20 p-5 rounded-2xl shadow-2xl z-20 flex items-center gap-4 animate-bounce" style={{ animationDuration: '5s' }}>
                  <div className="bg-green-500/20 p-3 rounded-full text-green-400 border border-green-500/30">
                    <TrendingUp className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 uppercase font-bold tracking-wider mb-1">Growth Index</p>
                    <p className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">+500M Views</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative z-10 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal delay={200}>
            <div className="bg-white/5 border border-white/10 backdrop-blur-lg rounded-3xl p-10">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-white/10">
                <div>
                  <h3 className="text-4xl font-extrabold text-white mb-2">30+</h3>
                  <p className="text-red-500 font-medium text-sm uppercase tracking-wider">Channels Managed</p>
                </div>
                <div>
                  <h3 className="text-4xl font-extrabold text-white mb-2">500M+</h3>
                  <p className="text-red-500 font-medium text-sm uppercase tracking-wider">Total Views</p>
                </div>
                <div>
                  <h3 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-500 mb-2">$2k-3k</h3>
                  <p className="text-red-500 font-medium text-sm uppercase tracking-wider">Daily Client Revenue</p>
                </div>
                <div>
                  <h3 className="text-4xl font-extrabold text-white mb-2">55+</h3>
                  <p className="text-red-500 font-medium text-sm uppercase tracking-wider">Active Students</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* The System */}
      <section id="process" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-20">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Proven <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">Scale</span> System</h2>
              <p className="text-slate-400 text-lg font-light">My system is designed for high efficiency and maximum ROI. If you want to start your own channel, message me on LinkedIn.</p>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <Globe className="w-8 h-8 text-red-500" />, title: "Viral Research", desc: "We scan the market to find niches with high viewer retention potential." },
              { icon: <Cpu className="w-8 h-8 text-red-500" />, title: "Content Lab", desc: "A hands-off production line creating high-quality videos that keep viewers hooked." },
              { icon: <BarChart className="w-8 h-8 text-red-500" />, title: "CTR Optimization", desc: "Psychologically engineered thumbnails and titles that force the click every time." },
              { icon: <DollarSign className="w-8 h-8 text-red-500" />, title: "Revenue Scaling", desc: "We maximize AdSense and integrate backend offers to triple your channel's value." }
            ].map((step, index) => (
              <Reveal key={index} delay={index * 150} direction="up">
                <div className="bg-white/[0.03] border border-white/10 p-8 rounded-3xl hover:border-red-500/50 hover:bg-white/[0.05] transition-all duration-500 group h-full backdrop-blur-sm relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-600 to-orange-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="bg-[#05050a] border border-white/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500">
                    {step.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-white">{step.title}</h3>
                  <p className="text-slate-400 leading-relaxed font-light">{step.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="programs" className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-red-900/5 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-20">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Choose Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">Path to Freedom</span></h2>
              <p className="text-slate-400 text-lg font-light">The Blueprint Course discount is ending soon. Claim it before the price reverts.</p>
            </div>
          </Reveal>

          <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Tier 1 */}
            <Reveal delay={100} direction="up">
              <div className="bg-[#0a0a0f] border-2 border-red-500/40 rounded-[2.5rem] p-10 flex flex-col hover:border-red-500 transition-all duration-300 h-full relative overflow-hidden">
                <div className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-black py-1 px-4 rotate-45 translate-x-3 translate-y-2 uppercase shadow-xl">80% OFF</div>
                <h3 className="text-2xl font-bold mb-3 text-white">The Blueprint Course</h3>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-slate-500 line-through text-xl">$145</span>
                  <span className="bg-red-500/20 text-red-500 text-xs font-bold px-2 py-0.5 rounded">LIMITED TIME</span>
                </div>
                <div className="text-6xl font-extrabold mb-8 text-white">$29 <span className="text-lg text-slate-500 font-normal">USD</span></div>
                <ul className="space-y-4 mb-10 flex-1">
                  <li className="flex items-center gap-4"><CheckCircle className="w-5 h-5 text-red-500 shrink-0" /><span className="text-slate-300 text-sm">Full A-Z Automation Modules</span></li>
                  <li className="flex items-center gap-4"><CheckCircle className="w-5 h-5 text-red-500 shrink-0" /><span className="text-slate-300 text-sm">My Secret Niche List</span></li>
                  <li className="flex items-center gap-4"><CheckCircle className="w-5 h-5 text-red-500 shrink-0" /><span className="text-slate-300 text-sm">Hiring Frameworks</span></li>
                  <li className="flex items-center gap-4"><Clock className="w-5 h-5 text-red-400 shrink-0 animate-pulse" /><span className="text-red-400 text-sm font-bold underline">ENDING SOON</span></li>
                </ul>
                <a href={linkedinUrl} target="_blank" className="w-full bg-red-600 hover:bg-red-500 text-white text-center font-bold py-4 rounded-2xl transition-all shadow-[0_0_20px_rgba(220,38,38,0.4)]">
                  Get Instant Access
                </a>
              </div>
            </Reveal>

            {/* Tier 2 (Highlighted) */}
            <Reveal delay={200} direction="up">
              <div className="bg-gradient-to-b from-red-950/20 to-[#0a0a0f] border border-white/20 rounded-[2.5rem] p-10 flex flex-col relative transform lg:-translate-y-6 h-full">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white text-black font-bold px-6 py-1.5 rounded-full text-xs uppercase tracking-widest">
                  Personal Support
                </div>
                <h3 className="text-2xl font-bold mb-3 text-white">Mentorship</h3>
                <p className="text-slate-400 mb-8 min-h-[48px] text-sm font-light">Work directly with me to build your channel from $0 to $10,000/mo.</p>
                <div className="text-4xl font-extrabold mb-10 text-white">DM for Details</div>
                <ul className="space-y-5 mb-10 flex-1">
                  <li className="flex items-center gap-4"><CheckCircle className="w-6 h-6 text-red-500 shrink-0" /><span className="text-white">Everything in The Blueprint</span></li>
                  <li className="flex items-center gap-4"><CheckCircle className="w-6 h-6 text-red-500 shrink-0" /><span className="text-white">Direct Access to Ahmad Awan</span></li>
                  <li className="flex items-center gap-4"><CheckCircle className="w-6 h-6 text-red-500 shrink-0" /><span className="text-white">Weekly 1-on-1 Audits</span></li>
                </ul>
                <a 
                  href={linkedinUrl} 
                  target="_blank" 
                  className="w-full bg-white text-black hover:bg-slate-200 text-center font-bold py-4 rounded-2xl transition-all flex items-center justify-center gap-2"
                >
                  <Linkedin className="w-5 h-5 text-[#0A66C2]" /> Message Me
                </a>
              </div>
            </Reveal>

            {/* Tier 3 */}
            <Reveal delay={300} direction="up">
              <div className="bg-[#0a0a0f] border border-white/10 rounded-[2.5rem] p-10 flex flex-col hover:border-white/20 transition-all duration-300 h-full">
                <h3 className="text-2xl font-bold mb-3 text-white">Done-For-You</h3>
                <p className="text-slate-400 mb-8 min-h-[48px] text-sm font-light">My team builds, manages, and scales the entire channel for you.</p>
                <div className="text-4xl font-extrabold mb-10 text-white">High Ticket</div>
                <ul className="space-y-5 mb-10 flex-1">
                  <li className="flex items-center gap-4"><CheckCircle className="w-6 h-6 text-red-500 shrink-0" /><span className="text-slate-300">We Hire the Whole Team</span></li>
                  <li className="flex items-center gap-4"><CheckCircle className="w-6 h-6 text-red-500 shrink-0" /><span className="text-slate-300">100% Passive for You</span></li>
                  <li className="flex items-center gap-4"><CheckCircle className="w-6 h-6 text-red-500 shrink-0" /><span className="text-slate-300">Revenue Share Options</span></li>
                </ul>
                <a 
                  href={linkedinUrl} 
                  target="_blank"
                  className="w-full bg-white/5 hover:bg-white/10 border border-white/10 text-white text-center font-bold py-4 rounded-2xl transition-all"
                >
                  Inquire via LinkedIn
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-red-600/5"></div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Reveal>
            <div className="bg-[#05050a]/80 backdrop-blur-2xl border border-red-500/30 rounded-[3rem] p-12 md:p-24 shadow-2xl text-center relative overflow-hidden">
              <h2 className="text-4xl md:text-5xl font-extrabold mb-6 text-white relative z-10">Want to Start Your Automation Channel?</h2>
              <p className="text-lg text-slate-300 mb-12 max-w-2xl mx-auto font-light relative z-10">
                Stop watching and start building. If you're serious about starting a faceless YouTube business, reach out to me directly on LinkedIn.
              </p>
              
              <div className="flex justify-center items-center relative z-10">
                <a 
                  href={linkedinUrl}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full sm:w-64 bg-[#0A66C2] hover:bg-[#004182] text-white font-bold px-10 py-5 rounded-full text-lg shadow-[0_0_40px_rgba(10,102,194,0.3)] transition-all transform hover:scale-105 inline-flex items-center justify-center gap-3"
                >
                  <Linkedin className="w-6 h-6" /> Connect & DM Me
                </a>
              </div>
              <p className="text-sm text-red-500 font-bold mt-8 relative z-10 animate-pulse">80% DISCOUNT ENDING SOON</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#020205] border-t border-white/5 pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-red-600 p-2 rounded-lg"><Youtube className="w-5 h-5 text-white" /></div>
                <span className="font-bold text-xl tracking-tight text-white">Ahmad Awan</span>
              </div>
              <p className="text-slate-400 font-light leading-relaxed max-w-sm mb-6">
                Master the art of faceless YouTube automation and build digital assets that pay you while you sleep.
              </p>
              <div className="flex items-center gap-4">
                <a href={linkedinUrl} target="_blank" rel="noopener noreferrer" className="p-2.5 bg-white/5 hover:bg-[#0A66C2] text-slate-400 hover:text-white rounded-full transition-all">
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-white tracking-wide">Quick Links</h4>
              <ul className="space-y-4">
                <li><a href="#process" className="text-slate-400 hover:text-red-400 transition-colors font-light">The System</a></li>
                <li><a href="#programs" className="text-slate-400 hover:text-red-400 transition-colors font-light">Special Offer</a></li>
                <li><a href={linkedinUrl} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-[#0A66C2] transition-colors font-light flex items-center gap-2"><Linkedin className="w-4 h-4"/> LinkedIn DM</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-white tracking-wide">Inquiries</h4>
              <p className="text-slate-400 text-sm font-light">Direct all business inquiries to my LinkedIn profile for the fastest response time.</p>
            </div>
          </div>
          <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-slate-500 text-sm font-light">© {new Date().getFullYear()} Ahmad Awan. All rights reserved.</p>
          </div>
        </div>
      </footer>

    </div>
  );
}

