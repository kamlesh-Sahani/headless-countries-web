'use client';
import { Highlight, themes } from 'prism-react-renderer';
import { Check, Copy } from 'lucide-react';
import { useState } from 'react';

export default function CodeBlock({ code, language = 'tsx' }: { code: string, language?: string }) {
  const [copied, setCopied] = useState(false);

  const onCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative rounded-xl overflow-hidden bg-[#0d0d12] border border-[#27272a] my-8 shadow-xl">
      <div className="flex items-center justify-between px-4 py-2 bg-[#18181b] border-b border-[#27272a]">
        <div className="text-xs font-mono text-zinc-400">{language}</div>
        <button 
          onClick={onCopy}
          className="flex items-center gap-1.5 px-2 py-1 rounded bg-[#27272a] hover:bg-zinc-700 text-zinc-300 hover:text-white transition-colors text-xs font-medium"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      <div className="p-5 overflow-x-auto text-[0.9rem] font-mono leading-relaxed">
        <Highlight theme={themes.nightOwl} code={code.trim()} language={language}>
          {({ style, tokens, getLineProps, getTokenProps }) => (
            <pre style={{...style, background: 'transparent'}} className="m-0 p-0">
              {tokens.map((line, i) => (
                <div key={i} {...getLineProps({ line })} className="table-row">
                  <span className="table-cell w-8 text-right pr-4 text-white/20 select-none">{i + 1}</span>
                  <span className="table-cell">
                    {line.map((token, key) => (
                      <span key={key} {...getTokenProps({ token })} />
                    ))}
                  </span>
                </div>
              ))}
            </pre>
          )}
        </Highlight>
      </div>
    </div>
  );
}
