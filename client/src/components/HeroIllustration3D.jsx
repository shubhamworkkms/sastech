import React from 'react';
import { motion } from 'framer-motion';
import { Code2, ShieldCheck, Zap, Layers, TrendingUp, Globe } from 'lucide-react';

export default function HeroIllustration3D() {
  return (
    <div className="relative mx-auto w-full max-w-[540px] select-none py-6">
      {/* Ambient glowing halos */}
      <div className="pointer-events-none absolute -right-6 -top-4 h-72 w-72 rounded-full bg-[#08A9D5]/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-6 left-4 h-64 w-64 rounded-full bg-[#FFB800]/15 blur-3xl" />

      {/* Main 3D isometric glass stage */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative rounded-3xl border border-white/90 bg-gradient-to-br from-white/95 via-[#EAF4FC]/85 to-white/90 p-5 shadow-glass backdrop-blur-xl sm:p-7"
      >
        {/* Top browser bar */}
        <div className="mb-5 flex items-center justify-between rounded-2xl border border-[#DCEAF7] bg-white px-4 py-2.5 shadow-sm">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-rose-400" />
            <span className="h-3 w-3 rounded-full bg-[#FFB800]" />
            <span className="h-3 w-3 rounded-full bg-emerald-400" />
          </div>
          <div className="flex items-center gap-2 rounded-lg bg-[#F5F8FC] px-3 py-1 text-xs font-medium text-[#203B60]/70">
            <Globe className="h-3.5 w-3.5 text-[#08A9D5]" />
            <span>https://sastechs.in</span>
          </div>
          <span className="rounded-md bg-[#EAF4FC] px-2 py-0.5 text-[11px] font-semibold text-[#08A9D5]">
            LIVE
          </span>
        </div>

        {/* Center 3D isometric architecture SVG + code preview */}
        <div className="grid grid-cols-12 gap-4">
          {/* Left code / architecture window */}
          <div className="col-span-7 rounded-2xl bg-gradient-to-br from-[#203B60] to-[#162A45] p-4 text-white shadow-lg">
            <div className="mb-3 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#08A9D5]">
                <Code2 className="h-4 w-4" />
                Full-Stack Architecture
              </span>
              <span className="h-2 w-2 rounded-full bg-[#FFB800]" />
            </div>
            <div className="space-y-2 font-mono text-[11px] leading-relaxed text-slate-200">
              <div>
                <span className="text-[#08A9D5]">const</span> app ={' '}
                <span className="text-[#FFB800]">createPlatform</span>({`{`}
              </div>
              <div className="pl-3">
                ui: <span className="text-emerald-300">'React + Tailwind'</span>,
              </div>
              <div className="pl-3">
                api: <span className="text-emerald-300">'Node + Express'</span>,
              </div>
              <div className="pl-3">
                data: <span className="text-emerald-300">'MongoDB Atlas'</span>,
              </div>
              <div className="pl-3">
                seo: <span className="text-[#08A9D5]">true</span>
              </div>
              <div>{`});`}</div>
            </div>
            <div className="mt-4 flex items-center gap-2">
              <span className="rounded-md bg-white/10 px-2 py-1 text-[10px] font-medium text-cyan-200">
                REST API
              </span>
              <span className="rounded-md bg-white/10 px-2 py-1 text-[10px] font-medium text-amber-200">
                OAuth 2.0
              </span>
              <span className="rounded-md bg-white/10 px-2 py-1 text-[10px] font-medium text-emerald-200">
                SSL
              </span>
            </div>
          </div>

          {/* Right 3D cube stack & conversion chart */}
          <div className="col-span-5 flex flex-col gap-4">
            <div className="flex-1 rounded-2xl border border-[#DCEAF7] bg-white p-3.5 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-[#203B60]">Lead Growth</span>
                <TrendingUp className="h-4 w-4 text-[#08A9D5]" />
              </div>
              <svg viewBox="0 0 140 60" className="mt-2 w-full">
                <defs>
                  <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#08A9D5" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#08A9D5" stopOpacity="0.02" />
                  </linearGradient>
                </defs>
                <path
                  d="M4 50 L30 42 L56 46 L82 26 L108 30 L136 10 L136 58 L4 58 Z"
                  fill="url(#areaGrad)"
                />
                <polyline
                  points="4,50 30,42 56,46 82,26 108,30 136,10"
                  fill="none"
                  stroke="#08A9D5"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="136" cy="10" r="4" fill="#FFB800" />
              </svg>
            </div>

            <div className="rounded-2xl border border-[#DCEAF7] bg-[#EAF4FC] p-3.5">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#08A9D5] text-white shadow-sm">
                  <Layers className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#203B60]">Cloud Ready</div>
                  <div className="text-[11px] text-slate-600">Modular &amp; Scalable</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 3D tech layers strip */}
        <div className="mt-4 grid grid-cols-3 gap-3">
          {[
            { label: 'Fast Core Vitals', icon: Zap, color: 'text-[#FFB800]' },
            { label: 'Hardened Security', icon: ShieldCheck, color: 'text-[#08A9D5]' },
            { label: 'Conversion UX', icon: TrendingUp, color: 'text-[#203B60]' },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-2 rounded-xl border border-[#DCEAF7] bg-white/90 px-3 py-2.5 shadow-sm"
            >
              <item.icon className={`h-4 w-4 shrink-0 ${item.color}`} />
              <span className="text-[11px] font-semibold text-[#203B60]">{item.label}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Floating 3D top-right node */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
        className="absolute -right-2 top-16 hidden rounded-2xl border border-white bg-white/95 px-4 py-3 shadow-glass sm:flex sm:items-center sm:gap-3"
      >
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFB800]/15 text-[#FFB800]">
          <Zap className="h-5 w-5" />
        </div>
        <div>
          <div className="text-xs font-bold text-[#203B60]">Modern Stack</div>
          <div className="text-[11px] text-slate-500">MERN • React • Laravel</div>
        </div>
      </motion.div>

      {/* Floating 3D bottom-left badge */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut' }}
        className="absolute -left-3 bottom-12 hidden rounded-2xl border border-white bg-white/95 px-4 py-3 shadow-glass sm:flex sm:items-center sm:gap-3"
      >
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#08A9D5]/15 text-[#08A9D5]">
          <ShieldCheck className="h-5 w-5" />
        </div>
        <div>
          <div className="text-xs font-bold text-[#203B60]">Lead Engine</div>
          <div className="text-[11px] text-slate-500">MongoDB &amp; SMTP Alerts</div>
        </div>
      </motion.div>
    </div>
  );
}

