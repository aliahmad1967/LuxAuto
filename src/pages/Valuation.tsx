import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Car, Shield, CheckCircle2, ArrowRight, ArrowLeft, Upload, Info } from 'lucide-react';

const Valuation = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    make: '',
    model: '',
    year: '',
    mileage: '',
    condition: 'Excellent',
    vin: '',
    email: '',
    phone: '',
  });

  const nextStep = () => setStep(s => Math.min(s + 1, 3));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  const steps = [
    { id: 1, title: 'Vehicle Details' },
    { id: 2, title: 'Condition & History' },
    { id: 3, title: 'Contact Information' },
  ];

  return (
    <div className="pt-32 pb-32 min-h-screen">
      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-gold font-bold uppercase tracking-[0.3em] text-[10px] mb-4 block">
            Exclusive Service
          </span>
          <h1 className="text-5xl md:text-7xl font-display font-extrabold tracking-tighter mb-6">
            VALUATION <span className="text-gold-gradient">CONCIERGE</span>
          </h1>
          <p className="text-platinum/50 max-w-2xl mx-auto">
            Receive a professional, market-accurate appraisal for your exceptional vehicle 
            within 24 hours. Our specialists analyze global auction data and private sales.
          </p>
        </div>

        {/* Form Container */}
        <div className="bg-obsidian-light border border-white/5 rounded-[2.5rem] overflow-hidden shadow-2xl">
          {/* Progress Bar */}
          <div className="flex border-b border-white/5">
            {steps.map((s) => (
              <div 
                key={s.id}
                className={`flex-1 py-6 px-4 text-center border-r last:border-r-0 border-white/5 transition-colors ${step >= s.id ? 'bg-white/5' : ''}`}
              >
                <div className={`text-[10px] uppercase tracking-widest font-bold mb-1 ${step >= s.id ? 'text-gold' : 'text-platinum/20'}`}>
                  Step 0{s.id}
                </div>
                <div className={`text-xs font-bold ${step >= s.id ? 'text-platinum' : 'text-platinum/20'}`}>
                  {s.title}
                </div>
              </div>
            ))}
          </div>

          <div className="p-8 md:p-12">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest font-bold text-platinum/40 ml-1">Make</label>
                      <input 
                        type="text" 
                        placeholder="e.g. Ferrari"
                        className="w-full bg-obsidian border border-white/10 rounded-xl px-5 py-4 text-platinum focus:outline-none focus:border-gold transition-colors"
                        value={formData.make}
                        onChange={e => setFormData({...formData, make: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest font-bold text-platinum/40 ml-1">Model</label>
                      <input 
                        type="text" 
                        placeholder="e.g. 488 Pista"
                        className="w-full bg-obsidian border border-white/10 rounded-xl px-5 py-4 text-platinum focus:outline-none focus:border-gold transition-colors"
                        value={formData.model}
                        onChange={e => setFormData({...formData, model: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest font-bold text-platinum/40 ml-1">Year</label>
                      <input 
                        type="number" 
                        inputMode="numeric"
                        placeholder="2024"
                        className="w-full bg-obsidian border border-white/10 rounded-xl px-5 py-4 text-platinum focus:outline-none focus:border-gold transition-colors"
                        value={formData.year}
                        onChange={e => setFormData({...formData, year: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest font-bold text-platinum/40 ml-1">Mileage</label>
                      <input 
                        type="number" 
                        inputMode="numeric"
                        placeholder="Current Odometer"
                        className="w-full bg-obsidian border border-white/10 rounded-xl px-5 py-4 text-platinum focus:outline-none focus:border-gold transition-colors"
                        value={formData.mileage}
                        onChange={e => setFormData({...formData, mileage: e.target.value})}
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <div className="space-y-4">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-platinum/40 ml-1">Overall Condition</label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {['Concours', 'Excellent', 'Good', 'Fair'].map((c) => (
                        <button
                          key={c}
                          onClick={() => setFormData({...formData, condition: c})}
                          className={`py-4 rounded-xl border text-xs font-bold uppercase tracking-widest transition-all ${formData.condition === c ? 'bg-gold border-gold text-obsidian' : 'bg-obsidian border-white/10 text-platinum/50 hover:border-gold/50'}`}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-platinum/40 ml-1">VIN (Optional)</label>
                    <input 
                      type="text" 
                      placeholder="17-character VIN"
                      className="w-full bg-obsidian border border-white/10 rounded-xl px-5 py-4 text-platinum focus:outline-none focus:border-gold transition-colors"
                      value={formData.vin}
                      onChange={e => setFormData({...formData, vin: e.target.value})}
                    />
                  </div>

                  <div className="border-2 border-dashed border-white/10 rounded-2xl p-12 text-center hover:border-gold/50 transition-colors cursor-pointer group">
                    <Upload className="w-10 h-10 text-platinum/20 mx-auto mb-4 group-hover:text-gold transition-colors" />
                    <div className="text-sm font-bold text-platinum mb-1">Upload Photos</div>
                    <p className="text-xs text-platinum/40">Drag and drop or click to select (Max 10 photos)</p>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest font-bold text-platinum/40 ml-1">Email Address</label>
                      <input 
                        type="email" 
                        placeholder="your@email.com"
                        className="w-full bg-obsidian border border-white/10 rounded-xl px-5 py-4 text-platinum focus:outline-none focus:border-gold transition-colors"
                        value={formData.email}
                        onChange={e => setFormData({...formData, email: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest font-bold text-platinum/40 ml-1">Phone Number</label>
                      <input 
                        type="tel" 
                        placeholder="+1 (555) 000-0000"
                        className="w-full bg-obsidian border border-white/10 rounded-xl px-5 py-4 text-platinum focus:outline-none focus:border-gold transition-colors"
                        value={formData.phone}
                        onChange={e => setFormData({...formData, phone: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="bg-gold/5 border border-gold/20 rounded-2xl p-6 flex gap-4">
                    <Shield className="w-6 h-6 text-gold shrink-0" />
                    <p className="text-xs text-platinum/60 leading-relaxed">
                      Your information is strictly confidential. We do not share your data with third parties. 
                      By submitting, you agree to our privacy policy regarding high-value asset appraisal.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex justify-between items-center mt-12 pt-8 border-t border-white/5">
              <button
                onClick={prevStep}
                disabled={step === 1}
                className={`flex items-center gap-2 text-xs font-bold uppercase tracking-widest transition-colors ${step === 1 ? 'text-platinum/10 cursor-not-allowed' : 'text-platinum/50 hover:text-gold'}`}
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </button>

              {step < 3 ? (
                <button
                  onClick={nextStep}
                  className="px-8 py-4 bg-gold text-obsidian rounded-xl font-bold text-xs uppercase tracking-widest flex items-center gap-2 hover:scale-105 transition-transform"
                >
                  Next Step <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  className="px-10 py-4 gold-gradient text-obsidian rounded-xl font-bold text-xs uppercase tracking-widest flex items-center gap-2 hover:scale-105 transition-transform shadow-xl shadow-gold/20"
                >
                  Submit Valuation Request <CheckCircle2 className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Benefits */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-24">
          {[
            { title: 'Market Precision', description: 'Real-time data from global auction houses and private dealer networks.', icon: Info },
            { title: 'Expert Review', description: 'Every appraisal is verified by a specialist with 15+ years of experience.', icon: Shield },
            { title: 'Fast Turnaround', description: 'Receive your comprehensive digital report within 24 business hours.', icon: CheckCircle2 },
          ].map((benefit, i) => (
            <div key={i} className="text-center">
              <benefit.icon className="w-8 h-8 text-gold mx-auto mb-4" />
              <h4 className="text-lg font-display font-bold mb-2">{benefit.title}</h4>
              <p className="text-sm text-platinum/40 leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Valuation;
