'use client';

import Link from "next/link";
import { ArrowRight, Database, Globe, Phone, Terminal } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="relative overflow-hidden bg-[#09090b]">
      {/* Abstract Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-blue-500 opacity-20 blur-[100px]"></div>

      <main className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 pt-32 pb-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-sm font-medium mb-8 backdrop-blur-md"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
          </span>
          <span className="text-white/80">v1.0.0 is now live</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-6xl md:text-8xl font-extrabold tracking-tighter mb-8 max-w-5xl leading-[1.1] text-white"
        >
          The universal standard for <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400">
            world country data.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg md:text-2xl text-zinc-400 max-w-3xl mb-12 leading-relaxed"
        >
          A massive, zero-dependency headless utility package providing comprehensive geographical, locale, and phone number data for 247 recognized territories.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center gap-4 mb-32"
        >
          <Link href="/docs" className="flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-black font-semibold transition-transform hover:scale-105 shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)] text-lg">
            Explore Documentation
            <ArrowRight className="w-5 h-5" />
          </Link>
          <div className="flex items-center gap-3 px-8 py-4 rounded-xl border border-white/10 bg-white/5 backdrop-blur-md font-mono text-[15px] text-zinc-300">
            <Terminal className="w-4 h-4 text-zinc-500" />
            <span className="select-all">npm install headless-countries</span>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-7xl w-full text-left">
          {[
            { icon: Database, title: "247 Territories", desc: "Access ISO 3166-1 alpha-2 codes, native flag emojis, capitals, continents, and primary currencies instantly." },
            { icon: Phone, title: "Global Phone Utilities", desc: "Built-in dial codes, strict E.164 formatting, intelligent input masking, and automatic real-time validation." },
            { icon: Globe, title: "Deep Localization", desc: "Instantly filter and search the globe by spoken languages, specific currencies, or continental regions." },
          ].map((feature, i) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 + (i * 0.1) }}
              key={feature.title}
              className="group relative p-8 rounded-3xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.04] transition-colors"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl" />
              <div className="w-14 h-14 rounded-2xl border border-white/10 bg-white/5 flex items-center justify-center mb-6 shadow-inner">
                <feature.icon className="w-7 h-7 text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-white">{feature.title}</h3>
              <p className="text-zinc-400 leading-relaxed text-lg">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
}
