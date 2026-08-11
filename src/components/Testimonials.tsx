import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote, CheckCircle2, ShieldCheck, Trophy } from 'lucide-react';

const TESTIMONIALS_DATA = [
  {
    id: 1,
    name: 'Sarah Jenkins',
    role: 'Product Director at VeloSaaS',
    quote: 'Working with this team was an absolute game-changer. They rebuilt our entire analytics dashboard in Next.js. Not only did our load times drop by 60%, but the UI is absolutely stunning. We have already booked them for our next project.',
    rating: 5,
    image: '/images/client1.jpg',
  },
  {
    id: 2,
    name: 'Marcus Thorne',
    role: 'Founder & CEO of DecentraLab',
    quote: 'A rare combination of world-class design talent and expert engineering capability. They understood our complex requirements immediately and delivered an offline-first mobile app that exceeded our expectations. Highly recommended!',
    rating: 5,
    image: '/images/client2.jpg',
  },
  {
    id: 3,
    name: 'David Kim',
    role: 'VP of Engineering at Apex Retail',
    quote: 'They delivered the headless e-commerce store on time and under budget. The performance score is a perfect 100/100, and our conversion rate went up by 28% in the first month. Communication was seamless and highly professional.',
    rating: 5,
    image: '/images/client3.jpg',
  },
];

const STATS_DATA = [
  {
    icon: CheckCircle2,
    number: '50+',
    label: 'Projects Completed',
    description: 'SaaS, Web Apps & Mobile',
    color: 'text-cyan-400',
    bgGlow: 'bg-cyan-500/10',
  },
  {
    icon: ShieldCheck,
    number: '99%',
    label: 'On-Time Delivery',
    description: 'Agile milestone tracking',
    color: 'text-violet-400',
    bgGlow: 'bg-violet-500/10',
  },
  {
    icon: Trophy,
    number: '5.0',
    label: 'Client Rating',
    description: 'Top-tier feedback score',
    color: 'text-fuchsia-400',
    bgGlow: 'bg-fuchsia-500/10',
  },
];

export const Testimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS_DATA.length);
  }, []);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS_DATA.length) % TESTIMONIALS_DATA.length);
  }, []);

  // Auto-play carousel
  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 8000);
    return () => clearInterval(timer);
  }, [handleNext]);

  return (
    <section id="testimonials" className="relative py-24 bg-[#0D0F12] border-t border-white/5 overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] rounded-full bg-violet-600/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-cyan-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-fuchsia-500/10 border border-fuchsia-500/20 text-fuchsia-400 text-xs font-semibold mb-4">
            Testimonials &amp; Trust
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight mb-4">
            What My{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400">
              Clients Say
            </span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base">
            I build lasting partnerships with founders and product teams. Here is the feedback from some of my recent successful project collaborations.
          </p>
        </div>

        {/* Testimonial Carousel */}
        <div className="max-w-4xl mx-auto relative mb-24">
          <div className="absolute top-0 left-0 -translate-x-4 -translate-y-4 text-violet-500/10 pointer-events-none">
            <Quote className="w-24 h-24 rotate-180" />
          </div>

          <div className="relative min-h-[320px] sm:min-h-[250px] bg-[#161920] border border-white/10 rounded-2xl p-6 sm:p-10 shadow-2xl backdrop-blur-md overflow-hidden flex flex-col justify-between">
            {/* Top glass glow */}
            <div className="absolute -top-12 -right-12 w-40 h-40 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />

            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col md:flex-row gap-8 items-center h-full"
              >
                {/* Client Photo */}
                <div className="relative shrink-0">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border-2 border-white/10 shadow-xl">
                    <img
                      src={TESTIMONIALS_DATA[activeIndex].image}
                      alt={TESTIMONIALS_DATA[activeIndex].name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute -bottom-2 -right-2 p-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-lg">
                    <Star className="w-3.5 h-3.5 fill-current" />
                  </div>
                </div>

                {/* Client Quote & Metadata */}
                <div className="flex-1 text-center md:text-left">
                  {/* Stars */}
                  <div className="flex items-center justify-center md:justify-start gap-1 mb-4">
                    {[...Array(TESTIMONIALS_DATA[activeIndex].rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="text-sm sm:text-base text-gray-200 leading-relaxed font-medium italic mb-6">
                    "{TESTIMONIALS_DATA[activeIndex].quote}"
                  </p>

                  {/* Metadata */}
                  <div>
                    <h4 className="text-base font-bold text-white tracking-tight">
                      {TESTIMONIALS_DATA[activeIndex].name}
                    </h4>
                    <p className="text-xs text-cyan-400 font-semibold mt-0.5">
                      {TESTIMONIALS_DATA[activeIndex].role}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Carousel Navigation buttons */}
            <div className="flex items-center justify-center md:justify-end gap-3 mt-8 md:mt-0 pt-6 border-t border-white/5">
              <button
                onClick={handlePrev}
                className="p-2 rounded-xl bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                className="p-2 rounded-xl bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Stats Strip */}
        <div id="about" className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STATS_DATA.map((stat, idx) => {
            const IconComponent = stat.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -4 }}
                className="relative p-6 rounded-2xl bg-[#161920] border border-white/10 overflow-hidden shadow-xl flex items-start gap-4 transition-all"
              >
                {/* Glow Backdrop */}
                <div className={`absolute top-0 right-0 w-24 h-24 ${stat.bgGlow} rounded-full blur-2xl pointer-events-none`} />

                <div className={`p-3 rounded-xl bg-white/5 border border-white/10 ${stat.color}`}>
                  <IconComponent className="w-6 h-6" />
                </div>

                <div>
                  <h3 className="text-3xl font-black text-white tracking-tight leading-none mb-1">
                    {stat.number}
                  </h3>
                  <h4 className="text-sm font-bold text-gray-300 mb-1">
                    {stat.label}
                  </h4>
                  <p className="text-xs text-gray-500">
                    {stat.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
