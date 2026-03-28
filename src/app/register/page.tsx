'use client';

import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ChevronDown, Rocket, XCircle } from 'lucide-react';

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    teamName: '',
    track: '',
    teamSize: '',
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [touched, setTouched] = useState<{ [key: string]: boolean }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Validation logic
  const validateField = (name: string, value: string) => {
    let error = '';
    switch (name) {
      case 'name':
        if (!value.trim()) error = 'Name is required';
        break;
      case 'email':
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) error = 'Valid email is required';
        break;
      case 'teamName':
        // Optional? Let's make it required for teams, optional for solo.
        if (!value.trim() && formData.teamSize !== '1') error = 'Team name required unless solo';
        break;
      case 'track':
        if (!value) error = 'Please select a track';
        break;
      case 'teamSize':
        const size = parseInt(value);
        if (!value || isNaN(size) || size < 1 || size > 4) error = 'Size must be 1-4';
        break;
    }
    return error;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setTouched(prev => ({ ...prev, [name]: true }));
    
    // Instant feedback
    const error = validateField(name, value);
    setErrors(prev => ({ ...prev, [name]: error }));
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    const error = validateField(name, value);
    setErrors(prev => ({ ...prev, [name]: error }));
  };

  const isFormValid = () => {
    const newErrors: { [key: string]: string } = {};
    Object.keys(formData).forEach(key => {
      const error = validateField(key, formData[key as keyof typeof formData]);
      if (error) newErrors[key] = error;
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    Object.keys(formData).forEach(k => setTouched(prev => ({ ...prev, [k]: true })));
    
    if (!isFormValid()) return;

    setIsSubmitting(true);
    // Simulate API Call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  const inputClass = (name: string) => `
    peer w-full bg-white/5 border px-4 pb-3 pt-6 rounded-xl outline-none transition-all duration-300
    ${touched[name] && errors[name] 
      ? 'border-red-500/50 focus:border-red-500 focus:bg-red-500/5 focus:shadow-[0_0_15px_rgba(239,68,68,0.2)]' 
      : touched[name] && !errors[name] && formData[name as keyof typeof formData] !== ''
        ? 'border-green-500/50 focus:border-green-500 focus:bg-green-500/5 focus:shadow-[0_0_15px_rgba(34,197,94,0.2)]'
        : 'border-white/10 focus:border-primary focus:bg-primary/5 focus:shadow-[0_0_20px_rgba(59,130,246,0.3)]'}
    text-white placeholder-transparent
  `;

  const labelClass = `
    absolute left-4 top-5 text-slate-400 text-sm transition-all duration-300 pointer-events-none origin-left
    peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-placeholder-shown:text-slate-400
    peer-focus:-translate-y-3 peer-focus:scale-75 peer-focus:text-primary
    -translate-y-3 scale-75
  `;

  return (
    <main className="min-h-screen pt-24 pb-12 relative flex items-center justify-center overflow-hidden bg-[#0A0D14]">
      {/* SaaS Premium Background FX */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 right-1/4 w-160 h-160 bg-indigo-500/10 rounded-full blur-[120px] mix-blend-screen animate-pulse" />
        <div className="absolute bottom-0 left-1/4 w-200 h-200 bg-blue-600/10 rounded-full blur-[150px] mix-blend-screen" />
        <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)' , backgroundSize: '32px 32px' }} />
      </div>

      <div className="container relative z-10 mx-auto px-4 w-full max-w-lg">
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white/3 backdrop-blur-2xl border border-white/10 p-8 sm:p-10 rounded-3xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.5)]"
        >
          {/* Header */}
          <div className="text-center mb-10">
            <h1 className="text-3xl font-heading font-black text-white mb-2 tracking-tight">Reserve your <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-red-400">Node</span></h1>
            <p className="text-slate-400 text-sm">Join the 48-hour global sprint to build the future.</p>
          </div>

          <AnimatePresence mode="wait">
            {isSuccess ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-10 text-center"
              >
                <div className="w-20 h-20 bg-green-500/10 border border-green-500/30 rounded-full flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(34,197,94,0.3)]">
                  <CheckCircle2 className="w-10 h-10 text-green-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Registration Confirmed</h3>
                <p className="text-slate-400 mb-8 max-w-xs">We&apos;ve secured your spot. Check your inbox for the hacker packet and API keys.</p>
                <button 
                  onClick={() => window.location.href = '/'}
                  className="px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-white font-medium hover:bg-white/10 transition-colors"
                >
                  Return to Dashboard
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="space-y-6"
                noValidate
              >
                {/* Full Name */}
                <div className="relative">
                  <input
                    type="text"
                    name="name"
                    id="name"
                    value={formData.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Jane Doe"
                    className={inputClass('name')}
                  />
                  <label htmlFor="name" className={labelClass}>Full Name</label>
                  {touched.name && errors.name && <p className="absolute -bottom-5 left-2 text-[10px] text-red-400 flex items-center gap-1"><XCircle className="w-3 h-3"/> {errors.name}</p>}
                </div>

                {/* Email */}
                <div className="relative">
                  <input
                    type="email"
                    name="email"
                    id="email"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="hacker@quantahack.app"
                    className={inputClass('email')}
                  />
                  <label htmlFor="email" className={labelClass}>Comm-Link (Email)</label>
                  {touched.email && errors.email && <p className="absolute -bottom-5 left-2 text-[10px] text-red-400 flex items-center gap-1"><XCircle className="w-3 h-3"/> {errors.email}</p>}
                </div>

                {/* Team Info (Side by side) */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="relative">
                    <input
                      type="text"
                      name="teamName"
                      id="teamName"
                      value={formData.teamName}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="CyberRats"
                      className={inputClass('teamName')}
                    />
                    <label htmlFor="teamName" className={labelClass}>Team Name (Optional)</label>
                    {touched.teamName && errors.teamName && <p className="absolute -bottom-5 left-2 text-[10px] text-red-400 flex items-center gap-1"><XCircle className="w-3 h-3"/> {errors.teamName}</p>}
                  </div>
                  <div className="relative">
                    <input
                      type="number"
                      name="teamSize"
                      id="teamSize"
                      min="1"
                      max="4"
                      value={formData.teamSize}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="4"
                      className={inputClass('teamSize')}
                    />
                    <label htmlFor="teamSize" className={labelClass}>Crew Size (1-4)</label>
                    {touched.teamSize && errors.teamSize && <p className="absolute -bottom-5 left-2 text-[10px] text-red-400 flex items-center gap-1"><XCircle className="w-3 h-3"/> {errors.teamSize}</p>}
                  </div>
                </div>

                {/* Track Selection (Custom styled native select) */}
                <div className="relative">
                  <select
                    name="track"
                    id="track"
                    value={formData.track}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={`${inputClass('track')} appearance-none`}
                  >
                    <option value="" className="bg-[#0B0F1A] text-slate-500 text-sm hidden">Select your domain...</option>
                    {['AI & Machine Learning', 'Web3 & Blockchain', 'HealthTech', 'FinTech', 'Open Innovation'].map(t => (
                      <option key={t} value={t} className="bg-[#1A1F2E] text-white py-2">{t}</option>
                    ))}
                  </select>
                  <label htmlFor="track" className={`${labelClass} text-primary scale-75 -translate-y-3`}>Target Track</label>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  {touched.track && errors.track && <p className="absolute -bottom-5 left-2 text-[10px] text-red-400 flex items-center gap-1"><XCircle className="w-3 h-3"/> {errors.track}</p>}
                </div>

                {/* Submit Sequence */}
                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`group relative w-full h-14 rounded-xl flex items-center justify-center gap-2 font-bold text-lg text-white transition-all duration-300 overflow-hidden ${
                      isSubmitting ? 'bg-primary/50 cursor-wait' : 'bg-primary hover:bg-primary/90 active:scale-[0.98] shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-[0_0_30px_rgba(59,130,246,0.5)]'
                    }`}
                  >
                    {isSubmitting ? (
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                        <span>Initializing...</span>
                      </div>
                    ) : (
                      <>
                        <span className="relative z-10">Deploy Entry</span>
                        <Rocket className="w-5 h-5 relative z-10 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-shimmer" />
                      </>
                    )}
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
      
    </main>
  );
}
