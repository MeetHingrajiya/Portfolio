import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Github, ExternalLink, Sparkles, Layers } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  longDescription: string;
  problem: string;
  solution: string;
  impact: string;
  features: string[];
  image: string;
  tags: string[];
  liveUrl: string;
  githubUrl: string;
  completedDate: string;
}

interface PortfolioProps {
  onProjectSelect: (project: Project) => void;
}

const CATEGORIES = ['All', 'Web Apps', 'Mobile', 'UI Design'];

const PROJECTS_DATA: Project[] = [
  {
    id: 'nova-saas',
    title: 'Nova SaaS Analytics Platform',
    category: 'Web Apps',
    description: 'A cloud-based real-time analytics dashboard helping SaaS companies monitor key metrics, churn rates, and user engagement metrics in real-time.',
    longDescription: 'Nova SaaS Analytics is a comprehensive, enterprise-ready dashboard designed to digest millions of event streams and render them in real-time. Built specifically for modern product owners, it offers predictive churn modeling, cohort analysis, and automated customer journey mapping with zero lag.',
    problem: 'The client struggled with fragmented data across multiple analytics providers, leading to a 3-second latency in user metric tracking and poor decision-making due to delayed reports.',
    solution: 'Engineered a highly optimized event pipeline using Next.js, Redis cache, and Serverless Edge workers to process events under 50ms, paired with custom SVG charting and a sleek glassmorphic dark UI.',
    impact: 'Reduced metric latency from minutes to real-time (<100ms), increased customer retention insights by 34%, and saved the client over $1,200/month in third-party tooling fees.',
    features: [
      'Real-time WebSocket event ingestion pipeline',
      'Interactive cohort analysis & retention grids',
      'Configurable user-defined KPI dashboards',
      'Automated PDF report exports and Slack alerts',
      'Stripe MRR/LTV direct sync integrations',
    ],
    image: '/images/project2.jpg',
    tags: ['Next.js 14', 'TypeScript', 'Tailwind v4', 'Redis', 'Tremor Charting', 'Prisma'],
    liveUrl: 'https://nova-analytics.hingrajiya.dev',
    githubUrl: 'https://github.com/meethingrajiya/nova-analytics',
    completedDate: 'Jan 2025',
  },
  {
    id: 'aura-metrics',
    title: 'Aura Metrics Mobile Dashboard',
    category: 'UI Design',
    description: 'A futuristic dark-themed mobile dashboard design featuring gorgeous glassmorphic cards, high-contrast typography, and smooth micro-interactions.',
    longDescription: 'Aura Metrics is a conceptual UI/UX design project showcasing a dark obsidian theme. Designed with a perfect balance of deep obsidian backdrops, vibrant cyan/violet glowing borders, and clean typography, it redefines how financial and crypto assets are managed and visualized on mobile touch devices.',
    problem: 'Most mobile crypto-wallets are cluttered, have low color contrast making them difficult to read outdoors, and lack engaging visual feedback for micro-interactions.',
    solution: 'Designed a sleek, high-contrast mobile interface with a strict 4.5:1 contrast ratio, incorporating intuitive swipe gestures, beautiful custom 3D glass spheres, and custom hand-drawn icons.',
    impact: 'Won "Best Mobile UI Design" on Behance with over 15k views, and served as the official component blueprint for two subsequent commercial mobile applications.',
    features: [
      'Strict AAA Web Accessibility contrast guidelines',
      'Fully responsive fluid spacing design system',
      'Micro-animations for transaction state feedback',
      'Custom isometric illustrations and icons',
      'Interactive dark-mode to light-mode system specs',
    ],
    image: '/images/project1.jpg',
    tags: ['Figma', 'UI/UX Design', 'Design System', 'Prototyping', 'Accessibility', 'Micro-Interactions'],
    liveUrl: 'https://figma.com/@meethingrajiya-design/aura-metrics',
    githubUrl: 'https://github.com/meethingrajiya/aura-metrics-ui',
    completedDate: 'Feb 2025',
  },
  {
    id: 'apex-ecommerce',
    title: 'Apex E-Commerce Engine',
    category: 'Web Apps',
    description: 'A headless e-commerce store with full Stripe Checkout integration, content management via Sanity CMS, and high-performance server-side rendering.',
    longDescription: 'Apex is a ultra-fast headless e-commerce storefront designed for high-end fashion brands. By separating the visual frontend from the backend CMS, Apex achieves perfect Lighthouse performance scores, resulting in lower bounce rates and an incredibly smooth, app-like shopping experience.',
    problem: 'The client was experiencing a 42% cart abandonment rate due to slow page transitions and a clunky 5-step checkout process on their legacy Shopify theme.',
    solution: 'Rebuilt the frontend using Next.js with Server-Side Rendering (SSR) and Incremental Static Regeneration (ISR). Integrated Stripe Elements for a secure, single-page, friction-free checkout.',
    impact: 'Lighthouse performance score jumped from 43 to 98, resulting in a 28% increase in conversion rate and a 15% reduction in cart abandonment within 30 days of launch.',
    features: [
      'Headless Sanity CMS for drag-and-drop content updates',
      'Dynamic inventory tracking with real-time webhooks',
      'Single-page checkout with Stripe Elements',
      'Framer Motion page transition and cart sliding drawer',
      'Algolia instant search with instant product filtering',
    ],
    image: '/images/project3.jpg',
    tags: ['Next.js', 'Sanity.io', 'Stripe', 'Framer Motion', 'Tailwind CSS', 'Algolia'],
    liveUrl: 'https://apex-store.hingrajiya.dev',
    githubUrl: 'https://github.com/meethingrajiya/apex-ecommerce',
    completedDate: 'Dec 2024',
  },
  {
    id: 'sync-task',
    title: 'Sync Task Manager App',
    category: 'Mobile',
    description: 'A native mobile task management application featuring offline-first capabilities, local SQLite caching, and instant cross-device synchronization.',
    longDescription: 'Sync Task is an offline-first mobile application built for remote software engineering teams. It allows developers to manage sprint boards, log tickets, and collaborate in real-time, even with intermittent internet connections, by leveraging a custom local-first syncing engine.',
    problem: 'Developers working in transit or low-connectivity environments frequently lost project updates and notes due to app crashes and strict online-only validation.',
    solution: 'Created a React Native app utilizing SQLite for local persistence, implementing a CRDT-based synchronization protocol that merges conflicts automatically once online.',
    impact: 'Over 5,000 active developers registered, with average task logging speed increased by 3x and zero reports of data loss due to offline sync.',
    features: [
      'CRDT-based conflict-free offline synchronization',
      'Interactive Kanban board with drag-and-drop gestures',
      'Local biometric login (FaceID / TouchID)',
      'Rich text markdown support for task descriptions',
      'Automated push notifications for deadline reminders',
    ],
    image: '/images/project4.jpg',
    tags: ['React Native', 'Expo', 'SQLite', 'Node.js', 'WebSockets', 'Tailwind Native'],
    liveUrl: 'https://sync-task.hingrajiya.dev',
    githubUrl: 'https://github.com/meethingrajiya/sync-task-app',
    completedDate: 'Nov 2024',
  },
];

export const Portfolio: React.FC<PortfolioProps> = ({ onProjectSelect }) => {
  const [activeTab, setActiveCategory] = useState('All');

  const filteredProjects = activeTab === 'All'
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter((project) => project.category === activeTab);

  return (
    <section id="projects" className="relative py-24 bg-[#0D0F12] border-t border-white/5">
      {/* Decorative Grid and Ambient Lights */}
      <div className="absolute top-1/4 right-0 w-[450px] h-[450px] rounded-full bg-cyan-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] rounded-full bg-violet-600/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="text-left max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold mb-4">
              <Sparkles className="w-3.5 h-3.5" /> Featured Portfolio
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight mb-4">
              Explore My{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400">
                Latest Works
              </span>
            </h2>
            <p className="text-gray-400 text-sm sm:text-base">
              A handpicked selection of premium web applications, native mobile apps, and interactive UI design systems built with high craftsmanship.
            </p>
          </div>

          {/* Filtering Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#161920] border border-white/5 self-start shrink-0">
            {CATEGORIES.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveCategory(tab)}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all duration-300 ${
                  activeTab === tab
                    ? 'bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-md'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                whileHover={{ y: -6 }}
                className="group cursor-pointer bg-[#161920] border border-white/5 hover:border-white/15 rounded-2xl overflow-hidden shadow-xl flex flex-col justify-between"
                onClick={() => onProjectSelect(project)}
              >
                {/* Image Showcase */}
                <div className="relative h-56 sm:h-64 overflow-hidden bg-[#0D0F12] border-b border-white/5 flex items-center justify-center">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover opacity-85 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700"
                  />
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-[#0D0F12]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 backdrop-blur-[2px]">
                    <div className="p-3 rounded-full bg-white/10 border border-white/20 text-white hover:bg-white/20 hover:scale-110 transition-all">
                      <Layers className="w-5 h-5" />
                    </div>
                  </div>
                  {/* Category Tag */}
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase bg-black/50 border border-white/10 text-gray-300 backdrop-blur-md">
                    {project.category}
                  </span>
                </div>

                {/* Card Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xxs text-gray-500 font-semibold">{project.completedDate}</span>
                      <div className="flex items-center gap-2">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="p-1 rounded-lg text-gray-500 hover:text-white hover:bg-white/5 transition-colors"
                          title="GitHub Source"
                        >
                          <Github className="w-4.5 h-4.5" />
                        </a>
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="p-1 rounded-lg text-gray-500 hover:text-white hover:bg-white/5 transition-colors"
                          title="Live Demo"
                        >
                          <ExternalLink className="w-4.5 h-4.5" />
                        </a>
                      </div>
                    </div>

                    <h3 className="text-lg font-bold text-white tracking-tight mb-2 group-hover:text-cyan-300 transition-colors flex items-center justify-between">
                      {project.title}
                      <ArrowUpRight className="w-4 h-4 text-gray-500 group-hover:text-cyan-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </h3>

                    <p className="text-xs text-gray-400 leading-relaxed mb-4 line-clamp-2">
                      {project.description}
                    </p>
                  </div>

                  {/* Tech stack pill tags */}
                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/5">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded text-[10px] font-semibold bg-white/5 border border-white/5 text-gray-400 group-hover:border-white/10 transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 4 && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-white/5 border border-white/5 text-gray-500">
                        +{project.tags.length - 4} more
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
};
