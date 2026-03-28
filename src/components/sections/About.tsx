'use client';

import { motion } from 'framer-motion';
import { Target, Lightbulb, Users } from 'lucide-react';

const features = [
  {
    icon: <Target className="w-8 h-8 text-primary" />,
    title: 'Real-World Impact',
    description: 'Tackle the most pressing global challenges using next-generation technologies. Build solutions that matter.',
  },
  {
    icon: <Lightbulb className="w-8 h-8 text-secondary" />,
    title: 'Expert Mentorship',
    description: 'Learn directly from industry leaders, senior engineers, and founders who have built unicorn startups.',
  },
  {
    icon: <Users className="w-8 h-8 text-primary" />,
    title: 'Global Community',
    description: 'Connect with a vibrant network of over 10,000 brilliant minds from top universities and tech hubs worldwide.',
  },
];

export function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center justify-center mb-4 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary font-medium text-sm w-fit"
          >
            Why QuantaHack?
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-heading font-bold mb-6"
          >
            The Ultimate <span className="text-gradient">Hacking</span> Experience
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted"
          >
            We are redefining the hackathon experience. It's not just about writing code—it's about building the future, pushing boundaries, and launching your breakthrough idea.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + idx * 0.1 }}
              className="glass-card p-8 hover:-translate-y-2 transition-transform duration-300 group"
            >
              <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-heading font-semibold mb-4 text-white">
                {feature.title}
              </h3>
              <p className="text-muted leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
