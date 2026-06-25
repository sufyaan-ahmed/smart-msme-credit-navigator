'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion, useScroll, useTransform } from 'framer-motion';
// ScrollVelocity removed due to build compatibility
import TargetCursor from '@/components/ui/TargetCursor';
import SmoothScroll from '@/components/ui/SmoothScroll';
import SplitText from '@/components/ui/SplitText';
import ScrollVelocity from '@/components/ui/ScrollVelocity';
import CardSwap, { Card } from '@/components/ui/CardSwap';
import TiltedCard from '@/components/ui/TiltedCard';
import Carousel, { CarouselItem } from '@/components/ui/Carousel';
import SpotlightCard from '@/components/ui/SpotlightCard';
import {
  BarChart3, Shield, Zap, Brain, Upload, TrendingUp,
  ArrowRight, Check, ChevronRight, Globe, Lock, Sparkles,
  LineChart, PieChart, Activity, CreditCard, Building2,
  Star, Quote
} from 'lucide-react';

/* ─── Animated Counter ────────────────────────────────────────────── */
function AnimatedCounter({ target, duration = 2000, prefix = '', suffix = '' }: {
  target: number; duration?: number; prefix?: string; suffix?: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target, duration]);

  return <span ref={ref}>{prefix}{count.toLocaleString()}{suffix}</span>;
}

/* ─── Floating 3D Card ────────────────────────────────────────────── */
function FloatingCard({ children, delay = 0, className = '' }: {
  children: React.ReactNode; delay?: number; className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateX: 15 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className={className}
      style={{ perspective: '1000px' }}
    >
      {children}
    </motion.div>
  );
}

/* ─── Glass Card ──────────────────────────────────────────────────── */
function GlassCard({ children, className = '', glow = false }: {
  children: React.ReactNode; className?: string; glow?: boolean;
}) {
  return (
    <div className={`relative rounded-2xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-xl ${glow ? 'shadow-[0_0_40px_rgba(59,130,246,0.15)]' : 'shadow-[0_8px_32px_rgba(0,0,0,0.3)]'} ${className}`}>
      {children}
    </div>
  );
}

/* ─── Navigation ──────────────────────────────────────────────────── */
function LandingNav() {
  const [scrolled, setScrolled] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#0B1120]/80 backdrop-blur-xl border-b border-white/[0.06]' : 'bg-transparent'}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/25">
            <BarChart3 className="w-4 h-4 text-white" />
          </div>
          <span className="font-display font-bold text-white text-lg tracking-tight">
            CreditNav
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {['Features', 'Pricing', 'About'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm text-slate-400 hover:text-white transition-colors duration-200 cursor-pointer"
            >
              {item}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => router.push('/dashboard')}
            className="cursor-target text-sm text-slate-300 hover:text-white transition-colors duration-200 cursor-pointer px-4 py-2"
          >
            Sign In
          </button>
          <button
            onClick={() => router.push('/dashboard')}
            className="cursor-target text-sm font-medium text-white bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-lg transition-all duration-200 cursor-pointer shadow-lg shadow-blue-600/25 hover:shadow-blue-500/40"
          >
            Get Started
          </button>
        </div>
      </div>
    </motion.nav>
  );
}

/* ─── Hero Section ────────────────────────────────────────────────── */
function HeroSection() {
  const router = useRouter();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background gradient mesh */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-blue-400/10 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-amber-500/5 rounded-full blur-[80px]" />
      </div>

      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Copy */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-blue-500/20 bg-blue-500/10 mb-6">
              <Sparkles className="w-3.5 h-3.5 text-blue-400" />
              <span className="text-xs font-medium text-blue-300 tracking-wide uppercase">
                AI-Powered Credit Scoring
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-white leading-[1.1] tracking-tight mb-6">
              Turn Informal Records Into{' '}
              <span className="bg-gradient-to-r from-blue-400 via-blue-300 to-amber-400 bg-clip-text text-transparent">
                Bank-Ready
              </span>{' '}
              Financial Profiles
            </h1>

            <p className="text-lg text-slate-400 leading-relaxed max-w-lg mb-8">
              <SplitText
                text="Pakistan's first AI-driven alternative credit scoring system. Transform WhatsApp receipts, Excel data, and cash transactions into institutional-grade credit profiles in under 60 seconds."
                splitType="words"
                delay={20}
                duration={0.6}
                ease="power2.out"
                from={{ opacity: 0, y: 20 }}
                to={{ opacity: 1, y: 0 }}
                threshold={0.1}
                rootMargin="-50px"
                textAlign="left"
              />
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => router.push('/dashboard')}
                className="cursor-target group inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-xl transition-all duration-300 cursor-pointer shadow-lg shadow-blue-600/25 hover:shadow-blue-500/40 hover:scale-[1.02]"
              >
                Start Free Assessment
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => router.push('/dashboard')}
                className="cursor-target inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-white/10 hover:border-white/20 text-slate-300 hover:text-white font-medium rounded-xl transition-all duration-300 cursor-pointer bg-white/[0.03] hover:bg-white/[0.06]"
              >
                Watch Demo
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-6 mt-10 pt-8 border-t border-white/[0.06]">
              <div>
                <p className="text-2xl font-mono font-bold text-white">
                  <AnimatedCounter target={2847} suffix="+" />
                </p>
                <p className="text-xs text-slate-500 mt-0.5">Businesses Scored</p>
              </div>
              <div className="w-px h-10 bg-white/[0.06]" />
              <div>
                <p className="text-2xl font-mono font-bold text-white">
                  <AnimatedCounter target={94} suffix="%" />
                </p>
                <p className="text-xs text-slate-500 mt-0.5">Accuracy Rate</p>
              </div>
              <div className="w-px h-10 bg-white/[0.06]" />
              <div>
                <p className="text-2xl font-mono font-bold text-white">
                  PKR <AnimatedCounter target={2} suffix=".1B" />
                </p>
                <p className="text-xs text-slate-500 mt-0.5">Loans Facilitated</p>
              </div>
            </div>
          </motion.div>

          {/* Right: 3D Floating Dashboard Preview */}
          <motion.div
            initial={{ opacity: 0, x: 40, rotateY: -10 }}
            animate={{ opacity: 1, x: 0, rotateY: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative hidden lg:block"
            style={{ perspective: '1200px' }}
          >
            <div className="relative" style={{ transformStyle: 'preserve-3d' }}>
              {/* Main dashboard card */}
              <FloatingCard delay={0.3}>
                <GlassCard glow className="p-6">
                  {/* Score header */}
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <p className="text-xs text-slate-500 uppercase tracking-wider">Credit Score</p>
                      <p className="text-4xl font-mono font-bold text-white mt-1">742</p>
                    </div>
                    <div className="px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                      <span className="text-xs font-medium text-emerald-400">Low Risk</span>
                    </div>
                  </div>

                  {/* Mini chart */}
                  <div className="h-32 mb-6 relative">
                    <svg viewBox="0 0 400 100" className="w-full h-full" preserveAspectRatio="none">
                      <defs>
                        <linearGradient id="heroGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.3" />
                          <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <motion.path
                        d="M0,80 C50,70 100,40 150,50 C200,60 250,20 300,30 C350,40 380,15 400,10"
                        fill="none"
                        stroke="#3B82F6"
                        strokeWidth="2.5"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 2, delay: 0.8, ease: 'easeOut' }}
                      />
                      <motion.path
                        d="M0,80 C50,70 100,40 150,50 C200,60 250,20 300,30 C350,40 380,15 400,10 L400,100 L0,100 Z"
                        fill="url(#heroGrad)"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 1.5 }}
                      />
                    </svg>
                    <div className="absolute bottom-0 left-0 right-0 flex justify-between text-[10px] text-slate-600 px-1">
                      <span>Jan</span><span>Mar</span><span>May</span><span>Jul</span><span>Sep</span><span>Nov</span>
                    </div>
                  </div>

                  {/* Stats row */}
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { label: 'Revenue', value: 'PKR 850K', color: 'text-emerald-400' },
                      { label: 'Expenses', value: 'PKR 640K', color: 'text-rose-400' },
                      { label: 'Trend', value: '+12.5%', color: 'text-emerald-400' },
                    ].map((stat) => (
                      <div key={stat.label} className="rounded-lg bg-white/[0.03] border border-white/[0.05] p-3">
                        <p className="text-[10px] text-slate-500 uppercase tracking-wider">{stat.label}</p>
                        <p className={`text-sm font-mono font-semibold mt-0.5 ${stat.color}`}>{stat.value}</p>
                      </div>
                    ))}
                  </div>
                </GlassCard>
              </FloatingCard>

              {/* Floating accent card - top right */}
              <FloatingCard delay={0.6} className="absolute -top-6 -right-8 z-20">
                <GlassCard className="p-4 w-48">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-7 h-7 rounded-lg bg-blue-500/10 flex items-center justify-center">
                      <Brain className="w-3.5 h-3.5 text-blue-400" />
                    </div>
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider">AI Analysis</span>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-lg font-mono font-bold text-white">98.2%</span>
                    <span className="text-[10px] text-emerald-400">confidence</span>
                  </div>
                  <div className="mt-2 h-1 rounded-full bg-white/[0.06] overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-blue-500 to-blue-400 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: '98.2%' }}
                      transition={{ duration: 1.5, delay: 1.2, ease: 'easeOut' }}
                    />
                  </div>
                </GlassCard>
              </FloatingCard>

              {/* Floating accent card - bottom left */}
              <FloatingCard delay={0.8} className="absolute -bottom-4 -left-6 z-20">
                <GlassCard className="p-4 w-52">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-7 h-7 rounded-lg bg-amber-500/10 flex items-center justify-center">
                      <CreditCard className="w-3.5 h-3.5 text-amber-400" />
                    </div>
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider">Match Found</span>
                  </div>
                  <p className="text-sm font-medium text-white">Meezan Bank</p>
                  <p className="text-[10px] text-slate-500 mt-0.5">SME Finance — 92% match</p>
                </GlassCard>
              </FloatingCard>

              {/* Floating accent card - right middle */}
              <FloatingCard delay={1.0} className="absolute top-1/2 -right-12 z-10">
                <GlassCard className="p-3 w-40">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-md bg-emerald-500/10 flex items-center justify-center">
                      <Shield className="w-3 h-3 text-emerald-400" />
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-400">Risk Level</p>
                      <p className="text-xs font-semibold text-emerald-400">Low</p>
                    </div>
                  </div>
                </GlassCard>
              </FloatingCard>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ─── Trust Badges ────────────────────────────────────────────────── */
function TrustBadges() {
  const partners = [
    { name: 'Meezan Bank', icon: Building2 },
    { name: 'Bank Alfalah', icon: Building2 },
    { name: 'HBL', icon: Building2 },
    { name: 'UBL', icon: Building2 },
    { name: 'JS Bank', icon: Building2 },
    { name: 'Silk Bank', icon: Building2 },
  ];

  return (
    <section className="relative py-16 border-t border-white/[0.04]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <p className="text-xs text-slate-500 uppercase tracking-[0.2em] font-medium">
            Trusted by Leading Islamic & Conventional Banks
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
          {partners.map((partner, i) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="flex items-center gap-2.5 text-slate-600 hover:text-slate-400 transition-colors duration-300 cursor-default"
            >
              <partner.icon className="w-5 h-5" />
              <span className="text-sm font-medium tracking-wide">{partner.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Features Section ────────────────────────────────────────────── */
function FeaturesSection() {
  const features = [
    {
      icon: Upload,
      title: 'Smart Data Ingestion',
      description: 'Drop WhatsApp chats, Excel sheets, or receipts. Our AI extracts financial data from any informal format automatically.',
      color: 'from-blue-500/20 to-blue-600/5',
      iconColor: 'text-blue-400',
      iconBg: 'bg-blue-500/10',
    },
    {
      icon: Brain,
      title: 'AI Credit Analysis',
      description: 'XGBoost models trained on Pakistani SME data patterns generate institutional-grade credit scores with confidence intervals.',
      color: 'from-purple-500/20 to-purple-600/5',
      iconColor: 'text-purple-400',
      iconBg: 'bg-purple-500/10',
    },
    {
      icon: TrendingUp,
      title: 'Cashflow Forecasting',
      description: '30 and 90-day predictive cashflow models help SMEs plan and banks assess repayment capacity with precision.',
      color: 'from-emerald-500/20 to-emerald-600/5',
      iconColor: 'text-emerald-400',
      iconBg: 'bg-emerald-500/10',
    },
    {
      icon: Shield,
      title: 'Risk Assessment',
      description: 'Multi-factor risk profiling identifies strengths and vulnerabilities, giving both borrowers and lenders clear visibility.',
      color: 'from-amber-500/20 to-amber-600/5',
      iconColor: 'text-amber-400',
      iconBg: 'bg-amber-500/10',
    },
    {
      icon: Building2,
      title: 'Bank Matchmaking',
      description: 'Intelligent matching algorithm pairs SMEs with the most suitable lenders based on risk appetite and loan requirements.',
      color: 'from-rose-500/20 to-rose-600/5',
      iconColor: 'text-rose-400',
      iconBg: 'bg-rose-500/10',
    },
    {
      icon: Globe,
      title: 'Multilingual Support',
      description: 'Full Urdu, English, and Roman Urdu interface. Designed for the diverse linguistic landscape of Pakistani businesses.',
      color: 'from-cyan-500/20 to-cyan-600/5',
      iconColor: 'text-cyan-400',
      iconBg: 'bg-cyan-500/10',
    },
  ];

  return (
    <section id="features" className="relative py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-xs text-blue-400 uppercase tracking-[0.2em] font-medium mb-3">
            Capabilities
          </p>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-4">
            Everything You Need to{' '}
            <span className="bg-gradient-to-r from-blue-400 to-amber-400 bg-clip-text text-transparent">
              Financial Inclusion
            </span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            <SplitText
              text="From raw informal data to bank-ready financial profiles — our AI pipeline handles the entire transformation."
              splitType="words"
              delay={20}
              duration={0.6}
              ease="power2.out"
              from={{ opacity: 0, y: 20 }}
              to={{ opacity: 1, y: 0 }}
              threshold={0.1}
              rootMargin="-50px"
            />
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row items-start gap-12">
          <div className="flex-1 space-y-6">
            {features.map((feature, i) => (
              <div key={feature.title} className="flex items-start gap-4 p-4 rounded-xl border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.04] transition-colors duration-300">
                <div className={`w-11 h-11 rounded-xl ${feature.iconBg} flex items-center justify-center flex-shrink-0`}>
                  <feature.icon className={`w-5 h-5 ${feature.iconColor}`} />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-white mb-1">{feature.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="hidden lg:block flex-1 relative" style={{ height: '600px' }}>
            <CardSwap
              cardDistance={60}
              verticalDistance={70}
              delay={4000}
              pauseOnHover={true}
              skewAmount={6}
              easing="elastic"
              width={420}
              height={280}
            >
              {features.map((feature, i) => (
                <Card key={feature.title}>
                  <div className="p-6 h-full flex flex-col justify-between">
                    <div>
                      <div className={`w-11 h-11 rounded-xl ${feature.iconBg} flex items-center justify-center mb-4`}>
                        <feature.icon className={`w-5 h-5 ${feature.iconColor}`} />
                      </div>
                      <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                      <p className="text-sm text-slate-400 leading-relaxed">{feature.description}</p>
                    </div>
                    <div className="flex items-center gap-2 text-blue-400 text-sm font-medium mt-4">
                      <span>Learn more</span>
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  </div>
                </Card>
              ))}
            </CardSwap>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── How It Works ────────────────────────────────────────────────── */
function HowItWorks() {
  const steps = [
    {
      number: '01',
      title: 'Upload Your Data',
      description: 'Drag & drop WhatsApp exports, Excel files, or snap receipts. We accept CSV, XLSX, JPG, and PNG.',
      icon: Upload,
    },
    {
      number: '02',
      title: 'AI Extracts & Analyzes',
      description: 'Our NLP and OCR engines parse informal records into structured financial data in seconds.',
      icon: Brain,
    },
    {
      number: '03',
      title: 'Get Your Score',
      description: 'Receive a comprehensive credit profile with risk assessment, cashflow forecast, and bank matching.',
      icon: LineChart,
    },
  ];

  return (
    <section className="relative py-24">
      {/* Subtle divider gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/10 to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-xs text-blue-400 uppercase tracking-[0.2em] font-medium mb-3">
            How It Works
          </p>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white">
            Three Steps to{' '}
            <span className="bg-gradient-to-r from-blue-400 to-amber-400 bg-clip-text text-transparent">
              Financial Visibility
            </span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="relative"
            >
              <TiltedCard
                containerHeight="320px"
                containerWidth="100%"
                imageHeight="320px"
                imageWidth="100%"
                rotateAmplitude={10}
                scaleOnHover={1.05}
                showMobileWarning={false}
                showTooltip={false}
                displayOverlayContent={true}
                overlayContent={
                  <div className="w-full h-full rounded-2xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-xl p-8 text-center flex flex-col items-center justify-center">
                    <div className="text-5xl font-mono font-bold text-white/[0.04] mb-4">
                      {step.number}
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center mx-auto mb-5">
                      <step.icon className="w-5 h-5 text-blue-400" />
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-3">{step.title}</h3>
                    <p className="text-sm text-slate-400 leading-relaxed">{step.description}</p>
                  </div>
                }
              />

              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-4 w-8 border-t border-dashed border-white/[0.1]" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Pricing Section ─────────────────────────────────────────────── */
function PricingSection() {
  const plans = [
    {
      name: 'Starter',
      description: 'Perfect for individual micro-enterprises',
      price: 'Free',
      period: 'forever',
      features: [
        '5 assessments per month',
        'Basic credit score',
        'Cashflow summary',
        'Email support',
      ],
      cta: 'Start Free',
      highlighted: false,
    },
    {
      name: 'Professional',
      description: 'For growing SMEs and small businesses',
      price: 'PKR 4,999',
      period: '/month',
      features: [
        'Unlimited assessments',
        'Detailed credit report',
        '90-day cashflow forecast',
        'Bank matchmaking',
        'Priority support',
        'WhatsApp bot access',
      ],
      cta: 'Start 14-Day Trial',
      highlighted: true,
    },
    {
      name: 'Enterprise',
      description: 'For banks and financial institutions',
      price: 'Custom',
      period: '',
      features: [
        'API access',
        'Bulk assessment',
        'Custom risk models',
        'White-label dashboard',
        'Dedicated account manager',
        'SLA guarantee',
      ],
      cta: 'Contact Sales',
      highlighted: false,
    },
  ];

  return (
    <section id="pricing" className="relative py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-xs text-blue-400 uppercase tracking-[0.2em] font-medium mb-3">
            Pricing
          </p>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-4">
            Plans That Scale With{' '}
            <span className="bg-gradient-to-r from-blue-400 to-amber-400 bg-clip-text text-transparent">
              Your Business
            </span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Start free, upgrade when you need more. No hidden fees.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`relative ${plan.highlighted ? 'md:scale-105 md:z-10' : ''}`}
            >
              {plan.highlighted && (
                <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-blue-500/40 via-blue-500/10 to-transparent pointer-events-none" />
              )}
              <SpotlightCard
                className={`p-7 h-full flex flex-col ${plan.highlighted ? 'border-blue-500/30' : ''}`}
                spotlightColor={plan.highlighted ? 'rgba(59, 130, 246, 0.3)' : 'rgba(255, 255, 255, 0.15)'}
              >
                {plan.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-blue-600 text-[10px] font-semibold text-white uppercase tracking-wider z-10">
                    Most Popular
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-white mb-1">{plan.name}</h3>
                  <p className="text-xs text-slate-500">{plan.description}</p>
                </div>

                <div className="mb-6">
                  <span className="text-3xl font-mono font-bold text-white">{plan.price}</span>
                  {plan.period && (
                    <span className="text-sm text-slate-500 ml-1">{plan.period}</span>
                  )}
                </div>

                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-slate-300">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  className={`cursor-target w-full py-3 rounded-xl font-medium text-sm transition-all duration-300 ${
                    plan.highlighted
                      ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/25 hover:shadow-blue-500/40 hover:scale-[1.02]'
                      : 'bg-white/[0.05] hover:bg-white/[0.1] text-white border border-white/[0.08] hover:border-white/[0.15]'
                  }`}
                >
                  {plan.cta}
                </button>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Testimonial ─────────────────────────────────────────────────── */
function TestimonialSection() {
  const testimonialItems: CarouselItem[] = [
    {
      id: 1,
      title: 'Ahmad Raza — VP SME Finance, Meezan Bank',
      description: '"CreditNav transformed how we assess SME creditworthiness. We went from 3-week manual reviews to 60-second AI-powered assessments."',
      icon: <Star className="carousel-icon" />,
    },
    {
      id: 2,
      title: 'Fatima Khan — Textile Trader, Faisalabad',
      description: '"As a small trader, I never had formal financial records. CreditNav turned my WhatsApp receipts into a credit profile that banks actually accept."',
      icon: <Star className="carousel-icon" />,
    },
    {
      id: 3,
      title: 'Hassan Ali — CFO, Fresh Foods Ltd',
      description: '"The cashflow forecasting accuracy is remarkable. It helped us identify a liquidity gap 60 days before it became critical."',
      icon: <Star className="carousel-icon" />,
    },
    {
      id: 4,
      title: 'Usman Sheikh — CEO, Karachi Traders',
      description: '"We got matched with the perfect bank in minutes. The AI risk assessment gave us credibility we never had before."',
      icon: <Star className="carousel-icon" />,
    },
    {
      id: 5,
      title: 'Ayesha Malik — Founder, Lahore Crafts',
      description: '"Finally a credit system that understands informal businesses. My WhatsApp invoices became my financial passport."',
      icon: <Star className="carousel-icon" />,
    },
  ];

  return (
    <section className="relative py-24">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/10 to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-xs text-blue-400 uppercase tracking-[0.2em] font-medium mb-3">
            Testimonials
          </p>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white">
            <SplitText
              text="Loved by Businesses & Banks"
              splitType="chars"
              delay={30}
              duration={0.8}
              ease="power3.out"
              from={{ opacity: 0, y: 30 }}
              to={{ opacity: 1, y: 0 }}
              threshold={0.2}
              rootMargin="-50px"
            />
          </h2>
        </motion.div>

        <div className="flex justify-center">
          <Carousel
            items={testimonialItems}
            baseWidth={600}
            autoplay={true}
            autoplayDelay={4000}
            pauseOnHover={true}
            loop={true}
          />
        </div>
      </div>
    </section>
  );
}

/* ─── CTA Section ─────────────────────────────────────────────────── */
function CTASection() {
  const router = useRouter();

  return (
    <section className="relative py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <GlassCard glow className="p-12 text-center relative overflow-hidden">
            {/* Background accent */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-transparent to-amber-500/5 pointer-events-none" />

            <div className="relative z-10">
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-4">
                <SplitText
                  text="Ready to Unlock Your Credit Potential?"
                  splitType="chars"
                  delay={30}
                  duration={0.8}
                  ease="power3.out"
                  from={{ opacity: 0, y: 30 }}
                  to={{ opacity: 1, y: 0 }}
                  threshold={0.2}
                  rootMargin="-50px"
                />
              </h2>
              <p className="text-slate-400 max-w-lg mx-auto mb-8">
                <SplitText
                  text="Join 2,847+ Pakistani businesses already using AI-powered credit scoring to access formal financial services."
                  splitType="words"
                  delay={15}
                  duration={0.5}
                  ease="power2.out"
                  from={{ opacity: 0, y: 15 }}
                  to={{ opacity: 1, y: 0 }}
                  threshold={0.1}
                  rootMargin="-50px"
                />
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => router.push('/dashboard')}
                  className="cursor-target group inline-flex items-center justify-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-xl transition-all duration-300 cursor-pointer shadow-lg shadow-blue-600/25 hover:shadow-blue-500/40 hover:scale-[1.02]"
                >
                  Get Your Free Assessment
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="cursor-target inline-flex items-center justify-center gap-2 px-8 py-4 border border-white/10 hover:border-white/20 text-slate-300 hover:text-white font-medium rounded-xl transition-all duration-300 cursor-pointer bg-white/[0.03] hover:bg-white/[0.06]">
                  Schedule a Demo
                </button>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Footer ──────────────────────────────────────────────────────── */
function LandingFooter() {
  return (
    <footer className="border-t border-white/[0.06] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                <BarChart3 className="w-4 h-4 text-white" />
              </div>
              <span className="font-display font-bold text-white text-lg">CreditNav</span>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed">
              Pakistan&apos;s first AI-powered alternative credit scoring platform for MSMEs.
            </p>
          </div>

          {[
            {
              title: 'Product',
              links: ['Features', 'Pricing', 'API Docs', 'Changelog'],
            },
            {
              title: 'Company',
              links: ['About', 'Blog', 'Careers', 'Contact'],
            },
            {
              title: 'Legal',
              links: ['Privacy Policy', 'Terms of Service', 'Compliance'],
            },
          ].map((group) => (
            <div key={group.title}>
              <h4 className="text-sm font-semibold text-white mb-4">{group.title}</h4>
              <ul className="space-y-2.5">
                {group.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-slate-500 hover:text-slate-300 transition-colors duration-200 cursor-pointer">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-600">
            &copy; 2026 Smart MSME Credit Navigator. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {['GitHub', 'LinkedIn', 'Twitter'].map((social) => (
              <a
                key={social}
                href="#"
                className="text-xs text-slate-600 hover:text-slate-400 transition-colors duration-200 cursor-pointer"
              >
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ─── Main Landing Page ───────────────────────────────────────────── */
export default function LandingPage() {
  return (
    <SmoothScroll>
    <div className="min-h-screen bg-[#0B1120] text-white selection:bg-blue-500/30">
      <TargetCursor />
      <LandingNav />
      <HeroSection />

      {/* Scrolling Marquee */}
      <section className="relative py-10 border-y border-white/[0.04] overflow-hidden bg-[#0B1120]">
        <ScrollVelocity
          texts={['Credit Scoring', 'AI-Powered', 'Financial Inclusion', 'Smart Analytics', 'Pakistan MSMEs']}
          velocity={30}
          numCopies={4}
          className="text-white/[0.06] font-display font-bold text-4xl md:text-7xl tracking-tight"
        />
      </section>

      <TrustBadges />
      <FeaturesSection />
      <HowItWorks />
      <TestimonialSection />
      <PricingSection />
      <CTASection />
      <LandingFooter />
    </div>
    </SmoothScroll>
  );
}
