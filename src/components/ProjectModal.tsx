import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Github, CheckCircle2, Cpu, Calendar, Layout } from 'lucide-react';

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

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0D0F12]/90 backdrop-blur-md z-40"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 30 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="relative w-full max-w-4xl bg-[#161920] border border-white/10 rounded-2xl overflow-hidden shadow-2xl z-50 my-8"
          >
            {/* Top decorative gradient bar */}
            <div className="h-1.5 w-full bg-gradient-to-r from-violet-600 via-fuchsia-500 to-cyan-500" />

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 p-2 rounded-xl bg-[#0D0F12]/60 border border-white/10 text-gray-400 hover:text-white hover:bg-[#0D0F12]/80 transition-all backdrop-blur-sm"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-0">
              {/* Image Section (5 cols on md) */}
              <div className="md:col-span-5 relative h-64 md:h-auto min-h-[250px] bg-[#0D0F12] flex items-center justify-center overflow-hidden border-b md:border-b-0 md:border-r border-white/10">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover opacity-90 hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-transparent to-[#161920]/80 pointer-events-none" />
                <span className="absolute bottom-4 left-4 px-3 py-1 rounded-full text-xs font-semibold tracking-wider bg-violet-500/20 border border-violet-500/30 text-violet-300 backdrop-blur-md">
                  {project.category}
                </span>
              </div>

              {/* Content Section (7 cols on md) */}
              <div className="md:col-span-7 p-6 md:p-8 flex flex-col justify-between max-h-[85vh] overflow-y-auto">
                <div>
                  <div className="flex flex-wrap gap-2 mb-2 items-center text-xs text-gray-400">
                    <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {project.completedDate}</span>
                    <span className="text-gray-600">•</span>
                    <span className="flex items-center gap-1"><Layout className="w-3.5 h-3.5" /> {project.category}</span>
                  </div>

                  <h3 className="text-2xl md:text-3xl font-black text-white tracking-tight mb-4">
                    {project.title}
                  </h3>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-lg text-xxs font-semibold bg-white/5 border border-white/5 text-gray-300 hover:border-white/10 transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <p className="text-sm text-gray-300 leading-relaxed mb-6">
                    {project.longDescription}
                  </p>

                  {/* Problem / Solution / Impact Grid */}
                  <div className="space-y-4 mb-6">
                    <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-rose-400 mb-1 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-400" /> The Challenge
                      </h4>
                      <p className="text-xs text-gray-400 leading-relaxed">{project.problem}</p>
                    </div>

                    <div className="p-4 rounded-xl bg-violet-500/5 border border-violet-500/10">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-violet-400 mb-1 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-violet-400" /> The Solution
                      </h4>
                      <p className="text-xs text-gray-300 leading-relaxed">{project.solution}</p>
                    </div>

                    <div className="p-4 rounded-xl bg-cyan-500/5 border border-cyan-500/10">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400 mb-1 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" /> Business Impact
                      </h4>
                      <p className="text-xs text-gray-300 leading-relaxed">{project.impact}</p>
                    </div>
                  </div>

                  {/* Key Features */}
                  <div className="mb-8">
                    <h4 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                      <Cpu className="w-4 h-4 text-cyan-400" /> Key Features &amp; Deliverables
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {project.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-gray-300">
                          <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-white/5">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 shadow-[0_4px_20px_rgba(139,92,246,0.2)] hover:shadow-[0_4px_25px_rgba(139,92,246,0.3)] transition-all duration-300"
                  >
                    Live Demo <ExternalLink className="w-4 h-4" />
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-gray-300 bg-white/5 border border-white/10 hover:bg-white/10 hover:text-white hover:border-white/20 transition-all duration-300"
                  >
                    View Source <Github className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
