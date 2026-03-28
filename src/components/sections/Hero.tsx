'use client';

import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import Link from 'next/link';
import dynamic from 'next/dynamic';

const AtomParticles = dynamic(() => import('../ui/AtomParticles'), { ssr: false });

export function Hero() {
  return (
    <section className="relative h-screen min-h-[800px] w-full flex flex-col justify-end overflow-hidden bg-[#0B0F1A]">
      {/* 3D Interactive Background */}
      <AtomParticles />

      {/* Massive Background Text Overlay */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10 overflow-hidden select-none">
        <motion.h1 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
          className="text-[13vw] font-heading font-black tracking-[0.05em] text-transparent leading-none"
          style={{ WebkitTextStroke: '2px rgba(255, 255, 255, 0.08)' }}
        >
          QUANTAHACK
        </motion.h1>
      </div>

      {/* Foreground Content */}
      <div className="container relative z-20 mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-12 items-end pb-16 gap-10">
        
        {/* Bottom Left: Mission & Primary CTA */}
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8, delay: 0.5, ease: 'easeOut' }}
           className="md:col-span-7 lg:col-span-6 flex flex-col items-start gap-8"
        >
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl">
            <div className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse shadow-[0_0_10px_rgba(59,130,246,0.8)]" />
            <span className="text-xs font-bold text-slate-300 tracking-widest uppercase">Global Registration Open</span>
          </div>
          
          <div className="space-y-4">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-black tracking-tighter text-white leading-[1.1]">
              Hack the <span className="text-transparent bg-clip-text bg-linear-to-r from-red-500 to-red-700 drop-shadow-[0_0_20px_rgba(220,38,38,0.5)]">Future.</span> <br />
              Build the Impossible.
            </h2>
            <p className="text-lg sm:text-xl text-slate-400 font-medium tracking-wide max-w-lg leading-relaxed">
              We empower builders to turn complex ideas into real-world SaaS products in just 48 hours.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto mt-2">
            <Link
              href="/register"
              className="group w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-primary text-white font-bold rounded-full transition-all duration-300 shadow-[0_0_30px_rgba(220,38,38,0.3)] hover:shadow-[0_0_50px_rgba(220,38,38,0.6)] hover:-translate-y-1 hover:bg-red-500"
            >
              <span>Start Your Project</span>
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/about"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 bg-white/3 border border-white/10 text-white font-semibold rounded-full hover:bg-white/10 transition-all duration-300 backdrop-blur-md hover:-translate-y-1"
            >
              Explore Mission
            </Link>
          </div>
        </motion.div>

        {/* Bottom Right: Stats Grid */}
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8, delay: 0.7, ease: 'easeOut' }}
           className="md:col-span-5 lg:col-span-6 flex justify-start md:justify-end items-end pb-2"
        >
          <div className="flex flex-wrap md:flex-nowrap gap-8 lg:gap-16">
             <div className="flex flex-col gap-2">
               <span className="text-4xl lg:text-5xl font-heading font-black text-white drop-shadow-lg">4.5k<span className="text-primary">+</span></span>
               <span className="text-xs text-slate-400 uppercase tracking-widest font-semibold">Global Hackers</span>
             </div>
             <div className="flex flex-col gap-2">
               <span className="text-4xl lg:text-5xl font-heading font-black text-white drop-shadow-lg">$150k</span>
               <span className="text-xs text-slate-400 uppercase tracking-widest font-semibold">Prize Pool</span>
             </div>
             <div className="flex flex-col gap-2">
               <span className="text-4xl lg:text-5xl font-heading font-black text-white drop-shadow-lg">24/7</span>
               <span className="text-xs text-slate-400 uppercase tracking-widest font-semibold">Mentorship</span>
             </div>
          </div>
        </motion.div>
        
      </div>
    </section>
  );
}
