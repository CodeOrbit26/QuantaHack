'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ChevronDown, MessageSquare } from 'lucide-react';

const faqData = [
  // General
  { id: 1, category: 'General', question: 'What is QuantaHack?', answer: 'QuantaHack is a 48-hour global sprint for visionary builders, focusing on next-gen technologies like AI, Web3, and HealthTech.' },
  { id: 2, category: 'General', question: 'Who can participate?', answer: 'Anyone! Whether you are a seasoned software engineer, a UI/UX designer, or a student with a disruptive idea, you are welcome.' },
  { id: 3, category: 'General', question: 'Is there a registration fee?', answer: 'No, QuantaHack is 100% free for all accepted participants.' },
  { id: 4, category: 'General', question: 'Where is it located?', answer: 'This is a hybrid event. There is a physical hub in San Francisco, but global participants can join completely virtually.' },
  
  // Teams
  { id: 5, category: 'Teams', question: 'Can I join solo?', answer: 'Absolutely. We will have dedicated team-building sessions on Day 1 to help solo hackers find their crew.' },
  { id: 6, category: 'Teams', question: 'What is the maximum team size?', answer: 'Teams can have up to 4 members to ensure fair collaboration and scaling.' },
  { id: 7, category: 'Teams', question: 'Can I be on multiple teams?', answer: 'No, each participant can only be registered to a single team to maintain focus.' },
  
  // Rules
  { id: 8, category: 'Rules', question: 'Can I use existing code?', answer: 'You can use open-source libraries and APIs. However, the core logic of your project must be built during the 48-hour window.' },
  { id: 9, category: 'Rules', question: 'Who owns the intellectual property?', answer: 'You do! The team that creates the project retains 100% ownership of the IP.' },
  { id: 10, category: 'Rules', question: 'What are the judging criteria?', answer: 'Projects are judged on Technical Complexity, Design/UX, Practicality, and the "Wow" Factor.' },
];

const categories = ['All', 'General', 'Teams', 'Rules'];

export default function FAQPage() {
  const [activeTab, setActiveTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [openId, setOpenId] = useState<number | null>(1);

  const filteredFAQs = faqData.filter(faq => {
    const matchesCategory = activeTab === 'All' || faq.category === activeTab;
    const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) || faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="min-h-screen pt-32 pb-24 px-6 relative flex flex-col items-center">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-240 h-120 bg-primary/10 rounded-full blur-[120px] mix-blend-screen pointer-events-none" />
      
      <div className="container relative z-10 max-w-4xl w-full">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 mb-6"
          >
            <MessageSquare className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-slate-300">Knowledge Base</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-heading font-black text-white mb-6"
          >
            Frequently Asked <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-red-400">Questions</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 max-w-xl mx-auto"
          >
            Everything you need to know about participating in the hackathon, rules, and team requirements.
          </motion.p>
        </div>

        {/* Controls: Search & Tabs */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col md:flex-row gap-6 mb-12 justify-between items-center bg-white/2 p-2 rounded-2xl border border-white/5"
        >
          {/* Tabs */}
          <div className="flex p-1 bg-black/20 rounded-xl overflow-x-auto max-w-full hide-scrollbar">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setActiveTab(category)}
                className={`relative px-6 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                  activeTab === category ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {activeTab === category && (
                  <motion.div
                    layoutId="faqTab"
                    className="absolute inset-0 bg-white/10 rounded-lg shadow-[0_0_10px_rgba(255,255,255,0.05)]"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative w-full md:w-64">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search logic..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-black/20 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all"
            />
          </div>
        </motion.div>

        {/* Accordion List */}
        <div className="space-y-4">
          <AnimatePresence mode="popLayout">
            {filteredFAQs.map((faq, index) => {
              const isOpen = openId === faq.id;
              return (
                <motion.div
                  key={faq.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="rounded-2xl border border-white/10 bg-white/2 overflow-hidden"
                >
                  <button
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    className="w-full flex items-center justify-between p-6 text-left hover:bg-white/2 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-1 rounded hidden sm:block">
                        {faq.category}
                      </span>
                      <span className={`text-lg font-medium transition-colors ${isOpen ? 'text-primary' : 'text-white'}`}>
                        {faq.question}
                      </span>
                    </div>
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.3, ease: 'circOut' }}
                      className="ml-4 shrink-0"
                    >
                      <ChevronDown className="w-5 h-5 text-slate-400" />
                    </motion.div>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                      >
                        <div className="p-6 pt-0 text-slate-400 leading-relaxed border-t border-white/5">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
            
            {filteredFAQs.length === 0 && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20 text-slate-500"
              >
                No matching logic paradigms found for &ldquo;{searchQuery}&rdquo;.
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </main>
  );
}
