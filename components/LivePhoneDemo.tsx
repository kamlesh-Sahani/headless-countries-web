'use client';

import { useState } from 'react';
import { formatPhone, validatePhone, getCountryByCode } from 'headless-countries';
import { CheckCircle2, XCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function LivePhoneDemo() {
  const [countryCode, setCountryCode] = useState('US');
  const [phone, setPhone] = useState('');

  const country = getCountryByCode(countryCode);
  const formatted = country ? formatPhone(phone, country.format) : phone;
  const isValid = country ? validatePhone(phone, country) : false;

  return (
    <div className="relative overflow-hidden my-8 rounded-2xl bg-[#09090b] border border-[#27272a] shadow-2xl premium-shadow">
      <div className="p-5 border-b border-[#27272a] bg-[#18181b]/50 flex flex-col sm:flex-row gap-4">
        <select 
          value={countryCode} 
          onChange={(e) => {
            setCountryCode(e.target.value);
            setPhone('');
          }}
          className="bg-[#09090b] border border-[#27272a] text-white px-4 py-3 rounded-xl focus:outline-none focus:border-blue-500 w-full sm:w-48 appearance-none cursor-pointer font-medium"
        >
          <option value="US">🇺🇸 US (+1)</option>
          <option value="GB">🇬🇧 UK (+44)</option>
          <option value="IN">🇮🇳 IN (+91)</option>
          <option value="JP">🇯🇵 JP (+81)</option>
        </select>
        <input 
          type="tel" 
          placeholder={country?.format.replace(/#/g, '0')}
          value={phone}
          onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
          className="w-full bg-[#09090b] border border-[#27272a] text-white placeholder:text-zinc-600 px-4 py-3 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-mono text-lg"
        />
      </div>
      
      <div className="p-6 bg-[#09090b]">
        <div className="grid md:grid-cols-2 gap-6">
          <motion.div layout>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-500 mb-3">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
              Formatted Output
            </div>
            <div className="font-mono text-2xl text-blue-400 bg-blue-500/5 border border-blue-500/20 px-5 py-4 rounded-xl min-h-[64px] flex items-center shadow-inner">
              {formatted || <span className="text-blue-400/30">Start typing...</span>}
            </div>
          </motion.div>
          
          <motion.div layout>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-500 mb-3">
              <div className="w-1.5 h-1.5 rounded-full bg-zinc-600" />
              Validation Engine
            </div>
            <div className={`flex flex-col justify-center px-5 py-4 rounded-xl border min-h-[64px] transition-all duration-300 ${
              isValid 
                ? 'bg-green-500/10 border-green-500/30 text-green-400 shadow-[0_0_20px_rgba(34,197,94,0.1)]' 
                : phone.length > 0 
                  ? 'bg-red-500/10 border-red-500/30 text-red-400' 
                  : 'bg-zinc-900 border-zinc-800 text-zinc-500'
            }`}>
              <div className="flex items-center gap-3 font-semibold text-lg">
                {isValid ? <CheckCircle2 className="w-6 h-6" /> : <XCircle className="w-6 h-6" />}
                {isValid ? 'Valid Format' : 'Invalid Length'}
              </div>
              {phone.length > 0 && (
                <div className="text-sm mt-1 opacity-80 font-medium">
                  Requires exactly {country?.digits} digits. Currently: {phone.length}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
