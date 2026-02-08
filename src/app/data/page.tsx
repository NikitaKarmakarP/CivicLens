'use client';

import { motion, AnimatePresence } from 'framer-motion';
import {
    Database, Download, FileText, BarChart3,
    Calendar, Globe, ShieldCheck, Check,
    Table, Code, FileJson, Layers,
    ArrowRight, Info, Search, FilterX, Eye, X, Terminal
} from 'lucide-react';
import { useState } from 'react';

const DATASETS = [
    {
        id: 'schemes-national-2026',
        title: 'Central Government Schemes (Complete)',
        desc: 'Canonical dataset of all central schemes including eligibility, benefits, and nodal ministries.',
        size: '1.2 MB',
        updated: '24 hours ago',
        category: 'Policy',
        formats: ['JSON', 'CSV', 'XML'],
        preview: [
            { id: "PMK-1", title: "PM-Kisan", benefits: "INR 6000/yr", category: "Agri" },
            { id: "PMAY-G", title: "PMAY Housing", benefits: "INR 1.2L subsidy", category: "Housing" },
            { id: "PMS-SC", title: "Post-Matric Scholarship", benefits: "Full tuition coverage", category: "Edu" }
        ]
    },
    {
        id: 'demographics-eligibility-v1',
        title: 'Eligibility Demographic Trends',
        desc: 'Anonymized statistical data on eligibility matches across different state demographics.',
        size: '850 KB',
        updated: 'Feb 05, 2026',
        category: 'Analytics',
        formats: ['CSV', 'JSON'],
        preview: [
            { region: "WB", total_pop: "91M", eligible_pct: "42.5%", primary_cat: "Social" },
            { region: "MH", total_pop: "112M", eligible_pct: "38.2%", primary_cat: "Agri" },
            { region: "KA", total_pop: "61M", eligible_pct: "40.1%", primary_cat: "Health" }
        ]
    },
    {
        id: 'application-success-rates',
        title: 'Application Outcome Metadata',
        desc: 'Historical success/rejection rates mapped to document compliance (Fully Anonymized).',
        size: '2.4 MB',
        updated: 'Monthly',
        category: 'Operations',
        formats: ['CSV'],
        preview: [
            { month: "Jan '26", submitted: 45000, approved: 38200, rejection_reason: "Incomplete KYC" },
            { month: "Dec '25", submitted: 42000, approved: 35100, rejection_reason: "Expired Certs" }
        ]
    }
];

export default function OpenDataPage() {
    const [downloading, setDownloading] = useState<string | null>(null);
    const [previewId, setPreviewId] = useState<string | null>(null);

    const triggerDownload = (id: string, format: string) => {
        setDownloading(`${id}-${format}`);
        setTimeout(() => setDownloading(null), 1500);
    };

    const selectedPreview = DATASETS.find(d => d.id === previewId);

    return (
        <div className="min-h-screen bg-white dark:bg-[#121212]">

            {/* --- HERO SECTION --- */}
            <section className="pt-32 pb-16 px-4 bg-slate-50 dark:bg-slate-900/10 border-b border-slate-100 dark:border-slate-800 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-green-100/30 dark:bg-green-900/10 rounded-full blur-[120px] -translate-y-1/2 -translate-x-1/2" />

                <div className="container mx-auto max-w-6xl relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400 font-bold text-xs uppercase tracking-widest mb-6 border border-green-100 dark:border-green-800"
                    >
                        <Database size={14} /> Freedom of Information
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-7xl font-black text-gray-900 dark:text-white tracking-tighter mb-6"
                    >
                        Open Data <span className="text-green-600">Portal</span>.
                    </motion.h1>
                    <p className="text-xl text-gray-500 dark:text-gray-400 font-medium max-w-2xl mx-auto leading-relaxed">
                        Access raw datasets that power CivicLens. We believe transparency in government data is the first step toward true digital democracy.
                    </p>
                </div>
            </section>

            {/* --- DATASET LIST --- */}
            <section className="py-24 px-4 overflow-hidden">
                <div className="container mx-auto max-w-6xl">

                    {/* Privacy & Trust Bar */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="bg-slate-900 rounded-[40px] p-8 mb-16 text-white flex flex-col md:flex-row items-center justify-between gap-8 border border-white/5 shadow-2xl relative"
                    >
                        <div className="absolute top-0 right-10 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
                        <div className="flex items-center gap-6 relative z-10">
                            <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center text-green-400 shadow-inner">
                                <ShieldCheck size={32} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold tracking-tight">K-Anonymity Verified</h3>
                                <p className="text-slate-400 text-sm font-medium">No personally identifiable information (PII) is included in any export.</p>
                            </div>
                        </div>
                        <div className="flex gap-4 relative z-10 w-full md:w-auto">
                            <button className="flex-1 md:flex-none px-6 py-3 bg-white/5 border border-white/10 text-white font-black rounded-xl hover:bg-white/10 transition-all text-[10px] uppercase tracking-widest">Compliance Audit</button>
                            <button className="flex-1 md:flex-none px-6 py-3 bg-white text-slate-900 font-black rounded-xl hover:bg-slate-100 transition-all text-[10px] uppercase tracking-widest">Privacy Policy</button>
                        </div>
                    </motion.div>

                    <div className="grid grid-cols-1 gap-8">
                        {DATASETS.map((dataset, idx) => (
                            <motion.div
                                key={dataset.id}
                                layout
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                viewport={{ once: true }}
                                className="group bg-white dark:bg-gray-900 p-8 rounded-[40px] border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-2xl hover:border-green-500/30 transition-all"
                            >
                                <div className="flex flex-col lg:flex-row items-start lg:items-center gap-10">
                                    <div className="w-20 h-20 bg-slate-50 dark:bg-gray-800 rounded-3xl flex items-center justify-center text-slate-400 shrink-0 group-hover:bg-green-600 group-hover:text-white transition-all duration-500">
                                        <Table size={36} />
                                    </div>

                                    <div className="flex-1 space-y-4">
                                        <div className="flex items-center gap-3">
                                            <span className="text-[10px] font-black text-green-600 uppercase tracking-widest bg-green-50 dark:bg-green-900/40 px-3 py-1 rounded-full">{dataset.category}</span>
                                            <div className="w-1 h-1 rounded-full bg-gray-200" />
                                            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-1">
                                                <Calendar size={12} /> Sync: {dataset.updated}
                                            </span>
                                        </div>
                                        <h3 className="text-3xl font-black text-gray-900 dark:text-white group-hover:text-green-600 transition-colors tracking-tighter">{dataset.title}</h3>
                                        <p className="text-gray-500 dark:text-gray-400 font-medium leading-relaxed max-w-2xl">{dataset.desc}</p>

                                        <div className="flex flex-wrap gap-4 pt-4">
                                            <button
                                                onClick={() => setPreviewId(previewId === dataset.id ? null : dataset.id)}
                                                className={`px-6 py-3 rounded-xl border font-black text-[10px] uppercase tracking-widest transition-all flex items-center gap-2 ${previewId === dataset.id
                                                        ? 'bg-slate-900 border-slate-900 text-white'
                                                        : 'bg-slate-50 dark:bg-gray-800 border-transparent text-gray-600 dark:text-gray-400 hover:text-green-600'
                                                    }`}
                                            >
                                                <Eye size={16} /> Quick Preview
                                            </button>

                                            <div className="flex gap-2">
                                                {dataset.formats.map(format => (
                                                    <button
                                                        key={format}
                                                        onClick={() => triggerDownload(dataset.id, format)}
                                                        className={`px-5 py-3 rounded-xl border font-black text-[10px] uppercase tracking-widest transition-all flex items-center gap-2 ${downloading === `${dataset.id}-${format}`
                                                                ? 'bg-green-600 border-green-600 text-white shadow-lg'
                                                                : 'bg-white dark:bg-gray-800 border-slate-200 dark:border-slate-700 text-gray-500 hover:border-green-600 hover:text-green-600'
                                                            }`}
                                                    >
                                                        {downloading === `${dataset.id}-${format}` ? <Check size={14} strokeWidth={3} /> : <Download size={14} />}
                                                        {format} ({dataset.size})
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* LIVE PREVIEW AREA */}
                                <AnimatePresence>
                                    {previewId === dataset.id && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            className="overflow-hidden"
                                        >
                                            <div className="mt-10 p-8 bg-[#0f172a] rounded-3xl border border-white/10 relative">
                                                <div className="flex items-center justify-between mb-6">
                                                    <div className="flex items-center gap-3">
                                                        <Terminal size={18} className="text-blue-400" />
                                                        <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Raw Data Buffer / Sample Output</span>
                                                    </div>
                                                    <button onClick={() => setPreviewId(null)} className="text-slate-500 hover:text-white transition-colors">
                                                        <X size={18} />
                                                    </button>
                                                </div>
                                                <div className="font-mono text-sm leading-relaxed overflow-x-auto">
                                                    <pre className="text-green-400">
                                                        {JSON.stringify(dataset.preview, null, 2)}
                                                    </pre>
                                                </div>
                                                <div className="absolute bottom-6 right-6 flex items-center gap-2">
                                                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                                    <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Verified Schema</span>
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        ))}
                    </div>

                    {/* CUSTOM DATA REQUEST */}
                    <div className="mt-24 p-16 bg-slate-900 dark:bg-slate-900 rounded-[60px] border border-white/5 text-center relative overflow-hidden group">
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-transparent to-green-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                        <div className="max-w-2xl mx-auto space-y-8 relative z-10">
                            <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-white/10">
                                <FileJson size={40} className="text-blue-400" />
                            </div>
                            <h3 className="text-4xl font-black text-white tracking-widest uppercase">Custom Data Pipelines</h3>
                            <p className="text-slate-300 text-lg font-medium leading-relaxed">
                                Need a specialized slice for research? Our engineering team can prep enterprise-grade JSON/CSV extracts for valid institutional policy research.
                            </p>
                            <button className="px-12 py-5 bg-white text-slate-900 font-extrabold rounded-2xl hover:bg-blue-50 hover:scale-105 transition-all text-sm uppercase tracking-widest shadow-2xl">
                                Request Data Extract <ArrowRight size={20} className="inline-block ml-2" />
                            </button>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    );
}
