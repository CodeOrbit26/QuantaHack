'use client';

import { motion } from 'framer-motion';
import { Send } from 'lucide-react';

export function Registration() {
  return (
    <section id="register" className="py-24 relative overflow-hidden">
      {/* Glow effect */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
        <div className="w-160 h-160 bg-primary/10 rounded-full blur-[100px]" />
      </div>

      <div className="container relative z-10 mx-auto px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass-card p-10 md:p-16 border-white/10"
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl font-heading font-black mb-4">
              Secure Your <span className="text-gradient">Spot</span>
            </h2>
            <p className="text-muted text-lg">
              Registration closes on October 15th. Apply now to stand out from the 5,000+ applicants.
            </p>
          </div>

          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Full Name</label>
                <input
                  type="text"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">University / Company</label>
                <input
                  type="text"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                  placeholder="MIT"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Email Address</label>
              <input
                type="email"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                placeholder="john@example.com"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Track Interest</label>
              <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all appearance-none [&>option]:bg-navy">
                <option value="ai">Artificial Intelligence</option>
                <option value="web3">Decentralized Web</option>
                <option value="health">Health Tech</option>
                <option value="fintech">Fintech & Economy</option>
              </select>
            </div>

            <button
              type="button"
              className="w-full group mt-8 relative inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-navy font-bold rounded-xl hover:bg-slate-200 transition-all duration-300 text-lg shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)]"
            >
              <span>Submit Application</span>
              <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
