// HPI 1.6-V
import React, { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useSpring, useMotionValue, useMotionTemplate } from 'framer-motion';
import { Image } from '@/components/ui/image';
import { 
  Phone, Globe, Mail, Bot, Code, Zap, Shield, Clock, Sparkles, 
  ArrowRight, Cpu, Network, Lock, Search, FileText, Mic, ScanEye,
  ChevronRight, Terminal, Rocket, Briefcase, Settings
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useRegistrationStore } from '@/store/registrationStore';

// --- Canonical Data Sources ---

const CORE_FEATURES = [
  {
    id: 'feat-1',
    icon: Phone,
    title: 'Business Phone',
    description: 'Professional lines with intelligent routing and voicemail transcription.',
    link: '/business-phone'
  },
  {
    id: 'feat-2',
    icon: Globe,
    title: 'Custom Domain',
    description: 'Premium domain registration with full DNS management included.',
    link: '/custom-domain'
  },
  {
    id: 'feat-3',
    icon: Mail,
    title: 'Enterprise Email',
    description: 'Secure, branded email infrastructure with unlimited storage.',
    link: '/enterprise-email'
  },
  {
    id: 'feat-4',
    icon: Bot,
    title: 'AI Agent Builder',
    description: 'Architect custom intelligent agents from scratch or templates.',
    link: '/ai-examples'
  }
];

const AI_CAPABILITIES = [
  {
    id: 'cap-1',
    icon: Code,
    title: 'Full Code Access',
    description: 'Direct manipulation of underlying algorithms and tech stacks for maximum control.'
  },
  {
    id: 'cap-2',
    icon: Sparkles,
    title: 'Endless Templates',
    description: 'Jumpstart development with a vast library of pre-configured agent behaviors.'
  },
  {
    id: 'cap-3',
    icon: Zap,
    title: 'Real-Time Processing',
    description: 'Lightning-fast natural language understanding and response generation.'
  }
];

const AI_TOOLS = [
  { id: 'tool-1', name: 'PDF Analysis', icon: FileText },
  { id: 'tool-2', name: 'Reverse Lookup', icon: Search },
  { id: 'tool-3', name: 'OCR Extraction', icon: ScanEye },
  { id: 'tool-4', name: 'Audio Mining', icon: Mic },
  { id: 'tool-5', name: 'Image Vision', icon: Sparkles },
  { id: 'tool-6', name: 'Sentiment Analysis', icon: Network },
];

const TRIAL_BENEFITS = [
  { id: 'ben-1', icon: Shield, title: 'No Credit Card', text: 'Instant access without payment details.' },
  { id: 'ben-2', icon: Zap, title: 'Full Access', text: 'Unrestricted use of all premium tools.' },
  { id: 'ben-3', icon: Clock, title: 'Cancel Anytime', text: 'Zero commitments or hidden fees.' },
];

// --- Utility Components ---

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
};

const Reveal: React.FC<RevealProps> = ({ children, className, delay = 0 }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.unobserve(element);
      }
    }, { threshold: 0.15 });

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div 
      ref={ref} 
      className={`transition-all duration-1000 ease-out ${className || ''}`}
      style={{ 
        opacity: isVisible ? 1 : 0, 
        transform: isVisible ? 'translateY(0)' : 'translateY(40px)',
        transitionDelay: `${delay}ms`
      }}
    >
      {children}
    </div>
  );
};

const ParallaxImage = ({ src, alt, id, className }: { src: string, alt: string, id: string, className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div style={{ y }} className="w-full h-[120%] -mt-[10%]">
        <Image 
          src={`${src}?id=${id}`}
          alt={alt}
          className="w-full h-full object-cover"
        />
      </motion.div>
    </div>
  );
};

// --- Main Page Component ---

export default function HomePage() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });
  const { registeredUser, isRegistered } = useRegistrationStore();

  return (
    <div className="min-h-screen bg-background text-foreground font-paragraph selection:bg-accentcyan selection:text-primary overflow-clip">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-accentcyan origin-left z-50"
        style={{ scaleX }}
      />

      <Header />

      {/* HERO SECTION - Split Layout based on Inspiration */}
      <section className="relative w-full min-h-screen flex flex-col lg:flex-row bg-primary">
        {/* Left Content Panel */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center px-6 md:px-12 lg:px-24 py-24 lg:py-0 z-10 relative">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none"></div>
          
          <div className="max-w-xl">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="flex items-center gap-3 mb-8"
            >
              <div className="w-2 h-2 bg-accentcyan rounded-full animate-pulse" />
              <span className="text-accentcyan font-mono text-sm tracking-widest uppercase">System Online</span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-heading text-5xl md:text-7xl lg:text-8xl text-primaryForeground leading-[0.9] tracking-tight mb-8"
            >
              BUILDING<br />
              YOUR<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">DIGITAL</span><br />
              EMPIRE
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="font-paragraph text-lg md:text-xl text-gray-400 mb-12 max-w-md leading-relaxed"
            >
              Complete business infrastructure with AI-powered automation. 
              Designing and manufacturing advanced, high-efficiency digital solutions.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              {!isRegistered ? (
                <Link 
                  to="/register"
                  className="group relative inline-flex items-center justify-center px-8 py-4 bg-accentcyan text-primary font-heading text-lg rounded-full overflow-hidden transition-transform hover:scale-105"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Start Free Trial <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity" />
                </Link>
              ) : (
                <div className="flex flex-col gap-4">
                  <div className="bg-accentcyan/10 border border-accentcyan/30 rounded-full px-8 py-4">
                    <p className="font-heading text-lg text-accentcyan">
                      Welcome back, {registeredUser?.firstName}! 🚀
                    </p>
                    <p className="font-paragraph text-sm text-accentcyan/80 mt-1">
                      Your 30-day trial is active
                    </p>
                  </div>
                  <Link 
                    to="/ai-agent-builder"
                    className="group relative inline-flex items-center justify-center px-8 py-4 bg-accentcyan text-primary font-heading text-lg rounded-full overflow-hidden transition-transform hover:scale-105"
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      Go to Builder <Rocket className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </span>
                    <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity" />
                  </Link>
                </div>
              )}
            </motion.div>
          </div>
        </div>

        {/* Right Image Panel */}
        <div className="w-full lg:w-1/2 h-[50vh] lg:h-screen relative overflow-hidden">
          <div className="absolute inset-0 bg-primary/20 z-10 mix-blend-multiply" />
          <ParallaxImage 
            src="https://static.wixstatic.com/media/12d367_71ebdd7141d041e4be3d91d80d4578dd~mv2.png"
            id="hero-turbine-tech"
            alt="Abstract technological infrastructure visualization"
            className="w-full h-full grayscale contrast-125 brightness-90"
          />
          
          {/* Decorative Overlay Elements */}
          <div className="absolute bottom-12 left-12 z-20 hidden lg:block">
            <div className="flex gap-8 text-white/60 font-mono text-xs tracking-widest">
              <span>LAT: 34.0522° N</span>
              <span>LNG: 118.2437° W</span>
              <span>SYS: ACTIVE</span>
            </div>
          </div>
        </div>
      </section>

      {/* CORE FEATURES - Bento Grid Style */}
      <section className="py-32 bg-secondary relative">
        <div className="max-w-[120rem] mx-auto px-6 md:px-12">
          <Reveal className="mb-20 max-w-4xl">
            <h2 className="font-heading text-4xl md:text-6xl text-primary mb-6">
              INFRASTRUCTURE <span className="text-gray-400">/ CORE</span>
            </h2>
            <p className="font-paragraph text-xl text-gray-600 max-w-2xl">
              We provide the foundational bedrock for your digital presence. 
              Robust, scalable, and completely free during your trial.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORE_FEATURES.map((feature, index) => (
              <Reveal key={feature.id} delay={index * 100} className="h-full">
                <Link to={feature.link} className="block h-full group">
                  <div className="h-full p-8 bg-background border border-gray-200 hover:border-accentcyan transition-colors duration-300 flex flex-col justify-between relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                      <feature.icon className="w-24 h-24 text-primary" />
                    </div>
                    
                    <div>
                      <div className="w-12 h-12 bg-primary text-white flex items-center justify-center rounded-lg mb-6 group-hover:bg-accentcyan group-hover:text-primary transition-colors">
                        <feature.icon className="w-6 h-6" />
                      </div>
                      <h3 className="font-heading text-2xl text-primary mb-3 group-hover:translate-x-2 transition-transform">
                        {feature.title}
                      </h3>
                      <p className="font-paragraph text-gray-600 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>

                    <div className="mt-8 flex items-center text-sm font-bold text-primary group-hover:text-accentcyan transition-colors">
                      CONFIGURE <ChevronRight className="w-4 h-4 ml-1" />
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* AI CAPABILITIES - Dark Mode Section */}
      <section className="py-32 bg-primary text-primaryForeground relative overflow-hidden">
        {/* Background Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#222_1px,transparent_1px),linear-gradient(to_bottom,#222_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20" />
        
        <div className="max-w-[120rem] mx-auto px-6 md:px-12 relative z-10">
          <div className="flex flex-col lg:flex-row gap-20 items-start">
            
            {/* Sticky Content */}
            <div className="lg:w-1/3 lg:sticky lg:top-32">
              <Reveal>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accentcyan/30 bg-accentcyan/10 text-accentcyan text-xs font-mono mb-6">
                  <Terminal className="w-3 h-3" />
                  <span>INTELLIGENCE MODULE</span>
                </div>
                <h2 className="font-heading text-5xl md:text-7xl mb-8 leading-none">
                  SYNTHETIC<br />
                  <span className="text-accentcyan">MIND</span>
                </h2>
                <p className="font-paragraph text-xl text-gray-400 mb-10">
                  Build AI agents tailored to your business needs. From customer service to content creation, automate everything with precision.
                </p>
                <Link 
                  to="/ai-examples"
                  className="inline-flex items-center gap-3 text-white border-b border-accentcyan pb-1 hover:text-accentcyan transition-colors"
                >
                  EXPLORE USE CASES <ArrowRight className="w-4 h-4" />
                </Link>
              </Reveal>
            </div>

            {/* Scrollable Features */}
            <div className="lg:w-2/3 space-y-8">
              {AI_CAPABILITIES.map((cap, index) => (
                <Reveal key={cap.id} delay={index * 150}>
                  <div className="group relative p-10 bg-white/5 border border-white/10 hover:border-accentcyan/50 transition-all duration-500 rounded-2xl overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-accentcyan/0 via-accentcyan/5 to-accentcyan/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                    
                    <div className="flex flex-col md:flex-row gap-8 items-start relative z-10">
                      <div className="w-16 h-16 bg-black border border-white/20 rounded-xl flex items-center justify-center shrink-0 group-hover:border-accentcyan group-hover:shadow-[0_0_30px_-5px_rgba(0,240,255,0.3)] transition-all">
                        <cap.icon className="w-8 h-8 text-white group-hover:text-accentcyan transition-colors" />
                      </div>
                      <div>
                        <h3 className="font-heading text-3xl mb-4 group-hover:text-accentcyan transition-colors">
                          {cap.title}
                        </h3>
                        <p className="font-paragraph text-lg text-gray-400 leading-relaxed">
                          {cap.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}

              {/* Visual Element */}
              <Reveal delay={400}>
                <div className="mt-12 relative h-[400px] rounded-2xl overflow-hidden border border-white/10">
                  <Image 
                    src="https://static.wixstatic.com/media/b0d112_bd33ddea499d4bdb93803d894115d76a~mv2.png?originWidth=1152&originHeight=384"
                    alt="AI Processing Dashboard"
                    className="w-full h-full object-cover opacity-60 hover:opacity-80 transition-opacity duration-700"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black to-transparent">
                    <div className="font-mono text-xs text-accentcyan">
                      {'>'} PROCESSING STREAM...
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* TOOLS MARQUEE - Horizontal Flow */}
      <section className="py-24 bg-secondary overflow-hidden">
        <div className="max-w-[120rem] mx-auto px-6 md:px-12 mb-12">
          <h2 className="font-heading text-3xl md:text-4xl text-center">INTEGRATED POWER TOOLS</h2>
        </div>
        
        <div className="relative flex overflow-x-hidden group">
          <div className="animate-marquee flex gap-8 whitespace-nowrap py-4">
            {[...AI_TOOLS, ...AI_TOOLS, ...AI_TOOLS].map((tool, idx) => (
              <div 
                key={`${tool.id}-${idx}`}
                className="inline-flex items-center gap-4 px-8 py-4 bg-background border border-gray-200 rounded-full hover:border-accentcyan hover:shadow-lg transition-all cursor-default"
              >
                <tool.icon className="w-5 h-5 text-primary" />
                <span className="font-heading text-lg tracking-wide">{tool.name}</span>
              </div>
            ))}
          </div>
          
          <div className="absolute top-0 animate-marquee2 flex gap-8 whitespace-nowrap py-4">
            {[...AI_TOOLS, ...AI_TOOLS, ...AI_TOOLS].map((tool, idx) => (
              <div 
                key={`${tool.id}-${idx}-dup`}
                className="inline-flex items-center gap-4 px-8 py-4 bg-background border border-gray-200 rounded-full hover:border-accentcyan hover:shadow-lg transition-all cursor-default"
              >
                <tool.icon className="w-5 h-5 text-primary" />
                <span className="font-heading text-lg tracking-wide">{tool.name}</span>
              </div>
            ))}
          </div>
        </div>
        
        <style>{`
          .animate-marquee { animation: marquee 25s linear infinite; }
          .animate-marquee2 { animation: marquee2 25s linear infinite; }
          @keyframes marquee {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-100%); }
          }
          @keyframes marquee2 {
            0% { transform: translateX(100%); }
            100% { transform: translateX(0%); }
          }
        `}</style>
      </section>

      {/* CTA SECTION - High Contrast */}
      {!isRegistered ? (
        <section className="relative py-32 bg-accentcyan overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
          
          <div className="max-w-[120rem] mx-auto px-6 md:px-12 relative z-10">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
              
              <div className="lg:w-1/2">
                <Reveal>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
                      <Clock className="w-8 h-8 text-accentcyan" />
                    </div>
                    <span className="font-heading text-2xl text-primary">LIMITED OFFER</span>
                  </div>
                  
                  <h2 className="font-heading text-6xl md:text-8xl text-primary mb-8 leading-[0.9]">
                    30 DAYS<br />
                    <span className="text-white">FREE TRIAL</span>
                  </h2>
                  
                  <p className="font-paragraph text-xl text-primary/80 max-w-xl mb-10">
                    Experience the full power of the Triune Delta platform. 
                    No restrictions. No credit card required. Just pure potential.
                  </p>

                  <Link 
                    to="/register"
                    className="inline-block bg-primary text-white font-heading text-xl px-12 py-6 rounded-full hover:bg-white hover:text-primary transition-all transform hover:-translate-y-1 shadow-xl"
                  >
                    INITIALIZE TRIAL
                  </Link>
                </Reveal>
              </div>

              <div className="lg:w-1/2 w-full">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {TRIAL_BENEFITS.map((benefit, index) => (
                    <Reveal key={benefit.id} delay={index * 100}>
                      <div className="bg-white/20 backdrop-blur-sm p-8 rounded-2xl border border-white/30 hover:bg-white/30 transition-colors">
                        <benefit.icon className="w-10 h-10 text-primary mb-4" />
                        <h3 className="font-heading text-xl text-primary mb-2">{benefit.title}</h3>
                        <p className="font-paragraph text-sm text-primary/70">{benefit.text}</p>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </section>
      ) : (
        <section className="relative py-32 bg-primary overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#222_1px,transparent_1px),linear-gradient(to_bottom,#222_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20" />
          
          <div className="max-w-[120rem] mx-auto px-6 md:px-12 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center"
            >
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-accentcyan/30 bg-accentcyan/10 text-accentcyan text-sm font-heading mb-8">
                <Rocket className="w-4 h-4" />
                <span>TRIAL ACTIVE</span>
              </div>
              
              <h2 className="font-heading text-5xl md:text-7xl text-primaryForeground mb-6">
                Welcome to Your<br />
                <span className="text-accentcyan">AI-Powered Future</span>
              </h2>
              
              <p className="font-paragraph text-xl text-primaryForeground/80 max-w-2xl mx-auto mb-12">
                Your 30-day trial is now active. Start building custom AI agents, access all premium tools, and transform your business operations.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
                <Reveal delay={0}>
                  <div className="bg-white/5 border border-white/10 rounded-lg p-6 hover:border-accentcyan/50 transition-colors">
                    <Briefcase className="w-8 h-8 text-accentcyan mb-4 mx-auto" />
                    <h3 className="font-heading text-lg text-primaryForeground mb-2">Company</h3>
                    <p className="font-paragraph text-sm text-primaryForeground/70">{registeredUser?.company}</p>
                  </div>
                </Reveal>
                
                <Reveal delay={100}>
                  <div className="bg-white/5 border border-white/10 rounded-lg p-6 hover:border-accentcyan/50 transition-colors">
                    <Settings className="w-8 h-8 text-accentcyan mb-4 mx-auto" />
                    <h3 className="font-heading text-lg text-primaryForeground mb-2">Business Type</h3>
                    <p className="font-paragraph text-sm text-primaryForeground/70 capitalize">{registeredUser?.businessType}</p>
                  </div>
                </Reveal>
                
                <Reveal delay={200}>
                  <div className="bg-white/5 border border-white/10 rounded-lg p-6 hover:border-accentcyan/50 transition-colors">
                    <Zap className="w-8 h-8 text-accentcyan mb-4 mx-auto" />
                    <h3 className="font-heading text-lg text-primaryForeground mb-2">AI Interest</h3>
                    <p className="font-paragraph text-sm text-primaryForeground/70 capitalize">{registeredUser?.aiAgentInterest?.replace('-', ' ')}</p>
                  </div>
                </Reveal>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link 
                  to="/ai-agent-builder"
                  className="inline-flex items-center justify-center gap-2 bg-accentcyan text-primary font-heading text-base px-8 py-4 rounded-full hover:bg-accentcyan/90 transition-all transform hover:scale-105"
                >
                  <Rocket className="w-5 h-5" />
                  Start Building
                </Link>
                <Link 
                  to="/ai-examples"
                  className="inline-flex items-center justify-center gap-2 border-2 border-accentcyan text-accentcyan font-heading text-base px-8 py-4 rounded-full hover:bg-accentcyan/10 transition-all"
                >
                  <Sparkles className="w-5 h-5" />
                  Explore Examples
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}