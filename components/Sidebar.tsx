'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Book, Phone, Globe, Database } from 'lucide-react';
import { motion } from 'framer-motion';

const links = [
  { href: '/docs', label: 'Introduction', icon: Book },
  { href: '/docs/countries', label: 'Country Data', icon: Database },
  { href: '/docs/phone', label: 'Phone Utilities', icon: Phone },
  { href: '/docs/geography', label: 'Geography & Locale', icon: Globe },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-16 w-64 h-[calc(100vh-4rem)] border-r border-[#27272a] bg-[#09090b] overflow-y-auto">
      <div className="p-6">
        <div className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-6 px-3">Getting Started</div>
        <nav className="space-y-1.5">
          {links.map(link => {
            const Icon = link.icon;
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group ${isActive
                    ? 'text-white'
                    : 'text-zinc-400 hover:text-white hover:bg-white/5'
                  }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="sidebar-active-pill"
                    className="absolute inset-0 bg-blue-500/10 border border-blue-500/20 rounded-xl"
                    initial={false}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <Icon className={`w-[18px] h-[18px] relative z-10 transition-colors ${isActive ? 'text-blue-400' : 'text-zinc-500 group-hover:text-zinc-300'}`} />
                <span className="relative z-10">{link.label}</span>
              </Link>
            )
          })}
        </nav>
      </div>
    </aside>
  );
}
