import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

const FAQ_DATA: FAQItem[] = [
  {
    question: 'How do you handle project payments and milestones?',
    answer: 'I typically break projects down into clear milestones (e.g., Discovery & Design, Frontend Draft, Backend Integration, and Final Testing). Payments are split accordingly, starting with a 30% upfront deposit, followed by milestone payments, and a final 20% upon successful production deployment.',
  },
  {
    question: 'Who owns the intellectual property (IP) of the code and designs?',
    answer: 'You do! Once the final payment is cleared, 100% of the intellectual property, design assets, database schemas, and codebase are legally transferred to you. I will provide full repository ownership permissions and export all Figma design files.',
  },
  {
    question: 'Do you offer post-launch support and application maintenance?',
    answer: 'Absolutely. Every project includes 30 days of free post-launch support to resolve any unexpected bugs or deployment issues. After that, I offer flexible monthly maintenance retainers covering security updates, minor feature additions, and cloud monitoring.',
  },
  {
    question: 'What is your communication workflow during a project?',
    answer: 'I believe in complete transparency. We will communicate via a dedicated Slack channel, and I provide asynchronous video updates (Loom) twice a week demonstrating working milestones. For major milestones, we will schedule 15-minute sync calls.',
  },
  {
    question: 'Can you work with our existing engineering and design teams?',
    answer: 'Yes. I frequently collaborate with in-house design and engineering teams. I integrate seamlessly into your existing Git workflows, linear/Jira ticket boards, and Figma project draft spaces, ensuring clean handoffs and consistent design standards.',
  },
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="relative py-24 bg-[#0D0F12] border-t border-white/5">
      {/* Background Gradients */}
      <div className="absolute top-1/2 left-1/4 w-[400px] h-[400px] rounded-full bg-violet-600/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/2 right-1/4 w-[400px] h-[400px] rounded-full bg-cyan-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-xs font-semibold mb-4">
            <HelpCircle className="w-3.5 h-3.5" /> FAQ
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight mb-4">
            Frequently Asked{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400">
              Questions
            </span>
          </h2>
          <p className="text-gray-400 text-sm">
            Everything you need to know about my freelance contract terms, development processes, and collaboration models.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {FAQ_DATA.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="bg-[#161920] border border-white/10 rounded-2xl overflow-hidden transition-colors duration-300"
              >
                <button
                  onClick={() => handleToggle(index)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 font-bold text-white hover:text-cyan-300 transition-colors"
                >
                  <span className="text-sm sm:text-base leading-snug">{item.question}</span>
                  <div className={`p-1.5 rounded-lg bg-white/5 border border-white/10 text-gray-400 transition-transform duration-300 shrink-0 ${
                    isOpen ? 'rotate-180 text-cyan-400 border-cyan-500/30' : ''
                  }`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-6 pt-2 border-t border-white/5 text-xs sm:text-sm text-gray-400 leading-relaxed">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
