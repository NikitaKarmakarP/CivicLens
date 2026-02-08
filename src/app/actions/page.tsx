'use client';

import { motion } from 'framer-motion';
import {
    Zap, Rocket, Target, Shield,
    ArrowRight, CheckCircle, Smartphone,
    FileText, UserCheck, Search, Globe
} from 'lucide-react';
import Link from 'next/link';

const TEMPLATES = [
    { id: 1, title: "Rural Farmer Profile", desc: "For PM-Kisan and Fertilizer subsidies.", icon: <Globe className="text-green-500" /> },
    { id: 2, title: "Student Scholarship", desc: "Post-matric and technical study aids.", icon: <Smartphone className="text-blue-500" /> },
    { id: 3, title: "Housing & Infrastructure", desc: "For PMAY and rural electrification.", icon: <Target className="text-orange-500" /> },
    { id: 4, title: "SC/ST Welfare", desc: "Special category affirmative action schemes.", icon: <Shield className="text-purple-500" /> },
];

export default function QuickActionsPage() {
    return (
        <div className="min-h-screen bg-white dark:bg-[#121212]">

            {/* --- HERO SECTION --- */}
            <section className="pt-32 pb-16 px-4 bg-yellow-50 dark:bg-yellow-950/10 border-b border-yellow-100 dark:border-yellow-900/20 text-center">
                <div className="container mx-auto max-w-4xl">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 font-bold text-xs uppercase tracking-widest mb-8"
                    >
                        <Zap size={14} className="animate-pulse" /> One-Click Eligibility
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-7xl font-black text-gray-900 dark:text-white mb-8 tracking-tighter"
                    >
                        Quick <span className="text-yellow-600">Actions</span>.
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-xl text-gray-500 dark:text-gray-400 leading-relaxed font-medium mb-12"
                    >
                        Don't have time to fill long forms? Use our pre-built eligibility templates
                        categorized by common citizen profiles.
                    </motion.p>
                </div>
            </section>

            {/* --- TEMPLATES GRID --- */}
            <section className="py-24 px-4 overflow-hidden">
                <div className="container mx-auto max-w-6xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {TEMPLATES.map((tpl, idx) => (
                            <motion.div
                                key={tpl.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="group bg-white dark:bg-gray-800 p-10 rounded-[48px] border border-gray-100 dark:border-gray-700 hover:border-yellow-500 transition-all hover:shadow-2xl hover:shadow-yellow-500/10"
                            >
                                <div className="w-16 h-16 bg-gray-50 dark:bg-gray-900 rounded-3xl flex items-center justify-center mb-8 group-hover:bg-yellow-500 group-hover:text-white transition-all transform group-hover:scale-110">
                                    {tpl.icon}
                                </div>
                                <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-4">{tpl.title}</h3>
                                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-10">{tpl.desc}</p>
                                <button className="flex items-center gap-2 text-xs font-black text-yellow-600 uppercase tracking-widest hover:gap-4 transition-all">
                                    Use Template <ArrowRight size={16} />
                                </button>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

        </div>
    );
}
