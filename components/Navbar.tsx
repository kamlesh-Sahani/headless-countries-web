import Link from 'next/link';
import { BookOpen, Globe } from 'lucide-react';
import LinkedinIcon from './LinkedinIcon';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-16 border-b border-[#27272a] bg-[#09090b]/70 backdrop-blur-xl supports-[backdrop-filter]:bg-[#09090b]/60">
      <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 font-bold text-lg group">
          <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center border border-blue-500/20 group-hover:bg-blue-500/20 transition-colors">
            <Globe className="w-5 h-5 text-blue-400" />
          </div>
          <span className="tracking-tight text-white">headless-countries</span>
        </Link>
        <div className="flex items-center gap-5">
          <Link href="/docs" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors">Documentation</Link>
          <div className="w-px h-4 bg-[#27272a]" />
          <div className="flex items-center gap-4">
            <a href="https://github.com/kamlesh-Sahani/headless-countries" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-medium text-zinc-400 hover:text-white transition-colors">
              <BookOpen className="w-4 h-4" />
              <span className="hidden sm:inline">GitHub</span>
            </a>
            <a href="https://www.linkedin.com/in/kamlesh-sahani" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-medium text-zinc-400 hover:text-[#0a66c2] transition-colors">
              <LinkedinIcon className="w-4 h-4" />
              <span className="hidden sm:inline">LinkedIn</span>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
