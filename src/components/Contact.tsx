import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Github, Calendar, Send, Sparkles, PhoneCall } from 'lucide-react';

interface ContactProps {
  onBookCallClick: () => void;
  onSuccess: (message: string) => void;
}

const BUDGET_RANGES = [
  '<$5k',
  '$5k - $10k',
  '$10k - $25k',
  '$25k+',
];

export const Contact: React.FC<ContactProps> = ({ onBookCallClick, onSuccess }) => {
  const [budget, setBudget] = useState('');
  const [formData, setFormData] = useState({ name: '', email: '', details: '' });
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.details) return;

    setLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setLoading(false);

    onSuccess(`Thank you, ${formData.name}! Your project inquiry has been received successfully. I will review your details and get back to you within 24 hours.`);
    
    // Reset form
    setFormData({ name: '', email: '', details: '' });
    setBudget('');
  };

  return (
    <section id="contact" className="relative py-24 bg-[#0D0F12] border-t border-white/5">
      {/* Background Gradients */}
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] rounded-full bg-violet-600/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] rounded-full bg-cyan-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5" /> Contact &amp; Hire Me
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight mb-4">
            Let's Build Something{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400">
              Extraordinary
            </span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base">
            Have an idea or a project in mind? Fill out the form below or book a direct discovery call to get started on your product development journey.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Contact Cards & Booking (5 cols on lg) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-[#161920] border border-white/10 relative overflow-hidden shadow-xl">
              <div className="absolute -top-12 -right-12 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl pointer-events-none" />
              
              <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                <PhoneCall className="w-5 h-5 text-cyan-400" /> Direct Booking
              </h3>
              <p className="text-xs text-gray-400 mb-6 leading-relaxed">
                Prefer a face-to-face discussion? Skip the contact form and schedule a direct 15-minute discovery call with me via my calendar.
              </p>

              <button
                onClick={onBookCallClick}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 shadow-[0_4px_15px_rgba(139,92,246,0.3)] hover:shadow-[0_4px_20px_rgba(139,92,246,0.45)] transition-all duration-300"
              >
                <Calendar className="w-4 h-4" /> Book Discovery Call
              </button>
            </div>

            {/* Social & Contact Links */}
            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
              <a
                href="mailto:meet@hingrajiya.dev"
                className="p-4 rounded-xl bg-[#161920] border border-white/5 hover:border-white/15 hover:bg-white/5 flex items-center gap-3.5 transition-all group"
              >
                <div className="p-2.5 rounded-lg bg-white/5 border border-white/5 text-cyan-400 group-hover:scale-105 group-hover:bg-white/10 transition-all">
                  <Mail className="w-4.5 h-4.5" />
                </div>
                <div>
                  <span className="block text-xxs uppercase tracking-wider text-gray-500 font-bold">Email Me</span>
                  <span className="block text-xs font-bold text-white mt-0.5">meet@hingrajiya.dev</span>
                </div>
              </a>

              <a
                href="https://www.linkedin.com/in/meet-hingrajiya-050a2b211/"
                target="_blank"
                rel="noreferrer"
                className="p-4 rounded-xl bg-[#161920] border border-white/5 hover:border-white/15 hover:bg-white/5 flex items-center gap-3.5 transition-all group"
              >
                <div className="p-2.5 rounded-lg bg-white/5 border border-white/5 text-violet-400 group-hover:scale-105 group-hover:bg-white/10 transition-all">
                  <Linkedin className="w-4.5 h-4.5" />
                </div>
                <div>
                  <span className="block text-xxs uppercase tracking-wider text-gray-500 font-bold">LinkedIn</span>
                  <span className="block text-xs font-bold text-white mt-0.5">linkedin.com/in/meet-hingrajiya-050a2b211/</span>
                </div>
              </a>

              <a
                href="https://github.com/meethingrajiya"
                target="_blank"
                rel="noreferrer"
                className="p-4 rounded-xl bg-[#161920] border border-white/5 hover:border-white/15 hover:bg-white/5 flex items-center gap-3.5 transition-all group"
              >
                <div className="p-2.5 rounded-lg bg-white/5 border border-white/5 text-fuchsia-400 group-hover:scale-105 group-hover:bg-white/10 transition-all">
                  <Github className="w-4.5 h-4.5" />
                </div>
                <div>
                  <span className="block text-xxs uppercase tracking-wider text-gray-500 font-bold">GitHub</span>
                  <span className="block text-xs font-bold text-white mt-0.5">github.com/meethingrajiya</span>
                </div>
              </a>
            </div>
          </div>

          {/* Right Column: Contact Form (7 cols on lg) */}
          <div className="lg:col-span-7 bg-[#161920] border border-white/10 rounded-2xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
            {/* Design detail */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-violet-600/5 rounded-full blur-3xl pointer-events-none" />

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full p-3.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full p-3.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all"
                  />
                </div>
              </div>

              {/* Budget Selector */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">
                  Project Budget Range (USD)
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {BUDGET_RANGES.map((range) => (
                    <button
                      key={range}
                      type="button"
                      onClick={() => setBudget(range)}
                      className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition-all ${
                        budget === range
                          ? 'bg-violet-500/10 border-violet-500 text-white shadow-[0_0_15px_rgba(139,92,246,0.15)]'
                          : 'bg-white/5 border-white/5 text-gray-400 hover:border-white/10 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      {range}
                    </button>
                  ))}
                </div>
              </div>

              {/* Project Details */}
              <div>
                <label htmlFor="details" className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                  Project Details *
                </label>
                <textarea
                  id="details"
                  name="details"
                  required
                  rows={5}
                  placeholder="Tell me about your product concept, target audience, technical requirements, and timeline goals..."
                  value={formData.details}
                  onChange={handleInputChange}
                  className="w-full p-3.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={!formData.name || !formData.email || !formData.details || loading}
                className="w-full flex items-center justify-center gap-2 py-4 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 shadow-[0_4px_15px_rgba(139,92,246,0.3)] hover:shadow-[0_4px_25px_rgba(139,92,246,0.45)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    Send Inquiry <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

      </div>
    </section>
  );
};
