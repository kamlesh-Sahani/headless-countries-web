'use client';

import { useState } from 'react';
import { searchCountries } from 'headless-countries';
import { Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LiveSearchDemo() {
  const [query, setQuery] = useState('');
  const results = searchCountries(query).slice(0, 5); // Show top 5

  return (
    <div className="relative overflow-hidden my-8 rounded-2xl bg-[#09090b] border border-[#27272a] shadow-2xl premium-shadow">
      <div className="p-4 border-b border-[#27272a] bg-[#18181b]/50">
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500 group-focus-within:text-blue-500 transition-colors" />
          <input 
            type="text" 
            placeholder="Search by name (e.g. 'United'), code, or dial (+44)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-[#09090b] border border-[#27272a] text-zinc-100 placeholder:text-zinc-600 pl-12 pr-4 py-3 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
          />
        </div>
      </div>
      <div className="p-4 bg-[#09090b]">
        <AnimatePresence>
          {results.length > 0 ? (
            <div className="flex flex-col gap-2">
              {results.map((c, i) => (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: i * 0.05 }}
                  key={c.code} 
                  className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors cursor-default"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-3xl drop-shadow-md">{c.flag}</span>
                    <div>
                      <div className="font-semibold text-white text-lg">{c.name}</div>
                      <div className="text-xs text-zinc-400 font-medium tracking-wide mt-1">
                        <span className="text-blue-400">{c.code}</span> • CAP: {c.capital || 'N/A'} • CUR: {c.currency || 'N/A'}
                      </div>
                    </div>
                  </div>
                  <div className="text-right flex flex-col items-end gap-1">
                    <div className="font-mono text-sm font-semibold text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded-md border border-indigo-500/20">{c.dial}</div>
                    <div className="text-[10px] uppercase text-zinc-500 font-bold tracking-widest">{c.continent}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12 text-zinc-500 font-medium"
            >
              No countries found matching "{query}"
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
