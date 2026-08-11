import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calculator, Calendar, Check, Sparkles, AlertCircle, ArrowRight } from 'lucide-react';

interface Platform {
  name: string;
  basePrice: number;
  baseWeeks: number;
  description: string;
}

interface Feature {
  id: string;
  name: string;
  price: number;
  weeks: number;
  description: string;
}

const PLATFORMS: Platform[] = [
  { name: 'Custom Web App', basePrice: 4500, baseWeeks: 4, description: 'SaaS platforms, custom portals, or database-driven web applications.' },
  { name: 'Mobile App', basePrice: 5500, baseWeeks: 5, description: 'Native iOS & Android apps built with React Native/Expo.' },
  { name: 'Headless E-Commerce', basePrice: 5000, baseWeeks: 4, description: 'Headless storefronts connected to Shopify or Sanity CMS with custom Stripe setups.' },
  { name: 'Sleek Landing Page', basePrice: 2000, baseWeeks: 2, description: 'High-converting, interactive, single-page visual showcases.' },
];

const FEATURES: Feature[] = [
  { id: 'auth', name: 'User Auth & Profiles', price: 800, weeks: 1, description: 'Secure login, social authentication, and user profiles.' },
  { id: 'payments', name: 'Stripe Payment Gateway', price: 1000, weeks: 1, description: 'Subscription billing, custom checkout, and invoice management.' },
  { id: 'cms', name: 'Sanity / Headless CMS', price: 900, weeks: 1, description: 'Dynamic content editing capability for non-technical teams.' },
  { id: 'websockets', name: 'Real-time WebSockets', price: 1200, weeks: 1.5, description: 'Instant messaging, live notifications, or collaborative editing.' },
  { id: 'admin', name: 'Custom Admin Panel', price: 1500, weeks: 1.5, description: 'KPI dashboards, user management tools, and database administration.' },
];

interface ProjectEstimatorProps {
  onEstimateLock: (estimateDetails: string) => void;
}

export const ProjectEstimator: React.FC<ProjectEstimatorProps> = ({ onEstimateLock }) => {
  const [selectedPlatform, setSelectedPlatform] = useState<Platform>(PLATFORMS[0]);
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  const [isRush, setIsRush] = useState(false);

  const [price, setPrice] = useState(0);
  const [weeks, setWeeks] = useState(0);

  // Recalculate estimates
  useEffect(() => {
    let currentPrice = selectedPlatform.basePrice;
    let currentWeeks = selectedPlatform.baseWeeks;

    selectedFeatures.forEach((featId) => {
      const feature = FEATURES.find((f) => f.id === featId);
      if (feature) {
        currentPrice += feature.price;
        currentWeeks += feature.weeks;
      }
    });

    if (isRush) {
      currentPrice *= 1.25; // 25% premium
      currentWeeks *= 0.65; // 35% faster delivery
    }

    setPrice(Math.round(currentPrice));
    setWeeks(Math.round(currentWeeks * 10) / 10);
  }, [selectedPlatform, selectedFeatures, isRush]);

  const handleToggleFeature = (id: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(id) ? prev.filter((fId) => fId !== id) : [...prev, id]
    );
  };

  const getEstimatedDate = () => {
    const today = new Date();
    // 7 days per week
    today.setDate(today.getDate() + Math.ceil(weeks * 7));
    return today.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  };

  const handleLockEstimate = () => {
    const featuresList = selectedFeatures.map(fId => FEATURES.find(f => f.id === fId)?.name).filter(Boolean).join(', ');
    const details = `Estimated ${selectedPlatform.name} with features [${featuresList || 'None'}]. Timeline: ${weeks} weeks (${isRush ? 'Rush' : 'Standard'}). Total Estimated Budget: $${price.toLocaleString()}`;
    onEstimateLock(details);
  };

  return (
    <section id="estimator" className="relative py-24 bg-[#0D0F12] border-t border-white/5">
      {/* Ambient Gradients */}
      <div className="absolute top-1/2 left-1/3 w-[500px] h-[500px] rounded-full bg-cyan-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-violet-600/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold mb-4">
            <Calculator className="w-3.5 h-3.5 animate-pulse" /> Instant Quote
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight mb-4">
            Interactive Project{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400">
              Cost Estimator
            </span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base">
            Select your platform, toggle required features, choose your timeline, and see an instant price and delivery schedule estimate.
          </p>
        </div>

        {/* Estimator Container Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Side: Options (7 cols) */}
          <div className="lg:col-span-7 space-y-8">
            {/* Step 1: Select Platform */}
            <div>
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-xs font-bold text-cyan-400">1</span>
                Select Project Platform
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PLATFORMS.map((plat) => (
                  <button
                    key={plat.name}
                    onClick={() => setSelectedPlatform(plat)}
                    className={`p-4 rounded-xl border text-left transition-all duration-300 relative overflow-hidden ${
                      selectedPlatform.name === plat.name
                        ? 'bg-violet-500/10 border-violet-500 text-white shadow-[0_0_15px_rgba(139,92,246,0.15)]'
                        : 'bg-[#161920]/60 border-white/5 text-gray-300 hover:border-white/10 hover:bg-[#161920]'
                    }`}
                  >
                    <h4 className="text-sm font-bold">{plat.name}</h4>
                    <p className="text-xxs text-gray-500 mt-1 leading-relaxed">{plat.description}</p>
                    <span className="absolute bottom-2 right-4 text-xxs font-bold text-gray-500">Base: ${plat.basePrice.toLocaleString()}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Toggle Features */}
            <div>
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-xs font-bold text-cyan-400">2</span>
                Add Core Capabilities
              </h3>
              <div className="space-y-2.5">
                {FEATURES.map((feat) => {
                  const isChecked = selectedFeatures.includes(feat.id);
                  return (
                    <button
                      key={feat.id}
                      onClick={() => handleToggleFeature(feat.id)}
                      className={`w-full p-3.5 rounded-xl border text-left transition-all flex items-center justify-between gap-4 ${
                        isChecked
                          ? 'bg-cyan-500/10 border-cyan-500 text-white'
                          : 'bg-[#161920]/60 border-white/5 text-gray-300 hover:border-white/10 hover:bg-[#161920]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all ${
                          isChecked ? 'bg-cyan-500 border-cyan-500 text-white' : 'border-white/10 bg-white/5'
                        }`}>
                          {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </div>
                        <div>
                          <h4 className="text-xs font-bold">{feat.name}</h4>
                          <p className="text-[10px] text-gray-500 mt-0.5">{feat.description}</p>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="block text-xs font-bold text-white">+${feat.price}</span>
                        <span className="block text-[10px] text-gray-500">+{feat.weeks} {feat.weeks === 1 ? 'wk' : 'wks'}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Select Timeline */}
            <div>
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-xs font-bold text-cyan-400">3</span>
                Choose Development Speed
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setIsRush(false)}
                  className={`p-4 rounded-xl border text-center transition-all ${
                    !isRush
                      ? 'bg-violet-500/10 border-violet-500 text-white'
                      : 'bg-[#161920]/60 border-white/5 text-gray-400 hover:border-white/10 hover:bg-[#161920]'
                  }`}
                >
                  <h4 className="text-xs font-bold">Standard Timeline</h4>
                  <p className="text-[10px] text-gray-500 mt-1">Normal delivery pace</p>
                </button>
                <button
                  type="button"
                  onClick={() => setIsRush(true)}
                  className={`p-4 rounded-xl border text-center transition-all relative overflow-hidden ${
                    isRush
                      ? 'bg-fuchsia-500/10 border-fuchsia-500 text-white shadow-[0_0_15px_rgba(217,70,239,0.15)]'
                      : 'bg-[#161920]/60 border-white/5 text-gray-400 hover:border-white/10 hover:bg-[#161920]'
                  }`}
                >
                  <div className="absolute top-0 right-0 bg-fuchsia-500 text-white text-[8px] font-bold px-1.5 py-0.5 uppercase tracking-wider rounded-bl-lg">
                    Rush
                  </div>
                  <h4 className="text-xs font-bold">Fast-Track Delivery</h4>
                  <p className="text-[10px] text-gray-500 mt-1">35% faster delivery (+25% fee)</p>
                </button>
              </div>
            </div>
          </div>

          {/* Right Side: Live Estimate Display (5 cols) */}
          <div className="lg:col-span-5 sticky top-24">
            <div className="bg-[#161920] border border-white/10 rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
              {/* Corner Glow */}
              <div className="absolute -top-12 -right-12 w-40 h-40 bg-violet-600/15 rounded-full blur-3xl pointer-events-none" />

              <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-cyan-400" /> Investment Summary
              </h3>

              {/* Dynamic Cost */}
              <div className="p-6 rounded-xl bg-white/5 border border-white/5 text-center mb-6">
                <span className="block text-xxs uppercase tracking-wider text-gray-500 font-bold mb-1">Estimated Budget</span>
                <span className="text-4xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400 tracking-tight">
                  ${price.toLocaleString()}
                </span>
                <span className="block text-[10px] text-gray-500 mt-1">Subject to scope finalization</span>
              </div>

              {/* Specs List */}
              <div className="space-y-4 mb-8">
                <div className="flex items-center justify-between text-xs py-2 border-b border-white/5">
                  <span className="text-gray-400">Platform Type</span>
                  <span className="font-bold text-white">{selectedPlatform.name}</span>
                </div>
                <div className="flex items-center justify-between text-xs py-2 border-b border-white/5">
                  <span className="text-gray-400">Timeline Length</span>
                  <span className="font-bold text-white">{weeks} {weeks === 1 ? 'Week' : 'Weeks'}</span>
                </div>
                <div className="flex items-center justify-between text-xs py-2 border-b border-white/5">
                  <span className="text-gray-400 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-cyan-400" /> Est. Launch Date
                  </span>
                  <span className="font-bold text-cyan-400">{getEstimatedDate()}</span>
                </div>
              </div>

              {/* Lock in CTA */}
              <button
                onClick={handleLockEstimate}
                className="w-full flex items-center justify-center gap-2 py-4 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 shadow-[0_4px_15px_rgba(139,92,246,0.3)] hover:shadow-[0_4px_25px_rgba(139,92,246,0.45)] transition-all duration-300 group"
              >
                Lock in Estimate &amp; Book Call <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              {/* Warning Disclaimer */}
              <div className="flex items-start gap-2 text-[10px] text-gray-500 mt-4 leading-relaxed">
                <AlertCircle className="w-4 h-4 text-gray-600 shrink-0 mt-0.5" />
                <span>This interactive estimate serves as an initial blueprint. Final quotes are confirmed during our discovery call based on exact technical specifications.</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
