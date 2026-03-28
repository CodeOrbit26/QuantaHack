'use client';

import { motion } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { tracks } from '@/lib/data/tracks';

export function Tracks() {
  return (
    <section id="tracks" className="py-24 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-240 h-240 bg-secondary/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="container relative mx-auto px-6">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300 text-sm font-medium mb-6"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />
            Hackathon Domains
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-heading font-black mb-6 tracking-tight"
          >
            Explore the <span className="text-transparent bg-clip-text bg-linear-to-r from-red-400 to-primary">Tracks</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed"
          >
            Choose your arena. Form a team. Build something extraordinary. Each track features dedicated mentors, specialized resources, and exclusive prizes.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {tracks.map((track, idx) => (
            <Link key={track.slug} href={`/tracks/${track.slug}`} className={`${track.colSpan || ''}`}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5, ease: 'easeOut' }}
                className="group relative h-full rounded-3xl bg-[#0F1423] border border-white/5 overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)] cursor-pointer"
              >
                {/* Animated Hover Background Gradient */}
                <div className={`absolute inset-0 bg-linear-to-br ${track.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                
                {/* Radial Glow on Hover */}
                <div className={`absolute -top-24 -right-24 w-48 h-48 rounded-full blur-[60px] ${track.glowColor} opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />
                
                <div className="relative z-10 p-8 h-full flex flex-col">
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-500 shadow-inner">
                      {track.icon}
                    </div>
                    <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                      <Sparkles className="w-3 h-3 text-white" />
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-bold font-heading text-white mb-3 tracking-wide">
                    {track.title}
                  </h3>
                  
                  <p className="text-slate-400 leading-relaxed group-hover:text-slate-300 transition-colors duration-300">
                    {track.description}
                  </p>
                  
                  <div className="mt-auto pt-6 flex items-center gap-2 text-sm font-semibold tracking-wider uppercase text-white/50 group-hover:text-white transition-all duration-300">
                    <span className="border-b border-transparent group-hover:border-white/30 pb-1">
                      View Challenges
                    </span>
                    <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
