'use client';

import { motion } from 'framer-motion';
import { Shield, Zap, Globe, Users, Code2, Cpu } from 'lucide-react';

const stats = [
  { label: 'Global Hackers', value: '4,500+', icon: Users, color: 'text-blue-400' },
  { label: 'Lines of Code', value: '1.2M', icon: Code2, color: 'text-purple-400' },
  { label: 'Prize Pool', value: '$150k', icon: Zap, color: 'text-green-400' },
  { label: 'Sponsors', value: '42', icon: Shield, color: 'text-orange-400' },
];

const storyTimeline = [
  { year: '2022', title: 'The Ignition', desc: 'QuantaHack started in a small garage in SF with just 50 passionate builders aiming to disrupt Web3.' },
  { year: '2023', title: 'Scaling Up', desc: 'We introduced the hybrid model, welcoming over 1,000 hackers globally. Apple and Linear took notice of our UX.' },
  { year: '2024', title: 'The Quantum Leap', desc: 'QuantaHack is now the premier destination for elite software engineers and designers to build the unimaginable.' },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen pt-32 pb-24 px-6 overflow-hidden">
      {/* Hero Section */}
      <section className="container mx-auto max-w-6xl relative z-10 flex flex-col items-center text-center mt-10 mb-32">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-160 h-160 bg-indigo-600/20 blur-[150px] mix-blend-screen rounded-full -z-10 animate-pulse"
        />
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-7xl font-heading font-black text-white mb-6 tracking-tight"
        >
          Build the <span className="text-transparent bg-clip-text bg-linear-to-br from-primary via-red-400 to-rose-500">Unimaginable</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-slate-400 max-w-2xl leading-relaxed"
        >
          QuantaHack isn&apos;t just a hackathon. It&apos;s a 48-hour pressure cooker designed to extract your absolute best work and forge the next generation of tech giants.
        </motion.p>
      </section>

      {/* Stats Grid */}
      <section className="container mx-auto max-w-5xl mb-32 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-8 rounded-2xl bg-white/2 border border-white/5 flex flex-col items-center text-center group hover:bg-white/4 transition-all hover:-translate-y-1 shadow-[0_0_0_transparent] hover:shadow-[0_10px_40px_-10px_rgba(59,130,246,0.2)]"
            >
              <stat.icon className={`w-8 h-8 ${stat.color} mb-4 opacity-80 group-hover:scale-110 transition-transform`} />
              <h3 className="text-4xl font-bold font-heading text-white mb-2">{stat.value}</h3>
              <p className="text-sm font-medium uppercase tracking-wider text-slate-500">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Alternating Layout: Our Mission */}
      <section className="container mx-auto max-w-6xl mb-32 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="order-2 md:order-1"
          >
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-6">Our Mission</h2>
            <p className="text-slate-400 text-lg leading-relaxed mb-6">
              We exist to break down the barriers between brilliant ideas and execution. Hackathons often feel like disjointed sleepovers. QuantaHack treats you like a startup founder from minute one.
            </p>
            <p className="text-slate-400 text-lg leading-relaxed">
              By providing enterprise-grade infrastructure, world-class mentors from Silicon Valley, and a distraction-free environment, we ensure your 48 hours produce a viable product, not just a prototype.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="order-1 md:order-2 relative"
          >
            <div className="aspect-square relative rounded-3xl overflow-hidden glass border border-white/10 flex items-center justify-center p-12 bg-linear-to-br from-indigo-500/10 to-purple-500/10 shadow-[0_0_50px_rgba(99,102,241,0.2)]">
              <Globe className="w-full h-full text-indigo-400/50 mix-blend-screen" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Alternating Layout: Why Participate */}
      <section className="container mx-auto max-w-6xl mb-32 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square relative rounded-3xl overflow-hidden glass border border-white/10 flex items-center justify-center p-12 bg-linear-to-br from-blue-500/10 to-cyan-500/10 shadow-[0_0_50px_rgba(59,130,246,0.2)]">
              <Cpu className="w-full h-full text-blue-400/50 mix-blend-screen" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-6">Why Participate?</h2>
            <ul className="space-y-6">
              {[
                { title: 'Zero Friction', desc: 'Pre-configured cloud environments so you deploy code instantly.' },
                { title: 'Elite Network', desc: 'Work alongside engineers from top-tier tech firms.' },
                { title: 'Raw Acceleration', desc: 'Turn a weekend idea into a Y-Combinator ready pitch.' }
              ].map((item, i) => (
                <li key={i} className="flex gap-4 items-start">
                  <div className="shrink-0 w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center mt-1">
                    <CheckIcon />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-lg">{item.title}</h4>
                    <p className="text-slate-400 text-sm mt-1">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Origin Story Timeline */}
      <section className="container mx-auto max-w-3xl relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">The Origin Story</h2>
          <p className="text-slate-400">How we engineered the ultimate hacker experience.</p>
        </div>

        <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-linear-to-b before:from-transparent before:via-white/10 before:to-transparent">
          {storyTimeline.map((item, index) => (
            <motion.div 
              key={item.year}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
              className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
            >
              {/* Dot */}
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white/20 bg-background shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-[0_0_15px_rgba(220,38,38,0.3)] group-hover:bg-primary transition-colors">
                <div className="w-2 h-2 rounded-full bg-white" />
              </div>
              
              {/* Card */}
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass p-6 rounded-2xl border border-white/5 hover:bg-white/4 transition-colors">
                <span className="text-primary font-bold tracking-widest text-sm mb-2 block">{item.year}</span>
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

    </main>
  );
}

function CheckIcon() {
  return (
    <svg className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
    </svg>
  );
}
