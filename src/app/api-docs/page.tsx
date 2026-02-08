'use client';

import { motion } from 'framer-motion';
import {
    Terminal, Code, Globe, Shield, Zap,
    Copy, Check, ExternalLink, Cpu,
    Layers, Lock, Database, Server,
    ChevronRight, ArrowRight, Play
} from 'lucide-react';
import { useState } from 'react';

const API_ENDPOINTS = [
    {
        method: 'GET',
        path: '/v1/schemes',
        description: 'Fetch a paginated list of all verified government schemes.',
        params: [
            { name: 'category', type: 'string', desc: 'Filter by category (e.g., Agriculture)' },
            { name: 'state', type: 'string', desc: 'Filter by state (e.g., West Bengal)' },
        ]
    },
    {
        method: 'POST',
        path: '/v1/eligibility/check',
        description: 'Calculate eligibility matches for a user persona.',
        params: [
            { name: 'income', type: 'number', desc: 'Annual family income in INR' },
            { name: 'age', type: 'number', desc: 'Current age of the applicant' },
        ]
    },
    {
        method: 'GET',
        path: '/v1/analytics/trending',
        description: 'Retrieve real-time application trends and growth metrics.',
        params: []
    }
];

export default function ApiDocsPage() {
    const [copied, setCopied] = useState<string | null>(null);

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
        setCopied(text);
        setTimeout(() => setCopied(null), 2000);
    };

    return (
        <div className="min-h-screen bg-white dark:bg-[#121212]">

            {/* --- HERO SECTION --- */}
            <section className="pt-32 pb-20 px-4 bg-slate-900 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-600/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-indigo-600/20 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/2" />

                <div className="container mx-auto max-w-6xl relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="space-y-8">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-blue-300 font-bold text-xs uppercase tracking-widest border border-white/10"
                            >
                                <Terminal size={14} /> Developer Portal
                            </motion.div>
                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-5xl md:text-7xl font-black tracking-tighter leading-tight"
                            >
                                Build with <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">Civic Intelligence.</span>
                            </motion.h1>
                            <p className="text-xl text-slate-400 font-medium leading-relaxed max-w-lg">
                                Integrate real-time government scheme data, eligibility logic, and citizen analytics into your own applications.
                            </p>
                            <div className="flex flex-wrap gap-4 pt-4">
                                <button className="px-8 py-4 bg-blue-600 text-white font-black rounded-2xl hover:bg-blue-500 transition-all flex items-center gap-2 shadow-xl shadow-blue-500/20">
                                    Get API Key <ArrowRight size={20} />
                                </button>
                                <button className="px-8 py-4 bg-white/5 text-white font-black rounded-2xl border border-white/10 hover:bg-white/10 transition-all">
                                    Read SDK Docs
                                </button>
                            </div>
                        </div>

                        {/* Code Preview */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="bg-[#0f172a] rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden"
                        >
                            <div className="flex items-center justify-between px-6 py-4 border-b border-white/5 bg-white/5">
                                <div className="flex gap-2">
                                    <div className="w-3 h-3 rounded-full bg-red-500/50" />
                                    <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                                    <div className="w-3 h-3 rounded-full bg-green-500/50" />
                                </div>
                                <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">GET /v1/eligibility?income=300000</div>
                            </div>
                            <div className="p-8 font-mono text-sm leading-relaxed overflow-x-auto">
                                <pre className="text-blue-400">
                                    {`{
  "status": "success",
  "data": {
    "count": 12,
    "matches": [
      {
        "id": "pm-kisan-17",
        "title": "PM-Kisan Scheme",
        "score": 98.4,
        "verified": true
      }
    ]
  }
}`}
                                </pre>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* --- API SPECS --- */}
            <section className="py-24 px-4 bg-slate-50 dark:bg-slate-900/10">
                <div className="container mx-auto max-w-5xl">
                    <div className="mb-16 text-center max-w-2xl mx-auto">
                        <h2 className="text-3xl font-black text-gray-900 dark:text-white mb-4 tracking-tight">Standard REST Interface</h2>
                        <p className="text-gray-500 dark:text-gray-400 font-medium">
                            Highly performant endpoints served via global CDN edges for sub-50ms latency in any state.
                        </p>
                    </div>

                    <div className="space-y-6">
                        {API_ENDPOINTS.map((api, idx) => (
                            <motion.div
                                key={idx}
                                whileHover={{ y: -4 }}
                                className="bg-white dark:bg-gray-900 p-8 rounded-[40px] border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden"
                            >
                                <div className="flex flex-col md:flex-row items-start justify-between gap-8">
                                    <div className="flex-1 space-y-4">
                                        <div className="flex items-center gap-3">
                                            <span className={`px-3 py-1 rounded-lg font-black text-xs ${api.method === 'GET' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                                                }`}>
                                                {api.method}
                                            </span>
                                            <code className="text-lg font-bold text-gray-900 dark:text-white tracking-tight">{api.path}</code>
                                        </div>
                                        <p className="text-gray-500 dark:text-gray-400 font-medium">{api.description}</p>

                                        {api.params.length > 0 && (
                                            <div className="pt-4 space-y-3">
                                                <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">Parameters</div>
                                                <div className="bg-slate-50 dark:bg-gray-800/50 rounded-2xl p-4 divide-y divide-slate-100 dark:divide-gray-800">
                                                    {api.params.map((p, pi) => (
                                                        <div key={pi} className="py-3 first:pt-0 last:pb-0 flex justify-between gap-4">
                                                            <div className="flex gap-2">
                                                                <code className="text-blue-600 dark:text-blue-400 font-bold">{p.name}</code>
                                                                <span className="text-gray-400 text-xs">{p.type}</span>
                                                            </div>
                                                            <div className="text-gray-500 dark:text-gray-400 text-xs text-right">{p.desc}</div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                    <div className="shrink-0">
                                        <button
                                            onClick={() => copyToClipboard(`https://api.civiclens.gov.in${api.path}`)}
                                            className="p-4 bg-slate-50 dark:bg-gray-800 rounded-2xl text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-all flex items-center gap-2 group"
                                        >
                                            {copied === `https://api.civiclens.gov.in${api.path}` ? <Check size={20} className="text-green-500" /> : <Copy size={20} />}
                                            <span className="text-[10px] font-black uppercase tracking-widest">Copy URL</span>
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* --- AUTH & RATE LIMITS --- */}
            <section className="py-24 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-[#121212]">
                <div className="container mx-auto max-w-6xl px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                        <FeatureCard
                            icon={<Lock size={24} className="text-blue-600" />}
                            title="Bearer Auth"
                            text="All requests require an API key passed in the Authorization header. Keys can be rotated via the Dashboard."
                        />
                        <FeatureCard
                            icon={<Zap size={24} className="text-orange-500" />}
                            title="10k Requests / min"
                            text="Our standard tier supports massive concurrency. Higher limits available for government research institutes."
                        />
                        <FeatureCard
                            icon={<Globe size={24} className="text-green-500" />}
                            title="CORS Enabled"
                            text="Fully accessible from client-side browsers and mobile applications with pre-flight support."
                        />
                    </div>
                </div>
            </section>

        </div>
    );
}

function FeatureCard({ icon, title, text }: any) {
    return (
        <div className="space-y-4 p-8 bg-slate-50 dark:bg-gray-900 border border-slate-100 dark:border-slate-800 rounded-[40px]">
            <div className="w-12 h-12 bg-white dark:bg-gray-800 rounded-2xl flex items-center justify-center shadow-sm">
                {icon}
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white tracking-tight">{title}</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 font-medium leading-relaxed">
                {text}
            </p>
        </div>
    );
}
