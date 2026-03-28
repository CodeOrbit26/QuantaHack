'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'Who can participate?',
    answer: 'Any student, recent graduate, or professional developer aged 18+ can participate. We welcome visionary builders of all skill levels, from beginners to seasoned veterans.',
  },
  {
    question: 'Is there a fee?',
    answer: 'No, QuantaHack is 100% free for all accepted participants. We provide meals, swag, cloud computing credits, and a dedicated 24/7 hacking space.',
  },
  {
    question: 'Can I join solo?',
    answer: 'Absolutely! You can apply individually and find a team during our dedicated team-building sessions on Day 1. The maximum team size is 4 members.',
  },
  {
    question: 'What are the rules?',
    answer: 'All projects must be built entirely from scratch during the 48-hour event window. You retain 100% of the intellectual property you create. Our full Code of Conduct and Technical Rules will be shared upon acceptance.',
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-32 relative bg-[#0B0F1A]">
      <div className="container mx-auto px-6 max-w-3xl">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-heading font-black mb-6 tracking-tight text-white"
          >
            Got <span className="text-transparent bg-clip-text bg-linear-to-r from-slate-300 to-slate-500">Questions?</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-400 text-lg"
          >
            Everything you need to know before you register for the event.
          </motion.p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`rounded-2xl border transition-colors duration-300 overflow-hidden ${
                openIndex === idx ? 'bg-white/5 border-primary/30 shadow-[0_10px_30px_-15px_rgba(220,38,38,0.2)]' : 'bg-transparent border-white/10 hover:border-white/20 hover:bg-white/2'
              }`}
            >
              <button
                onClick={() => toggleFaq(idx)}
                className="w-full text-left px-6 py-6 flex items-center justify-between gap-4 focus:outline-none"
              >
                <span className={`font-heading font-semibold text-lg transition-colors duration-300 ${openIndex === idx ? 'text-primary' : 'text-slate-200'}`}>
                  {faq.question}
                </span>
                <motion.div
                  animate={{ rotate: openIndex === idx ? 180 : 0 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                  className={`shrink-0 flex items-center justify-center w-8 h-8 rounded-full border transition-colors duration-300 ${
                    openIndex === idx ? 'bg-primary/20 border-primary/50 text-primary' : 'bg-white/5 border-white/10 text-slate-400'
                  }`}
                >
                  <ChevronDown className="w-4 h-4" />
                </motion.div>
              </button>
              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.04, 0.62, 0.23, 0.98] }}
                  >
                    <div className="px-6 pb-6 pt-0 text-slate-400 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
