'use client';

import { motion } from 'framer-motion';
import {
    Scale, ArrowRight, Gavel,
    ShieldCheck, Info, FileText,
    TrendingDown, TrendingUp, Zap, Target
} from 'lucide-react';
import Link from 'next/link';

const POLICIES = [
    {
        id: 1,
        title: "Digital Personal Data Protection (DPDP) Act 2023",
        impact: "Requires government portals to obtain explicit consent for data processing. Increases citizen control over digital identity.",
        trend: "Positive",
        date: "In Effect",
        tags: ["Privacy", "Digital Rights"]
    },
    {
        id: 2,
        title: "Revised MSME Eligibility Criteria",
        impact: "Composite criteria of investment and turnover now apply. Many more micro-units are now eligible for subsidies.",
        trend: "Expansion",
        date: "Effective April 2026",
        tags: ["Business", "Subsidies"]
    },
    {
        id: 3,
        title: "Simplified Post-Matric Scholarship Policy",
        impact: "Income verification is now automated via API. No more physical visits to the Tehsil office required.",
        trend: "Efficiency",
        date: "Implemented",
        tags: ["Education", "Automation"]
    }
];

export default function PoliciesPage() {
    return (
        <div className="min-h-screen bg-white dark:bg-[#121212]">

            {/* --- HERO SECTION --- */}
            <section className="pt-24 pb-16 px-4 bg-slate-50 dark:bg-slate-900/20 border-b border-slate-100 dark:border-slate-800 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-100/30 dark:bg-blue-900/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />

                <div className="container mx-auto max-w-6xl relative z-10 text-center md:text-left">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-12">
                        <div className="max-w-2xl">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 font-bold text-xs uppercase tracking-widest mb-8 border border-blue-200 dark:border-blue-800"
                            >
                                <Gavel size={14} /> Policy Compliance Hub
                            </motion.div>
                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-4xl md:text-7xl font-black text-slate-900 dark:text-white mb-8 tracking-tighter"
                            >
                                Policy <span className="text-blue-600">Changes</span> & <br /> Impact Analysis
                            </motion.h1>
                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="text-xl text-slate-500 dark:text-slate-400 leading-relaxed font-medium"
                            >
                                We break down complex legislative changes into "Plain Language" insights.
                                Understand how new laws affect your eligibility and benefits.
                            </motion.p>
                        </div>
                        <div className="grid grid-cols-2 gap-4 w-full md:w-auto">
                            <StatBox val="14" label="Recent Changes" />
                            <StatBox val="85%" label="Positive Impact" />
                        </div>
                    </div>
                </div>
            </section>

            {/* --- IMPACT GRID --- */}
            <section className="py-24 px-4">
                <div className="container mx-auto max-w-6xl">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20">
                        {POLICIES.map((policy, idx) => (
                            <motion.div
                                key={policy.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="bg-white dark:bg-gray-900 rounded-[40px] p-8 md:p-12 border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-2xl transition-all group overflow-hidden relative"
                            >
                                <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                                    <Scale size={120} className="rotate-12" />
                                </div>
                                <div className="relative z-10 flex flex-col h-full">
                                    <div className="flex items-center gap-3 mb-8">
                                        <div className="p-3 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-2xl">
                                            <FileText size={24} />
                                        </div>
                                        <div className="h-10 w-px bg-gray-100 dark:bg-gray-800" />
                                        <span className="text-xs font-black text-gray-400 uppercase tracking-widest">{policy.date}</span>
                                    </div>
                                    <h3 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white mb-6 group-hover:text-blue-600 transition-colors tracking-tight">
                                        {policy.title}
                                    </h3>
                                    <p className="text-slate-500 dark:text-slate-400 leading-relaxed mb-10 font-medium">
                                        {policy.impact}
                                    </p>
                                    <div className="mt-auto flex items-center justify-between">
                                        <div className="flex gap-2">
                                            {policy.tags.map(tag => (
                                                <span key={tag} className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-[10px] font-black text-gray-500 dark:text-gray-400 rounded-lg uppercase tracking-widest">{tag}</span>
                                            ))}
                                        </div>
                                        <div className={`flex items-center gap-1.5 text-xs font-bold uppercase ${policy.trend === 'Positive' ? 'text-green-600' : 'text-blue-600'
                                            }`}>
                                            {policy.trend === 'Positive' ? <TrendingUp size={14} /> : <Zap size={14} />} {policy.trend}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Deep Analysis Card */}
                    <div className="bg-slate-900 rounded-[48px] p-12 md:p-20 text-white relative overflow-hidden">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-500/10 via-transparent to-transparent pointer-events-none" />
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                            <div className="space-y-8">
                                <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-lg border border-white/20 text-blue-400 font-bold text-xs uppercase tracking-widest">
                                    <Target size={14} /> Deep Analysis
                                </div>
                                <h2 className="text-4xl md:text-5xl font-black tracking-tight leading-tight">
                                    Budget 2026: <br />
                                    <span className="text-blue-500">The Social Security Revolution.</span>
                                </h2>
                                <p className="text-slate-400 text-lg leading-relaxed">
                                    We analyzed 400+ pages of government finance bills to highlight exactly how
                                    the new taxation and subsidy model affects the bottom 40% of the population.
                                </p>
                                <button className="px-10 py-5 bg-blue-600 text-white font-black rounded-[24px] hover:bg-blue-700 transition-all flex items-center gap-2 shadow-xl shadow-blue-500/20">
                                    Read Full Impact Report <ArrowRight size={20} />
                                </button>
                            </div>
                            <div className="grid grid-cols-1 gap-4">
                                <InsightLink label="Impact on Rural Housing" />
                                <InsightLink label="New Subsidy Model for Clean Energy" />
                                <InsightLink label="Universal Health Coverage Overhaul" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    );
}

function StatBox({ val, label }: any) {
    return (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-[32px] border border-slate-100 dark:border-slate-700 shadow-sm text-center min-w-[140px]">
            <div className="text-3xl font-black text-blue-600 mb-1">{val}</div>
            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{label}</div>
        </div>
    );
}

function InsightLink({ label }: { label: string }) {
    return (
        <button className="flex items-center justify-between p-6 bg-white/5 border border-white/10 rounded-3xl hover:bg-white/10 transition-all group">
            <span className="font-bold text-slate-200">{label}</span>
            <ArrowRight size={18} className="text-blue-500 opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all" />
        </button>
    );
}
