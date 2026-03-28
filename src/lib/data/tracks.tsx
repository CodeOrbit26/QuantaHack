import React from 'react';
import { BrainCircuit, Cuboid, HeartPulse, Landmark, Sparkles } from 'lucide-react';

export interface Track {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  icon: React.ReactNode;
  color: string;
  glowColor: string;
  colSpan?: string;
  challenges: string[];
  prizes: string[];
}

export const tracks: Track[] = [
  {
    slug: 'ai-ml',
    title: 'AI & Machine Learning',
    description: 'Build intelligent agents, generative models, or use LLMs to solve complex problems in unique ways.',
    longDescription: 'The AI & Machine Learning track is dedicated to push the boundaries of cognitive computing. We are looking for projects that leverage Large Language Models (LLMs), Computer Vision, or Reinforcement Learning to build tools that augment human capability or solve large-scale systemic problems.',
    icon: <BrainCircuit className="w-8 h-8 text-blue-400" />,
    color: 'from-blue-500/0 via-blue-500/10 to-blue-500/0',
    glowColor: 'bg-blue-500/20',
    colSpan: 'lg:col-span-2',
    challenges: [
      'Multi-agent systems for autonomous decision making.',
      'Fine-tuned LLMs for specialized industrial domains (Legal, Engineering, etc.).',
      'Real-time edge AI for privacy-preserving analytics.',
      'Generative UI systems that adapt to user intent.'
    ],
    prizes: [
      '$15,000 Track Winner Prize',
      'Access to specialized GPU clusters for 6 months',
      'Direct interview with top AI research labs'
    ]
  },
  {
    slug: 'web3',
    title: 'Web3 & Blockchain',
    description: 'Innovate with smart contracts, dApps, DeFi, and zero-knowledge proofs for a decentralized future.',
    longDescription: 'The Web3 track focuses on decentralization and trustless systems. From DeFi protocols to decentralized identity and Zero-Knowledge proofs, we want to see how you can rebuild the internet infrastructure for more transparency and user ownership.',
    icon: <Cuboid className="w-8 h-8 text-purple-400" />,
    color: 'from-purple-500/0 via-purple-500/10 to-purple-500/0',
    glowColor: 'bg-purple-500/20',
    colSpan: 'lg:col-span-1',
    challenges: [
      'Zero-knowledge identity protocols for secure authentication.',
      'Cross-chain interoperability tools for fragmented ecosystems.',
      'Decentralized physical infrastructure (DePIN) networks.',
      'On-chain governance systems with quadratic voting mechanisms.'
    ],
    prizes: [
      '$12,000 Track Winner Prize',
      'Grant opportunities from major L1/L2 foundations',
      'Feature in leading Web3 research publications'
    ]
  },
  {
    slug: 'health-tech',
    title: 'HealthTech',
    description: 'Create scalable solutions that improve patient care, fitness tracking, or medical diagnostics.',
    longDescription: 'HealthTech explores the intersection of life sciences and digital engineering. We encourage hackers to build solutions for remote patient monitoring, mental health platforms, or AI-driven diagnostic tools that can be scaled to underserved regions.',
    icon: <HeartPulse className="w-8 h-8 text-rose-400" />,
    color: 'from-rose-500/0 via-rose-500/10 to-rose-500/0',
    glowColor: 'bg-rose-500/20',
    colSpan: 'lg:col-span-1',
    challenges: [
      'Wearable data integration for early disease detection.',
      'AI-powered mental health assistants for personalized therapy.',
      'Blockchain-based medical record management for data privacy.',
      'Computer vision for low-cost medical imaging analysis.'
    ],
    prizes: [
      '$10,000 Track Winner Prize',
      'Partnership with global healthcare providers',
      'Access to anonymized clinical datasets for testing'
    ]
  },
  {
    slug: 'fintech',
    title: 'FinTech',
    description: 'Disrupt traditional banking, build trading algorithms, or create novel global payment systems.',
    longDescription: 'FinTech is about re-engineering the flow of value globally. Whether it\'s algorithmic trading, micro-payment systems for the unbanked, or automated risk management, help us build a more inclusive and efficient financial system.',
    icon: <Landmark className="w-8 h-8 text-emerald-400" />,
    color: 'from-emerald-500/0 via-emerald-500/10 to-emerald-500/0',
    glowColor: 'bg-emerald-500/20',
    colSpan: 'lg:col-span-1',
    challenges: [
      'Real-time fraud detection using graph neural networks.',
      'Automated micro-lending protocols for small businesses.',
      'Decentralized insurance platforms with parametric triggers.',
      'Next-gen payment gateways with sub-cent transaction costs.'
    ],
    prizes: [
      '$10,000 Track Winner Prize',
      'Mentorship from senior execs at major FinTech unicorns',
      'Fast-track to leading accelerator programs'
    ]
  },
  {
    slug: 'open-innovation',
    title: 'Open Innovation',
    description: 'Have a wild idea that doesn’t fit elsewhere? Build the unimaginable and present it here.',
    longDescription: 'The Open Innovation track is your blank canvas. We believe some of the greatest breakthroughs happen outside of traditional categories. If your idea is disruptive, technically challenging, and doesn\'t fit in AI, Web3, or HealthTech, this is where you belong.',
    icon: <Sparkles className="w-8 h-8 text-amber-400" />,
    color: 'from-amber-500/0 via-amber-500/10 to-amber-500/0',
    glowColor: 'bg-amber-500/20',
    colSpan: 'lg:col-span-1',
    challenges: [
      'Space-tech applications for orbital data analysis.',
      'Sustainable energy management systems (GreenTech).',
      'EdTech platforms for immersive VR/AR learning.',
      'Next-gen hardware-software interfaces.'
    ],
    prizes: [
      '$10,000 "Wildcard" Prize',
      'Seed funding opportunity from our partner VC network',
      'Strategic advisory from industrial design experts'
    ]
  },
];
