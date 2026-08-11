import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Layers, Cpu, Database, Shield, Zap, Sparkles, Code } from 'lucide-react';

interface Tech {
  name: string;
  category: string;
  icon: React.ComponentType<any>;
  level: string;
  benefit: string;
  description: string;
  color: string;
  shadowColor: string;
}

const TECH_DATA: Tech[] = [
  {
    name: 'Next.js',
    category: 'Frontend & SSR',
    icon: Zap,
    level: 'Expert (4+ Years)',
    benefit: 'Blazing speed, perfect SEO, and automatic server-side rendering.',
    description: 'Next.js is my go-to framework for building production-ready SaaS platforms and marketing sites. Its hybrid rendering models (SSR/ISR) ensure your pages load instantly, maximizing Google Search rankings and conversion rates.',
    color: 'text-white bg-black/40 border-white/20',
    shadowColor: 'rgba(255,255,255,0.1)',
  },
  {
    name: 'React 19',
    category: 'UI Library',
    icon: Code,
    level: 'Expert (6+ Years)',
    benefit: 'Highly modular, reusable components with rich interactive states.',
    description: 'React allows me to construct modular, highly maintainable frontend architectures. Utilizing the latest React 19 features (like Server Actions, useActionState, and Suspense), I build fluid, app-like user experiences with zero friction.',
    color: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
    shadowColor: 'rgba(6,182,212,0.15)',
  },
  {
    name: 'TypeScript',
    category: 'Programming Language',
    icon: Shield,
    level: 'Expert (5+ Years)',
    benefit: 'Strict type-safety, eliminating 99% of runtime exceptions.',
    description: 'I write 100% clean, strongly-typed TypeScript. This ensures that the code delivered to your team is self-documenting, extremely robust, and easily refactored, saving hundreds of hours of future maintenance overhead.',
    color: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
    shadowColor: 'rgba(59,130,246,0.15)',
  },
  {
    name: 'Node.js',
    category: 'Backend Engine',
    icon: Cpu,
    level: 'Expert (5+ Years)',
    benefit: 'Asynchronous, high-throughput backend APIs with low latency.',
    description: 'Using Node.js and Express/NestJS, I engineer scalable server-side systems, secure REST/GraphQL endpoints, and background worker queues capable of handling heavy concurrent traffic effortlessly.',
    color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    shadowColor: 'rgba(16,185,129,0.15)',
  },
  {
    name: 'Tailwind CSS',
    category: 'Styling Framework',
    icon: Layers,
    level: 'Expert (5+ Years)',
    benefit: 'Utility-first CSS resulting in tiny bundles and fluid responsiveness.',
    description: 'Tailwind CSS allows me to translate complex Figma visual designs into pixel-perfect, responsive CSS in record time. Using Tailwind v4, I build modular design tokens that adapt beautifully to mobile, tablet, and dark mode.',
    color: 'text-teal-400 bg-teal-500/10 border-teal-500/20',
    shadowColor: 'rgba(20,184,166,0.15)',
  },
  {
    name: 'PostgreSQL',
    category: 'Database System',
    icon: Database,
    level: 'Advanced',
    benefit: 'Enterprise-grade relational storage with high integrity.',
    description: 'I design optimized relational database schemas in PostgreSQL, utilizing Prisma or Drizzle ORM. I write efficient queries, indexes, and transaction pipelines to keep your data secure, integrated, and rapidly retrievable.',
    color: 'text-sky-400 bg-sky-500/10 border-sky-500/20',
    shadowColor: 'rgba(14,165,233,0.15)',
  },
  {
    name: 'Figma',
    category: 'UI/UX & Prototyping',
    icon: Terminal,
    level: 'Advanced',
    benefit: 'Pixel-perfect wireframes, user flows, and interactive design systems.',
    description: 'Before writing a single line of code, I design complete visual frameworks in Figma. I build responsive layouts, consistent typography tokens, and interactive prototypes to align on design before development starts.',
    color: 'text-fuchsia-400 bg-fuchsia-500/10 border-fuchsia-500/20',
    shadowColor: 'rgba(217,70,239,0.15)',
  },
  {
    name: 'Stripe Payments',
    category: 'Payment Infrastructure',
    icon: Sparkles,
    level: 'Expert',
    benefit: 'Secure global checkout, subscription billing, and tax handling.',
    description: 'I integrate Stripe Checkout, Customer Portals, and Stripe Billing to monetize your SaaS or e-commerce store. I set up secure webhooks to handle real-time subscription lifecycle events with 100% reliability.',
    color: 'text-violet-400 bg-violet-500/10 border-violet-500/20',
    shadowColor: 'rgba(139,92,246,0.15)',
  },
];

export const TechStack: React.FC = () => {
  const [selectedTech, setSelectedTech] = useState<Tech>(TECH_DATA[0]);

  return (
    <section id="about-tech" className="relative py-24 bg-[#0D0F12] border-t border-white/5">
      {/* Background Gradients */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-violet-600/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[450px] h-[450px] rounded-full bg-cyan-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-xs font-semibold mb-4">
            Interactive Ecosystem
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight mb-4">
            My Professional{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400">
              Tech Stack
            </span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base">
            Click on any technology icon below to explore how I leverage it to deliver high-performance, secure, and business-focused applications.
          </p>
        </div>

        {/* Interactive Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Side: Tech Grid (7 cols) */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {TECH_DATA.map((tech) => {
              const IconComp = tech.icon;
              const isSelected = selectedTech.name === tech.name;
              return (
                <button
                  key={tech.name}
                  onClick={() => setSelectedTech(tech)}
                  className={`group relative p-5 rounded-2xl border text-left transition-all duration-300 flex flex-col justify-between min-h-[140px] ${
                    isSelected
                      ? 'bg-[#161920] border-white/20 shadow-2xl'
                      : 'bg-[#161920]/40 border-white/5 hover:border-white/10 hover:bg-[#161920]/80'
                  }`}
                  style={{
                    boxShadow: isSelected ? `0 10px 30px -10px ${tech.shadowColor}` : 'none',
                  }}
                >
                  {/* Icon */}
                  <div className={`p-3 rounded-xl border self-start transition-all duration-300 ${
                    isSelected
                      ? tech.color + ' scale-110'
                      : 'bg-white/5 border-white/5 text-gray-400 group-hover:text-white group-hover:bg-white/10'
                  }`}>
                    <IconComp className="w-5 h-5" />
                  </div>

                  {/* Text */}
                  <div className="mt-4">
                    <h3 className={`text-sm font-bold tracking-tight transition-colors ${
                      isSelected ? 'text-white' : 'text-gray-400 group-hover:text-white'
                    }`}>
                      {tech.name}
                    </h3>
                    <p className="text-xxs text-gray-500 font-semibold mt-0.5">
                      {tech.category}
                    </p>
                  </div>

                  {/* Active Indicator bar */}
                  {isSelected && (
                    <motion.div
                      layoutId="activeTechBar"
                      className="absolute bottom-0 left-4 right-4 h-0.5 bg-gradient-to-r from-violet-500 to-cyan-400 rounded-full"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Side: Detailed View Card (5 cols) */}
          <div className="lg:col-span-5">
            <div className="h-full bg-[#161920] border border-white/10 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden">
              {/* Corner Glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedTech.name}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  {/* Badge & Title */}
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-xl border ${selectedTech.color}`}>
                      {React.createElement(selectedTech.icon, { className: 'w-6 h-6' })}
                    </div>
                    <div>
                      <span className="text-xxs font-bold uppercase tracking-wider text-cyan-400">
                        {selectedTech.category}
                      </span>
                      <h3 className="text-2xl font-black text-white tracking-tight">
                        {selectedTech.name}
                      </h3>
                    </div>
                  </div>

                  {/* Level & Benefit Badges */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs text-gray-300">
                      <span className="font-bold text-gray-500">Experience:</span>
                      <span className="px-2 py-0.5 rounded bg-white/5 font-semibold text-white">
                        {selectedTech.level}
                      </span>
                    </div>
                    <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 text-xs text-gray-300 font-medium leading-relaxed">
                      💡 <span className="text-white font-bold">Key Benefit:</span> {selectedTech.benefit}
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-gray-400 leading-relaxed">
                    {selectedTech.description}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Trust point indicator */}
              <div className="pt-6 border-t border-white/5 mt-6 flex items-center gap-2 text-xxs text-gray-500 font-bold uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Guaranteed 100% production-quality delivery
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
