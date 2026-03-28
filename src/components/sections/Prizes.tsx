'use client';

import { motion } from 'framer-motion';
import { Trophy, Medal, Award } from 'lucide-react';

const prizes = [
  {
    place: '2nd Place',
    title: 'Silver Innovator',
    amount: '$25,000',
    description: 'Cash prize, automatic fast-track to partner accelerators, and exclusive mentoring sessions.',
    icon: <Medal className="w-14 h-14 text-slate-300 drop-shadow-[0_0_15px_rgba(203,213,225,0.6)]" />,
    color: 'from-slate-400 to-slate-200',
    bgGlow: 'bg-slate-300/10',
    borderColor: 'border-slate-300/40',
    shadow: 'shadow-[0_0_30px_rgba(203,213,225,0.15)] hover:shadow-[0_0_50px_rgba(203,213,225,0.3)]',
    delay: 0.2,
    scale: 'scale-100 hover:scale-105',
    zIndex: 'z-10',
  },
  {
    place: '1st Place',
    title: 'Grand Champion',
    amount: '$50,000',
    description: 'The ultimate cash prize, YC interview prep, hardware bundles, and investor introductions.',
    icon: <Trophy className="w-20 h-20 text-yellow-400 drop-shadow-[0_0_25px_rgba(250,204,21,0.8)]" />,
    color: 'from-yellow-500 via-amber-300 to-yellow-500',
    bgGlow: 'bg-yellow-500/20',
    borderColor: 'border-yellow-400/60',
    shadow: 'shadow-[0_0_50px_rgba(234,179,8,0.3)] hover:shadow-[0_0_80px_rgba(234,179,8,0.5)]',
    delay: 0.4,
    scale: 'scale-110 hover:scale-[1.15]',
    zIndex: 'z-20',
  },
  {
    place: '3rd Place',
    title: 'Bronze Visionary',
    amount: '$10,000',
    description: 'Cash prize, cloud computing credits, and a feature in global developer newsletters.',
    icon: <Award className="w-14 h-14 text-amber-700 drop-shadow-[0_0_15px_rgba(180,83,9,0.5)]" />,
    color: 'from-amber-600 to-amber-800',
    bgGlow: 'bg-amber-700/10',
    borderColor: 'border-amber-700/40',
    shadow: 'shadow-[0_0_30px_rgba(180,83,9,0.15)] hover:shadow-[0_0_50px_rgba(180,83,9,0.3)]',
    delay: 0.6,
    scale: 'scale-100 hover:scale-105',
    zIndex: 'z-10',
  },
];

export function Prizes() {
  return (
    <section id="prizes" className="py-32 relative overflow-hidden">
      {/* Background radial blurs for atmosphere */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[40%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-160 h-160 bg-yellow-500/10 rounded-full blur-[120px]" />
      </div>

      <div className="container relative z-10 mx-auto px-6">
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 text-sm font-bold uppercase tracking-widest mb-6"
          >
            <Trophy className="w-4 h-4" /> The Rewards
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-heading font-black mb-6 tracking-tight"
          >
            Compete for <span className="text-transparent bg-clip-text bg-linear-to-r from-yellow-400 to-amber-600">Glory</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed"
          >
            We reward true innovation. Claim your share of the massive prize pool, get noticed by top-tier VCs, and accelerate your startup.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 md:gap-4 items-end max-w-6xl mx-auto mt-12 pb-12 cursor-default">
          {prizes.map((prize, idx) => (
            <motion.div
              key={prize.place}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
              transition={{ delay: prize.delay, duration: 0.7, type: 'spring', bounce: 0.4 }}
              className={`relative flex flex-col items-center text-center p-10 rounded-3xl bg-[#0F1423] border ${prize.borderColor} ${prize.shadow} ${prize.scale} ${prize.zIndex} transition-all duration-500 backdrop-blur-xl group md:even:-translate-y-8`}
            >
              {/* Highlight badge for 1st place */}
              {idx === 1 && (
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-linear-to-r from-yellow-400 to-amber-600 text-navy font-black px-6 py-2 rounded-full text-sm uppercase tracking-widest shadow-[0_0_20px_rgba(250,204,21,0.5)] z-30">
                  Winner
                </div>
              )}

              {/* Internal Glowing Backdrop */}
              <div className={`absolute inset-0 ${prize.bgGlow} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl`} />
              
              <div className="relative z-10 mb-8 mt-2 transition-transform duration-500 group-hover:-translate-y-2">
                {prize.icon}
              </div>
              
              <h4 className="relative z-10 text-sm font-bold tracking-widest uppercase text-slate-400 mb-2">
                {prize.place}
              </h4>
              <h3 className="relative z-10 text-2xl font-heading font-bold text-white mb-6">
                {prize.title}
              </h3>
              
              <div className={`relative z-10 text-5xl md:text-6xl font-black font-heading text-transparent bg-clip-text bg-linear-to-b ${prize.color} mb-6 drop-shadow-xl p-2`}>
                {prize.amount}
              </div>
              
              <p className="relative z-10 text-slate-400 text-sm leading-relaxed max-w-xs transition-colors group-hover:text-slate-200">
                {prize.description}
              </p>

              {/* Spotlight base */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-1/3 bg-linear-to-t from-white/5 to-transparent blur-xl pointer-events-none rounded-b-3xl" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
