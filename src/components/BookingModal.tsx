import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Clock, ChevronRight, ChevronLeft, Check, Sparkles } from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (message: string) => void;
}

const SERVICES = [
  'Full-Stack Web App',
  'UI/UX Product Design',
  'SaaS MVP Development',
  'API & System Integration',
  'Consultation & Architecture',
];

const TIME_SLOTS = [
  '09:00 AM',
  '10:30 AM',
  '01:00 PM',
  '02:30 PM',
  '04:00 PM',
];

// Get next 5 weekdays
const getNextWeekdays = () => {
  const dates: { dayName: string; dateStr: string; dateObj: Date }[] = [];
  let current = new Date();
  
  while (dates.length < 5) {
    current.setDate(current.getDate() + 1);
    // 0 = Sunday, 6 = Saturday
    if (current.getDay() !== 0 && current.getDay() !== 6) {
      dates.push({
        dayName: current.toLocaleDateString('en-US', { weekday: 'short' }),
        dateStr: current.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        dateObj: new Date(current),
      });
    }
  }
  return dates;
};

export const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [formData, setFormData] = useState({ name: '', email: '', note: '' });
  const [loading, setLoading] = useState(false);

  const dates = getNextWeekdays();

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    setLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setLoading(false);
    onSuccess(`Successfully booked a discovery call for ${selectedService} on ${selectedDate} at ${selectedTime}! A calendar invite has been sent to ${formData.email}.`);
    
    // Reset state
    setStep(1);
    setSelectedService('');
    setSelectedDate('');
    setSelectedTime('');
    setFormData({ name: '', email: '', note: '' });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0D0F12]/80 backdrop-blur-md"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-lg bg-[#161920] border border-white/10 rounded-2xl overflow-hidden shadow-2xl z-10"
          >
            {/* Top Glow bar */}
            <div className="h-1.5 w-full bg-gradient-to-r from-violet-600 via-fuchsia-500 to-cyan-500" />

            <div className="p-6">
              {/* Header */}
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-cyan-400" /> Book a Discovery Call
                  </h3>
                  <p className="text-xs text-gray-400 mt-1">Let's discuss your project and see how I can help.</p>
                </div>
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Progress Indicator */}
              <div className="flex items-center gap-2 mb-6">
                {[1, 2, 3].map((s) => (
                  <div
                    key={s}
                    className={`h-1.5 rounded-full flex-1 transition-all duration-300 ${
                      step >= s ? 'bg-gradient-to-r from-violet-500 to-cyan-500' : 'bg-white/5'
                    }`}
                  />
                ))}
              </div>

              {/* Steps Content */}
              <div className="min-h-[280px]">
                {/* STEP 1: Select Service */}
                {step === 1 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      What service are you interested in?
                    </label>
                    <div className="grid grid-cols-1 gap-2">
                      {SERVICES.map((srv) => (
                        <button
                          key={srv}
                          type="button"
                          onClick={() => setSelectedService(srv)}
                          className={`w-full text-left p-3 rounded-xl border text-sm transition-all duration-200 flex items-center justify-between ${
                            selectedService === srv
                              ? 'bg-violet-500/10 border-violet-500 text-white shadow-[0_0_15px_rgba(139,92,246,0.15)]'
                              : 'bg-white/5 border-white/5 text-gray-300 hover:border-white/10 hover:bg-white/10'
                          }`}
                        >
                          <span>{srv}</span>
                          {selectedService === srv && (
                            <div className="w-5 h-5 rounded-full bg-violet-500 flex items-center justify-center">
                              <Check className="w-3 h-3 text-white" />
                            </div>
                          )}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* STEP 2: Select Date & Time */}
                {step === 2 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-5"
                  >
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-3 flex items-center gap-1.5">
                        <Calendar className="w-4 h-4 text-violet-400" /> Select Date
                      </label>
                      <div className="grid grid-cols-5 gap-2">
                        {dates.map((d) => (
                          <button
                            key={d.dateStr}
                            type="button"
                            onClick={() => setSelectedDate(d.dateStr)}
                            className={`p-2.5 rounded-xl border text-center transition-all duration-200 ${
                              selectedDate === d.dateStr
                                ? 'bg-cyan-500/10 border-cyan-500 text-white shadow-[0_0_15px_rgba(6,182,212,0.15)]'
                                : 'bg-white/5 border-white/5 text-gray-300 hover:border-white/10 hover:bg-white/10'
                            }`}
                          >
                            <span className="block text-xxs uppercase tracking-wider text-gray-400 mb-1">{d.dayName}</span>
                            <span className="block text-sm font-bold">{d.dateStr.split(' ')[1]}</span>
                            <span className="block text-xxs text-gray-500 mt-0.5">{d.dateStr.split(' ')[0]}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-3 flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-cyan-400" /> Select Time (EST)
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {TIME_SLOTS.map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => setSelectedTime(t)}
                            className={`p-2.5 rounded-xl border text-xs font-semibold text-center transition-all duration-200 ${
                              selectedTime === t
                                ? 'bg-violet-500/10 border-violet-500 text-white shadow-[0_0_15px_rgba(139,92,246,0.15)]'
                                : 'bg-white/5 border-white/5 text-gray-300 hover:border-white/10 hover:bg-white/10'
                            }`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* STEP 3: Contact Details */}
                {step === 3 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <label className="block text-sm font-medium text-gray-300">
                      Your Details
                    </label>
                    <div className="space-y-3">
                      <div>
                        <input
                          type="text"
                          name="name"
                          placeholder="Your Name"
                          required
                          value={formData.name}
                          onChange={handleInputChange}
                          className="w-full p-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all"
                        />
                      </div>
                      <div>
                        <input
                          type="email"
                          name="email"
                          placeholder="Email Address"
                          required
                          value={formData.email}
                          onChange={handleInputChange}
                          className="w-full p-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all"
                        />
                      </div>
                      <div>
                        <textarea
                          name="note"
                          rows={3}
                          placeholder="Tell me briefly about your project (optional)"
                          value={formData.note}
                          onChange={handleInputChange}
                          className="w-full p-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all resize-none"
                        />
                      </div>
                    </div>

                    {/* Booking Summary Badge */}
                    <div className="p-3 rounded-xl bg-white/5 border border-white/5 text-xs text-gray-300 space-y-1">
                      <p><span className="text-gray-500">Service:</span> <span className="text-white font-medium">{selectedService}</span></p>
                      <p><span className="text-gray-500">Time:</span> <span className="text-white font-medium">{selectedDate} @ {selectedTime} (EST)</span></p>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Navigation Footer */}
              <div className="flex items-center justify-between mt-8 pt-4 border-t border-white/5">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={handleBack}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" /> Back
                  </button>
                ) : (
                  <div />
                )}

                {step < 3 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    disabled={(step === 1 && !selectedService) || (step === 2 && (!selectedDate || !selectedTime))}
                    className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 shadow-[0_4px_20px_rgba(139,92,246,0.25)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Next <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={!formData.name || !formData.email || loading}
                    className="flex items-center justify-center gap-1.5 px-6 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 shadow-[0_4px_20px_rgba(139,92,246,0.25)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed min-w-[120px]"
                  >
                    {loading ? (
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>Confirm Booking <Check className="w-4 h-4" /></>
                    )}
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
