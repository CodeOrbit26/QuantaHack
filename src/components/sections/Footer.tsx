import Link from 'next/link';
import { Hexagon, Globe, MessageCircle, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-navy overflow-hidden">
      <div className="container mx-auto px-6 py-12 md:py-20">
        <div className="grid md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 group mb-6">
              <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-primary/20 border border-primary/50 group-hover:glow-primary transition-all duration-300">
                <Hexagon className="w-5 h-5 text-primary" />
              </div>
              <span className="text-2xl font-heading font-bold text-white tracking-wide">
                Quanta<span className="text-primary">Hack</span>
              </span>
            </Link>
            <p className="text-muted leading-relaxed max-w-sm mb-8">
              Empowering the next generation of builders, visionaries, and technofuturists to solve complex global challenges.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 hover:-translate-y-1 transition-all">
                <Globe className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 hover:-translate-y-1 transition-all">
                <MessageCircle className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 hover:-translate-y-1 transition-all">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-heading font-semibold mb-6 uppercase tracking-wider text-sm">Links</h4>
            <ul className="space-y-4">
              {['About', 'Tracks', 'Timeline', 'Prizes'].map((link) => (
                <li key={link}>
                  <Link href={`#${link.toLowerCase()}`} className="text-muted hover:text-primary transition-colors">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-heading font-semibold mb-6 uppercase tracking-wider text-sm">Legal</h4>
            <ul className="space-y-4">
              {['Terms of Service', 'Privacy Policy', 'Code of Conduct'].map((link) => (
                <li key={link}>
                  <Link href="#" className="text-muted hover:text-primary transition-colors">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 text-center text-muted text-sm">
          <p>&copy; {new Date().getFullYear()} QuantaHack All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
