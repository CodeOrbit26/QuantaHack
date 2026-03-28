'use client';

import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, Trophy, Zap } from 'lucide-react';
import Link from 'next/link';
import { tracks } from '@/lib/data/tracks';

export default function TrackPage() {
  const { slug } = useParams();
  const router = useRouter();
  
  const track = tracks.find(t => t.slug === slug);

  if (!track) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background text-white p-6">
        <h1 className="text-4xl font-black mb-4 tracking-tight">System Error: Track Not Found</h1>
        <p className="text-slate-400 mb-8">The requested domain logic could not be initialized.</p>
        <Link 
          href="/" 
          className="px-8 py-4 bg-primary rounded-full font-bold hover:bg-primary/90 transition-all"
        >
          Return to Base
        </Link>
      </div>
    );
  }

  return (
    <main className="min-h-screen pt-32 pb-24 px-6 relative overflow-hidden bg-background">
      {/* Background radial blurs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-240 h-240 bg-primary/5 rounded-full blur-[150px] pointer-events-none" />
      <div className={`absolute -top-40 -right-40 w-160 h-160 ${track.glowColor} opacity-20 rounded-full blur-[120px] pointer-events-none`} />

      <div className="container relative mx-auto max-w-5xl">
        {/* Back Button */}
        <motion.button
          onClick={() => router.back()}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-12 group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span className="font-medium tracking-wide uppercase text-sm">Return to Hub</span>
        </motion.button>

        {/* Header Section */}
        <div className="grid lg:grid-cols-[1fr,auto] gap-12 items-end mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shadow-inner">
                {track.icon}
              </div>
              <div className="h-px w-12 bg-white/10" />
              <span className="text-sm font-bold tracking-[0.2em] uppercase text-primary">Domain Track</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-heading font-black text-white mb-6 tracking-tight leading-none">
              {track.title}
            </h1>
            <p className="text-xl text-slate-400 max-w-2xl leading-relaxed">
              {track.longDescription}
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Link 
              href="/register"
              className="group relative inline-flex items-center justify-center px-10 py-5 bg-primary rounded-full text-white font-black text-lg shadow-[0_0_40px_rgba(220,38,38,0.3)] hover:shadow-[0_0_60px_rgba(220,38,38,0.5)] transition-all active:scale-95"
            >
              <Zap className="w-5 h-5 mr-2 group-hover:animate-pulse" />
              Register for this Track
              <div className="absolute inset-0 bg-linear-to-r from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            </Link>
          </motion.div>
        </div>

        {/* Details Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Challenges Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-card p-10 border-white/5 relative overflow-hidden group"
          >
            <div className={`absolute inset-0 bg-linear-to-br ${track.color} opacity-0 group-hover:opacity-10 transition-opacity duration-700`} />
            <h3 className="text-2xl font-black font-heading text-white mb-8 flex items-center gap-3">
              <Zap className="w-6 h-6 text-primary" />
              Key Challenges
            </h3>
            <ul className="space-y-6">
              {track.challenges.map((challenge, i) => (
                <li key={i} className="flex gap-4 items-start">
                  <div className="shrink-0 w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center mt-1">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  </div>
                  <p className="text-slate-300 leading-relaxed font-medium">
                    {challenge}
                  </p>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Prizes Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="glass-card p-10 border-white/5 relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-linear-to-tr from-yellow-500/0 via-yellow-500/5 to-yellow-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            <h3 className="text-2xl font-black font-heading text-white mb-8 flex items-center gap-3">
              <Trophy className="w-6 h-6 text-yellow-400" />
              Exclusive Rewards
            </h3>
            <ul className="space-y-6">
              {track.prizes.map((prize, i) => (
                <li key={i} className="flex gap-4 items-start">
                  <div className="shrink-0 w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <CheckCircle2 className="w-5 h-5 text-green-400" />
                  </div>
                  <p className="text-slate-300 leading-relaxed pt-2 font-medium">
                    {prize}
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-12 p-6 rounded-2xl bg-white/5 border border-white/10">
              <p className="text-sm text-slate-400 italic">
                * All track winners are also eligible for the overall Grand Prize and secondary sponsors awards.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
