'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Calendar, Lightbulb, Code2, Users, Upload, Presentation } from 'lucide-react';

const events = [
  {
    title: 'Registration Opens',
    date: 'August 1, 2026',
    description: 'Secure your spot early. Form teams or join our hacker networking channels.',
    icon: <Calendar className="w-6 h-6 text-blue-400" />,
    color: 'from-blue-500/20 to-blue-400/0',
    border: 'border-blue-500/30'
  },
  {
    title: 'Idea Submission',
    date: 'September 15, 2026',
    description: 'Submit your initial pitch deck and project abstract for early mentor review.',
    icon: <Lightbulb className="w-6 h-6 text-yellow-400" />,
    color: 'from-yellow-500/20 to-yellow-400/0',
    border: 'border-yellow-500/30'
  },
  {
    title: 'Hackathon Begins',
    date: 'October 24, 2026',
    description: 'Opening ceremony kicks off the 48-hour sprint. Let the building commence!',
    icon: <Code2 className="w-6 h-6 text-green-400" />,
    color: 'from-green-500/20 to-green-400/0',
    border: 'border-green-500/30'
  },
  {
    title: 'Mentorship Sessions',
    date: 'October 25, 2026',
    description: 'Connect with industry experts, debug your code, and receive crucial architecture advice.',
    icon: <Users className="w-6 h-6 text-purple-400" />,
    color: 'from-purple-500/20 to-purple-400/0',
    border: 'border-purple-500/30'
  },
  {
    title: 'Final Submission',
    date: 'October 26, 2026 (12:00 PM)',
    description: 'Code freeze. Push your final commits and submit project videos to Devpost.',
    icon: <Upload className="w-6 h-6 text-rose-400" />,
    color: 'from-rose-500/20 to-rose-400/0',
    border: 'border-rose-500/30'
  },
  {
    title: 'Demo Day',
    date: 'October 26, 2026 (3:00 PM)',
    description: 'Live presentations to our judging panel. Winners announced during closing ceremonies.',
    icon: <Presentation className="w-6 h-6 text-amber-500" />,
    color: 'from-amber-600/20 to-amber-500/0',
    border: 'border-amber-500/30'
  },
];

export function Timeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll progress within the container for the vertical line
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center']
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section id="timeline" className="py-32 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-[20%] right-[-10%] w-160 h-160 bg-red-900/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="container relative z-10 mx-auto px-6">
        <div className="text-center mb-24">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl lg:text-6xl font-heading font-black mb-6 tracking-tight"
          >
            The Journey to <span className="text-transparent bg-clip-text bg-linear-to-r from-red-400 to-amber-400">Launch</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed"
          >
            A carefully curated 48-hour experience designed to take your idea from conception to production-ready showcase.
          </motion.p>
        </div>

        <div ref={containerRef} className="relative max-w-5xl mx-auto py-10">
          {/* Static Background Line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-1 bg-white/5 md:-translate-x-1/2 rounded-full" />
          
          {/* Animated Glow Line moving down */}
          <motion.div 
            className="absolute left-6 md:left-1/2 top-0 bottom-0 w-1 bg-linear-to-b from-primary via-red-700 to-secondary md:-translate-x-1/2 rounded-full shadow-[0_0_15px_rgba(220,38,38,0.6)] origin-top z-0"
            style={{ scaleY: lineHeight }}
          />

          <div className="space-y-16 md:space-y-24">
            {events.map((event, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div key={event.title} className="relative flex items-center md:justify-between flex-col md:flex-row w-full z-10 group pl-16 md:pl-0">
                  
                  {/* Timeline Dot (Lights up on scroll) */}
                  <motion.div 
                    initial={{ backgroundColor: '#1e293b', scale: 0.5, borderColor: '#334155' }}
                    whileInView={{ backgroundColor: '#0B0F1A', scale: 1, borderColor: '#3b82f6' }}
                    viewport={{ once: false, margin: '-20% 0px -20% 0px' }}
                    transition={{ duration: 0.4 }}
                    className="absolute left-6 md:left-1/2 w-6 h-6 border-4 md:-translate-x-1/2 rounded-full z-20 shadow-[0_0_10px_rgba(59,130,246,0.5)] bg-navy"
                  />

                  {/* Left Side Content */}
                  <div className={`w-full md:w-[45%] ${isEven ? 'md:text-right md:pr-12' : 'md:text-left md:order-2 md:pl-12'} mb-4 md:mb-0`}>
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
                      transition={{ duration: 0.6, type: 'spring', bounce: 0.3 }}
                      className={`relative overflow-hidden rounded-2xl glass-card p-6 border ${event.border} hover:-translate-y-1 hover:shadow-[0_15px_30px_-10px_rgba(0,0,0,0.5)] transition-all duration-300`}
                    >
                      <div className={`absolute inset-0 bg-linear-to-b ${event.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                      
                      <div className={`flex flex-col ${isEven ? 'md:items-end' : 'md:items-start'} items-start`}>
                        <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                          {event.icon}
                        </div>
                        <h3 className="text-xl md:text-2xl font-heading font-bold text-white tracking-wide mb-1">
                          {event.title}
                        </h3>
                        <div className="inline-block px-3 py-1 bg-white/5 rounded-md text-sm font-mono text-slate-300 mb-3 border border-white/5">
                          {event.date}
                        </div>
                        <p className="text-slate-400 text-sm leading-relaxed max-w-md">
                          {event.description}
                        </p>
                      </div>
                    </motion.div>
                  </div>

                  {/* Empty Spacer for the alternate side */}
                  <div className={`hidden md:block w-[45%] ${isEven ? 'md:order-2' : ''}`} />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
